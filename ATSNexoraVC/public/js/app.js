import { api } from './api.js';
import { icon } from './icons.js';
import { esc, toast } from './utils.js';
import { renderPipeline } from './views/pipeline.js?v=6';
import { renderCandidates } from './views/candidates.js?v=6';
import { renderInterviews } from './views/interviews.js?v=6';
import { renderAnalytics } from './views/analytics.js?v=6';
import { renderSettings } from './views/settings.js?v=6';
import { renderPortal } from './views/portal.js?v=6';
import { openCandidateDrawer } from './views/drawer.js?v=6';
import { openModalByName } from './views/modals.js?v=6';

const appEl = document.getElementById('app');

const state = {
  view: 'pipeline',
  theme: localStorage.getItem('nxv_theme') || 'light',
  search: '',
  jobFilter: 'all',
  sidebarOpen: false,
  settings: {},
  jobs: [],
  candidates: [],
  interviews: [],
  assignments: [],
  templates: [],
  analytics: {},
  gmailStatus: null,
  gmailSyncing: false
};

document.documentElement.setAttribute('data-theme', state.theme);

const NAV_ITEMS = [
  { id: 'pipeline', label: 'Pipeline Board', icon: 'kanban' },
  { id: 'candidates', label: 'Candidates', icon: 'users' },
  { id: 'interviews', label: 'Interviews', icon: 'calendar' },
  { id: 'analytics', label: 'Analytics', icon: 'chart' },
  { id: 'settings', label: 'Settings', icon: 'settings' }
];

function getInitialViewFromHash() {
  const raw = (location.hash || '').replace(/^#\/?/, '').trim();
  const h = raw.split('?')[0].trim();
  if (h === 'apply' || h === 'portal' || h === 'careers') return 'portal';
  if (NAV_ITEMS.some(n => n.id === h)) return h;
  return 'pipeline';
}

function consumeHashGmailFeedback() {
  const hash = location.hash || '';
  const qIdx = hash.indexOf('?');
  if (qIdx === -1) return;
  const baseHash = hash.slice(0, qIdx);
  const params = new URLSearchParams(hash.slice(qIdx + 1));
  const status = params.get('gmail');
  if (!status) return;
  const email = params.get('email') || '';
  const message = params.get('message') || '';
  if (status === 'connected') {
    toast(`Gmail connected${email ? `: ${email}` : ''}!`, 'success');
  } else if (status === 'error') {
    toast(message || 'Gmail connection failed.', 'error');
  }
  history.replaceState(null, '', baseHash || '#/settings');
}

function navigate(view) {
  state.view = view;
  state.sidebarOpen = false;
  location.hash = view === 'portal' ? '#/apply' : `#/${view}`;
  render();
}

function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('nxv_theme', state.theme);
  document.documentElement.setAttribute('data-theme', state.theme);
  render();
}

async function refreshData(showLoading = true) {
  if (showLoading && !state.jobs.length) {
    appEl.innerHTML = `<div style="display:grid;place-items:center;min-height:100vh;color:var(--text-muted);font-weight:600;">Loading NexoraVC ATS…</div>`;
  }
  try {
    const data = await api.bootstrap();
    state.settings = data.settings || {};
    state.jobs = data.jobs || [];
    state.candidates = data.candidates || [];
    state.interviews = data.interviews || [];
    state.assignments = data.assignments || [];
    state.templates = data.templates || [];
    state.analytics = data.analytics || {};
    state.gmailStatus = data.gmailStatus || null;
    render();
  } catch (err) {
    appEl.innerHTML = `<div class="empty-state" style="margin-top:80px;"><h3>Could not connect to ATS server</h3><p>${esc(err.message)}</p></div>`;
  }
}

function buildCtx() {
  return {
    state,
    settings: state.settings,
    jobs: state.jobs,
    candidates: state.candidates,
    interviews: state.interviews,
    assignments: state.assignments,
    templates: state.templates,
    analytics: state.analytics,
    gmailStatus: state.gmailStatus,
    navigate,
    toggleTheme,
    refreshData,
    openCandidate: (id, tab) => openCandidateDrawer(id, buildCtx(), tab),
    openModal: (name, payload) => openModalByName(name, payload, buildCtx())
  };
}

function render() {
  const ctx = buildCtx();

  if (state.view === 'portal') {
    return renderPortal(appEl, ctx);
  }

  const primaryJob = state.jobs.find(j => j.status === 'active') || state.jobs[0];
  const viewTitle = NAV_ITEMS.find(n => n.id === state.view)?.label || 'Pipeline Board';
  const activeCount = state.candidates.filter(c => c.stage !== 'rejected').length;
  const scheduledCount = state.interviews.filter(i => i.status === 'scheduled').length;

  appEl.innerHTML = `
    <div class="app-shell">
      <aside class="sidebar ${state.sidebarOpen ? 'open' : ''}" id="sidebar">
        <div class="brand">
          <div class="brand-mark">N<span class="brand-dot"></span></div>
          <div>
            <div class="brand-name">${esc(state.settings.company_name || 'NexoraVC')}</div>
            <div class="brand-sub">Talent &amp; Pipeline OS</div>
          </div>
        </div>

        <nav class="nav-section">
          <div class="nav-section-label">Workspace</div>
          ${NAV_ITEMS.map(item => {
            const badge = item.id === 'candidates' ? state.candidates.length
              : item.id === 'pipeline' ? activeCount
              : item.id === 'interviews' ? scheduledCount
              : null;
            return `
              <button class="nav-item ${state.view === item.id ? 'active' : ''}" data-nav="${item.id}">
                ${icon(item.icon, 16)}
                <span>${esc(item.label)}</span>
                ${badge !== null && badge > 0 ? `<span class="nav-badge">${badge}</span>` : ''}
              </button>`;
          }).join('')}
        </nav>

        <div class="nav-section">
          <div class="nav-section-label">Candidate Facing</div>
          <button class="nav-item" data-nav="portal">
            ${icon('globe', 16)}
            <span>Public Careers Portal</span>
            ${icon('external', 12)}
          </button>
        </div>

        <div class="sidebar-footer">
          ${primaryJob ? `
            <div class="sidebar-role-card">
              <div class="live-pill">Hiring Live</div>
              <div class="title truncate">${esc(primaryJob.title)}</div>
              <div class="meta truncate">${esc(primaryJob.work_mode)} · ${esc(state.settings.hiring_email || 'nexoravc@gmail.com')}</div>
            </div>` : ''}
          <button class="btn btn-primary btn-sm" id="sb-add" style="width:100%;">
            ${icon('plus', 14)} Add Candidate
          </button>
        </div>
      </aside>

      <div class="main-area">
        <header class="topbar">
          <div class="topbar-left">
            <button class="btn btn-ghost btn-icon mobile-menu-btn" id="btn-menu">${icon('menu', 18)}</button>
            <div>
              <div class="topbar-title">${esc(viewTitle)}</div>
              <div class="topbar-sub">${esc(primaryJob?.title || 'NexoraVC')} · Remote</div>
            </div>
          </div>

          <div class="search-box">
            ${icon('search', 15)}
            <input id="global-search" type="search" placeholder="Search candidates, skills, colleges…" value="${esc(state.search)}" />
            <span class="search-kbd">/</span>
          </div>

          <div class="topbar-right">
            <button class="btn btn-ghost btn-icon" id="btn-theme" title="Toggle theme">
              ${icon(state.theme === 'dark' ? 'sun' : 'moon', 17)}
            </button>
            <button class="btn btn-secondary btn-sm" id="tb-import">${icon('inbox', 14)} Paste CV</button>
            <button class="btn btn-soft btn-sm" id="tb-portal">${icon('globe', 14)} Apply Link</button>
          </div>
        </header>

        <main class="page-content" id="page-content"></main>
      </div>
    </div>
  `;

  // Bind shell events
  appEl.querySelectorAll('[data-nav]').forEach(el => el.onclick = () => navigate(el.dataset.nav));
  appEl.querySelector('#btn-theme').onclick = toggleTheme;
  appEl.querySelector('#sb-add').onclick = () => ctx.openModal('add-candidate');
  appEl.querySelector('#tb-import').onclick = () => ctx.openModal('parse-email');
  appEl.querySelector('#tb-portal').onclick = () => navigate('portal');
  appEl.querySelector('#btn-menu').onclick = () => {
    state.sidebarOpen = !state.sidebarOpen;
    appEl.querySelector('#sidebar').classList.toggle('open', state.sidebarOpen);
  };

  const searchInp = appEl.querySelector('#global-search');
  searchInp.oninput = e => {
    state.search = e.target.value;
    if (state.view === 'pipeline') renderPipeline(contentEl, buildCtx());
    else if (state.view === 'candidates') renderCandidates(contentEl, buildCtx());
  };
  searchInp.onkeydown = e => {
    if (e.key === 'Enter' && !['pipeline', 'candidates'].includes(state.view)) {
      navigate('candidates');
    }
  };

  const contentEl = appEl.querySelector('#page-content');
  if (state.view === 'pipeline') renderPipeline(contentEl, ctx);
  else if (state.view === 'candidates') renderCandidates(contentEl, ctx);
  else if (state.view === 'interviews') renderInterviews(contentEl, ctx);
  else if (state.view === 'analytics') renderAnalytics(contentEl, ctx);
  else if (state.view === 'settings') renderSettings(contentEl, ctx);
}

// Keyboard shortcuts (Linear-style)
window.addEventListener('keydown', e => {
  const tag = (document.activeElement?.tagName || '').toLowerCase();
  const typing = ['input', 'textarea', 'select'].includes(tag);
  if (e.key === '/' && !typing && state.view !== 'portal') {
    e.preventDefault();
    document.getElementById('global-search')?.focus();
  }
  if (!typing && !e.ctrlKey && !e.metaKey && !e.altKey) {
    if (e.key === 'n' && state.view !== 'portal') openModalByName('add-candidate', {}, buildCtx());
    const idx = Number(e.key);
    if (idx >= 1 && idx <= NAV_ITEMS.length && state.view !== 'portal') {
      navigate(NAV_ITEMS[idx - 1].id);
    }
  }
});

window.addEventListener('hashchange', () => {
  const next = getInitialViewFromHash();
  consumeHashGmailFeedback();
  if (next !== state.view) { state.view = next; render(); }
});

state.view = getInitialViewFromHash();
consumeHashGmailFeedback();
refreshData(true);
