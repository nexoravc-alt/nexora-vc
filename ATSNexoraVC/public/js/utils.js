// Security & UI utility helpers.

export const STAGES = [
  { id: 'applied', label: 'Applied', color: '#64748b', bg: 'var(--stage-applied-bg)' },
  { id: 'screening', label: 'Screening', color: '#2563eb', bg: 'var(--stage-screening-bg)' },
  { id: 'shortlisted', label: 'Shortlisted', color: '#7c3aed', bg: 'var(--stage-shortlisted-bg)' },
  { id: 'assignment', label: 'Assignment', color: '#d97706', bg: 'var(--stage-assignment-bg)' },
  { id: 'interview', label: 'Interview', color: '#4f46e5', bg: 'var(--stage-interview-bg)' },
  { id: 'hired', label: 'Offer / Hired', color: '#059669', bg: 'var(--stage-hired-bg)' }
];

export const ALL_STAGES = [
  ...STAGES,
  { id: 'rejected', label: 'Rejected', color: '#dc2626', bg: 'var(--stage-rejected-bg)' }
];

export function stageInfo(stageId) {
  return ALL_STAGES.find(s => s.id === stageId) || STAGES[0];
}

export function esc(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function scoreClass(score) {
  if (score >= 82) return 'score-high';
  if (score >= 66) return 'score-mid';
  if (score >= 48) return 'score-warm';
  return 'score-low';
}

export function initials(name = '') {
  return String(name)
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(p => p[0] || '')
    .join('')
    .toUpperCase() || '?';
}

const AVATAR_GRADIENTS = [
  'linear-gradient(135deg,#4f46e5,#7c3aed)',
  'linear-gradient(135deg,#0284c7,#2563eb)',
  'linear-gradient(135deg,#059669,#10b981)',
  'linear-gradient(135deg,#d97706,#f59e0b)',
  'linear-gradient(135deg,#db2777,#9333ea)',
  'linear-gradient(135deg,#0f766e,#0ea5e9)'
];

export function avatarStyle(name = '') {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  return `background:${AVATAR_GRADIENTS[hash % AVATAR_GRADIENTS.length]}`;
}

export function relDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  const diff = (Date.now() - d.getTime()) / 1000;
  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  const days = Math.floor(diff / 86400);
  if (days === 1) return '1d ago';
  if (days < 30) return `${days}d ago`;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function fmtDateTime(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit'
  });
}

export function fmtShortDate(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function daysInStage(iso) {
  if (!iso) return 0;
  return Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 86400000));
}

export function highlightKeywords(text, keywords = []) {
  let safe = esc(text || '');
  const sorted = [...new Set(keywords.map(k => String(k).trim()).filter(Boolean))]
    .sort((a, b) => b.length - a.length);
  if (!sorted.length) return safe.replace(/\n/g, '<br/>');

  const escapedTerms = sorted.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const rx = new RegExp(`(^|[^A-Za-z0-9])(${escapedTerms.join('|')})(?=[^A-Za-z0-9]|$)`, 'gi');
  safe = safe.replace(rx, '$1<mark class="kw-hl">$2</mark>');
  return safe.replace(/\n/g, '<br/>');
}

export function toast(message, type = 'info') {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  el.textContent = message;
  root.appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));
  setTimeout(() => {
    el.classList.remove('show');
    setTimeout(() => el.remove(), 260);
  }, 3200);
}

export async function copyText(text, label = 'Copied to clipboard') {
  try {
    await navigator.clipboard.writeText(text);
    toast(label, 'success');
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    toast(label, 'success');
  }
}

export async function exportCandidatesExcel({
  ids = [],
  jobId = 'all',
  stage = 'all',
  source = 'all',
  search = '',
  filename = ''
} = {}) {
  try {
    const res = await fetch('/api/candidates/export-xlsx', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ids, job_id: jobId, stage, source, search })
    });
    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(errText || `Export failed (${res.status})`);
    }
    const blob = await res.blob();
    const outName = filename || `nexoravc-candidates-${new Date().toISOString().slice(0, 10)}.xlsx`;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = outName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(a.href);
    toast(`Exported Excel file: ${outName}`, 'success');
  } catch (err) {
    toast(err.message || 'Excel export failed', 'error');
  }
}

export function exportCandidatesCsv(candidates, filename = 'nexoravc-candidates.csv') {
  const headers = ['Name', 'Email', 'Phone', 'Stage', 'ATS Score', 'Grade', 'College', 'Degree', 'Grad Year', 'Status', 'Source', 'Location', 'LinkedIn', 'Tags', 'Starred', 'Rating', 'Recommendation', 'Applied At'];
  const csvEsc = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const rows = candidates.map(c => [
    c.name, c.email, c.phone, c.stage, c.ats_score, c.score_grade, c.college, c.degree, c.grad_year,
    c.current_status, c.source, c.location, c.linkedin_url, (c.tags || []).join('; '),
    c.starred ? 'Yes' : 'No', c.rating || '', c.recommendation || '', c.applied_at
  ].map(csvEsc).join(','));
  const blob = new Blob([[headers.join(','), ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
  toast(`Exported ${candidates.length} candidates to CSV`, 'success');
}

export function confirmDialog({ title, message, confirmLabel = 'Confirm', danger = false }) {
  return new Promise(resolve => {
    const root = document.getElementById('modal-root');
    const wrap = document.createElement('div');
    wrap.className = 'modal-backdrop';
    wrap.innerHTML = `
      <div class="modal-card modal-sm" role="dialog" aria-modal="true">
        <div class="modal-header">
          <h3>${esc(title)}</h3>
        </div>
        <div class="modal-body">
          <p class="muted">${esc(message)}</p>
        </div>
        <div class="modal-footer">
          <button class="btn btn-ghost" data-cancel>Cancel</button>
          <button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" data-ok>${esc(confirmLabel)}</button>
        </div>
      </div>
    `;
    const close = result => { wrap.remove(); resolve(result); };
    wrap.querySelector('[data-cancel]').onclick = () => close(false);
    wrap.querySelector('[data-ok]').onclick = () => close(true);
    wrap.onclick = e => { if (e.target === wrap) close(false); };
    root.appendChild(wrap);
  });
}

export function fillTemplate(text, vars) {
  return String(text || '').replace(/\{\{(\w+)\}\}/g, (_, k) => vars[k] ?? `{{${k}}}`);
}
