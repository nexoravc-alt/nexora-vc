import { icon } from '../icons.js';
import { STAGES, esc, avatarStyle, initials, scoreClass, daysInStage, toast, exportCandidatesExcel } from '../utils.js';
import { api } from '../api.js';

export function renderPipeline(container, ctx) {
  const { candidates, jobs, gmailStatus, state, openCandidate, openModal, navigate, refreshData } = ctx;
  const search = (state.search || '').toLowerCase();
  const jobFilter = state.jobFilter || 'all';
  const minScore = Number(state.pipelineMinScore || 0);
  const onlyStarred = Boolean(state.pipelineStarred);
  const gmailConnected = Boolean(gmailStatus?.connected);
  const gmailSyncing = Boolean(state.gmailSyncing);

  const filtered = candidates.filter(c => {
    if (jobFilter !== 'all' && c.job_id !== jobFilter) return false;
    if (onlyStarred && !c.starred) return false;
    if (c.ats_score < minScore) return false;
    if (search) {
      const hay = `${c.name} ${c.email} ${c.college} ${c.source} ${(c.tags || []).join(' ')} ${c.resume_text || ''}`.toLowerCase();
      if (!hay.includes(search)) return false;
    }
    return true;
  });

  const rejectedCount = filtered.filter(c => c.stage === 'rejected').length;

  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1>Hiring Pipeline</h1>
        <p>Drag &amp; drop candidates between stages — changes save immediately to SQLite with full audit history.</p>
      </div>
      <div class="header-actions">
        <button class="btn ${gmailConnected ? 'btn-soft' : 'btn-secondary'}" data-act="sync-gmail" title="${gmailConnected ? `Sync ${esc(gmailStatus.email)}` : 'Connect Gmail in Settings'}" ${gmailSyncing ? 'disabled' : ''}>
          ${icon('refresh', 15)} ${gmailSyncing ? 'Syncing…' : 'Sync Gmail'}
          <span class="badge ${gmailConnected ? 'badge-success' : 'badge-neutral'}" style="margin-left:4px;font-size:10px;padding:2px 6px;">${gmailConnected ? 'Connected' : 'Off'}</span>
        </button>
        <button class="btn btn-secondary" data-act="export-excel" title="Export Excel (.xlsx) with Name, Education, College, Passing Year, Gmail ID, Experience, Contact No, LinkedIn ID & Role">${icon('download', 15)} Export Excel</button>
        <button class="btn btn-secondary" data-act="import">${icon('inbox', 15)} Paste Email/CV</button>
        <button class="btn btn-primary" data-act="add">${icon('plus', 15)} Add Candidate</button>
      </div>
    </div>

    <div class="filter-bar">
      <select class="select" id="pl-job">
        <option value="all" ${jobFilter === 'all' ? 'selected' : ''}>All Roles (${jobs.length})</option>
        ${jobs.map(j => `<option value="${esc(j.id)}" ${jobFilter === j.id ? 'selected' : ''}>${esc(j.title)}</option>`).join('')}
      </select>
      <select class="select" id="pl-score">
        <option value="0" ${minScore === 0 ? 'selected' : ''}>Any ATS Score</option>
        <option value="50" ${minScore === 50 ? 'selected' : ''}>Score ≥ 50%</option>
        <option value="70" ${minScore === 70 ? 'selected' : ''}>Score ≥ 70%</option>
        <option value="82" ${minScore === 82 ? 'selected' : ''}>Strong Match ≥ 82%</option>
      </select>
      <button class="btn ${onlyStarred ? 'btn-soft' : 'btn-secondary'} btn-sm" id="pl-star">
        ${icon('star', 14)} Starred Only
      </button>
      <span class="muted" style="margin-left:auto;font-size:12.5px;">
        Showing <strong>${filtered.length - rejectedCount}</strong> active · ${rejectedCount} archived
      </span>
    </div>

    <div class="kanban-board">
      ${STAGES.map(stage => {
        const items = filtered.filter(c => c.stage === stage.id);
        return `
          <div class="kanban-col" data-stage="${stage.id}">
            <div class="kanban-col-head">
              <span class="stage-dot" style="background:${stage.color}"></span>
              <span class="kanban-col-title">${esc(stage.label)}</span>
              <span class="kanban-col-count">${items.length}</span>
            </div>
            <div class="kanban-cards">
              ${items.length ? items.map(c => renderCard(c)).join('') : `<div class="empty-mini" style="padding:20px 8px;border:1px dashed var(--border);border-radius:9px;">Drop candidate here</div>`}
            </div>
          </div>`;
      }).join('')}
    </div>

    <div class="reject-dropzone" data-stage="rejected">
      ${icon('trash', 14)} Drag a candidate here to move to <strong>Rejected / Archived</strong> (${rejectedCount})
    </div>
  `;

  function renderCard(c) {
    const days = daysInStage(c.stage_changed_at);
    const nextIdx = STAGES.findIndex(s => s.id === c.stage) + 1;
    const nextStage = nextIdx > 0 && nextIdx < STAGES.length ? STAGES[nextIdx] : null;
    return `
      <div class="k-card" draggable="true" data-id="${esc(c.id)}">
        <div class="k-card-top">
          <div class="avatar avatar-sm" style="${avatarStyle(c.name)}">${esc(initials(c.name))}</div>
          <div class="k-card-info">
            <div class="k-card-name truncate">${esc(c.name)}</div>
            <div class="k-card-sub truncate">${esc(c.college || c.location || c.source)}</div>
          </div>
          <button class="star-btn ${c.starred ? 'active' : ''}" data-star="${esc(c.id)}" title="Star candidate">
            ${icon('star', 14)}
          </button>
        </div>

        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <span class="score-pill ${scoreClass(c.ats_score)}">${c.ats_score}% Match</span>
          <span class="badge badge-neutral" style="font-size:10.5px;">${esc(c.source.replace(/\s*\(.+\)/, ''))}</span>
        </div>

        ${(c.tags || []).length ? `
          <div class="k-card-tags">
            ${c.tags.slice(0, 3).map(t => `<span class="chip">${esc(t)}</span>`).join('')}
            ${c.tags.length > 3 ? `<span class="chip">+${c.tags.length - 3}</span>` : ''}
          </div>` : ''}

        <div class="k-card-foot">
          <span class="tabular">${icon('clock', 12)} ${days === 0 ? 'Today' : `${days}d in stage`}</span>
          ${nextStage ? `<button class="btn btn-ghost btn-xs" data-advance="${esc(c.id)}" data-to="${nextStage.id}" title="Move to ${nextStage.label}">Next ${icon('chevronRight', 12)}</button>` : `<span style="color:var(--success);font-weight:600;">${icon('check', 12)} Hired</span>`}
        </div>
      </div>`;
  }

  // Filters
  container.querySelector('#pl-job').onchange = e => { state.jobFilter = e.target.value; renderPipeline(container, ctx); };
  container.querySelector('#pl-score').onchange = e => { state.pipelineMinScore = Number(e.target.value); renderPipeline(container, ctx); };
  container.querySelector('#pl-star').onclick = () => { state.pipelineStarred = !state.pipelineStarred; renderPipeline(container, ctx); };
  container.querySelector('[data-act="add"]').onclick = () => openModal('add-candidate');
  container.querySelector('[data-act="export-excel"]').onclick = () =>
    exportCandidatesExcel({
      jobId: jobFilter,
      search: state.search || ''
    });
  container.querySelector('[data-act="import"]').onclick = () => openModal('parse-email');
  const syncGmailBtn = container.querySelector('[data-act="sync-gmail"]');
  if (syncGmailBtn) {
    syncGmailBtn.onclick = async () => {
      if (!gmailConnected) {
        toast('Connect Gmail in Settings first to sync CV emails.', 'info');
        navigate('settings');
        return;
      }
      if (state.gmailSyncing) return;
      state.gmailSyncing = true;
      renderPipeline(container, ctx);
      try {
        const res = await api.syncGmail();
        toast(
          `Gmail sync: ${res.imported} imported, ${res.skippedDuplicate} duplicate(s) skipped.`,
          res.errors?.length ? 'info' : 'success'
        );
      } catch (err) {
        toast(err.message || 'Gmail sync failed.', 'error');
      } finally {
        state.gmailSyncing = false;
        await refreshData(false);
      }
    };
  }

  // Card clicks & buttons
  container.querySelectorAll('.k-card').forEach(card => {
    card.addEventListener('click', e => {
      if (e.target.closest('button')) return;
      openCandidate(card.dataset.id);
    });
    card.addEventListener('dragstart', e => {
      card.classList.add('dragging');
      e.dataTransfer.setData('text/plain', card.dataset.id);
      e.dataTransfer.effectAllowed = 'move';
    });
    card.addEventListener('dragend', () => card.classList.remove('dragging'));
  });

  container.querySelectorAll('[data-star]').forEach(btn => {
    btn.onclick = async e => {
      e.stopPropagation();
      const id = btn.dataset.star;
      const cand = candidates.find(x => x.id === id);
      if (!cand) return;
      await api.updateCandidate(id, { starred: !cand.starred });
      await refreshData(false);
    };
  });

  container.querySelectorAll('[data-advance]').forEach(btn => {
    btn.onclick = async e => {
      e.stopPropagation();
      await api.updateCandidate(btn.dataset.advance, { stage: btn.dataset.to });
      toast(`Moved to ${btn.dataset.to}`, 'success');
      await refreshData(false);
    };
  });

  // Dropzones
  container.querySelectorAll('[data-stage]').forEach(zone => {
    zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('drag-over'); });
    zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
    zone.addEventListener('drop', async e => {
      e.preventDefault();
      zone.classList.remove('drag-over');
      const candId = e.dataTransfer.getData('text/plain');
      const targetStage = zone.dataset.stage;
      const cand = candidates.find(c => c.id === candId);
      if (!cand || cand.stage === targetStage) return;
      await api.updateCandidate(candId, { stage: targetStage });
      toast(`${cand.name} moved to ${targetStage}`, 'success');
      await refreshData(false);
    });
  });
}
