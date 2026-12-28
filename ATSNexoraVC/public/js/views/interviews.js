import { icon } from '../icons.js';
import { esc, fmtDateTime, scoreClass, toast, confirmDialog } from '../utils.js';
import { api } from '../api.js';

export function renderInterviews(container, ctx) {
  const { interviews, candidates, openCandidate, openModal, refreshData } = ctx;
  const scheduled = interviews.filter(i => i.status === 'scheduled');
  const completed = interviews.filter(i => i.status !== 'scheduled');

  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1>Interviews</h1>
        <p>Schedule and track screening calls and interviews with your candidates.</p>
      </div>
      <div class="header-actions">
        <button class="btn btn-primary" data-act="new-int">${icon('plus', 15)} Schedule Interview</button>
      </div>
    </div>

    <div class="card" style="margin-bottom:16px;">
      <div class="card-header">
        <h3>${icon('video', 15)} Upcoming Interviews (${scheduled.length})</h3>
      </div>
      <div class="card-body">
        ${scheduled.length ? scheduled.map(i => `
          <div class="tl-item" style="margin-bottom:10px;">
            <div class="tl-dot">${icon('calendar', 15)}</div>
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                <button class="btn-ghost" style="border:none;background:none;padding:0;font-weight:700;font-size:14px;cursor:pointer;color:var(--text);" data-cand="${esc(i.candidate_id)}">
                  ${esc(i.candidate_name)}
                </button>
                <span class="score-pill ${scoreClass(i.candidate_score)}">${i.candidate_score}%</span>
              </div>
              <div style="font-size:12.5px;font-weight:500;margin-top:2px;">${esc(i.title)}</div>
              <div class="muted" style="font-size:12px;margin-top:3px;">${esc(fmtDateTime(i.scheduled_at))} · ${i.duration_mins}m · ${esc(i.mode)}</div>
              ${i.notes ? `<div class="tl-body" style="font-size:12px;">${esc(i.notes)}</div>` : ''}
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
                ${i.meeting_link ? `<a class="btn btn-primary btn-xs" href="${esc(i.meeting_link)}" target="_blank" rel="noopener noreferrer">${icon('external', 12)} Join</a>` : ''}
                <button class="btn btn-secondary btn-xs" data-complete-int="${esc(i.id)}">${icon('check', 12)} Mark Completed</button>
                <button class="btn btn-danger-ghost btn-xs" data-del-int="${esc(i.id)}">Cancel</button>
              </div>
            </div>
          </div>`).join('') : '<div class="empty-mini">No upcoming interviews scheduled.</div>'}
      </div>
    </div>

    ${completed.length ? `
      <div class="card">
        <div class="card-header"><h3>Past &amp; Completed Interviews (${completed.length})</h3></div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Candidate</th><th>Session</th><th>Date</th><th>Interviewer</th><th>Status</th></tr></thead>
            <tbody>
              ${completed.map(i => `
                <tr data-cand="${esc(i.candidate_id)}">
                  <td><strong>${esc(i.candidate_name)}</strong></td>
                  <td>${esc(i.title)}</td>
                  <td class="muted">${esc(fmtDateTime(i.scheduled_at))}</td>
                  <td class="muted">${esc(i.interviewer)}</td>
                  <td><span class="badge badge-success">${esc(i.status)}</span></td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>` : ''}
  `;

  container.querySelector('[data-act="new-int"]').onclick = () => {
    if (!candidates.length) return toast('Add a candidate first', 'info');
    openModal('schedule-interview', { candidate: null });
  };
  container.querySelectorAll('[data-cand]').forEach(el => el.onclick = () => openCandidate(el.dataset.cand));
  container.querySelectorAll('[data-complete-int]').forEach(b => b.onclick = async () => {
    await api.updateInterview(b.dataset.completeInt, { status: 'completed' });
    toast('Interview marked completed', 'success');
    await refreshData(false);
  });
  container.querySelectorAll('[data-del-int]').forEach(b => b.onclick = async () => {
    const ok = await confirmDialog({ title: 'Cancel interview?', message: 'Remove this scheduled interview from the calendar?', confirmLabel: 'Cancel Interview', danger: true });
    if (!ok) return;
    await api.deleteInterview(b.dataset.delInt);
    toast('Interview removed', 'success');
    await refreshData(false);
  });
}
