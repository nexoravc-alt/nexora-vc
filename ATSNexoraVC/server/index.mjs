import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {
  db, initSchema, UPLOADS_DIR, getAllSettings, setSetting,
  hydrateJob, hydrateCandidate, safeJsonParse,
  saveGoogleTokens, getGoogleTokens, getGoogleTokenMeta,
  isGmailMessageSynced, markGmailMessageSynced, getGmailSyncStats
} from './db.mjs';
import { seedIfEmpty, BD_JOB_ID } from './seed.mjs';
import { parseMultipart } from './multipart.mjs';
import { extractTextFromResume, scoreCandidate, parseRawCandidateText, extractCandidateExportRow, DEFAULT_BD_RUBRIC } from './ats-engine.mjs';
import { buildXlsxBuffer } from './xlsx.mjs';

const ROOT_DIR = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

function loadEnvFile() {
  const envPath = path.join(ROOT_DIR, '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIdx = line.indexOf('=');
    if (eqIdx <= 0) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = val;
    }
  }
}
loadEnvFile();

const PORT = Number(process.env.PORT || 3456);
const HOST = process.env.HOST || '127.0.0.1';
const MAX_UPLOAD_BYTES = 8 * 1024 * 1024; // 8 MB
const ALLOWED_EXTS = new Set(['.pdf', '.docx', '.doc', '.txt', '.md']);
const GOOGLE_OAUTH_SCOPES = [
  'https://www.googleapis.com/auth/gmail.readonly',
  'https://www.googleapis.com/auth/userinfo.email'
];
const pendingOAuthStates = new Map(); // state -> expiresAt (ms)

initSchema();
seedIfEmpty();

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
};

function sendJson(res, status, data, extraHeaders = {}) {
  const payload = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...extraHeaders
  });
  res.end(payload);
}

function getPublicCorsHeaders(req) {
  const origin = req.headers.origin || '*';
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin'
  };
}

function sendError(res, status, message) {
  sendJson(res, status, { error: message });
}

function readBodyBuffer(req, maxBytes = MAX_UPLOAD_BYTES + 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', chunk => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('Payload exceeds maximum allowed size (8 MB).'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

async function readJsonBody(req) {
  const buf = await readBodyBuffer(req, 4 * 1024 * 1024);
  if (!buf.length) return {};
  return JSON.parse(buf.toString('utf8'));
}

function getGoogleOAuthConfig() {
  const settings = getAllSettings();
  return {
    clientId: (process.env.GOOGLE_CLIENT_ID || '').trim(),
    clientSecret: (process.env.GOOGLE_CLIENT_SECRET || '').trim(),
    redirectUri: (process.env.GOOGLE_REDIRECT_URI || `http://localhost:${PORT}/api/auth/callback`).trim(),
    query: (process.env.GOOGLE_QUERY || 'has:attachment').trim(),
    targetEmail: (process.env.GOOGLE_USER_EMAIL || settings.hiring_email || 'nexoravc@gmail.com').trim().toLowerCase()
  };
}

function buildGmailStatus() {
  const cfg = getGoogleOAuthConfig();
  const meta = getGoogleTokenMeta();
  const settings = getAllSettings();
  const syncStats = getGmailSyncStats();
  const lastSummary = safeJsonParse(settings.gmail_last_sync_summary || '', null);
  return {
    configured: Boolean(cfg.clientId && cfg.clientSecret),
    connected: Boolean(meta && (meta.hasRefreshToken || Date.now() < meta.expiry_date)),
    email: meta?.email || '',
    targetEmail: cfg.targetEmail,
    expiry_date: meta?.expiry_date || 0,
    hasRefreshToken: Boolean(meta?.hasRefreshToken),
    updated_at: meta?.updated_at || '',
    query: cfg.query,
    syncStats,
    lastSummary
  };
}

function redirectToSettings(res, params = {}) {
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && String(v) !== '') qs.set(k, String(v));
  }
  const suffix = qs.toString() ? `?${qs.toString()}` : '';
  res.writeHead(302, {
    Location: `/#/settings${suffix}`,
    'Cache-Control': 'no-store'
  });
  res.end();
}

function pruneOAuthStates() {
  const now = Date.now();
  for (const [state, exp] of pendingOAuthStates.entries()) {
    if (exp <= now) pendingOAuthStates.delete(state);
  }
}

async function refreshGoogleAccessToken(tokenRow) {
  const cfg = getGoogleOAuthConfig();
  if (!cfg.clientId || !cfg.clientSecret) {
    throw new Error('Missing GOOGLE_CLIENT_ID or GOOGLE_CLIENT_SECRET in environment.');
  }
  if (!tokenRow || !tokenRow.refresh_token) {
    const err = new Error('No Google refresh token stored. Please reconnect Gmail.');
    err.statusCode = 401;
    err.needsAuth = true;
    throw err;
  }
  const body = new URLSearchParams({
    client_id: cfg.clientId,
    client_secret: cfg.clientSecret,
    refresh_token: tokenRow.refresh_token,
    grant_type: 'refresh_token'
  });
  const resp = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString()
  });
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok || !data.access_token) {
    const err = new Error(data.error_description || data.error || `Google token refresh failed (${resp.status}).`);
    err.statusCode = 401;
    err.needsAuth = true;
    throw err;
  }
  const expiryDate = Date.now() + Number(data.expires_in || 3600) * 1000;
  saveGoogleTokens({
    email: tokenRow.email,
    access_token: data.access_token,
    refresh_token: data.refresh_token || tokenRow.refresh_token,
    expiry_date: expiryDate,
    scope: data.scope || tokenRow.scope || '',
    token_type: data.token_type || tokenRow.token_type || 'Bearer'
  });
  return {
    ...tokenRow,
    access_token: data.access_token,
    refresh_token: data.refresh_token || tokenRow.refresh_token,
    expiry_date: expiryDate
  };
}

async function ensureFreshGoogleToken(tokenRow, forceRefresh = false) {
  const needsRefresh = forceRefresh || !tokenRow.access_token || !tokenRow.expiry_date || Date.now() >= tokenRow.expiry_date - 60_000;
  if (!needsRefresh) return tokenRow;
  return refreshGoogleAccessToken(tokenRow);
}

async function gmailApiGet(urlStr, accessToken) {
  const resp = await fetch(urlStr, {
    headers: { Authorization: `Bearer ${accessToken}` }
  });
  const data = await resp.json().catch(() => ({}));
  return { ok: resp.ok, status: resp.status, data };
}

function getEmailHeader(headers = [], name) {
  const target = name.toLowerCase();
  const h = headers.find(item => String(item.name || '').toLowerCase() === target);
  return h ? String(h.value || '').trim() : '';
}

function parseAddressHeader(headerValue = '') {
  const raw = String(headerValue || '').trim();
  const angleMatch = raw.match(/^(?:"?([^"<]*)"?\s*)?<([^>\s]+@[^>\s]+)>$/);
  if (angleMatch) {
    return {
      name: (angleMatch[1] || '').replace(/^["'\s]+|["'\s]+$/g, '').trim(),
      email: angleMatch[2].trim().toLowerCase()
    };
  }
  const emailMatch = raw.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  return {
    name: '',
    email: emailMatch ? emailMatch[0].toLowerCase() : ''
  };
}

function stripHtmlToText(html = '') {
  return String(html || '')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|tr|h[1-6])>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function extractGmailParts(payload, out = { plain: [], html: [], attachments: [] }) {
  if (!payload) return out;
  const mime = String(payload.mimeType || '').toLowerCase();
  const filename = payload.filename ? path.basename(String(payload.filename).trim()) : '';
  const body = payload.body || {};

  if (filename && (body.attachmentId || body.data)) {
    const ext = path.extname(filename).toLowerCase();
    out.attachments.push({
      filename,
      ext,
      mimeType: mime || MIME_TYPES[ext] || 'application/octet-stream',
      size: Number(body.size || 0),
      attachmentId: body.attachmentId || '',
      data: body.data || ''
    });
  } else if (body.data) {
    const decoded = Buffer.from(body.data, 'base64url').toString('utf8');
    if (mime === 'text/plain') out.plain.push(decoded);
    else if (mime === 'text/html') out.html.push(decoded);
  }

  if (Array.isArray(payload.parts)) {
    for (const part of payload.parts) {
      extractGmailParts(part, out);
    }
  }
  return out;
}

function looksLikeCandidateEmail(subject, bodyText, hasResumeAttachment) {
  if (hasResumeAttachment) return true;
  const combined = `${subject}\n${bodyText}`.toLowerCase();
  return /\b(resume|cv|curriculum vitae|application|applying|applied|internship|intern|business development|candidate|cover letter|portfolio|shortlist)\b/.test(combined);
}

function logActivity(candidateId, type, title, body = '', meta = {}, author = 'Hiring Team') {
  const id = 'act-' + crypto.randomUUID().slice(0, 8);
  db.prepare(`
    INSERT INTO activities (id, candidate_id, type, title, body, meta, author, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(id, candidateId, type, title, body, JSON.stringify(meta), author, new Date().toISOString());
}

function slugify(str) {
  return String(str || 'role')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60) || 'role-' + Date.now();
}

function saveUploadedFile(file) {
  if (!file || !file.buffer || !file.buffer.length) return null;
  if (file.buffer.length > MAX_UPLOAD_BYTES) {
    throw new Error('Resume file exceeds 8 MB limit.');
  }
  const ext = path.extname(file.originalName || '').toLowerCase();
  if (!ALLOWED_EXTS.has(ext)) {
    throw new Error('Unsupported file type. Upload PDF, DOCX, TXT, or MD.');
  }
  const safeName = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}${ext}`;
  fs.writeFileSync(path.join(UPLOADS_DIR, safeName), file.buffer);
  const extracted = extractTextFromResume(file.buffer, file.originalName);
  return {
    filename: safeName,
    originalName: file.originalName.slice(0, 140),
    mimeType: MIME_TYPES[ext] || file.mimeType || 'application/octet-stream',
    extractedText: extracted
  };
}

function rescoreAllForJob(jobId) {
  const jobRow = db.prepare('SELECT * FROM jobs WHERE id = ?').get(jobId);
  if (!jobRow) return 0;
  const job = hydrateJob(jobRow);
  const cands = db.prepare('SELECT * FROM candidates WHERE job_id = ?').all(jobId);
  const upd = db.prepare(`
    UPDATE candidates
    SET ats_score = ?, score_grade = ?, score_breakdown = ?, matched_keywords = ?, missing_keywords = ?, updated_at = ?
    WHERE id = ?
  `);
  const now = new Date().toISOString();
  for (const row of cands) {
    const c = hydrateCandidate(row);
    const s = scoreCandidate(c, job);
    upd.run(s.score, s.grade, JSON.stringify({ breakdown: s.breakdown }), JSON.stringify(s.matchedKeywords), JSON.stringify(s.missingKeywords), now, c.id);
  }
  return cands.length;
}

function buildAnalytics(jobIdFilter) {
  const params = [];
  let where = '';
  if (jobIdFilter && jobIdFilter !== 'all') {
    where = 'WHERE job_id = ?';
    params.push(jobIdFilter);
  }

  const cands = db.prepare(`SELECT * FROM candidates ${where}`).all(...params).map(hydrateCandidate);
  const total = cands.length;
  const stages = ['applied', 'screening', 'shortlisted', 'assignment', 'interview', 'hired', 'rejected'];
  const stageCounts = {};
  for (const s of stages) stageCounts[s] = 0;
  for (const c of cands) stageCounts[c.stage] = (stageCounts[c.stage] || 0) + 1;

  const activePipeline = total - (stageCounts.rejected || 0);
  const highMatch = cands.filter(c => c.ats_score >= 80).length;
  const avgScore = total ? Math.round(cands.reduce((a, b) => a + (b.ats_score || 0), 0) / total) : 0;
  const shortlistedOrBeyond = stageCounts.shortlisted + stageCounts.assignment + stageCounts.interview + stageCounts.hired;

  // Source breakdown + avg score per source
  const sourceMap = {};
  for (const c of cands) {
    const src = c.source || 'Other';
    if (!sourceMap[src]) sourceMap[src] = { source: src, count: 0, totalScore: 0, hired: 0, shortlisted: 0 };
    sourceMap[src].count++;
    sourceMap[src].totalScore += c.ats_score || 0;
    if (c.stage === 'hired') sourceMap[src].hired++;
    if (['shortlisted', 'assignment', 'interview', 'hired'].includes(c.stage)) sourceMap[src].shortlisted++;
  }
  const sources = Object.values(sourceMap)
    .map(s => ({ ...s, avgScore: s.count ? Math.round(s.totalScore / s.count) : 0 }))
    .sort((a, b) => b.count - a.count);

  // Score distribution buckets
  const buckets = [
    { label: '0–49', min: 0, max: 49, count: 0 },
    { label: '50–64', min: 50, max: 64, count: 0 },
    { label: '65–79', min: 65, max: 79, count: 0 },
    { label: '80–89', min: 80, max: 89, count: 0 },
    { label: '90–100', min: 90, max: 100, count: 0 }
  ];
  for (const c of cands) {
    const b = buckets.find(x => c.ats_score >= x.min && c.ats_score <= x.max);
    if (b) b.count++;
  }

  // Daily trend over last 14 days
  const trend = [];
  const today = new Date();
  for (let i = 13; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    trend.push({ date: key, label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), count: 0 });
  }
  const trendIdx = Object.fromEntries(trend.map((t, i) => [t.date, i]));
  for (const c of cands) {
    const key = String(c.applied_at || '').slice(0, 10);
    if (trendIdx[key] !== undefined) trend[trendIdx[key]].count++;
  }

  // Top matched & missing keywords across pool
  const kwMatch = {};
  const kwMiss = {};
  for (const c of cands) {
    for (const k of c.matched_keywords || []) kwMatch[k] = (kwMatch[k] || 0) + 1;
    for (const k of c.missing_keywords || []) kwMiss[k] = (kwMiss[k] || 0) + 1;
  }
  const topSkills = Object.entries(kwMatch).map(([skill, count]) => ({ skill, count, pct: total ? Math.round((count / total) * 100) : 0 })).sort((a, b) => b.count - a.count).slice(0, 12);
  const skillGaps = Object.entries(kwMiss).map(([skill, count]) => ({ skill, count, pct: total ? Math.round((count / total) * 100) : 0 })).sort((a, b) => b.count - a.count).slice(0, 10);

  // Average days in stage
  const nowMs = Date.now();
  const avgDaysInStage = activePipeline
    ? Number((cands.filter(c => c.stage !== 'rejected').reduce((sum, c) => sum + Math.max(0, (nowMs - new Date(c.stage_changed_at).getTime()) / 86400000), 0) / activePipeline).toFixed(1))
    : 0;

  const upcomingInterviews = db.prepare(`SELECT COUNT(*) as c FROM interviews WHERE status = 'scheduled' AND scheduled_at >= ?`).get(new Date().toISOString()).c;
  const pendingAssignments = db.prepare(`SELECT COUNT(*) as c FROM assignments WHERE status IN ('sent', 'submitted')`).get().c;

  // Funnel conversion
  const funnel = [
    { stage: 'applied', label: 'Applied', count: total },
    { stage: 'screening', label: 'Screened', count: total - stageCounts.applied },
    { stage: 'shortlisted', label: 'Shortlisted', count: shortlistedOrBeyond },
    { stage: 'assignment', label: 'Assignment', count: stageCounts.assignment + stageCounts.interview + stageCounts.hired },
    { stage: 'interview', label: 'Interview', count: stageCounts.interview + stageCounts.hired },
    { stage: 'hired', label: 'Hired', count: stageCounts.hired }
  ];

  const topCandidates = [...cands]
    .filter(c => c.stage !== 'rejected')
    .sort((a, b) => b.ats_score - a.ats_score)
    .slice(0, 5);

  return {
    total,
    activePipeline,
    highMatch,
    avgScore,
    avgDaysInStage,
    shortlistRate: total ? Math.round((shortlistedOrBeyond / total) * 100) : 0,
    hireRate: total ? Math.round((stageCounts.hired / total) * 100) : 0,
    upcomingInterviews,
    pendingAssignments,
    stageCounts,
    funnel,
    sources,
    buckets,
    trend,
    topSkills,
    skillGaps,
    topCandidates,
    demoCount: cands.filter(c => c.is_demo).length
  };
}

async function handleApi(req, res, url) {
  const method = req.method;
  const pathname = url.pathname;

  try {
    // Public Career Page CORS preflight & endpoints
    if (pathname.startsWith('/api/public/')) {
      const cors = getPublicCorsHeaders(req);
      if (method === 'OPTIONS') {
        res.writeHead(204, cors);
        return res.end();
      }

      if (pathname === '/api/public/jobs' && method === 'GET') {
        const rows = db.prepare("SELECT * FROM jobs WHERE status = 'active' ORDER BY created_at ASC").all().map(hydrateJob);
        const publicJobs = rows.map(j => ({
          id: j.id,
          title: j.title,
          department: j.department,
          location: j.location,
          work_mode: j.work_mode,
          duration: j.duration,
          employment_type: j.employment_type,
          stipend: j.stipend,
          summary: j.summary
        }));
        return sendJson(res, 200, { jobs: publicJobs }, cors);
      }

      if (pathname === '/api/public/apply' && method === 'POST') {
        const ctype = req.headers['content-type'] || '';
        let data = {};
        let fileMeta = null;

        try {
          if (ctype.includes('multipart/form-data')) {
            const buf = await readBodyBuffer(req);
            const { fields, files } = parseMultipart(buf, ctype);
            data = { ...fields };
            if (files[0]) {
              fileMeta = saveUploadedFile(files[0]);
              if (fileMeta.extractedText) {
                data.resume_text = fileMeta.extractedText;
              }
            }
          } else {
            data = await readJsonBody(req);
          }
        } catch (err) {
          return sendJson(res, 400, { error: err.message || 'Invalid upload payload.' }, cors);
        }

        if (!data.name || !String(data.name).trim()) {
          return sendJson(res, 400, { error: 'Full name is required.' }, cors);
        }
        if (!data.email || !String(data.email).includes('@')) {
          return sendJson(res, 400, { error: 'Valid email address is required.' }, cors);
        }
        if (!fileMeta && !String(data.cover_note || '').trim()) {
          return sendJson(res, 400, { error: 'Please upload your CV or share a brief summary.' }, cors);
        }

        const requestedJobId = String(data.job_id || '').trim();
        const jobRow =
          (requestedJobId && db.prepare("SELECT * FROM jobs WHERE id = ? AND status = 'active'").get(requestedJobId)) ||
          db.prepare("SELECT * FROM jobs WHERE status = 'active' ORDER BY created_at ASC LIMIT 1").get() ||
          db.prepare('SELECT * FROM jobs LIMIT 1').get();
        if (!jobRow) {
          return sendJson(res, 400, { error: 'No active job openings found.' }, cors);
        }
        const job = hydrateJob(jobRow);

        const tags = data.resume_text ? parseRawCandidateText(data.resume_text).tags : [];
        const id = 'cand-' + crypto.randomUUID().slice(0, 8);
        const now = new Date().toISOString();
        const appliedRoleNote = data.role_label ? `Applied role: ${String(data.role_label).trim()}\n` : '';
        const coverNote = (appliedRoleNote + String(data.cover_note || '').trim()).trim();

        const candidateObj = {
          name: String(data.name).trim().slice(0, 120),
          email: String(data.email).trim().toLowerCase().slice(0, 160),
          phone: String(data.phone || '').trim().slice(0, 40),
          linkedin_url: String(data.linkedin_url || '').trim().slice(0, 240),
          portfolio_url: '',
          location: String(data.location || '').trim().slice(0, 120),
          college: String(data.college || '').trim().slice(0, 160),
          degree: '',
          grad_year: '',
          current_status: String(data.current_status || 'Applicant').trim().slice(0, 60),
          experience_level: String(data.experience_level || '').trim().slice(0, 60),
          source: 'Website Career Page',
          stage: 'applied',
          tags,
          cover_note: coverNote,
          screening_answers: {},
          resume_filename: fileMeta ? fileMeta.filename : '',
          resume_original_name: fileMeta ? fileMeta.originalName : '',
          resume_mime: fileMeta ? fileMeta.mimeType : '',
          resume_text: String(data.resume_text || '').trim()
        };

        const scored = scoreCandidate(candidateObj, job);

        db.prepare(`
          INSERT INTO candidates (
            id, job_id, name, email, phone, linkedin_url, portfolio_url, location, college, degree, grad_year,
            current_status, experience_level, source, stage, ats_score, score_grade, score_breakdown,
            matched_keywords, missing_keywords, tags, cover_note, screening_answers,
            resume_filename, resume_original_name, resume_mime, resume_text,
            starred, rating, recommendation, scorecard, rejected_reason, is_demo,
            applied_at, stage_changed_at, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
          id, job.id, candidateObj.name, candidateObj.email, candidateObj.phone, candidateObj.linkedin_url,
          candidateObj.portfolio_url, candidateObj.location, candidateObj.college, candidateObj.degree, candidateObj.grad_year,
          candidateObj.current_status, candidateObj.experience_level, candidateObj.source, candidateObj.stage,
          scored.score, scored.grade, JSON.stringify({ breakdown: scored.breakdown }),
          JSON.stringify(scored.matchedKeywords), JSON.stringify(scored.missingKeywords),
          JSON.stringify(candidateObj.tags), candidateObj.cover_note, JSON.stringify(candidateObj.screening_answers),
          candidateObj.resume_filename, candidateObj.resume_original_name, candidateObj.resume_mime, candidateObj.resume_text,
          0, 0, '', '{}', '', 0, now, now, now
        );

        logActivity(
          id, 'created', 'CV received from website',
          `Submitted via Website Career Page for ${job.title}. Auto-scored ${scored.score}% (${scored.grade}).`,
          { source: 'Website Career Page', score: scored.score },
          'Website Career Page'
        );

        return sendJson(res, 201, {
          ok: true,
          refId: id,
          name: candidateObj.name,
          jobTitle: job.title
        }, cors);
      }

      return sendJson(res, 404, { error: 'Not found' }, cors);
    }

    // Health
    if (pathname === '/api/health' && method === 'GET') {
      return sendJson(res, 200, { ok: true, service: 'NexoraVC ATS', time: new Date().toISOString() });
    }

    // Bootstrap (single fast request for initial app load)
    if (pathname === '/api/bootstrap' && method === 'GET') {
      const settings = getAllSettings();
      const jobs = db.prepare('SELECT * FROM jobs ORDER BY created_at ASC').all().map(hydrateJob);
      const candidates = db.prepare('SELECT * FROM candidates ORDER BY ats_score DESC, applied_at DESC').all().map(hydrateCandidate);
      const interviews = db.prepare(`
        SELECT i.*, c.name as candidate_name, c.email as candidate_email, c.ats_score as candidate_score, c.stage as candidate_stage, j.title as job_title
        FROM interviews i
        JOIN candidates c ON c.id = i.candidate_id
        JOIN jobs j ON j.id = i.job_id
        ORDER BY i.scheduled_at ASC
      `).all();
      const assignments = db.prepare(`
        SELECT a.*, c.name as candidate_name, c.email as candidate_email, c.ats_score as candidate_score, j.title as job_title
        FROM assignments a
        JOIN candidates c ON c.id = a.candidate_id
        JOIN jobs j ON j.id = a.job_id
        ORDER BY a.due_at ASC
      `).all();
      const templates = db.prepare('SELECT * FROM email_templates ORDER BY name ASC').all();
      const analytics = buildAnalytics('all');
      const gmailStatus = buildGmailStatus();
      return sendJson(res, 200, { settings, jobs, candidates, interviews, assignments, templates, analytics, gmailStatus });
    }

    // Settings
    if (pathname === '/api/settings' && method === 'GET') {
      return sendJson(res, 200, getAllSettings());
    }
    if (pathname === '/api/settings' && method === 'PUT') {
      const body = await readJsonBody(req);
      for (const [k, v] of Object.entries(body)) {
        if (typeof k === 'string' && k.length < 64) setSetting(k, v ?? '');
      }
      return sendJson(res, 200, getAllSettings());
    }

    // Clear demo data
    if (pathname === '/api/admin/clear-demo' && method === 'POST') {
      const del = db.prepare('DELETE FROM candidates WHERE is_demo = 1').run();
      setSetting('demo_mode', 'false');
      return sendJson(res, 200, { ok: true, deleted: del.changes });
    }

    // Export JSON backup
    if (pathname === '/api/admin/export' && method === 'GET') {
      const backup = {
        exported_at: new Date().toISOString(),
        settings: getAllSettings(),
        jobs: db.prepare('SELECT * FROM jobs').all().map(hydrateJob),
        candidates: db.prepare('SELECT * FROM candidates').all().map(hydrateCandidate),
        interviews: db.prepare('SELECT * FROM interviews').all(),
        assignments: db.prepare('SELECT * FROM assignments').all(),
        activities: db.prepare('SELECT * FROM activities').all(),
        email_templates: db.prepare('SELECT * FROM email_templates').all()
      };
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Disposition': `attachment; filename="nexoravc-ats-backup-${new Date().toISOString().slice(0, 10)}.json"`
      });
      return res.end(JSON.stringify(backup, null, 2));
    }

    // Analytics
    if (pathname === '/api/analytics' && method === 'GET') {
      const jobId = url.searchParams.get('job_id') || 'all';
      return sendJson(res, 200, buildAnalytics(jobId));
    }

    // Public jobs list
    if (pathname === '/api/public/jobs' && method === 'GET') {
      const jobs = db.prepare(`SELECT * FROM jobs WHERE status = 'active' ORDER BY created_at ASC`).all().map(hydrateJob);
      return sendJson(res, 200, {
        company_name: getAllSettings().company_name || 'NexoraVC',
        hiring_email: getAllSettings().hiring_email || 'nexoravc@gmail.com',
        jobs
      });
    }

    // Jobs CRUD
    if (pathname === '/api/jobs' && method === 'GET') {
      const jobs = db.prepare('SELECT * FROM jobs ORDER BY created_at ASC').all().map(hydrateJob);
      return sendJson(res, 200, jobs);
    }
    if (pathname === '/api/jobs' && method === 'POST') {
      const body = await readJsonBody(req);
      if (!body.title || !String(body.title).trim()) {
        return sendError(res, 400, 'Job title is required.');
      }
      const id = 'job-' + crypto.randomUUID().slice(0, 8);
      const now = new Date().toISOString();
      const baseSlug = slugify(body.slug || body.title);
      const slug = db.prepare('SELECT id FROM jobs WHERE slug = ?').get(baseSlug) ? `${baseSlug}-${crypto.randomUUID().slice(0, 4)}` : baseSlug;
      db.prepare(`
        INSERT INTO jobs (id, slug, title, department, location, work_mode, duration, employment_type, stipend, email_subject, status, target_hires, summary, responsibilities, requirements, perks, hashtags, screening_questions, scoring_rubric, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        id, slug, body.title.trim(),
        body.department || 'Business Development',
        body.location || 'Remote (Work from Home)',
        body.work_mode || 'Remote (Work from Home)',
        body.duration || '1 month initially, with the possibility of extension',
        body.employment_type || 'Internship',
        body.stipend || 'Performance-based + Certificate + LOR',
        body.email_subject || body.title.trim(),
        body.status || 'active',
        Number(body.target_hires) || 2,
        body.summary || '',
        JSON.stringify(Array.isArray(body.responsibilities) ? body.responsibilities : []),
        JSON.stringify(Array.isArray(body.requirements) ? body.requirements : []),
        JSON.stringify(Array.isArray(body.perks) ? body.perks : []),
        body.hashtags || '#Hiring #Internship #WorkFromHome #NexoraVC',
        JSON.stringify(Array.isArray(body.screening_questions) ? body.screening_questions : []),
        JSON.stringify(body.scoring_rubric && body.scoring_rubric.categories ? body.scoring_rubric : DEFAULT_BD_RUBRIC),
        now, now
      );
      return sendJson(res, 201, hydrateJob(db.prepare('SELECT * FROM jobs WHERE id = ?').get(id)));
    }

    const jobMatch = pathname.match(/^\/api\/jobs\/([^/]+)$/);
    if (jobMatch) {
      const jobId = jobMatch[1];
      if (method === 'GET') {
        const row = db.prepare('SELECT * FROM jobs WHERE id = ? OR slug = ?').get(jobId, jobId);
        return row ? sendJson(res, 200, hydrateJob(row)) : sendError(res, 404, 'Job not found.');
      }
      if (method === 'PUT') {
        const existing = db.prepare('SELECT * FROM jobs WHERE id = ?').get(jobId);
        if (!existing) return sendError(res, 404, 'Job not found.');
        const body = await readJsonBody(req);
        const now = new Date().toISOString();
        db.prepare(`
          UPDATE jobs SET
            title = ?, department = ?, location = ?, work_mode = ?, duration = ?, employment_type = ?,
            stipend = ?, email_subject = ?, status = ?, target_hires = ?, summary = ?,
            responsibilities = ?, requirements = ?, perks = ?, hashtags = ?,
            screening_questions = ?, scoring_rubric = ?, updated_at = ?
          WHERE id = ?
        `).run(
          body.title ?? existing.title,
          body.department ?? existing.department,
          body.location ?? existing.location,
          body.work_mode ?? existing.work_mode,
          body.duration ?? existing.duration,
          body.employment_type ?? existing.employment_type,
          body.stipend ?? existing.stipend,
          body.email_subject ?? existing.email_subject,
          body.status ?? existing.status,
          body.target_hires !== undefined ? Number(body.target_hires) : existing.target_hires,
          body.summary ?? existing.summary,
          body.responsibilities !== undefined ? JSON.stringify(body.responsibilities) : existing.responsibilities,
          body.requirements !== undefined ? JSON.stringify(body.requirements) : existing.requirements,
          body.perks !== undefined ? JSON.stringify(body.perks) : existing.perks,
          body.hashtags ?? existing.hashtags,
          body.screening_questions !== undefined ? JSON.stringify(body.screening_questions) : existing.screening_questions,
          body.scoring_rubric !== undefined ? JSON.stringify(body.scoring_rubric) : existing.scoring_rubric,
          now, jobId
        );
        if (body.scoring_rubric !== undefined) rescoreAllForJob(jobId);
        return sendJson(res, 200, hydrateJob(db.prepare('SELECT * FROM jobs WHERE id = ?').get(jobId)));
      }
      if (method === 'DELETE') {
        const del = db.prepare('DELETE FROM jobs WHERE id = ?').run(jobId);
        return del.changes ? sendJson(res, 200, { ok: true }) : sendError(res, 404, 'Job not found.');
      }
    }

    const jobRescoreMatch = pathname.match(/^\/api\/jobs\/([^/]+)\/rescore$/);
    if (jobRescoreMatch && method === 'POST') {
      const count = rescoreAllForJob(jobRescoreMatch[1]);
      return sendJson(res, 200, { ok: true, rescored: count });
    }

    // Parse raw email/CV text endpoint
    if (pathname === '/api/parse-cv' && method === 'POST') {
      const ctype = req.headers['content-type'] || '';
      if (ctype.includes('multipart/form-data')) {
        const buf = await readBodyBuffer(req);
        const { fields, files } = parseMultipart(buf, ctype);
        let text = fields.text || '';
        let fileInfo = null;
        if (files[0]) {
          const saved = saveUploadedFile(files[0]);
          fileInfo = { filename: saved.filename, originalName: saved.originalName, mimeType: saved.mimeType };
          text = saved.extractedText || text;
        }
        const parsed = parseRawCandidateText(text);
        const jobId = fields.job_id || BD_JOB_ID;
        const job = hydrateJob(db.prepare('SELECT * FROM jobs WHERE id = ?').get(jobId));
        const scored = scoreCandidate(parsed, job);
        return sendJson(res, 200, { parsed, score: scored, file: fileInfo });
      } else {
        const body = await readJsonBody(req);
        const parsed = parseRawCandidateText(body.text || '');
        const jobId = body.job_id || BD_JOB_ID;
        const job = hydrateJob(db.prepare('SELECT * FROM jobs WHERE id = ?').get(jobId));
        const scored = scoreCandidate(parsed, job);
        return sendJson(res, 200, { parsed, score: scored });
      }
    }

    // Create candidate (JSON or Multipart — also serves public portal!)
    if (pathname === '/api/candidates' && method === 'POST') {
      const ctype = req.headers['content-type'] || '';
      let data = {};
      let fileMeta = null;

      if (ctype.includes('multipart/form-data')) {
        const buf = await readBodyBuffer(req);
        const { fields, files } = parseMultipart(buf, ctype);
        data = { ...fields };
        if (typeof data.tags === 'string') {
          data.tags = safeJsonParse(data.tags, data.tags.split(',').map(s => s.trim()).filter(Boolean));
        }
        if (typeof data.screening_answers === 'string') {
          data.screening_answers = safeJsonParse(data.screening_answers, {});
        }
        if (files[0]) {
          fileMeta = saveUploadedFile(files[0]);
          if (fileMeta.extractedText && (!data.resume_text || data.resume_text.length < 30)) {
            data.resume_text = fileMeta.extractedText;
          }
        }
      } else {
        data = await readJsonBody(req);
      }

      if (!data.name || !String(data.name).trim()) return sendError(res, 400, 'Candidate name is required.');
      if (!data.email || !String(data.email).includes('@')) return sendError(res, 400, 'Valid candidate email is required.');

      const jobId = data.job_id || BD_JOB_ID;
      const jobRow = db.prepare('SELECT * FROM jobs WHERE id = ?').get(jobId) || db.prepare('SELECT * FROM jobs LIMIT 1').get();
      if (!jobRow) return sendError(res, 400, 'No active job found.');
      const job = hydrateJob(jobRow);

      // Auto-parse tags if none provided
      let tags = Array.isArray(data.tags) ? data.tags : [];
      if (!tags.length && data.resume_text) {
        tags = parseRawCandidateText(data.resume_text).tags;
      }

      const id = 'cand-' + crypto.randomUUID().slice(0, 8);
      const now = new Date().toISOString();
      const candidateObj = {
        name: String(data.name).trim(),
        email: String(data.email).trim().toLowerCase(),
        phone: String(data.phone || '').trim(),
        linkedin_url: String(data.linkedin_url || '').trim(),
        portfolio_url: String(data.portfolio_url || '').trim(),
        location: String(data.location || '').trim(),
        college: String(data.college || '').trim(),
        degree: String(data.degree || '').trim(),
        grad_year: String(data.grad_year || '').trim(),
        current_status: String(data.current_status || 'Student').trim(),
        experience_level: String(data.experience_level || data.current_status || 'Student').trim(),
        source: String(data.source || 'Career Portal').trim(),
        stage: String(data.stage || 'applied').trim(),
        tags,
        cover_note: String(data.cover_note || '').trim(),
        screening_answers: typeof data.screening_answers === 'object' && data.screening_answers ? data.screening_answers : {},
        resume_filename: fileMeta ? fileMeta.filename : String(data.resume_filename || ''),
        resume_original_name: fileMeta ? fileMeta.originalName : String(data.resume_original_name || ''),
        resume_mime: fileMeta ? fileMeta.mimeType : String(data.resume_mime || ''),
        resume_text: String(data.resume_text || '').trim()
      };

      const scored = scoreCandidate(candidateObj, job);

      db.prepare(`
        INSERT INTO candidates (
          id, job_id, name, email, phone, linkedin_url, portfolio_url, location, college, degree, grad_year,
          current_status, experience_level, source, stage, ats_score, score_grade, score_breakdown,
          matched_keywords, missing_keywords, tags, cover_note, screening_answers,
          resume_filename, resume_original_name, resume_mime, resume_text,
          starred, rating, recommendation, scorecard, rejected_reason, is_demo,
          applied_at, stage_changed_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        id, job.id, candidateObj.name, candidateObj.email, candidateObj.phone, candidateObj.linkedin_url,
        candidateObj.portfolio_url, candidateObj.location, candidateObj.college, candidateObj.degree, candidateObj.grad_year,
        candidateObj.current_status, candidateObj.experience_level, candidateObj.source, candidateObj.stage,
        scored.score, scored.grade, JSON.stringify({ breakdown: scored.breakdown }),
        JSON.stringify(scored.matchedKeywords), JSON.stringify(scored.missingKeywords),
        JSON.stringify(candidateObj.tags), candidateObj.cover_note, JSON.stringify(candidateObj.screening_answers),
        candidateObj.resume_filename, candidateObj.resume_original_name, candidateObj.resume_mime, candidateObj.resume_text,
        0, 0, '', '{}', '', 0, now, now, now
      );

      logActivity(
        id, 'created', 'Application received',
        `Added via ${candidateObj.source} for ${job.title}. Auto-scored ${scored.score}% (${scored.grade}).`,
        { source: candidateObj.source, score: scored.score },
        candidateObj.source === 'Career Portal' ? 'Public Portal' : 'Hiring Team'
      );

      const created = hydrateCandidate(db.prepare('SELECT * FROM candidates WHERE id = ?').get(id));
      return sendJson(res, 201, created);
    }

    // List candidates
    if (pathname === '/api/candidates' && method === 'GET') {
      const candidates = db.prepare('SELECT * FROM candidates ORDER BY ats_score DESC, applied_at DESC').all().map(hydrateCandidate);
      return sendJson(res, 200, candidates);
    }

    // Export candidates Excel (.xlsx) with the 9 requested columns (rule-based offline extraction)
    if (pathname === '/api/candidates/export-xlsx' && (method === 'GET' || method === 'POST')) {
      const opts = method === 'POST' ? await readJsonBody(req).catch(() => ({})) : {
        job_id: url.searchParams.get('job_id') || 'all',
        stage: url.searchParams.get('stage') || 'all',
        source: url.searchParams.get('source') || 'all',
        search: url.searchParams.get('search') || '',
        ids: (url.searchParams.get('ids') || '').split(',').map(s => s.trim()).filter(Boolean)
      };

      const jobMap = new Map(
        db.prepare('SELECT id, title FROM jobs').all().map(j => [j.id, j.title])
      );
      let rows = db.prepare('SELECT * FROM candidates ORDER BY ats_score DESC, applied_at DESC').all().map(hydrateCandidate);

      const idSet = Array.isArray(opts.ids) && opts.ids.length ? new Set(opts.ids) : null;
      const jobFilter = opts.job_id && opts.job_id !== 'all' ? String(opts.job_id) : '';
      const stageFilter = opts.stage && opts.stage !== 'all' ? String(opts.stage) : '';
      const sourceFilter = opts.source && opts.source !== 'all' ? String(opts.source) : '';
      const searchQ = String(opts.search || '').trim().toLowerCase();

      rows = rows.filter(c => {
        if (idSet && !idSet.has(c.id)) return false;
        if (jobFilter && c.job_id !== jobFilter) return false;
        if (stageFilter && c.stage !== stageFilter) return false;
        if (sourceFilter && c.source !== sourceFilter) return false;
        if (searchQ) {
          const hay = `${c.name} ${c.email} ${c.college} ${c.degree} ${c.location} ${(c.tags || []).join(' ')} ${c.resume_text || ''}`.toLowerCase();
          if (!hay.includes(searchQ)) return false;
        }
        return true;
      });

      const headers = [
        'Name',
        'Education',
        'College Name',
        'Passing Year',
        'Gmail ID',
        'Total Year of Experience',
        'Contact No',
        'LinkedIn ID',
        'Role'
      ];
      const excelRows = rows.map(c => extractCandidateExportRow(c, jobMap.get(c.job_id) || ''));
      const buffer = buildXlsxBuffer({
        sheetName: 'Candidates',
        headers,
        rows: excelRows,
        widths: [24, 24, 34, 14, 30, 24, 18, 36, 28],
        numericCols: new Set([3, 5]) // Passing Year & Total Year of Experience
      });
      const filename = `nexoravc-candidates-${new Date().toISOString().slice(0, 10)}.xlsx`;
      res.writeHead(200, {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Content-Length': buffer.length,
        'Cache-Control': 'no-store'
      });
      return res.end(buffer);
    }

    // Bulk candidate actions
    if (pathname === '/api/candidates/bulk' && method === 'POST') {
      const body = await readJsonBody(req);
      const ids = Array.isArray(body.ids) ? body.ids : [];
      const action = body.action;
      if (!ids.length) return sendError(res, 400, 'No candidates selected.');
      const now = new Date().toISOString();

      if (action === 'move' && body.stage) {
        const stmt = db.prepare('UPDATE candidates SET stage = ?, stage_changed_at = ?, updated_at = ? WHERE id = ?');
        for (const id of ids) {
          stmt.run(body.stage, now, now, id);
          logActivity(id, 'stage_change', `Moved to ${body.stage}`, 'Bulk pipeline action', { to: body.stage });
        }
        return sendJson(res, 200, { ok: true, count: ids.length });
      }
      if (action === 'star') {
        const stmt = db.prepare('UPDATE candidates SET starred = ?, updated_at = ? WHERE id = ?');
        for (const id of ids) stmt.run(body.value ? 1 : 0, now, id);
        return sendJson(res, 200, { ok: true, count: ids.length });
      }
      if (action === 'delete') {
        const stmt = db.prepare('DELETE FROM candidates WHERE id = ?');
        for (const id of ids) stmt.run(id);
        return sendJson(res, 200, { ok: true, count: ids.length });
      }
      return sendError(res, 400, 'Unknown bulk action.');
    }

    // Bulk CSV import
    if (pathname === '/api/candidates/import-batch' && method === 'POST') {
      const body = await readJsonBody(req);
      const rows = Array.isArray(body.candidates) ? body.candidates : [];
      const jobId = body.job_id || BD_JOB_ID;
      const job = hydrateJob(db.prepare('SELECT * FROM jobs WHERE id = ?').get(jobId));
      if (!job) return sendError(res, 400, 'Job not found.');
      const now = new Date().toISOString();
      const created = [];

      const ins = db.prepare(`
        INSERT INTO candidates (
          id, job_id, name, email, phone, linkedin_url, portfolio_url, location, college, degree, grad_year,
          current_status, experience_level, source, stage, ats_score, score_grade, score_breakdown,
          matched_keywords, missing_keywords, tags, cover_note, screening_answers,
          resume_filename, resume_original_name, resume_mime, resume_text,
          starred, rating, recommendation, scorecard, rejected_reason, is_demo,
          applied_at, stage_changed_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);

      for (const r of rows) {
        if (!r.name || !r.email) continue;
        const id = 'cand-' + crypto.randomUUID().slice(0, 8);
        const tags = Array.isArray(r.tags) ? r.tags : String(r.tags || '').split(',').map(s => s.trim()).filter(Boolean);
        const obj = {
          name: String(r.name).trim(),
          email: String(r.email).trim().toLowerCase(),
          phone: String(r.phone || '').trim(),
          linkedin_url: String(r.linkedin_url || '').trim(),
          location: String(r.location || '').trim(),
          college: String(r.college || '').trim(),
          degree: String(r.degree || '').trim(),
          grad_year: String(r.grad_year || '').trim(),
          current_status: String(r.current_status || 'Student').trim(),
          source: String(r.source || 'CSV Import').trim(),
          tags,
          cover_note: String(r.cover_note || '').trim(),
          resume_text: String(r.resume_text || '').trim()
        };
        const scored = scoreCandidate(obj, job);
        ins.run(
          id, job.id, obj.name, obj.email, obj.phone, obj.linkedin_url, '', obj.location,
          obj.college, obj.degree, obj.grad_year, obj.current_status, obj.current_status,
          obj.source, 'applied', scored.score, scored.grade, JSON.stringify({ breakdown: scored.breakdown }),
          JSON.stringify(scored.matchedKeywords), JSON.stringify(scored.missingKeywords),
          JSON.stringify(tags), obj.cover_note, '{}', '', '', '', obj.resume_text,
          0, 0, '', '{}', '', 0, now, now, now
        );
        logActivity(id, 'created', 'Imported via CSV', `Auto-scored ${scored.score}% (${scored.grade}).`, { score: scored.score });
        created.push(id);
      }
      return sendJson(res, 201, { ok: true, count: created.length, ids: created });
    }

    // Candidate detail, update, delete
    const candMatch = pathname.match(/^\/api\/candidates\/([^/]+)$/);
    if (candMatch) {
      const id = candMatch[1];
      if (method === 'GET') {
        const row = db.prepare('SELECT * FROM candidates WHERE id = ?').get(id);
        if (!row) return sendError(res, 404, 'Candidate not found.');
        const candidate = hydrateCandidate(row);
        const activities = db.prepare('SELECT * FROM activities WHERE candidate_id = ? ORDER BY created_at DESC').all(id)
          .map(a => ({ ...a, meta: safeJsonParse(a.meta, {}) }));
        const interviews = db.prepare('SELECT * FROM interviews WHERE candidate_id = ? ORDER BY scheduled_at ASC').all(id);
        const assignments = db.prepare('SELECT * FROM assignments WHERE candidate_id = ? ORDER BY created_at DESC').all(id);
        return sendJson(res, 200, { candidate, activities, interviews, assignments });
      }
      if (method === 'PATCH' || method === 'PUT') {
        const existing = db.prepare('SELECT * FROM candidates WHERE id = ?').get(id);
        if (!existing) return sendError(res, 404, 'Candidate not found.');
        const body = await readJsonBody(req);
        const now = new Date().toISOString();

        const nextStage = body.stage ?? existing.stage;
        const stageChanged = body.stage !== undefined && body.stage !== existing.stage;
        const nextTags = body.tags !== undefined ? body.tags : safeJsonParse(existing.tags, []);
        const nextScorecard = body.scorecard !== undefined ? body.scorecard : safeJsonParse(existing.scorecard, {});
        const nextResumeText = body.resume_text !== undefined ? body.resume_text : existing.resume_text;

        const merged = {
          ...hydrateCandidate(existing),
          ...body,
          tags: nextTags,
          scorecard: nextScorecard,
          resume_text: nextResumeText
        };

        let scoreFields = {
          ats_score: existing.ats_score,
          score_grade: existing.score_grade,
          score_breakdown: existing.score_breakdown,
          matched_keywords: existing.matched_keywords,
          missing_keywords: existing.missing_keywords
        };

        if (body.resume_text !== undefined || body.tags !== undefined || body.cover_note !== undefined || body.rescore) {
          const job = hydrateJob(db.prepare('SELECT * FROM jobs WHERE id = ?').get(existing.job_id));
          const s = scoreCandidate(merged, job);
          scoreFields = {
            ats_score: s.score,
            score_grade: s.grade,
            score_breakdown: JSON.stringify({ breakdown: s.breakdown }),
            matched_keywords: JSON.stringify(s.matchedKeywords),
            missing_keywords: JSON.stringify(s.missingKeywords)
          };
        }

        // Compute average star rating if scorecard updated
        let nextRating = body.rating !== undefined ? Number(body.rating) : existing.rating;
        if (body.scorecard && body.rating === undefined) {
          const vals = Object.values(nextScorecard).map(Number).filter(v => v >= 1 && v <= 5);
          if (vals.length) nextRating = Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
        }

        db.prepare(`
          UPDATE candidates SET
            name = ?, email = ?, phone = ?, linkedin_url = ?, portfolio_url = ?, location = ?,
            college = ?, degree = ?, grad_year = ?, current_status = ?, source = ?, stage = ?,
            tags = ?, cover_note = ?, resume_text = ?, starred = ?, rating = ?, recommendation = ?,
            scorecard = ?, rejected_reason = ?,
            ats_score = ?, score_grade = ?, score_breakdown = ?, matched_keywords = ?, missing_keywords = ?,
            stage_changed_at = ?, updated_at = ?
          WHERE id = ?
        `).run(
          merged.name, merged.email, merged.phone || '', merged.linkedin_url || '', merged.portfolio_url || '',
          merged.location || '', merged.college || '', merged.degree || '', merged.grad_year || '',
          merged.current_status || 'Student', merged.source || 'Email', nextStage,
          JSON.stringify(nextTags), merged.cover_note || '', nextResumeText || '',
          body.starred !== undefined ? (body.starred ? 1 : 0) : existing.starred,
          nextRating, merged.recommendation || '', JSON.stringify(nextScorecard),
          merged.rejected_reason || '',
          scoreFields.ats_score, scoreFields.score_grade, scoreFields.score_breakdown,
          scoreFields.matched_keywords, scoreFields.missing_keywords,
          stageChanged ? now : existing.stage_changed_at, now, id
        );

        if (stageChanged) {
          logActivity(id, 'stage_change', `Moved from ${existing.stage} to ${nextStage}`, body.stage_note || '', { from: existing.stage, to: nextStage });
        }
        if (body.scorecard) {
          logActivity(id, 'score_update', 'Scorecard updated', `Average rating: ${nextRating}/5 · Recommendation: ${merged.recommendation || 'Pending'}`);
        }

        return sendJson(res, 200, hydrateCandidate(db.prepare('SELECT * FROM candidates WHERE id = ?').get(id)));
      }
      if (method === 'DELETE') {
        const existing = db.prepare('SELECT resume_filename FROM candidates WHERE id = ?').get(id);
        if (existing && existing.resume_filename) {
          const fp = path.join(UPLOADS_DIR, path.basename(existing.resume_filename));
          if (fs.existsSync(fp)) fs.unlinkSync(fp);
        }
        const del = db.prepare('DELETE FROM candidates WHERE id = ?').run(id);
        return del.changes ? sendJson(res, 200, { ok: true }) : sendError(res, 404, 'Candidate not found.');
      }
    }

    // Upload replacement CV for existing candidate
    const cvUploadMatch = pathname.match(/^\/api\/candidates\/([^/]+)\/resume$/);
    if (cvUploadMatch && method === 'POST') {
      const id = cvUploadMatch[1];
      const existing = db.prepare('SELECT * FROM candidates WHERE id = ?').get(id);
      if (!existing) return sendError(res, 404, 'Candidate not found.');
      const buf = await readBodyBuffer(req);
      const { files } = parseMultipart(buf, req.headers['content-type'] || '');
      if (!files[0]) return sendError(res, 400, 'No resume file provided.');
      const saved = saveUploadedFile(files[0]);
      const nextText = saved.extractedText || existing.resume_text || '';
      const job = hydrateJob(db.prepare('SELECT * FROM jobs WHERE id = ?').get(existing.job_id));
      const scored = scoreCandidate({ ...hydrateCandidate(existing), resume_text: nextText }, job);
      const now = new Date().toISOString();
      db.prepare(`
        UPDATE candidates SET resume_filename = ?, resume_original_name = ?, resume_mime = ?, resume_text = ?,
          ats_score = ?, score_grade = ?, score_breakdown = ?, matched_keywords = ?, missing_keywords = ?, updated_at = ?
        WHERE id = ?
      `).run(
        saved.filename, saved.originalName, saved.mimeType, nextText,
        scored.score, scored.grade, JSON.stringify({ breakdown: scored.breakdown }),
        JSON.stringify(scored.matchedKeywords), JSON.stringify(scored.missingKeywords), now, id
      );
      logActivity(id, 'note', 'Resume uploaded', `Attached ${saved.originalName}. Re-scored to ${scored.score}%.`);
      return sendJson(res, 200, hydrateCandidate(db.prepare('SELECT * FROM candidates WHERE id = ?').get(id)));
    }

    // Candidate activities / notes / logged emails
    const actMatch = pathname.match(/^\/api\/candidates\/([^/]+)\/activities$/);
    if (actMatch && method === 'POST') {
      const id = actMatch[1];
      const body = await readJsonBody(req);
      if (!body.title && !body.body) return sendError(res, 400, 'Note or activity content required.');
      logActivity(id, body.type || 'note', body.title || 'Recruiter Note', body.body || '', body.meta || {}, body.author || 'Hiring Team');
      const activities = db.prepare('SELECT * FROM activities WHERE candidate_id = ? ORDER BY created_at DESC').all(id)
        .map(a => ({ ...a, meta: safeJsonParse(a.meta, {}) }));
      return sendJson(res, 201, activities);
    }

    // Safe resume download / inline preview
    const fileMatch = pathname.match(/^\/api\/files\/([^/]+)$/);
    if (fileMatch && method === 'GET') {
      const safeName = path.basename(decodeURIComponent(fileMatch[1]));
      const fullPath = path.join(UPLOADS_DIR, safeName);
      if (!fullPath.startsWith(UPLOADS_DIR) || !fs.existsSync(fullPath)) {
        return sendError(res, 404, 'File not found.');
      }
      const ext = path.extname(safeName).toLowerCase();
      const mime = MIME_TYPES[ext] || 'application/octet-stream';
      const download = url.searchParams.get('download') === '1';
      res.writeHead(200, {
        'Content-Type': mime,
        'Content-Disposition': `${download ? 'attachment' : 'inline'}; filename="${safeName}"`,
        'X-Content-Type-Options': 'nosniff'
      });
      return fs.createReadStream(fullPath).pipe(res);
    }

    // Interviews CRUD
    if (pathname === '/api/interviews' && method === 'GET') {
      const rows = db.prepare(`
        SELECT i.*, c.name as candidate_name, c.email as candidate_email, c.ats_score as candidate_score, c.stage as candidate_stage, j.title as job_title
        FROM interviews i
        JOIN candidates c ON c.id = i.candidate_id
        JOIN jobs j ON j.id = i.job_id
        ORDER BY i.scheduled_at ASC
      `).all();
      return sendJson(res, 200, rows);
    }
    if (pathname === '/api/interviews' && method === 'POST') {
      const body = await readJsonBody(req);
      const cand = db.prepare('SELECT * FROM candidates WHERE id = ?').get(body.candidate_id);
      if (!cand) return sendError(res, 404, 'Candidate not found.');
      const id = 'int-' + crypto.randomUUID().slice(0, 8);
      const now = new Date().toISOString();
      db.prepare(`
        INSERT INTO interviews (id, candidate_id, job_id, title, scheduled_at, duration_mins, mode, meeting_link, interviewer, status, notes, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        id, cand.id, cand.job_id,
        body.title || 'Interview — Business Development Intern',
        body.scheduled_at || now,
        Number(body.duration_mins) || 30,
        body.mode || 'Google Meet',
        body.meeting_link || '',
        body.interviewer || 'Hiring Team — NexoraVC',
        body.status || 'scheduled',
        body.notes || '',
        now
      );
      logActivity(cand.id, 'interview', 'Interview scheduled', `${body.title || 'Interview'} on ${new Date(body.scheduled_at || now).toLocaleString()} (${body.mode || 'Google Meet'}).`);
      if (['applied', 'screening', 'shortlisted'].includes(cand.stage) && body.move_stage !== false) {
        db.prepare(`UPDATE candidates SET stage = 'interview', stage_changed_at = ?, updated_at = ? WHERE id = ?`).run(now, now, cand.id);
      }
      const created = db.prepare(`
        SELECT i.*, c.name as candidate_name, c.email as candidate_email, c.ats_score as candidate_score, c.stage as candidate_stage, j.title as job_title
        FROM interviews i JOIN candidates c ON c.id = i.candidate_id JOIN jobs j ON j.id = i.job_id
        WHERE i.id = ?
      `).get(id);
      return sendJson(res, 201, created);
    }
    const intMatch = pathname.match(/^\/api\/interviews\/([^/]+)$/);
    if (intMatch) {
      const id = intMatch[1];
      if (method === 'PATCH') {
        const ex = db.prepare('SELECT * FROM interviews WHERE id = ?').get(id);
        if (!ex) return sendError(res, 404, 'Interview not found.');
        const body = await readJsonBody(req);
        db.prepare(`
          UPDATE interviews SET title = ?, scheduled_at = ?, duration_mins = ?, mode = ?, meeting_link = ?, interviewer = ?, status = ?, notes = ?
          WHERE id = ?
        `).run(
          body.title ?? ex.title, body.scheduled_at ?? ex.scheduled_at,
          body.duration_mins !== undefined ? Number(body.duration_mins) : ex.duration_mins,
          body.mode ?? ex.mode, body.meeting_link ?? ex.meeting_link, body.interviewer ?? ex.interviewer,
          body.status ?? ex.status, body.notes ?? ex.notes, id
        );
        return sendJson(res, 200, { ok: true });
      }
      if (method === 'DELETE') {
        db.prepare('DELETE FROM interviews WHERE id = ?').run(id);
        return sendJson(res, 200, { ok: true });
      }
    }

    // Assignments CRUD
    if (pathname === '/api/assignments' && method === 'GET') {
      const rows = db.prepare(`
        SELECT a.*, c.name as candidate_name, c.email as candidate_email, c.ats_score as candidate_score, j.title as job_title
        FROM assignments a
        JOIN candidates c ON c.id = a.candidate_id
        JOIN jobs j ON j.id = a.job_id
        ORDER BY a.due_at ASC
      `).all();
      return sendJson(res, 200, rows);
    }
    if (pathname === '/api/assignments' && method === 'POST') {
      const body = await readJsonBody(req);
      const cand = db.prepare('SELECT * FROM candidates WHERE id = ?').get(body.candidate_id);
      if (!cand) return sendError(res, 404, 'Candidate not found.');
      const id = 'asgn-' + crypto.randomUUID().slice(0, 8);
      const now = new Date().toISOString();
      const defaultDue = new Date(Date.now() + 48 * 3600 * 1000).toISOString();
      db.prepare(`
        INSERT INTO assignments (id, candidate_id, job_id, title, status, due_at, sheet_url, leads_count, outreach_sample, reviewer_score, feedback, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        id, cand.id, cand.job_id,
        body.title || 'Candidate Task',
        body.status || 'sent',
        body.due_at || defaultDue,
        body.sheet_url || '',
        Number(body.leads_count) || 0,
        body.outreach_sample || '',
        Number(body.reviewer_score) || 0,
        body.feedback || '',
        now, now
      );
      logActivity(cand.id, 'assignment', 'Task logged', body.title || 'Candidate Task');
      if (['applied', 'screening', 'shortlisted'].includes(cand.stage) && body.move_stage !== false) {
        db.prepare(`UPDATE candidates SET stage = 'assignment', stage_changed_at = ?, updated_at = ? WHERE id = ?`).run(now, now, cand.id);
      }
      return sendJson(res, 201, { ok: true, id });
    }
    const asgnMatch = pathname.match(/^\/api\/assignments\/([^/]+)$/);
    if (asgnMatch) {
      const id = asgnMatch[1];
      if (method === 'PATCH') {
        const ex = db.prepare('SELECT * FROM assignments WHERE id = ?').get(id);
        if (!ex) return sendError(res, 404, 'Assignment not found.');
        const body = await readJsonBody(req);
        const now = new Date().toISOString();
        db.prepare(`
          UPDATE assignments SET title = ?, status = ?, due_at = ?, sheet_url = ?, leads_count = ?, outreach_sample = ?, reviewer_score = ?, feedback = ?, updated_at = ?
          WHERE id = ?
        `).run(
          body.title ?? ex.title, body.status ?? ex.status, body.due_at ?? ex.due_at,
          body.sheet_url ?? ex.sheet_url, body.leads_count !== undefined ? Number(body.leads_count) : ex.leads_count,
          body.outreach_sample ?? ex.outreach_sample, body.reviewer_score !== undefined ? Number(body.reviewer_score) : ex.reviewer_score,
          body.feedback ?? ex.feedback, now, id
        );
        if (body.status === 'reviewed') {
          logActivity(ex.candidate_id, 'assignment', 'Assignment reviewed', `Score: ${body.reviewer_score ?? ex.reviewer_score}/5 · Leads: ${body.leads_count ?? ex.leads_count}`);
        }
        return sendJson(res, 200, { ok: true });
      }
      if (method === 'DELETE') {
        db.prepare('DELETE FROM assignments WHERE id = ?').run(id);
        return sendJson(res, 200, { ok: true });
      }
    }

    // Email templates CRUD
    if (pathname === '/api/templates' && method === 'GET') {
      return sendJson(res, 200, db.prepare('SELECT * FROM email_templates ORDER BY name ASC').all());
    }
    if (pathname === '/api/templates' && method === 'POST') {
      const body = await readJsonBody(req);
      const id = 'tpl-' + crypto.randomUUID().slice(0, 8);
      const now = new Date().toISOString();
      db.prepare('INSERT INTO email_templates (id, name, category, subject, body, updated_at) VALUES (?, ?, ?, ?, ?, ?)')
        .run(id, body.name || 'New Template', body.category || 'outreach', body.subject || '', body.body || '', now);
      return sendJson(res, 201, db.prepare('SELECT * FROM email_templates WHERE id = ?').get(id));
    }
    const tplMatch = pathname.match(/^\/api\/templates\/([^/]+)$/);
    if (tplMatch) {
      const id = tplMatch[1];
      if (method === 'PUT') {
        const body = await readJsonBody(req);
        const ex = db.prepare('SELECT * FROM email_templates WHERE id = ?').get(id);
        if (!ex) return sendError(res, 404, 'Template not found.');
        db.prepare('UPDATE email_templates SET name = ?, category = ?, subject = ?, body = ?, updated_at = ? WHERE id = ?')
          .run(body.name ?? ex.name, body.category ?? ex.category, body.subject ?? ex.subject, body.body ?? ex.body, new Date().toISOString(), id);
        return sendJson(res, 200, db.prepare('SELECT * FROM email_templates WHERE id = ?').get(id));
      }
      if (method === 'DELETE') {
        db.prepare('DELETE FROM email_templates WHERE id = ?').run(id);
        return sendJson(res, 200, { ok: true });
      }
    }

    // ------------------------------------------------------------------
    // Google OAuth & Gmail CV Sync
    // ------------------------------------------------------------------
    if (pathname === '/api/gmail/status' && method === 'GET') {
      return sendJson(res, 200, buildGmailStatus());
    }

    if (pathname === '/api/auth/google' && method === 'GET') {
      const cfg = getGoogleOAuthConfig();
      const wantsJson = url.searchParams.get('format') === 'json' || !(req.headers.accept || '').includes('text/html');
      if (!cfg.clientId || !cfg.clientSecret) {
        const msg = 'Google OAuth credentials (GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET) are missing in .env.';
        return wantsJson ? sendError(res, 500, msg) : redirectToSettings(res, { gmail: 'error', message: msg });
      }
      pruneOAuthStates();
      const state = crypto.randomBytes(24).toString('hex');
      pendingOAuthStates.set(state, Date.now() + 10 * 60 * 1000);

      const authUrl = new URL('https://accounts.google.com/o/oauth2/v2/auth');
      authUrl.searchParams.set('client_id', cfg.clientId);
      authUrl.searchParams.set('redirect_uri', cfg.redirectUri);
      authUrl.searchParams.set('response_type', 'code');
      authUrl.searchParams.set('scope', GOOGLE_OAUTH_SCOPES.join(' '));
      authUrl.searchParams.set('access_type', 'offline');
      authUrl.searchParams.set('prompt', 'consent');
      authUrl.searchParams.set('include_granted_scopes', 'true');
      if (cfg.targetEmail) authUrl.searchParams.set('login_hint', cfg.targetEmail);
      authUrl.searchParams.set('state', state);

      res.writeHead(302, {
        Location: authUrl.toString(),
        'Cache-Control': 'no-store'
      });
      return res.end();
    }

    if (pathname === '/api/auth/callback' && method === 'GET') {
      const cfg = getGoogleOAuthConfig();
      const oauthError = url.searchParams.get('error');
      if (oauthError) {
        const msg = url.searchParams.get('error_description') || oauthError;
        return redirectToSettings(res, { gmail: 'error', message: msg });
      }

      const code = url.searchParams.get('code') || '';
      const state = url.searchParams.get('state') || '';
      if (!code) {
        return redirectToSettings(res, { gmail: 'error', message: 'Missing authorization code from Google.' });
      }

      pruneOAuthStates();
      const exp = pendingOAuthStates.get(state);
      if (!state || !exp || exp <= Date.now()) {
        return redirectToSettings(res, { gmail: 'error', message: 'Invalid or expired OAuth state. Please try connecting again.' });
      }
      pendingOAuthStates.delete(state);

      if (!cfg.clientId || !cfg.clientSecret) {
        return redirectToSettings(res, { gmail: 'error', message: 'Google OAuth environment variables are not configured.' });
      }

      const tokenResp = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          code,
          client_id: cfg.clientId,
          client_secret: cfg.clientSecret,
          redirect_uri: cfg.redirectUri,
          grant_type: 'authorization_code'
        }).toString()
      });
      const tokenData = await tokenResp.json().catch(() => ({}));
      if (!tokenResp.ok || !tokenData.access_token) {
        const msg = tokenData.error_description || tokenData.error || `Token exchange failed (${tokenResp.status}).`;
        return redirectToSettings(res, { gmail: 'error', message: msg });
      }

      let connectedEmail = cfg.targetEmail || 'nexoravc@gmail.com';
      try {
        const profileRes = await gmailApiGet('https://gmail.googleapis.com/gmail/v1/users/me/profile', tokenData.access_token);
        if (profileRes.ok && profileRes.data?.emailAddress) {
          connectedEmail = String(profileRes.data.emailAddress).trim().toLowerCase();
        }
      } catch {
        // Fall back to targetEmail if profile lookup fails
      }

      const expiryDate = Date.now() + Number(tokenData.expires_in || 3600) * 1000;
      saveGoogleTokens({
        email: connectedEmail,
        access_token: tokenData.access_token,
        refresh_token: tokenData.refresh_token || '',
        expiry_date: expiryDate,
        scope: tokenData.scope || GOOGLE_OAUTH_SCOPES.join(' '),
        token_type: tokenData.token_type || 'Bearer'
      });

      console.log(`[Gmail OAuth] Connected ${connectedEmail} (refresh_token=${tokenData.refresh_token ? 'yes' : 'preserved/no'}).`);
      return redirectToSettings(res, { gmail: 'connected', email: connectedEmail });
    }

    if (pathname === '/api/gmail/sync' && method === 'POST') {
      const cfg = getGoogleOAuthConfig();
      let body = {};
      try {
        body = await readJsonBody(req);
      } catch {
        body = {};
      }

      let tokenRow = getGoogleTokens();
      if (!tokenRow) {
        return sendJson(res, 401, {
          error: `Gmail is not connected yet. Connect ${cfg.targetEmail} in Settings to start syncing.`,
          needsAuth: true
        });
      }

      try {
        tokenRow = await ensureFreshGoogleToken(tokenRow);
      } catch (err) {
        return sendJson(res, err.statusCode || 401, {
          error: err.message || 'Unable to refresh Google access token.',
          needsAuth: Boolean(err.needsAuth)
        });
      }

      const maxResults = Math.min(50, Math.max(1, Number(body.maxResults) || 25));
      const query = String(body.query || cfg.query || 'has:attachment').trim();
      const targetJobId = String(body.job_id || '').trim();
      const jobRow =
        (targetJobId && db.prepare('SELECT * FROM jobs WHERE id = ?').get(targetJobId)) ||
        db.prepare("SELECT * FROM jobs WHERE status = 'active' ORDER BY created_at ASC LIMIT 1").get() ||
        db.prepare('SELECT * FROM jobs WHERE id = ?').get(BD_JOB_ID) ||
        db.prepare('SELECT * FROM jobs LIMIT 1').get();
      if (!jobRow) {
        return sendError(res, 400, 'No active job opening found to assign synced candidates.');
      }
      const job = hydrateJob(jobRow);

      const listUrl = new URL('https://gmail.googleapis.com/gmail/v1/users/me/messages');
      listUrl.searchParams.set('maxResults', String(maxResults));
      if (query) listUrl.searchParams.set('q', query);

      let listRes = await gmailApiGet(listUrl.toString(), tokenRow.access_token);
      if (listRes.status === 401) {
        try {
          tokenRow = await ensureFreshGoogleToken(tokenRow, true);
          listRes = await gmailApiGet(listUrl.toString(), tokenRow.access_token);
        } catch (err) {
          return sendJson(res, 401, { error: err.message || 'Gmail authorization expired.', needsAuth: true });
        }
      }
      if (!listRes.ok) {
        const msg = listRes.data?.error?.message || `Gmail messages.list failed (${listRes.status}).`;
        return sendError(res, listRes.status >= 400 && listRes.status < 600 ? listRes.status : 502, msg);
      }

      const messages = Array.isArray(listRes.data?.messages) ? listRes.data.messages : [];
      const summary = {
        ok: true,
        email: tokenRow.email,
        query,
        totalFound: messages.length,
        imported: 0,
        skippedDuplicate: 0,
        skippedNonCv: 0,
        errors: [],
        candidates: [],
        syncedAt: new Date().toISOString()
      };

      const ownEmail = tokenRow.email.toLowerCase();
      const hiringEmail = (getAllSettings().hiring_email || '').trim().toLowerCase();

      for (const msgRef of messages) {
        const msgId = msgRef.id;
        if (!msgId) continue;

        if (isGmailMessageSynced(msgId)) {
          summary.skippedDuplicate += 1;
          continue;
        }

        try {
          const msgRes = await gmailApiGet(
            `https://gmail.googleapis.com/gmail/v1/users/me/messages/${encodeURIComponent(msgId)}?format=full`,
            tokenRow.access_token
          );
          if (!msgRes.ok) {
            throw new Error(msgRes.data?.error?.message || `messages.get failed (${msgRes.status})`);
          }
          const msg = msgRes.data;
          const headers = msg.payload?.headers || [];
          const subject = getEmailHeader(headers, 'Subject');
          const fromRaw = getEmailHeader(headers, 'From');
          const replyToRaw = getEmailHeader(headers, 'Reply-To');
          const dateRaw = getEmailHeader(headers, 'Date');

          const fromAddr = parseAddressHeader(fromRaw);
          const replyAddr = parseAddressHeader(replyToRaw);
          const senderEmail = replyAddr.email || fromAddr.email;
          const senderName = fromAddr.name || replyAddr.name;

          if (senderEmail && (senderEmail === ownEmail || (hiringEmail && senderEmail === hiringEmail))) {
            markGmailMessageSynced({
              message_id: msgId,
              thread_id: msg.threadId || msgRef.threadId || '',
              from_email: senderEmail,
              subject,
              status: 'ignored_self',
              note: 'Sent by connected hiring account.'
            });
            summary.skippedNonCv += 1;
            continue;
          }

          const parts = extractGmailParts(msg.payload);
          const emailBody = (parts.plain.join('\n\n').trim() || stripHtmlToText(parts.html.join('\n\n'))).slice(0, 20000);
          const resumeAtt = parts.attachments.find(a => ALLOWED_EXTS.has(a.ext));

          if (!looksLikeCandidateEmail(subject, emailBody, Boolean(resumeAtt))) {
            markGmailMessageSynced({
              message_id: msgId,
              thread_id: msg.threadId || msgRef.threadId || '',
              from_email: senderEmail,
              subject,
              status: 'skipped_non_cv',
              note: 'No supported resume attachment or application keywords detected.'
            });
            summary.skippedNonCv += 1;
            continue;
          }

          let fileMeta = null;
          if (resumeAtt) {
            let attBuffer = null;
            if (resumeAtt.data) {
              attBuffer = Buffer.from(resumeAtt.data, 'base64url');
            } else if (resumeAtt.attachmentId) {
              const attRes = await gmailApiGet(
                `https://gmail.googleapis.com/gmail/v1/users/me/messages/${encodeURIComponent(msgId)}/attachments/${encodeURIComponent(resumeAtt.attachmentId)}`,
                tokenRow.access_token
              );
              if (attRes.ok && attRes.data?.data) {
                attBuffer = Buffer.from(attRes.data.data, 'base64url');
              }
            }
            if (attBuffer && attBuffer.length > 0 && attBuffer.length <= MAX_UPLOAD_BYTES) {
              fileMeta = saveUploadedFile({
                originalName: resumeAtt.filename,
                mimeType: resumeAtt.mimeType,
                buffer: attBuffer
              });
            }
          }

          const combinedText = [fileMeta?.extractedText || '', emailBody, subject].filter(Boolean).join('\n\n');
          const parsed = parseRawCandidateText(combinedText);
          const finalEmail = (senderEmail || parsed.email || '').trim().toLowerCase();

          if (!finalEmail || !finalEmail.includes('@')) {
            markGmailMessageSynced({
              message_id: msgId,
              thread_id: msg.threadId || msgRef.threadId || '',
              from_email: senderEmail,
              subject,
              status: 'skipped_no_email',
              note: 'Could not determine candidate email address.'
            });
            summary.skippedNonCv += 1;
            continue;
          }

          const fallbackName = finalEmail.split('@')[0].replace(/[._\-0-9]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase()).trim();
          const finalName = (parsed.name && parsed.name.length >= 2 ? parsed.name : '') || senderName || fallbackName || 'Gmail Applicant';

          let appliedAt = new Date().toISOString();
          if (dateRaw) {
            const parsedDate = new Date(dateRaw);
            if (!Number.isNaN(parsedDate.getTime())) appliedAt = parsedDate.toISOString();
          }

          const coverNote = [
            subject ? `Subject: ${subject}` : '',
            emailBody ? emailBody.slice(0, 1800) : ''
          ].filter(Boolean).join('\n\n');

          const candidateObj = {
            name: String(finalName).trim().slice(0, 120),
            email: finalEmail.slice(0, 160),
            phone: String(parsed.phone || '').trim().slice(0, 40),
            linkedin_url: String(parsed.linkedin_url || '').trim().slice(0, 240),
            portfolio_url: String(parsed.portfolio_url || '').trim().slice(0, 240),
            location: '',
            college: String(parsed.college || '').trim().slice(0, 160),
            degree: '',
            grad_year: String(parsed.grad_year || '').trim().slice(0, 16),
            current_status: 'Applicant',
            experience_level: 'Fresher / Student',
            source: 'Gmail Sync',
            stage: 'applied',
            tags: Array.isArray(parsed.tags) ? parsed.tags : [],
            cover_note: coverNote,
            screening_answers: {},
            resume_filename: fileMeta ? fileMeta.filename : '',
            resume_original_name: fileMeta ? fileMeta.originalName : '',
            resume_mime: fileMeta ? fileMeta.mimeType : '',
            resume_text: String(fileMeta?.extractedText || emailBody || '').trim()
          };

          const scored = scoreCandidate(candidateObj, job);
          const id = 'cand-' + crypto.randomUUID().slice(0, 8);
          const now = new Date().toISOString();

          db.exec('BEGIN');
          try {
            db.prepare(`
              INSERT INTO candidates (
                id, job_id, name, email, phone, linkedin_url, portfolio_url, location, college, degree, grad_year,
                current_status, experience_level, source, stage, ats_score, score_grade, score_breakdown,
                matched_keywords, missing_keywords, tags, cover_note, screening_answers,
                resume_filename, resume_original_name, resume_mime, resume_text,
                starred, rating, recommendation, scorecard, rejected_reason, is_demo,
                applied_at, stage_changed_at, updated_at
              ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `).run(
              id, job.id, candidateObj.name, candidateObj.email, candidateObj.phone, candidateObj.linkedin_url,
              candidateObj.portfolio_url, candidateObj.location, candidateObj.college, candidateObj.degree, candidateObj.grad_year,
              candidateObj.current_status, candidateObj.experience_level, candidateObj.source, candidateObj.stage,
              scored.score, scored.grade, JSON.stringify({ breakdown: scored.breakdown }),
              JSON.stringify(scored.matchedKeywords), JSON.stringify(scored.missingKeywords),
              JSON.stringify(candidateObj.tags), candidateObj.cover_note, JSON.stringify(candidateObj.screening_answers),
              candidateObj.resume_filename, candidateObj.resume_original_name, candidateObj.resume_mime, candidateObj.resume_text,
              0, 0, '', '{}', '', 0, appliedAt, now, now
            );

            logActivity(
              id,
              'created',
              'CV synced from Gmail',
              `Imported from ${tokenRow.email} (${subject || 'No subject'})${fileMeta ? ` with ${fileMeta.originalName}` : ''}. Auto-scored ${scored.score}% (${scored.grade}).`,
              { source: 'Gmail Sync', gmail_message_id: msgId, subject, score: scored.score },
              'Gmail Sync'
            );

            markGmailMessageSynced({
              message_id: msgId,
              thread_id: msg.threadId || msgRef.threadId || '',
              candidate_id: id,
              from_email: finalEmail,
              subject,
              status: 'imported',
              note: fileMeta ? `Attachment: ${fileMeta.originalName}` : 'Email body parsed'
            });

            db.exec('COMMIT');
          } catch (txErr) {
            db.exec('ROLLBACK');
            throw txErr;
          }

          summary.imported += 1;
          summary.candidates.push({ id, name: candidateObj.name, email: candidateObj.email, ats_score: scored.score });
        } catch (msgErr) {
          console.warn(`[Gmail Sync] Error processing message ${msgId}:`, msgErr.message);
          summary.errors.push({ messageId: msgId, error: msgErr.message });
        }
      }

      setSetting('gmail_last_sync_at', summary.syncedAt);
      setSetting('gmail_last_sync_summary', JSON.stringify({
        email: summary.email,
        query: summary.query,
        totalFound: summary.totalFound,
        imported: summary.imported,
        skippedDuplicate: summary.skippedDuplicate,
        skippedNonCv: summary.skippedNonCv,
        errorCount: summary.errors.length,
        syncedAt: summary.syncedAt
      }));

      console.log(
        `[Gmail Sync] account=${summary.email} query="${summary.query}" scanned=${summary.totalFound} imported=${summary.imported} dupes=${summary.skippedDuplicate} skipped=${summary.skippedNonCv} errors=${summary.errors.length}`
      );

      return sendJson(res, 200, summary);
    }

    return sendError(res, 404, `API route not found: ${method} ${pathname}`);
  } catch (err) {
    console.error('API Error:', err);
    return sendError(res, 500, err.message || 'Internal server error.');
  }
}

function serveStatic(req, res, url) {
  let reqPath = decodeURIComponent(url.pathname);
  if (reqPath === '/') reqPath = '/index.html';
  const safePath = path.normalize(reqPath).replace(/^(\.\.(\/|\\|$))+/, '');
  let filePath = path.join(PUBLIC_DIR, safePath);

  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    // SPA fallback for client routes
    filePath = path.join(PUBLIC_DIR, 'index.html');
  }

  const ext = path.extname(filePath).toLowerCase();
  const mime = MIME_TYPES[ext] || 'application/octet-stream';
  // Static files use no-cache so local UI updates show up immediately on refresh
  res.writeHead(200, {
    'Content-Type': mime,
    'Cache-Control': 'no-cache',
    'X-Content-Type-Options': 'nosniff'
  });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || `${HOST}:${PORT}`}`);
  if (url.pathname.startsWith('/api/')) {
    return handleApi(req, res, url);
  }
  return serveStatic(req, res, url);
});

server.listen(PORT, HOST, () => {
  console.log(`\n  ✦ NexoraVC ATS (NexoraHire) is running!`);
  console.log(`  → Recruiter OS:   http://${HOST}:${PORT}/`);
  console.log(`  → Public Portal:  http://${HOST}:${PORT}/#/apply\n`);
});
