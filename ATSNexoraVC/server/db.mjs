import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';

const ROOT_DIR = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
export const DATA_DIR = path.join(ROOT_DIR, 'data');
export const UPLOADS_DIR = path.join(ROOT_DIR, 'uploads');
export const DB_PATH = path.join(DATA_DIR, 'nexoravc-ats.db');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

export const db = new DatabaseSync(DB_PATH);

export function initSchema() {
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA foreign_keys = ON;');

  db.exec(`
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS jobs (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      department TEXT DEFAULT 'Growth & Sales',
      location TEXT DEFAULT 'Remote (Work from Home)',
      work_mode TEXT DEFAULT 'Remote',
      duration TEXT DEFAULT '1 month initially, with the possibility of extension',
      employment_type TEXT DEFAULT 'Internship',
      stipend TEXT DEFAULT 'Performance-based + Certificate + LOR',
      email_subject TEXT DEFAULT 'Business Development Intern',
      status TEXT DEFAULT 'active',
      target_hires INTEGER DEFAULT 3,
      summary TEXT DEFAULT '',
      responsibilities TEXT DEFAULT '[]',
      requirements TEXT DEFAULT '[]',
      perks TEXT DEFAULT '[]',
      hashtags TEXT DEFAULT '',
      screening_questions TEXT DEFAULT '[]',
      scoring_rubric TEXT DEFAULT '{}',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS candidates (
      id TEXT PRIMARY KEY,
      job_id TEXT NOT NULL,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT DEFAULT '',
      linkedin_url TEXT DEFAULT '',
      portfolio_url TEXT DEFAULT '',
      location TEXT DEFAULT '',
      college TEXT DEFAULT '',
      degree TEXT DEFAULT '',
      grad_year TEXT DEFAULT '',
      current_status TEXT DEFAULT 'Student',
      experience_level TEXT DEFAULT 'Fresher / Student',
      source TEXT DEFAULT 'Email',
      stage TEXT DEFAULT 'applied',
      ats_score INTEGER DEFAULT 0,
      score_grade TEXT DEFAULT 'Needs Review',
      score_breakdown TEXT DEFAULT '{}',
      matched_keywords TEXT DEFAULT '[]',
      missing_keywords TEXT DEFAULT '[]',
      tags TEXT DEFAULT '[]',
      cover_note TEXT DEFAULT '',
      screening_answers TEXT DEFAULT '{}',
      resume_filename TEXT DEFAULT '',
      resume_original_name TEXT DEFAULT '',
      resume_mime TEXT DEFAULT '',
      resume_text TEXT DEFAULT '',
      starred INTEGER DEFAULT 0,
      rating INTEGER DEFAULT 0,
      recommendation TEXT DEFAULT '',
      scorecard TEXT DEFAULT '{}',
      rejected_reason TEXT DEFAULT '',
      is_demo INTEGER DEFAULT 0,
      applied_at TEXT NOT NULL,
      stage_changed_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS activities (
      id TEXT PRIMARY KEY,
      candidate_id TEXT NOT NULL,
      type TEXT NOT NULL,
      title TEXT NOT NULL,
      body TEXT DEFAULT '',
      meta TEXT DEFAULT '{}',
      author TEXT DEFAULT 'NexoraVC Team',
      created_at TEXT NOT NULL,
      FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS interviews (
      id TEXT PRIMARY KEY,
      candidate_id TEXT NOT NULL,
      job_id TEXT NOT NULL,
      title TEXT NOT NULL,
      scheduled_at TEXT NOT NULL,
      duration_mins INTEGER DEFAULT 30,
      mode TEXT DEFAULT 'Google Meet',
      meeting_link TEXT DEFAULT '',
      interviewer TEXT DEFAULT 'Growth Lead — NexoraVC',
      status TEXT DEFAULT 'scheduled',
      notes TEXT DEFAULT '',
      created_at TEXT NOT NULL,
      FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE,
      FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS assignments (
      id TEXT PRIMARY KEY,
      candidate_id TEXT NOT NULL,
      job_id TEXT NOT NULL,
      title TEXT NOT NULL,
      status TEXT DEFAULT 'sent',
      due_at TEXT NOT NULL,
      sheet_url TEXT DEFAULT '',
      leads_count INTEGER DEFAULT 0,
      outreach_sample TEXT DEFAULT '',
      reviewer_score INTEGER DEFAULT 0,
      feedback TEXT DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE,
      FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS email_templates (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      category TEXT DEFAULT 'outreach',
      subject TEXT NOT NULL,
      body TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS google_oauth_tokens (
      email TEXT PRIMARY KEY,
      access_token TEXT NOT NULL,
      refresh_token TEXT DEFAULT '',
      expiry_date INTEGER DEFAULT 0,
      scope TEXT DEFAULT '',
      token_type TEXT DEFAULT 'Bearer',
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS synced_gmail_messages (
      message_id TEXT PRIMARY KEY,
      thread_id TEXT DEFAULT '',
      candidate_id TEXT DEFAULT '',
      from_email TEXT DEFAULT '',
      subject TEXT DEFAULT '',
      status TEXT DEFAULT 'imported',
      note TEXT DEFAULT '',
      synced_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_candidates_job ON candidates(job_id);
    CREATE INDEX IF NOT EXISTS idx_candidates_stage ON candidates(stage);
    CREATE INDEX IF NOT EXISTS idx_candidates_score ON candidates(ats_score);
    CREATE INDEX IF NOT EXISTS idx_activities_candidate ON activities(candidate_id);
    CREATE INDEX IF NOT EXISTS idx_interviews_date ON interviews(scheduled_at);
    CREATE INDEX IF NOT EXISTS idx_synced_gmail_candidate ON synced_gmail_messages(candidate_id);
  `);

  // Safe additive migration for existing SQLite DBs
  try {
    db.exec(`ALTER TABLE candidates ADD COLUMN experience_years REAL DEFAULT 0;`);
  } catch {
    // Column already exists
  }
}

function getTokenEncryptionKey() {
  const raw = (process.env.TOKEN_ENC_KEY || '').trim();
  if (/^[0-9a-fA-F]{64}$/.test(raw)) {
    return Buffer.from(raw, 'hex');
  }
  return null;
}

function encryptToken(plaintext) {
  if (!plaintext) return '';
  const key = getTokenEncryptionKey();
  if (!key) return String(plaintext);
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(String(plaintext), 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `enc:v1:${iv.toString('hex')}:${tag.toString('hex')}:${encrypted.toString('hex')}`;
}

function decryptToken(stored) {
  if (!stored) return '';
  const val = String(stored);
  if (!val.startsWith('enc:v1:')) return val;
  const key = getTokenEncryptionKey();
  if (!key) {
    throw new Error('TOKEN_ENC_KEY is required to decrypt stored Google OAuth tokens.');
  }
  const parts = val.split(':');
  if (parts.length !== 5) return '';
  const iv = Buffer.from(parts[2], 'hex');
  const tag = Buffer.from(parts[3], 'hex');
  const ciphertext = Buffer.from(parts[4], 'hex');
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(ciphertext), decipher.final()]).toString('utf8');
}

export function saveGoogleTokens({ email, access_token, refresh_token = '', expiry_date = 0, scope = '', token_type = 'Bearer' }) {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  if (!normalizedEmail) throw new Error('Google account email is required to save tokens.');
  if (!access_token) throw new Error('access_token is required to save Google tokens.');

  const existing = db.prepare('SELECT refresh_token FROM google_oauth_tokens WHERE email = ?').get(normalizedEmail);
  const encAccess = encryptToken(access_token);
  const encRefresh = refresh_token ? encryptToken(refresh_token) : (existing ? existing.refresh_token : '');
  const now = new Date().toISOString();

  db.prepare(`
    INSERT INTO google_oauth_tokens (email, access_token, refresh_token, expiry_date, scope, token_type, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(email) DO UPDATE SET
      access_token = excluded.access_token,
      refresh_token = excluded.refresh_token,
      expiry_date = excluded.expiry_date,
      scope = excluded.scope,
      token_type = excluded.token_type,
      updated_at = excluded.updated_at
  `).run(normalizedEmail, encAccess, encRefresh, Number(expiry_date) || 0, String(scope || ''), String(token_type || 'Bearer'), now);

  return { email: normalizedEmail, expiry_date: Number(expiry_date) || 0, hasRefreshToken: Boolean(encRefresh), updated_at: now };
}

export function getGoogleTokens(email = '') {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const row = normalizedEmail
    ? db.prepare('SELECT * FROM google_oauth_tokens WHERE email = ?').get(normalizedEmail)
    : db.prepare('SELECT * FROM google_oauth_tokens ORDER BY updated_at DESC LIMIT 1').get();
  if (!row) return null;
  return {
    email: row.email,
    access_token: decryptToken(row.access_token),
    refresh_token: decryptToken(row.refresh_token),
    expiry_date: Number(row.expiry_date) || 0,
    scope: row.scope || '',
    token_type: row.token_type || 'Bearer',
    updated_at: row.updated_at
  };
}

export function getGoogleTokenMeta(email = '') {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const row = normalizedEmail
    ? db.prepare('SELECT email, expiry_date, scope, token_type, updated_at, CASE WHEN refresh_token != \'\' THEN 1 ELSE 0 END AS has_refresh FROM google_oauth_tokens WHERE email = ?').get(normalizedEmail)
    : db.prepare('SELECT email, expiry_date, scope, token_type, updated_at, CASE WHEN refresh_token != \'\' THEN 1 ELSE 0 END AS has_refresh FROM google_oauth_tokens ORDER BY updated_at DESC LIMIT 1').get();
  if (!row) return null;
  return {
    email: row.email,
    expiry_date: Number(row.expiry_date) || 0,
    hasRefreshToken: Boolean(row.has_refresh),
    updated_at: row.updated_at
  };
}

export function isGmailMessageSynced(messageId) {
  if (!messageId) return false;
  const row = db.prepare('SELECT message_id FROM synced_gmail_messages WHERE message_id = ?').get(String(messageId));
  return Boolean(row);
}

export function markGmailMessageSynced({ message_id, thread_id = '', candidate_id = '', from_email = '', subject = '', status = 'imported', note = '' }) {
  if (!message_id) return;
  db.prepare(`
    INSERT INTO synced_gmail_messages (message_id, thread_id, candidate_id, from_email, subject, status, note, synced_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(message_id) DO UPDATE SET
      candidate_id = COALESCE(NULLIF(excluded.candidate_id, ''), synced_gmail_messages.candidate_id),
      status = excluded.status,
      note = excluded.note,
      synced_at = excluded.synced_at
  `).run(
    String(message_id),
    String(thread_id || ''),
    String(candidate_id || ''),
    String(from_email || ''),
    String(subject || '').slice(0, 240),
    String(status || 'imported'),
    String(note || '').slice(0, 300),
    new Date().toISOString()
  );
}

export function getGmailSyncStats() {
  const row = db.prepare(`
    SELECT
      COUNT(*) AS total_synced,
      SUM(CASE WHEN status = 'imported' THEN 1 ELSE 0 END) AS imported_count,
      SUM(CASE WHEN status != 'imported' THEN 1 ELSE 0 END) AS skipped_count,
      MAX(synced_at) AS last_synced_at
    FROM synced_gmail_messages
  `).get();
  return {
    totalSynced: Number(row?.total_synced || 0),
    importedCount: Number(row?.imported_count || 0),
    skippedCount: Number(row?.skipped_count || 0),
    lastSyncedAt: row?.last_synced_at || ''
  };
}

export function getSetting(key, fallback = '') {
  const row = db.prepare('SELECT value FROM settings WHERE key = ?').get(key);
  return row ? row.value : fallback;
}

export function setSetting(key, value) {
  db.prepare(`
    INSERT INTO settings (key, value) VALUES (?, ?)
    ON CONFLICT(key) DO UPDATE SET value = excluded.value
  `).run(key, String(value));
}

export function getAllSettings() {
  const rows = db.prepare('SELECT key, value FROM settings').all();
  const out = {};
  for (const r of rows) out[r.key] = r.value;
  return out;
}

export function safeJsonParse(str, fallback) {
  if (typeof str !== 'string') return str ?? fallback;
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}

export function hydrateJob(row) {
  if (!row) return null;
  return {
    ...row,
    responsibilities: safeJsonParse(row.responsibilities, []),
    requirements: safeJsonParse(row.requirements, []),
    perks: safeJsonParse(row.perks, []),
    screening_questions: safeJsonParse(row.screening_questions, []),
    scoring_rubric: safeJsonParse(row.scoring_rubric, { categories: [] })
  };
}

export function hydrateCandidate(row) {
  if (!row) return null;
  return {
    ...row,
    experience_years: Number(row.experience_years) || 0,
    starred: Boolean(row.starred),
    is_demo: Boolean(row.is_demo),
    score_breakdown: safeJsonParse(row.score_breakdown, { breakdown: [] }),
    matched_keywords: safeJsonParse(row.matched_keywords, []),
    missing_keywords: safeJsonParse(row.missing_keywords, []),
    tags: safeJsonParse(row.tags, []),
    screening_answers: safeJsonParse(row.screening_answers, {}),
    scorecard: safeJsonParse(row.scorecard, {})
  };
}
