/**
 * NexoraVC Export PDF Auth & Admin Notification Worker (Cloudflare Workers)
 *
 * - Verifies Google Identity Services ID token (openid email profile ONLY — no Gmail API!)
 * - Sends an HTML notification email to env.ADMIN_EMAIL via Resend API
 * - Strict CORS allowlist for GitHub Pages / custom domain / local dev
 *
 * Secrets (set via `wrangler secret put`):
 *   GOOGLE_CLIENT_ID   — OAuth 2.0 Web Client ID
 *   RESEND_API_KEY     — API key from https://resend.com (free tier: 3,000 emails/month)
 *   FROM_EMAIL         — Verified sender (e.g. "NexoraVC <onboarding@resend.dev>" for testing
 *                        or "NexoraVC <noreply@yourdomain.com>" after domain verification)
 *
 * Vars (in wrangler.toml):
 *   ADMIN_EMAIL        — Admin inbox (e.g. "nexoravc@gmail.com")
 */

const ALLOWED_ORIGINS = new Set([
  'https://nexoravc-alt.github.io',
  'https://nexoravc.com',
  'https://www.nexoravc.com',
  'http://127.0.0.1:5500',
  'http://localhost:5500',
  'http://127.0.0.1:3000',
  'http://localhost:3000',
  'http://127.0.0.1:8080',
  'http://localhost:8080'
]);

function corsHeaders(origin) {
  const allow = ALLOWED_ORIGINS.has(origin) ? origin : '';
  return {
    'Access-Control-Allow-Origin': allow || 'https://nexoravc-alt.github.io',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin'
  };
}

function jsonResponse(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      ...corsHeaders(origin)
    }
  });
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function verifyGoogleToken(idToken, expectedClientId) {
  const resp = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken)}`);
  if (!resp.ok) throw new Error('Invalid Google ID token');
  const payload = await resp.json();
  if (expectedClientId && payload.aud !== expectedClientId) {
    throw new Error('Google token audience mismatch');
  }
  if (String(payload.email_verified) !== 'true' || !payload.email) {
    throw new Error('Google email is not verified');
  }
  return {
    sub: payload.sub,
    email: payload.email,
    name: payload.name || payload.email,
    picture: payload.picture || ''
  };
}

async function sendAdminEmail(env, eventType, user, details) {
  const adminEmail = env.ADMIN_EMAIL || 'nexoravc@gmail.com';
  const fromEmail = env.FROM_EMAIL || 'NexoraVC Alerts <onboarding@resend.dev>';
  const isExport = eventType === 'export';
  const subject = isExport
    ? `[NexoraVC PDF Export] ${user.name} exported ${details.scopeLabel || 'PDF'}`
    : `[NexoraVC Lead] ${user.name} signed in to Export PDF`;

  const timestamp = new Date().toISOString();
  const rows = [
    ['Event', isExport ? 'PDF Exported' : 'Google Sign-In (Lead Captured)'],
    ['User Name', user.name],
    ['Gmail / Email', user.email],
    ['Course Page', details.page || 'Advanced MS Excel & VBA Macro']
  ];
  if (isExport) {
    rows.push(['Selected Scope', details.scopeLabel || details.scope || '-']);
    rows.push(['Orientation', details.orientation || 'portrait']);
    rows.push(['Code Snippets', details.includeCode ? 'Included' : 'Hidden']);
  }
  rows.push(['Timestamp (UTC)', timestamp]);

  const html = `
    <div style="font-family:Segoe UI,Arial,sans-serif;max-width:560px;margin:0 auto;color:#142338">
      <div style="background:#081524;color:#fff;padding:16px 20px;border-radius:10px 10px 0 0">
        <div style="color:#64e1df;font-size:11px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase">NexoraVC Notification</div>
        <h2 style="margin:6px 0 0;font-size:18px">${escapeHtml(subject)}</h2>
      </div>
      <div style="border:1px solid #e2e9ef;border-top:none;padding:18px 20px;border-radius:0 0 10px 10px;background:#fff">
        <table style="width:100%;border-collapse:collapse;font-size:13.5px">
          ${rows.map(([k, v]) => `
            <tr>
              <td style="padding:7px 10px;border-bottom:1px solid #eef2f6;color:#627287;font-weight:600;width:155px">${escapeHtml(k)}</td>
              <td style="padding:7px 10px;border-bottom:1px solid #eef2f6;color:#142338">${escapeHtml(v)}</td>
            </tr>
          `).join('')}
        </table>
      </div>
    </div>
  `;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [adminEmail],
      reply_to: user.email,
      subject,
      html
    })
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Resend API error (${res.status}): ${errText}`);
  }
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    const url = new URL(request.url);
    if (request.method !== 'POST' || url.pathname !== '/notify') {
      return jsonResponse({ ok: false, error: 'Not found' }, 404, origin);
    }

    if (origin && !ALLOWED_ORIGINS.has(origin)) {
      return jsonResponse({ ok: false, error: 'Origin not allowed' }, 403, origin);
    }

    try {
      const body = await request.json();
      const idToken = body.credential || '';
      if (!idToken) {
        return jsonResponse({ ok: false, error: 'Missing Google credential' }, 400, origin);
      }

      const user = await verifyGoogleToken(idToken, env.GOOGLE_CLIENT_ID);
      const eventType = body.event === 'export' ? 'export' : 'login';

      if (env.RESEND_API_KEY) {
        await sendAdminEmail(env, eventType, user, body.details || {});
      }

      return jsonResponse({ ok: true, user, notified: Boolean(env.RESEND_API_KEY) }, 200, origin);
    } catch (err) {
      return jsonResponse({ ok: false, error: err.message || 'Verification failed' }, 401, origin);
    }
  }
};
