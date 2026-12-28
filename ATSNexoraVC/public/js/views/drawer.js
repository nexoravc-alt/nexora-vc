import { icon } from '../icons.js';
import {
  ALL_STAGES, esc, avatarStyle, initials, scoreClass, stageInfo, relDate,
  fmtDateTime, highlightKeywords, toast, copyText, confirmDialog, fillTemplate
} from '../utils.js';
import { renderScoreRing } from '../charts.js';
import { api } from '../api.js';

const RUBRIC_CRITERIA = [
  { key: 'communication', label: 'Communication & Articulation' },
  { key: 'research', label: 'Research & Prospecting Grit' },
  { key: 'followup', label: 'Follow-up Discipline' },
  { key: 'sheets', label: 'Excel / Google Sheets Fluency' },
  { key: 'coachability', label: 'Coachability & Startup Hunger' }
];

export async function openCandidateDrawer(candidateId, ctx, activeTab = 'overview') {
  const root = document.getElementById('drawer-root');
  root.innerHTML = `<div class="drawer-backdrop"><div class="drawer-panel"><div class="empty-mini" style="margin-top:80px;">Loading candidate profile...</div></div></div>`;

  let detail;
  try {
    detail = await api.getCandidate(candidateId);
  } catch (err) {
    root.innerHTML = '';
    toast(err.message, 'error');
    return;
  }

  let { candidate: c, activities, interviews } = detail;
  const job = ctx.jobs.find(j => j.id === c.job_id) || ctx.jobs[0];
  let tab = activeTab;

  const close = () => {
    root.innerHTML = '';
    document.removeEventListener('keydown', onEsc);
  };
  const onEsc = e => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', onEsc);

  function render() {
    const st = stageInfo(c.stage);
    const breakdown = c.score_breakdown?.breakdown || [];
    const answers = c.screening_answers || {};
    const qMap = Object.fromEntries((job?.screening_questions || []).map(q => [q.id, q.label]));
    const isPdf = c.resume_filename && /\.pdf$/i.test(c.resume_filename);

    const tplVars = {
      name: c.name.split(' ')[0],
      full_name: c.name,
      role: job?.title || 'Business Development Intern',
      company: ctx.settings.company_name || 'NexoraVC',
      reply_email: ctx.settings.hiring_email || 'nexoravc@gmail.com',
      work_mode: job?.work_mode || 'Remote (Work from Home)',
      duration: job?.duration || '1 month initially, with possibility of extension'
    };

    root.innerHTML = `
      <div class="drawer-backdrop" id="dw-bg">
        <aside class="drawer-panel" role="dialog" aria-modal="true" aria-label="${esc(c.name)} profile">
          <div class="drawer-head">
            <div class="drawer-head-top">
              <div class="avatar avatar-lg" style="${avatarStyle(c.name)}">${esc(initials(c.name))}</div>
              <div class="drawer-title-wrap">
                <h2>
                  ${esc(c.name)}
                  <button class="star-btn ${c.starred ? 'active' : ''}" id="dw-star" title="Star candidate">${icon('star', 17)}</button>
                  <span class="score-pill ${scoreClass(c.ats_score)}">${c.ats_score}% · ${esc(c.score_grade)}</span>
                </h2>
                <div class="drawer-meta">
                  <a href="mailto:${esc(c.email)}">${icon('mail', 13)} ${esc(c.email)}</a>
                  ${c.phone ? `<span>${icon('phone', 13)} ${esc(c.phone)}</span>` : ''}
                  ${c.location ? `<span>${icon('mapPin', 13)} ${esc(c.location)}</span>` : ''}
                  ${c.college ? `<span>${icon('graduation', 13)} ${esc(c.college)} ${c.grad_year ? `('${esc(c.grad_year.slice(-2))})` : ''}</span>` : ''}
                  ${c.linkedin_url ? `<a href="${esc(c.linkedin_url)}" target="_blank" rel="noopener noreferrer">${icon('external', 13)} LinkedIn</a>` : ''}
                </div>
              </div>
              <button class="btn btn-ghost btn-icon" id="dw-close" title="Close (Esc)">${icon('x', 18)}</button>
            </div>

            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <select class="select" id="dw-stage" style="padding:6px 10px;font-weight:600;border-color:${st.color};">
                ${ALL_STAGES.map(s => `<option value="${s.id}" ${c.stage === s.id ? 'selected' : ''}>Stage: ${esc(s.label)}</option>`).join('')}
              </select>
              <button class="btn btn-secondary btn-sm" id="dw-schedule">${icon('calendar', 14)} Schedule Call</button>
              <button class="btn btn-soft btn-sm" id="dw-email-tab">${icon('mail', 14)} Email</button>
              <span class="muted" style="margin-left:auto;font-size:11.5px;">Applied ${relDate(c.applied_at)} · ${esc(c.source)}</span>
            </div>
          </div>

          <div class="drawer-tabs">
            ${[
              ['overview', 'ATS Match', 'sparkles'],
              ['resume', 'Resume / CV', 'fileText'],
              ['scorecard', 'Scorecard', 'award'],
              ['email', 'Email Hub', 'send'],
              ['timeline', `Timeline (${activities.length})`, 'clock']
            ].map(([id, label, ico]) => `
              <button class="tab-btn ${tab === id ? 'active' : ''}" data-tab="${id}">${icon(ico, 14)} ${esc(label)}</button>
            `).join('')}
          </div>

          <div class="drawer-body">
            ${tab === 'overview' ? `
              <div class="card" style="margin-bottom:16px;">
                <div class="card-body" style="display:flex;align-items:center;gap:20px;flex-wrap:wrap;">
                  ${renderScoreRing(c.ats_score, 84)}
                  <div style="flex:1;min-width:200px;">
                    <div style="font-size:16px;font-weight:800;">${esc(c.score_grade)} for ${esc(job?.title || 'BD Intern')}</div>
                    <p class="muted" style="font-size:12.5px;margin:4px 0 10px;">
                      Weighted ATS score analyzing BD &amp; Sales skills, startup/college domain fit, Sheets/CRM fluency, and communication markers.
                    </p>
                    <button class="btn btn-secondary btn-xs" id="dw-rescore">${icon('refresh', 12)} Re-run ATS Scorer</button>
                  </div>
                </div>
              </div>

              ${breakdown.length ? `
                <h4 style="margin-bottom:10px;font-size:13.5px;">Category Breakdown</h4>
                <div class="card" style="margin-bottom:16px;"><div class="card-body">
                  ${breakdown.map(b => `
                    <div class="bar-row">
                      <div class="bar-row-top">
                        <span><strong>${esc(b.label)}</strong> <span class="muted">(${b.weight}% weight · ${b.matchedCount}/${b.totalKeywords} terms)</span></span>
                        <span class="tabular" style="font-weight:700;">${b.score}%</span>
                      </div>
                      <div class="bar-track">
                        <div class="bar-fill" style="width:${b.score}%;background:${b.score >= 78 ? 'var(--success)' : b.score >= 55 ? 'var(--accent)' : 'var(--warn)'}"></div>
                      </div>
                    </div>`).join('')}
                </div></div>` : ''}

              <div class="grid-even" style="margin-bottom:16px;">
                <div class="card"><div class="card-body">
                  <div style="font-size:12.5px;font-weight:700;margin-bottom:8px;color:var(--success);">Matched Keywords (${(c.matched_keywords || []).length})</div>
                  <div class="chip-wrap">
                    ${(c.matched_keywords || []).length ? c.matched_keywords.map(k => `<span class="chip chip-match">${icon('check', 11)} ${esc(k)}</span>`).join('') : '<span class="muted" style="font-size:12px;">No keyword hits yet.</span>'}
                  </div>
                </div></div>
                <div class="card"><div class="card-body">
                  <div style="font-size:12.5px;font-weight:700;margin-bottom:8px;color:var(--warn);">Missing / Probe in Call (${(c.missing_keywords || []).length})</div>
                  <div class="chip-wrap">
                    ${(c.missing_keywords || []).length ? c.missing_keywords.slice(0, 10).map(k => `<span class="chip chip-miss">${esc(k)}</span>`).join('') : '<span class="muted" style="font-size:12px;">Full coverage!</span>'}
                  </div>
                </div></div>
              </div>

              ${c.cover_note ? `
                <h4 style="margin-bottom:8px;font-size:13.5px;">Candidate Cover Note</h4>
                <div class="card" style="margin-bottom:16px;"><div class="card-body" style="font-size:13px;color:var(--text-secondary);">${esc(c.cover_note)}</div></div>` : ''}

              ${Object.keys(answers).length ? `
                <h4 style="margin-bottom:8px;font-size:13.5px;">Screening Question Answers</h4>
                <div class="card" style="margin-bottom:16px;"><div class="card-body" style="display:flex;flex-direction:column;gap:12px;">
                  ${Object.entries(answers).map(([k, v]) => `
                    <div>
                      <div style="font-size:11.5px;font-weight:600;color:var(--text-muted);">${esc(qMap[k] || k)}</div>
                      <div style="font-size:13px;margin-top:2px;color:var(--text);">${esc(v || '—')}</div>
                    </div>`).join('')}
                </div></div>` : ''}

              <div class="card"><div class="card-body">
                <div style="font-size:12.5px;font-weight:700;margin-bottom:8px;">Tags &amp; Quick Profile Edit</div>
                <div class="chip-wrap" style="margin-bottom:10px;">
                  ${(c.tags || []).map(t => `<span class="chip">${esc(t)} <button data-rm-tag="${esc(t)}" style="border:none;background:none;cursor:pointer;padding:0;color:var(--text-muted);">×</button></span>`).join('')}
                </div>
                <div style="display:flex;gap:8px;">
                  <input class="input" id="dw-new-tag" placeholder="Add tag (e.g. Excel Pro, Cold Caller)" style="flex:1;" />
                  <button class="btn btn-secondary btn-sm" id="dw-add-tag">Add</button>
                </div>
              </div></div>
            ` : ''}

            ${tab === 'resume' ? `
              <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;flex-wrap:wrap;">
                <div style="font-size:13px;">
                  <strong>${esc(c.resume_original_name || 'Resume / Extracted Text')}</strong>
                  <span class="muted"> · Green highlights match ${esc(job?.title || 'JD')} keywords</span>
                </div>
                <div style="display:flex;gap:8px;">
                  ${c.resume_filename ? `<a class="btn btn-secondary btn-sm" href="/api/files/${encodeURIComponent(c.resume_filename)}?download=1">${icon('download', 13)} Download</a>` : ''}
                  <label class="btn btn-soft btn-sm" style="cursor:pointer;">
                    ${icon('upload', 13)} Upload New CV
                    <input type="file" id="dw-cv-file" accept=".pdf,.docx,.doc,.txt,.md" hidden />
                  </label>
                </div>
              </div>

              ${isPdf ? `<iframe class="resume-iframe" src="/api/files/${encodeURIComponent(c.resume_filename)}" title="Resume PDF preview" style="margin-bottom:14px;"></iframe>` : ''}

              <h4 style="font-size:12.5px;margin-bottom:6px;color:var(--text-muted);">Extracted Resume Text with Keyword Highlighting</h4>
              <div class="resume-box">${c.resume_text ? highlightKeywords(c.resume_text, c.matched_keywords || []) : '<span class="muted">No extracted CV text yet. Upload a PDF/DOCX/TXT or paste resume text below.</span>'}</div>

              <div class="divider"></div>
              <div class="form-field">
                <label>Update / Paste Resume Text (auto re-scores on save)</label>
                <textarea class="textarea" id="dw-resume-edit" rows="5" placeholder="Paste CV text here...">${esc(c.resume_text || '')}</textarea>
                <div style="display:flex;justify-content:flex-end;margin-top:6px;">
                  <button class="btn btn-primary btn-sm" id="dw-save-resume">Save &amp; Re-score CV</button>
                </div>
              </div>
            ` : ''}

            ${tab === 'scorecard' ? `
              <p class="muted" style="font-size:12.5px;margin-bottom:14px;">Evaluate ${esc(c.name)} across NexoraVC’s Business Development Intern hiring rubric.</p>
              <div class="card" style="margin-bottom:16px;"><div class="card-body">
                ${RUBRIC_CRITERIA.map(cr => {
                  const val = Number(c.scorecard?.[cr.key] || 0);
                  return `
                    <div style="display:flex;align-items:center;justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--border);">
                      <span style="font-weight:600;font-size:13px;">${esc(cr.label)}</span>
                      <div class="rating-stars" data-crit="${cr.key}">
                        ${[1, 2, 3, 4, 5].map(n => `<button class="rating-star ${n <= val ? 'on' : ''}" data-val="${n}" title="${n}/5">★</button>`).join('')}
                      </div>
                    </div>`;
                }).join('')}

                <div style="margin-top:16px;">
                  <div style="font-size:12.5px;font-weight:700;margin-bottom:8px;">Hiring Recommendation</div>
                  <div class="rec-pills">
                    ${[
                      ['Strong Yes', 'active-strong'],
                      ['Yes', 'active-yes'],
                      ['Maybe', 'active-maybe'],
                      ['No', 'active-no']
                    ].map(([lbl, cls]) => `<button class="rec-pill ${c.recommendation === lbl ? cls : ''}" data-rec="${lbl}">${lbl}</button>`).join('')}
                  </div>
                </div>
              </div></div>

              <div class="form-field">
                <label>Save Evaluation Summary Note</label>
                <textarea class="textarea" id="dw-eval-note" placeholder="Strengths, concerns, follow-up questions for final call..."></textarea>
              </div>
              <div style="display:flex;justify-content:flex-end;margin-top:10px;">
                <button class="btn btn-primary" id="dw-save-scorecard">Save Scorecard</button>
              </div>

              ${interviews.length ? `
                <div class="divider"></div>
                <h4 style="font-size:13.5px;margin-bottom:8px;">Scheduled Interviews</h4>
                ${interviews.map(i => `
                  <div class="tl-item" style="margin-bottom:8px;">
                    <div class="tl-dot">${icon('video', 14)}</div>
                    <div style="flex:1;">
                      <div class="tl-title">${esc(i.title)} <span class="badge badge-info">${esc(i.status)}</span></div>
                      <div class="tl-body">${esc(fmtDateTime(i.scheduled_at))} · ${esc(i.mode)} · ${esc(i.interviewer)}</div>
                      ${i.meeting_link ? `<a href="${esc(i.meeting_link)}" target="_blank" rel="noopener noreferrer" style="font-size:12px;">Join Meeting Link ${icon('external', 11)}</a>` : ''}
                    </div>
                  </div>`).join('')}` : ''}

            ` : ''}

            ${tab === 'email' ? `
              <p class="muted" style="font-size:12.5px;margin-bottom:12px;">Choose a NexoraVC template, customize the message, copy it, open in Gmail/Mail, and log it straight to the timeline.</p>
              <div class="form-field" style="margin-bottom:12px;">
                <label>Template</label>
                <select class="select" id="dw-tpl-select">
                  ${ctx.templates.map(t => `<option value="${esc(t.id)}">${esc(t.name)}</option>`).join('')}
                </select>
              </div>
              <div class="form-field" style="margin-bottom:12px;">
                <label>Subject Line</label>
                <input class="input" id="dw-email-subj" value="${esc(fillTemplate(ctx.templates[0]?.subject || '', tplVars))}" />
              </div>
              <div class="form-field" style="margin-bottom:14px;">
                <label>Message Body</label>
                <textarea class="textarea" id="dw-email-body" rows="11">${esc(fillTemplate(ctx.templates[0]?.body || '', tplVars))}</textarea>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button class="btn btn-primary btn-sm" id="dw-email-mailto">${icon('send', 14)} Open in Email App</button>
                <button class="btn btn-secondary btn-sm" id="dw-email-copy">${icon('copy', 14)} Copy Body</button>
                <button class="btn btn-soft btn-sm" id="dw-email-log">${icon('check', 14)} Log as Sent</button>
              </div>
            ` : ''}

            ${tab === 'timeline' ? `
              <div style="display:flex;gap:8px;margin-bottom:16px;">
                <input class="input" id="dw-note-input" placeholder="Add an internal note about ${esc(c.name)}..." style="flex:1;" />
                <button class="btn btn-primary btn-sm" id="dw-note-add">Add Note</button>
              </div>
              <div class="timeline">
                ${activities.map(a => {
                  const ico = a.type === 'stage_change' ? 'arrowRight'
                    : a.type === 'email_sent' ? 'mail'
                    : a.type === 'interview' ? 'video'
                    : a.type === 'assignment' ? 'clipboard'
                    : a.type === 'score_update' ? 'award'
                    : 'note';
                  return `
                    <div class="tl-item">
                      <div class="tl-dot">${icon(ico, 14)}</div>
                      <div style="flex:1;min-width:0;">
                        <div class="tl-title">${esc(a.title)}</div>
                        ${a.body ? `<div class="tl-body">${esc(a.body)}</div>` : ''}
                        <div class="tl-time">${esc(a.author)} · ${fmtDateTime(a.created_at)}</div>
                      </div>
                    </div>`;
                }).join('')}
              </div>
            ` : ''}
          </div>

          <div class="drawer-foot">
            <button class="btn btn-danger-ghost btn-sm" id="dw-delete">${icon('trash', 14)} Delete Candidate</button>
            <div style="display:flex;gap:8px;">
              <button class="btn btn-secondary btn-sm" id="dw-copy-email">${icon('copy', 13)} Copy Email</button>
              <button class="btn btn-primary btn-sm" id="dw-done">Done</button>
            </div>
          </div>
        </aside>
      </div>
    `;

    // Close handlers
    root.querySelector('#dw-close').onclick = close;
    root.querySelector('#dw-done').onclick = close;
    root.querySelector('#dw-bg').onclick = e => { if (e.target.id === 'dw-bg') close(); };
    root.querySelector('#dw-copy-email').onclick = () => copyText(c.email, `Copied ${c.email}`);

    // Tabs
    root.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; render(); });
    root.querySelector('#dw-email-tab').onclick = () => { tab = 'email'; render(); };

    // Star & stage
    root.querySelector('#dw-star').onclick = async () => {
      c = await api.updateCandidate(c.id, { starred: !c.starred });
      await ctx.refreshData(false);
      render();
    };
    root.querySelector('#dw-stage').onchange = async e => {
      const next = e.target.value;
      c = await api.updateCandidate(c.id, { stage: next });
      detail = await api.getCandidate(c.id);
      activities = detail.activities;
      toast(`Moved ${c.name} to ${next}`, 'success');
      await ctx.refreshData(false);
      render();
    };

    root.querySelector('#dw-schedule').onclick = () => ctx.openModal('schedule-interview', { candidate: c, onDone: async () => {
      detail = await api.getCandidate(c.id);
      ({ candidate: c, activities, interviews } = detail);
      render();
    }});

    root.querySelector('#dw-delete').onclick = async () => {
      const ok = await confirmDialog({
        title: `Delete ${c.name}?`,
        message: 'This removes the candidate, timeline history, interviews, and uploaded CV permanently.',
        confirmLabel: 'Delete Permanently',
        danger: true
      });
      if (!ok) return;
      await api.deleteCandidate(c.id);
      toast(`Deleted ${c.name}`, 'success');
      close();
      await ctx.refreshData(false);
    };

    // Overview specific handlers
    const rescoreBtn = root.querySelector('#dw-rescore');
    if (rescoreBtn) rescoreBtn.onclick = async () => {
      c = await api.updateCandidate(c.id, { rescore: true });
      toast(`ATS Score refreshed: ${c.ats_score}%`, 'success');
      await ctx.refreshData(false);
      render();
    };

    const addTagBtn = root.querySelector('#dw-add-tag');
    if (addTagBtn) addTagBtn.onclick = async () => {
      const inp = root.querySelector('#dw-new-tag');
      const val = inp.value.trim();
      if (!val) return;
      const tags = [...new Set([...(c.tags || []), val])];
      c = await api.updateCandidate(c.id, { tags });
      await ctx.refreshData(false);
      render();
    };
    root.querySelectorAll('[data-rm-tag]').forEach(btn => {
      btn.onclick = async () => {
        const tags = (c.tags || []).filter(t => t !== btn.dataset.rmTag);
        c = await api.updateCandidate(c.id, { tags });
        await ctx.refreshData(false);
        render();
      };
    });

    // Resume handlers
    const cvFile = root.querySelector('#dw-cv-file');
    if (cvFile) cvFile.onchange = async () => {
      if (!cvFile.files[0]) return;
      const fd = new FormData();
      fd.append('resume', cvFile.files[0]);
      c = await api.uploadCandidateResume(c.id, fd);
      toast('Resume uploaded & re-scored!', 'success');
      await ctx.refreshData(false);
      render();
    };
    const saveResBtn = root.querySelector('#dw-save-resume');
    if (saveResBtn) saveResBtn.onclick = async () => {
      const text = root.querySelector('#dw-resume-edit').value;
      c = await api.updateCandidate(c.id, { resume_text: text });
      toast(`CV saved · New ATS Score: ${c.ats_score}%`, 'success');
      await ctx.refreshData(false);
      render();
    };

    // Scorecard handlers
    let draftCard = { ...(c.scorecard || {}) };
    let draftRec = c.recommendation || '';
    root.querySelectorAll('.rating-stars').forEach(group => {
      const key = group.dataset.crit;
      group.querySelectorAll('.rating-star').forEach(star => {
        star.onclick = () => {
          const val = Number(star.dataset.val);
          draftCard[key] = val;
          group.querySelectorAll('.rating-star').forEach(s => s.classList.toggle('on', Number(s.dataset.val) <= val));
        };
      });
    });
    root.querySelectorAll('[data-rec]').forEach(pill => {
      pill.onclick = () => {
        draftRec = pill.dataset.rec;
        root.querySelectorAll('[data-rec]').forEach(p => {
          p.className = 'rec-pill';
          if (p.dataset.rec === draftRec) {
            p.classList.add(draftRec === 'Strong Yes' ? 'active-strong' : draftRec === 'Yes' ? 'active-yes' : draftRec === 'Maybe' ? 'active-maybe' : 'active-no');
          }
        });
      };
    });
    const saveScBtn = root.querySelector('#dw-save-scorecard');
    if (saveScBtn) saveScBtn.onclick = async () => {
      c = await api.updateCandidate(c.id, { scorecard: draftCard, recommendation: draftRec });
      const note = root.querySelector('#dw-eval-note').value.trim();
      if (note) await api.addActivity(c.id, { type: 'note', title: 'Evaluation Note', body: note });
      detail = await api.getCandidate(c.id);
      activities = detail.activities;
      toast('Scorecard saved!', 'success');
      await ctx.refreshData(false);
      render();
    };

    // Email hub handlers
    const tplSel = root.querySelector('#dw-tpl-select');
    if (tplSel) {
      tplSel.onchange = () => {
        const tpl = ctx.templates.find(t => t.id === tplSel.value);
        if (!tpl) return;
        root.querySelector('#dw-email-subj').value = fillTemplate(tpl.subject, tplVars);
        root.querySelector('#dw-email-body').value = fillTemplate(tpl.body, tplVars);
      };
      root.querySelector('#dw-email-copy').onclick = () => copyText(root.querySelector('#dw-email-body').value, 'Email body copied!');
      root.querySelector('#dw-email-mailto').onclick = () => {
        const subj = encodeURIComponent(root.querySelector('#dw-email-subj').value);
        const body = encodeURIComponent(root.querySelector('#dw-email-body').value);
        window.open(`mailto:${encodeURIComponent(c.email)}?subject=${subj}&body=${body}`, '_blank');
      };
      root.querySelector('#dw-email-log').onclick = async () => {
        const subj = root.querySelector('#dw-email-subj').value;
        const body = root.querySelector('#dw-email-body').value;
        activities = await api.addActivity(c.id, { type: 'email_sent', title: `Email logged: ${subj}`, body });
        toast('Logged email to candidate timeline', 'success');
        tab = 'timeline';
        render();
      };
    }

    // Timeline notes
    const noteAdd = root.querySelector('#dw-note-add');
    if (noteAdd) noteAdd.onclick = async () => {
      const inp = root.querySelector('#dw-note-input');
      if (!inp.value.trim()) return;
      activities = await api.addActivity(c.id, { type: 'note', title: 'Internal Note', body: inp.value.trim() });
      toast('Note added', 'success');
      render();
    };
  }

  render();
}
