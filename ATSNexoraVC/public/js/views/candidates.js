import { icon } from '../icons.js';
import {
  ALL_STAGES, esc, avatarStyle, initials, scoreClass, stageInfo,
  relDate, exportCandidatesExcel, confirmDialog, toast
} from '../utils.js';
import { api } from '../api.js';

export function renderCandidates(container, ctx) {
  const { candidates, jobs, state, openCandidate, openModal, refreshData } = ctx;
  const search = (state.search || '').toLowerCase();
  const stageFilter = state.tblStage || 'all';
  const sourceFilter = state.tblSource || 'all';
  const jobFilter = state.jobFilter || 'all';
  const sortBy = state.tblSort || 'ats_score';
  const sortDir = state.tblSortDir || 'desc';
  if (!state.selectedIds) state.selectedIds = new Set();

  const sources = [...new Set(candidates.map(c => c.source).filter(Boolean))].sort();

  const filtered = candidates.filter(c => {
    if (jobFilter !== 'all' && c.job_id !== jobFilter) return false;
    if (stageFilter !== 'all' && c.stage !== stageFilter) return false;
    if (sourceFilter !== 'all' && c.source !== sourceFilter) return false;
    if (search) {
      const hay = `${c.name} ${c.email} ${c.college} ${c.degree} ${c.location} ${(c.tags || []).join(' ')} ${c.resume_text || ''}`.toLowerCase();
      if (!hay.includes(search)) return false;
    }
    return true;
  });

  filtered.sort((a, b) => {
    let av = a[sortBy], bv = b[sortBy];
    if (sortBy === 'ats_score' || sortBy === 'rating') {
      av = Number(av) || 0; bv = Number(bv) || 0;
    } else if (sortBy === 'applied_at') {
      av = new Date(av).getTime(); bv = new Date(bv).getTime();
    } else {
      av = String(av || '').toLowerCase(); bv = String(bv || '').toLowerCase();
    }
    return sortDir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
  });

  const allSelected = filtered.length > 0 && filtered.every(c => state.selectedIds.has(c.id));
  const selCount = [...state.selectedIds].filter(id => candidates.some(c => c.id === id)).length;

  const sortArrow = col => sortBy === col ? (sortDir === 'asc' ? ' ↑' : ' ↓') : '';

  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1>All Candidates</h1>
        <p>Filter, score-rank, bulk-action, and export your NexoraVC talent pool.</p>
      </div>
      <div class="header-actions">
        <button class="btn btn-secondary" data-act="export" title="Export Excel (.xlsx)">${icon('download', 15)} Export Excel</button>
        <button class="btn btn-secondary" data-act="csv">${icon('upload', 15)} Import CSV</button>
        <button class="btn btn-primary" data-act="add">${icon('plus', 15)} Add Candidate</button>
      </div>
    </div>

    <div class="filter-bar">
      <select class="select" id="tb-job">
        <option value="all" ${jobFilter === 'all' ? 'selected' : ''}>All Roles</option>
        ${jobs.map(j => `<option value="${esc(j.id)}" ${jobFilter === j.id ? 'selected' : ''}>${esc(j.title)}</option>`).join('')}
      </select>
      <select class="select" id="tb-stage">
        <option value="all" ${stageFilter === 'all' ? 'selected' : ''}>All Stages</option>
        ${ALL_STAGES.map(s => `<option value="${s.id}" ${stageFilter === s.id ? 'selected' : ''}>${esc(s.label)}</option>`).join('')}
      </select>
      <select class="select" id="tb-source">
        <option value="all" ${sourceFilter === 'all' ? 'selected' : ''}>All Sources</option>
        ${sources.map(s => `<option value="${esc(s)}" ${sourceFilter === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}
      </select>
      <span class="muted" style="margin-left:auto;font-size:12.5px;"><strong>${filtered.length}</strong> of ${candidates.length} candidates</span>
    </div>

    ${selCount > 0 ? `
      <div class="bulk-bar">
        <div><strong>${selCount} selected</strong> <span class="muted">— apply bulk action:</span></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <select class="select" id="bulk-stage" style="padding:5px 9px;">
            <option value="">Move to stage...</option>
            ${ALL_STAGES.map(s => `<option value="${s.id}">${esc(s.label)}</option>`).join('')}
          </select>
          <button class="btn btn-secondary btn-sm" id="bulk-export">${icon('download', 13)} Export Selected</button>
          <button class="btn btn-danger-ghost btn-sm" id="bulk-del">${icon('trash', 13)} Delete</button>
          <button class="btn btn-ghost btn-sm" id="bulk-clear">Clear</button>
        </div>
      </div>` : ''}

    <div class="card">
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th style="width:36px;"><input type="checkbox" id="chk-all" ${allSelected ? 'checked' : ''} /></th>
              <th class="sortable" data-sort="name">Candidate${sortArrow('name')}</th>
              <th class="sortable" data-sort="ats_score">ATS Score${sortArrow('ats_score')}</th>
              <th class="sortable" data-sort="stage">Stage${sortArrow('stage')}</th>
              <th>Matched Skills</th>
              <th class="sortable" data-sort="source">Source${sortArrow('source')}</th>
              <th class="sortable" data-sort="rating">Rating${sortArrow('rating')}</th>
              <th class="sortable" data-sort="applied_at">Applied${sortArrow('applied_at')}</th>
              <th style="width:44px;"></th>
            </tr>
          </thead>
          <tbody>
            ${filtered.length ? filtered.map(c => {
              const st = stageInfo(c.stage);
              return `
                <tr data-id="${esc(c.id)}">
                  <td onclick="event.stopPropagation()"><input type="checkbox" class="row-chk" data-id="${esc(c.id)}" ${state.selectedIds.has(c.id) ? 'checked' : ''} /></td>
                  <td>
                    <div style="display:flex;align-items:center;gap:10px;">
                      <div class="avatar avatar-sm" style="${avatarStyle(c.name)}">${esc(initials(c.name))}</div>
                      <div style="min-width:0;">
                        <div style="font-weight:600;display:flex;align-items:center;gap:5px;">
                          ${esc(c.name)}
                          ${c.is_demo ? '<span class="chip" style="font-size:9.5px;padding:0 5px;">Sample</span>' : ''}
                        </div>
                        <div class="muted" style="font-size:12px;">${esc(c.college || c.email)}</div>
                      </div>
                    </div>
                  </td>
                  <td><span class="score-pill ${scoreClass(c.ats_score)}">${c.ats_score}%</span></td>
                  <td><span class="badge" style="background:${st.bg};color:${st.color}"><span class="stage-dot" style="background:${st.color}"></span>${esc(st.label)}</span></td>
                  <td>
                    <div class="chip-wrap" style="max-width:220px;">
                      ${(c.tags || []).slice(0, 2).map(t => `<span class="chip">${esc(t)}</span>`).join('')}
                      ${(c.tags || []).length > 2 ? `<span class="chip">+${c.tags.length - 2}</span>` : ''}
                    </div>
                  </td>
                  <td class="muted">${esc(c.source)}</td>
                  <td class="tabular">${c.rating ? `<span style="color:#f59e0b;">${'★'.repeat(c.rating)}</span><span class="muted">${'☆'.repeat(5 - c.rating)}</span>` : '<span class="muted">—</span>'}</td>
                  <td class="muted tabular">${relDate(c.applied_at)}</td>
                  <td onclick="event.stopPropagation()">
                    <button class="star-btn ${c.starred ? 'active' : ''}" data-star="${esc(c.id)}" title="Toggle star">${icon('star', 15)}</button>
                  </td>
                </tr>`;
            }).join('') : `<tr><td colspan="9"><div class="empty-state">${icon('users', 28)}<h3>No candidates match these filters</h3><p>Try clearing filters or add your first real applicant.</p></div></td></tr>`}
          </tbody>
        </table>
      </div>
    </div>
  `;

  container.querySelector('#tb-job').onchange = e => { state.jobFilter = e.target.value; renderCandidates(container, ctx); };
  container.querySelector('#tb-stage').onchange = e => { state.tblStage = e.target.value; renderCandidates(container, ctx); };
  container.querySelector('#tb-source').onchange = e => { state.tblSource = e.target.value; renderCandidates(container, ctx); };
  container.querySelector('[data-act="add"]').onclick = () => openModal('add-candidate');
  container.querySelector('[data-act="csv"]').onclick = () => openModal('csv-import');
  container.querySelector('[data-act="export"]').onclick = () =>
    exportCandidatesExcel({
      jobId: jobFilter,
      stage: stageFilter,
      source: sourceFilter,
      search: state.search || ''
    });

  container.querySelectorAll('th.sortable').forEach(th => {
    th.onclick = () => {
      const col = th.dataset.sort;
      if (state.tblSort === col) state.tblSortDir = state.tblSortDir === 'asc' ? 'desc' : 'asc';
      else { state.tblSort = col; state.tblSortDir = col === 'name' ? 'asc' : 'desc'; }
      renderCandidates(container, ctx);
    };
  });

  container.querySelector('#chk-all').onchange = e => {
    filtered.forEach(c => e.target.checked ? state.selectedIds.add(c.id) : state.selectedIds.delete(c.id));
    renderCandidates(container, ctx);
  };
  container.querySelectorAll('.row-chk').forEach(chk => {
    chk.onchange = () => {
      chk.checked ? state.selectedIds.add(chk.dataset.id) : state.selectedIds.delete(chk.dataset.id);
      renderCandidates(container, ctx);
    };
  });

  container.querySelectorAll('tbody tr[data-id]').forEach(tr => {
    tr.onclick = () => openCandidate(tr.dataset.id);
  });

  container.querySelectorAll('[data-star]').forEach(btn => {
    btn.onclick = async () => {
      const c = candidates.find(x => x.id === btn.dataset.star);
      await api.updateCandidate(c.id, { starred: !c.starred });
      await refreshData(false);
    };
  });

  const bulkStage = container.querySelector('#bulk-stage');
  if (bulkStage) {
    bulkStage.onchange = async () => {
      if (!bulkStage.value) return;
      await api.bulkCandidates({ action: 'move', stage: bulkStage.value, ids: [...state.selectedIds] });
      toast(`Moved ${state.selectedIds.size} candidates to ${bulkStage.value}`, 'success');
      state.selectedIds.clear();
      await refreshData(false);
    };
    container.querySelector('#bulk-export').onclick = () => {
      exportCandidatesExcel({
        ids: [...state.selectedIds],
        filename: `nexoravc-selected-${new Date().toISOString().slice(0, 10)}.xlsx`
      });
    };
    container.querySelector('#bulk-clear').onclick = () => { state.selectedIds.clear(); renderCandidates(container, ctx); };
    container.querySelector('#bulk-del').onclick = async () => {
      const ok = await confirmDialog({
        title: 'Delete selected candidates?',
        message: `Permanently delete ${state.selectedIds.size} candidate(s) and their uploaded CVs?`,
        confirmLabel: 'Delete',
        danger: true
      });
      if (!ok) return;
      await api.bulkCandidates({ action: 'delete', ids: [...state.selectedIds] });
      toast(`Deleted ${state.selectedIds.size} candidate(s)`, 'success');
      state.selectedIds.clear();
      await refreshData(false);
    };
  }
}
