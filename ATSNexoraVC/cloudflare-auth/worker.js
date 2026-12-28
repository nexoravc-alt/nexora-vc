// Cloudflare Worker — NexoraVC Admin Authentication Backend
// Endpoints:
//   POST /api/login    { id, password } -> sets HttpOnly Secure HMAC-signed session cookie
//   GET  /api/session  -> { authenticated: true|false, user }
//   POST /api/logout   -> clears session cookie
//
// Required Secrets (set via `wrangler secret put <NAME>`):
//   ADMIN_ID              e.g. Supriya
//   ADMIN_SALT            random hex string
//   ADMIN_PASSWORD_HASH   PBKDF2-SHA256 (100000 iters) hex derived from password + salt
//   SESSION_SECRET        random 32+ byte hex secret for signing cookies
//
// Optional Secret for additional users:
//   EXTRA_USERS_JSON      JSON array of [{"id":"...","salt":"<hex>","hash":"<pbkdf2-hex>"}]

const COOKIE_NAME = "nxv_admin_session";
const MAX_ATTEMPTS = 5;
const LOCK_MS = 15 * 60 * 1000;
const attempts = new Map(); // per-isolate brute-force throttle

function corsHeaders(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowed = (env.ALLOWED_ORIGINS || "").split(",").map(s => s.trim()).filter(Boolean);
  const isLocalDev = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin);
  const headers = {
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Vary": "Origin"
  };
  if (origin === "null") {
    // Opened directly via file:// (works with Bearer token, no cookies)
    headers["Access-Control-Allow-Origin"] = "*";
  } else if (origin && (allowed.includes(origin) || isLocalDev)) {
    headers["Access-Control-Allow-Origin"] = origin;
    headers["Access-Control-Allow-Credentials"] = "true";
  }
  return headers;
}

function json(data, status, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...extraHeaders
    }
  });
}

function hexToBytes(hex) {
  const clean = (hex || "").trim();
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(clean.substr(i * 2, 2), 16);
  return out;
}

function bytesToHex(buf) {
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
}

function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function derivePbkdf2(password, saltHex) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: hexToBytes(saltHex), iterations: 100000 },
    key,
    256
  );
  return bytesToHex(bits);
}

async function hmacSign(payload, secret) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  return bytesToHex(sig);
}

async function createSessionToken(user, secret, ttlSec) {
  const exp = Math.floor(Date.now() / 1000) + ttlSec;
  const payload = btoa(JSON.stringify({ u: user, exp })).replace(/=+$/, "");
  const sig = await hmacSign(payload, secret);
  return `${payload}.${sig}`;
}

async function verifySessionToken(token, secret) {
  if (!token || !token.includes(".")) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = await hmacSign(payload, secret);
  if (!timingSafeEqual(sig, expected)) return null;
  try {
    const data = JSON.parse(atob(payload));
    if (!data.exp || data.exp < Math.floor(Date.now() / 1000)) return null;
    return data.u || "Admin";
  } catch {
    return null;
  }
}

function parseCookie(request, name) {
  const raw = request.headers.get("Cookie") || "";
  for (const part of raw.split(";")) {
    const [k, ...rest] = part.trim().split("=");
    if (k === name) return decodeURIComponent(rest.join("="));
  }
  return "";
}

function isRateLimited(ip) {
  const entry = attempts.get(ip);
  if (!entry) return false;
  if (entry.lockUntil && Date.now() < entry.lockUntil) return true;
  if (entry.lockUntil && Date.now() >= entry.lockUntil) attempts.delete(ip);
  return false;
}

function recordFailure(ip) {
  const entry = attempts.get(ip) || { count: 0, lockUntil: 0 };
  entry.count += 1;
  if (entry.count >= MAX_ATTEMPTS) entry.lockUntil = Date.now() + LOCK_MS;
  attempts.set(ip, entry);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cors = corsHeaders(request, env);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }

    if (url.pathname === "/api/health" && request.method === "GET") {
      return json({ ok: true, service: "nexoravc-auth" }, 200, cors);
    }

    if (!env.ADMIN_ID || !env.ADMIN_SALT || !env.ADMIN_PASSWORD_HASH || !env.SESSION_SECRET) {
      return json({ error: "Auth secrets are not configured on Worker." }, 500, cors);
    }

    const ttlSec = Number(env.SESSION_TTL_SECONDS || 28800);

    // GET /api/session (accepts HttpOnly cookie OR Authorization: Bearer token)
    if (url.pathname === "/api/session" && request.method === "GET") {
      const authHeader = request.headers.get("Authorization") || "";
      const bearer = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
      const token = bearer || parseCookie(request, COOKIE_NAME);
      const user = await verifySessionToken(token, env.SESSION_SECRET);
      return json({ authenticated: Boolean(user), user: user || null }, 200, cors);
    }

    // POST /api/login
    if (url.pathname === "/api/login" && request.method === "POST") {
      const ip = request.headers.get("CF-Connecting-IP") || "unknown";
      if (isRateLimited(ip)) {
        return json({ error: "Too many failed attempts. Try again in 15 minutes." }, 429, cors);
      }

      let body = {};
      try {
        body = await request.json();
      } catch {
        return json({ error: "Invalid JSON body." }, 400, cors);
      }

      const id = String(body.id || "").trim();
      const pw = String(body.password || "");

      const candidates = [
        {
          id: String(env.ADMIN_ID).trim(),
          salt: String(env.ADMIN_SALT),
          hash: String(env.ADMIN_PASSWORD_HASH).trim().toLowerCase()
        }
      ];
      if (env.EXTRA_USERS_JSON) {
        try {
          const extra = JSON.parse(env.EXTRA_USERS_JSON);
          if (Array.isArray(extra)) {
            for (const u of extra) {
              if (u && u.id && u.salt && u.hash) {
                candidates.push({
                  id: String(u.id).trim(),
                  salt: String(u.salt),
                  hash: String(u.hash).trim().toLowerCase()
                });
              }
            }
          }
        } catch {
          return json({ error: "Additional users configuration is invalid." }, 500, cors);
        }
      }

      let matchedUser = null;
      for (const user of candidates) {
        const idOk = timingSafeEqual(id, user.id);
        const derived = await derivePbkdf2(pw, user.salt);
        const pwOk = timingSafeEqual(derived, user.hash);
        if (idOk && pwOk) matchedUser = user.id;
      }

      if (!matchedUser) {
        recordFailure(ip);
        return json({ error: "Invalid ID or password." }, 401, cors);
      }

      attempts.delete(ip);
      const token = await createSessionToken(matchedUser, env.SESSION_SECRET, ttlSec);
      const cookie = `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; Max-Age=${ttlSec}; HttpOnly; Secure; SameSite=None`;
      return json({ ok: true, user: matchedUser, token }, 200, { ...cors, "Set-Cookie": cookie });
    }

    // POST /api/logout
    if (url.pathname === "/api/logout" && request.method === "POST") {
      const clear = `${COOKIE_NAME}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=None`;
      return json({ ok: true }, 200, { ...cors, "Set-Cookie": clear });
    }

    return json({ error: "Not found" }, 404, cors);
  }
};
