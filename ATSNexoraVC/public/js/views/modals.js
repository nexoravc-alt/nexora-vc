import { icon } from '../icons.js';
import { esc, scoreClass, toast } from '../utils.js';
import { api } from '../api.js';

export function openModalByName(name, payload = {}, ctx) {
  const root = document.getElementById('modal-root');
  if (name === 'add-candidate') return showAddCandidateModal(root, ctx, payload.prefill || null);
  if (name === 'parse-email') return showParseEmailModal(root, ctx);
  if (name === 'csv-import') return showCsvImportModal(root, ctx);
  if (name === 'schedule-interview') return showInterviewModal(root, ctx, payload);
  if (name === 'job-editor') return showJobEditorModal(root, ctx, payload.job);
}

function makeModal(root, html, cls = '') {
  const wrap = document.createElement('div');
  wrap.className = 'modal-backdrop';
  wrap.innerHTML = `<div class="modal-card ${cls}" role="dialog" aria-modal="true">${html}</div>`;
  const close = () => wrap.remove();
  wrap.onclick = e => { if (e.target === wrap) close(); };
  wrap.querySelectorAll('[data-close]').forEach(b => b.onclick = close);
  root.appendChild(wrap);
  return { wrap, close };
}

function showAddCandidateModal(root, ctx, prefill = null) {
  let chosenFile = null;
  const { wrap, close } = makeModal(root, `
    <div class="modal-header">
      <h3>${prefill ? 'Confirm Parsed Candidate' : 'Add Candidate'}</h3>
      <button class="btn btn-ghost btn-icon" data-close>${icon('x', 18)}</button>
    </div>
    <form class="modal-body" id="add-cand-form">
      <div class="form-grid">
        <div class="form-field">
          <label>Full Name *</label>
          <input class="input" name="name" required value="${esc(prefill?.name || '')}" placeholder="e.g. Aarav Kulkarni" />
        </div>
        <div class="form-field">
          <label>Email *</label>
          <input class="input" name="email" type="email" required value="${esc(prefill?.email || '')}" placeholder="candidate@email.com" />
        </div>
        <div class="form-field">
          <label>Phone</label>
          <input class="input" name="phone" value="${esc(prefill?.phone || '')}" placeholder="+91 ..." />
        </div>
        <div class="form-field">
          <label>LinkedIn URL</label>
          <input class="input" name="linkedin_url" value="${esc(prefill?.linkedin_url || '')}" placeholder="https://linkedin.com/in/..." />
        </div>
        <div class="form-field">
          <label>College / University</label>
          <input class="input" name="college" value="${esc(prefill?.college || '')}" placeholder="Institution name" />
        </div>
        <div class="form-field">
          <label>Grad Year / Location</label>
          <input class="input" name="grad_year" value="${esc(prefill?.grad_year || '')}" placeholder="e.g. 2026" />
        </div>
        <div class="form-field">
          <label>Role</label>
          <select class="select" name="job_id">
            ${ctx.jobs.map(j => `<option value="${esc(j.id)}">${esc(j.title)}</option>`).join('')}
          </select>
        </div>
        <div class="form-field">
          <label>Source</label>
          <select class="select" name="source">
            ${['Email (nexoravc@gmail.com)', 'LinkedIn', 'Career Portal', 'College Outreach', 'Referral', 'Other'].map(s =>
              `<option ${prefill?.source === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}
          </select>
        </div>
        <div class="form-field full">
          <label>Skills / Tags (comma-separated)</label>
          <input class="input" name="tags" value="${esc((prefill?.tags || []).join(', '))}" placeholder="Lead Generation, Excel / Sheets, LinkedIn Outreach" />
        </div>
        <div class="form-field full">
          <label>Upload CV (optional PDF, DOCX, TXT)</label>
          <input class="input" type="file" id="ac-file" accept=".pdf,.docx,.doc,.txt,.md" />
        </div>
        <div class="form-field full">
          <label>Resume Text / Cover Note (used for instant ATS scoring)</label>
          <textarea class="textarea" name="resume_text" rows="5" placeholder="Paste resume text or key highlights...">${esc(prefill?.resume_text || '')}</textarea>
        </div>
      </div>
      <div class="modal-footer" style="margin:4px -22px -18px;">
        <button type="button" class="btn btn-ghost" data-close>Cancel</button>
        <button type="submit" class="btn btn-primary">${icon('plus', 14)} Save &amp; Auto-Score</button>
      </div>
    </form>
  `, 'modal-lg');

  wrap.querySelector('#ac-file').onchange = e => { chosenFile = e.target.files[0] || null; };
  wrap.querySelector('#add-cand-form').onsubmit = async e => {
    e.preventDefault();
    const f = e.target;
    const fd = new FormData();
    ['name', 'email', 'phone', 'linkedin_url', 'college', 'grad_year', 'job_id', 'source', 'resume_text'].forEach(k => fd.append(k, f[k].value.trim()));
    fd.append('tags', JSON.stringify(f.tags.value.split(',').map(s => s.trim()).filter(Boolean)));
    if (chosenFile) fd.append('resume', chosenFile);
    if (prefill?.fileInfo?.filename) {
      fd.append('resume_filename', prefill.fileInfo.filename);
      fd.append('resume_original_name', prefill.fileInfo.originalName);
      fd.append('resume_mime', prefill.fileInfo.mimeType);
    }
    try {
      const created = await api.createCandidate(fd);
      toast(`Added ${created.name} · ATS Score: ${created.ats_score}%`, 'success');
      close();
      await ctx.refreshData(false);
      ctx.openCandidate(created.id);
    } catch (err) {
      toast(err.message, 'error');
    }
  };
}

function showParseEmailModal(root, ctx) {
  let fileInfo = null;
  let lastParsed = null;

  const { wrap, close } = makeModal(root, `
    <div class="modal-header">
      <h3>${icon('sparkles', 17)} Email &amp; CV Auto-Parser</h3>
      <button class="btn btn-ghost btn-icon" data-close>${icon('x', 18)}</button>
    </div>
    <div class="modal-body">
      <p class="muted" style="font-size:13px;">
        Perfect for applications arriving at <strong>${esc(ctx.settings.hiring_email || 'nexoravc@gmail.com')}</strong> with subject
        <em>"${esc(ctx.settings.default_subject || 'Business Development Intern')}"</em>. Paste the email or drop a PDF/DOCX/TXT resume to auto-extract contact info &amp; ATS score!
      </p>
      <div class="dropzone" id="pe-drop">
        ${icon('upload', 20)}
        <div style="font-weight:600;margin-top:4px;" id="pe-file-lbl">Drop a CV file (.pdf, .docx, .txt) or click to browse</div>
        <input type="file" id="pe-file" accept=".pdf,.docx,.doc,.txt,.md" hidden />
      </div>
      <div class="form-field">
        <label>Or paste email body / raw CV text</label>
        <textarea class="textarea" id="pe-text" rows="6" placeholder="Subject: Business Development Intern&#10;Hi NexoraVC team, I'm Rahul Sharma (rahul@gmail.com, +91 9876543210), B.Tech student at VIT Vellore..."></textarea>
      </div>
      <div id="pe-preview"></div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-ghost" data-close>Cancel</button>
      <button class="btn btn-secondary" id="pe-run">${icon('sparkles', 14)} Extract &amp; Preview Score</button>
      <button class="btn btn-primary" id="pe-continue" disabled>Review &amp; Add Candidate</button>
    </div>
  `, 'modal-lg');

  const fileInp = wrap.querySelector('#pe-file');
  const drop = wrap.querySelector('#pe-drop');
  const fileLbl = wrap.querySelector('#pe-file-lbl');
  const runBtn = wrap.querySelector('#pe-run');
  const contBtn = wrap.querySelector('#pe-continue');
  const preview = wrap.querySelector('#pe-preview');

  async function runParse(file = null) {
    try {
      let res;
      if (file) {
        const fd = new FormData();
        fd.append('resume', file);
        fd.append('job_id', ctx.jobs[0]?.id || '');
        res = await api.parseCv(fd);
        fileInfo = res.file;
        wrap.querySelector('#pe-text').value = res.parsed.resume_text || '';
      } else {
        const text = wrap.querySelector('#pe-text').value.trim();
        if (!text) return toast('Paste an email/CV or drop a file first', 'info');
        res = await api.parseCv({ text, job_id: ctx.jobs[0]?.id || '' });
      }
      lastParsed = { ...res.parsed, source: 'Email (nexoravc@gmail.com)', fileInfo };
      contBtn.disabled = false;
      preview.innerHTML = `
        <div class="card" style="background:var(--bg);"><div class="card-body">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
            <strong>Extracted Profile</strong>
            <span class="score-pill ${scoreClass(res.score.score)}">${res.score.score}% · ${esc(res.score.grade)}</span>
          </div>
          <div class="form-grid" style="font-size:12.5px;">
            <div><span class="muted">Name:</span> <strong>${esc(res.parsed.name || '—')}</strong></div>
            <div><span class="muted">Email:</span> <strong>${esc(res.parsed.email || '—')}</strong></div>
            <div><span class="muted">Phone:</span> ${esc(res.parsed.phone || '—')}</div>
            <div><span class="muted">College:</span> ${esc(res.parsed.college || '—')}</div>
          </div>
          <div class="chip-wrap" style="margin-top:8px;">
            ${(res.parsed.tags || []).map(t => `<span class="chip chip-match">${esc(t)}</span>`).join('') || '<span class="muted" style="font-size:12px;">No skill tags detected</span>'}
          </div>
        </div></div>`;
    } catch (err) {
      toast(err.message, 'error');
    }
  }

  drop.onclick = () => fileInp.click();
  fileInp.onchange = () => {
    const f = fileInp.files[0];
    if (f) { fileLbl.textContent = `Parsing: ${f.name}...`; runParse(f).then(() => fileLbl.textContent = `Loaded: ${f.name}`); }
  };
  drop.ondragover = e => { e.preventDefault(); drop.classList.add('drag-over'); };
  drop.ondragleave = () => drop.classList.remove('drag-over');
  drop.ondrop = e => {
    e.preventDefault(); drop.classList.remove('drag-over');
    const f = e.dataTransfer.files[0];
    if (f) { fileLbl.textContent = `Parsing: ${f.name}...`; runParse(f).then(() => fileLbl.textContent = `Loaded: ${f.name}`); }
  };

  runBtn.onclick = () => runParse(null);
  contBtn.onclick = () => { close(); showAddCandidateModal(root, ctx, lastParsed); };
}

function showCsvImportModal(root, ctx) {
  const { wrap, close } = makeModal(root, `
    <div class="modal-header">
      <h3>${icon('upload', 17)} Bulk CSV Import</h3>
      <button class="btn btn-ghost btn-icon" data-close>${icon('x', 18)}</button>
    </div>
    <div class="modal-body">
      <p class="muted" style="font-size:13px;">
        Import multiple applicants from a Google Sheets / Excel tracker exported as CSV. Expected header columns:
        <code>name, email, phone, college, linkedin_url, source, tags, resume_text</code>
      </p>
      <div class="form-field">
        <label>Target Role</label>
        <select class="select" id="csv-job">
          ${ctx.jobs.map(j => `<option value="${esc(j.id)}">${esc(j.title)}</option>`).join('')}
        </select>
      </div>
      <div class="form-field">
        <label>Choose CSV File</label>
        <input type="file" class="input" id="csv-file" accept=".csv,text/csv" />
      </div>
      <div id="csv-status" class="muted" style="font-size:12.5px;"></div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-ghost" data-close>Cancel</button>
      <button class="btn btn-primary" id="csv-go" disabled>Import &amp; Auto-Score</button>
    </div>
  `);

  let parsedRows = [];
  wrap.querySelector('#csv-file').onchange = async e => {
    const f = e.target.files[0];
    if (!f) return;
    const text = await f.text();
    parsedRows = parseCsv(text);
    wrap.querySelector('#csv-status').textContent = `Detected ${parsedRows.length} valid candidate row(s) ready to import.`;
    wrap.querySelector('#csv-go').disabled = parsedRows.length === 0;
  };
  wrap.querySelector('#csv-go').onclick = async () => {
    const res = await api.importBatch({ job_id: wrap.querySelector('#csv-job').value, candidates: parsedRows });
    toast(`Imported ${res.count} candidate(s) & auto-scored!`, 'success');
    close();
    await ctx.refreshData(false);
  };
}

function parseCsv(text) {
  const lines = text.split(/\r?\n/).filter(l => l.trim());
  if (lines.length < 2) return [];
  const splitLine = line => {
    const out = []; let cur = ''; let q = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') { q = !q; continue; }
      if (ch === ',' && !q) { out.push(cur.trim()); cur = ''; continue; }
      cur += ch;
    }
    out.push(cur.trim());
    return out;
  };
  const headers = splitLine(lines[0]).map(h => h.toLowerCase().replace(/\s+/g, '_'));
  return lines.slice(1).map(l => {
    const vals = splitLine(l);
    const obj = {};
    headers.forEach((h, i) => { obj[h] = vals[i] || ''; });
    if (!obj.linkedin_url && obj.linkedin) obj.linkedin_url = obj.linkedin;
    return obj;
  }).filter(r => r.name && r.email);
}

function showInterviewModal(root, ctx, { candidate, onDone } = {}) {
  const tomorrow = new Date(Date.now() + 24 * 3600 * 1000);
  tomorrow.setMinutes(0, 0, 0);
  const localIso = new Date(tomorrow.getTime() - tomorrow.getTimezoneOffset() * 60000).toISOString().slice(0, 16);

  const { wrap, close } = makeModal(root, `
    <div class="modal-header">
      <h3>${icon('calendar', 17)} Schedule Interview</h3>
      <button class="btn btn-ghost btn-icon" data-close>${icon('x', 18)}</button>
    </div>
    <form class="modal-body" id="int-form">
      <div class="form-grid">
        <div class="form-field full">
          <label>Candidate</label>
          <select class="select" name="candidate_id">
            ${ctx.candidates.map(c => `<option value="${esc(c.id)}" ${candidate?.id === c.id ? 'selected' : ''}>${esc(c.name)} (${c.ats_score}%)</option>`).join('')}
          </select>
        </div>
        <div class="form-field full">
          <label>Interview Title</label>
          <input class="input" name="title" value="Intro & Pitch Call — Business Development Intern" required />
        </div>
        <div class="form-field">
          <label>Date &amp; Time</label>
          <input class="input" name="scheduled_at" type="datetime-local" value="${localIso}" required />
        </div>
        <div class="form-field">
          <label>Duration (mins)</label>
          <select class="select" name="duration_mins">
            <option value="15">15 mins</option>
            <option value="20">20 mins</option>
            <option value="30" selected>30 mins</option>
            <option value="45">45 mins</option>
          </select>
        </div>
        <div class="form-field">
          <label>Mode</label>
          <select class="select" name="mode"><option>Google Meet</option><option>Zoom</option><option>Phone Call</option></select>
        </div>
        <div class="form-field">
          <label>Interviewer</label>
          <input class="input" name="interviewer" value="${esc(ctx.settings.recruiter_name || 'Hiring Team — NexoraVC')}" />
        </div>
        <div class="form-field full">
          <label>Meeting Link</label>
          <input class="input" name="meeting_link" placeholder="https://meet.google.com/..." />
        </div>
        <div class="form-field full">
          <label>Interview Notes / Agenda</label>
          <textarea class="textarea" name="notes" rows="3" placeholder="e.g. Review mock outreach message, test research instincts & availability..."></textarea>
        </div>
      </div>
      <div class="modal-footer" style="margin:4px -22px -18px;">
        <button type="button" class="btn btn-ghost" data-close>Cancel</button>
        <button type="submit" class="btn btn-primary">Schedule Interview</button>
      </div>
    </form>
  `);

  wrap.querySelector('#int-form').onsubmit = async e => {
    e.preventDefault();
    const f = e.target;
    await api.createInterview({
      candidate_id: f.candidate_id.value,
      title: f.title.value,
      scheduled_at: new Date(f.scheduled_at.value).toISOString(),
      duration_mins: Number(f.duration_mins.value),
      mode: f.mode.value,
      interviewer: f.interviewer.value,
      meeting_link: f.meeting_link.value.trim(),
      notes: f.notes.value.trim()
    });
    toast('Interview scheduled!', 'success');
    close();
    await ctx.refreshData(false);
    if (onDone) await onDone();
  };
}

function showJobEditorModal(root, ctx, job) {
  const cats = job?.scoring_rubric?.categories || [
    { id: 'core', label: 'Core Skills', weight: 50, keywords: ['lead generation', 'sales', 'outreach', 'communication'] },
    { id: 'tools', label: 'Tools & Domain', weight: 50, keywords: ['excel', 'google sheets', 'linkedin', 'research'] }
  ];

  const { wrap, close } = makeModal(root, `
    <div class="modal-header">
      <h3>${job ? `Edit Role — ${esc(job.title)}` : 'Create New Job Role'}</h3>
      <button class="btn btn-ghost btn-icon" data-close>${icon('x', 18)}</button>
    </div>
    <form class="modal-body" id="job-form">
      <div class="form-grid">
        <div class="form-field">
          <label>Job Title *</label>
          <input class="input" name="title" required value="${esc(job?.title || '')}" placeholder="e.g. Business Development Intern" />
        </div>
        <div class="form-field">
          <label>Department</label>
          <input class="input" name="department" value="${esc(job?.department || 'Growth & Sales')}" />
        </div>
        <div class="form-field">
          <label>Work Mode</label>
          <input class="input" name="work_mode" value="${esc(job?.work_mode || 'Remote (Work from Home)')}" />
        </div>
        <div class="form-field">
          <label>Duration</label>
          <input class="input" name="duration" value="${esc(job?.duration || '1 month initially, with the possibility of extension')}" />
        </div>
        <div class="form-field">
          <label>Email Subject Line</label>
          <input class="input" name="email_subject" value="${esc(job?.email_subject || 'Business Development Intern')}" />
        </div>
        <div class="form-field">
          <label>Target Hires</label>
          <input class="input" name="target_hires" type="number" min="1" value="${job?.target_hires || 3}" />
        </div>
        <div class="form-field full">
          <label>Compensation / Perks Label</label>
          <input class="input" name="stipend" value="${esc(job?.stipend || 'Performance-based + Certificate + LOR')}" />
        </div>
        <div class="form-field full">
          <label>Summary</label>
          <textarea class="textarea" name="summary" rows="2">${esc(job?.summary || '')}</textarea>
        </div>
        <div class="form-field full">
          <label>Key Responsibilities (one per line)</label>
          <textarea class="textarea" name="responsibilities" rows="4">${esc((job?.responsibilities || []).join('\n'))}</textarea>
        </div>
        <div class="form-field full">
          <label>Who Can Apply / Requirements (one per line)</label>
          <textarea class="textarea" name="requirements" rows="3">${esc((job?.requirements || []).join('\n'))}</textarea>
        </div>
        <div class="form-field full">
          <label>Hashtags</label>
          <input class="input" name="hashtags" value="${esc(job?.hashtags || '#Hiring #Internship #WorkFromHome #NexoraVC')}" />
        </div>
        <div class="form-field full">
          <label>ATS Scoring Keywords (Category | Weight | kw1, kw2, ... — one category per line)</label>
          <textarea class="textarea" name="rubric_text" rows="4" style="font-family:monospace;font-size:12px;">${esc(cats.map(c => `${c.label} | ${c.weight} | ${(c.keywords || []).join(', ')}`).join('\n'))}</textarea>
          <span class="form-hint">Saving updates the ATS rubric and automatically re-scores candidates for this role.</span>
        </div>
      </div>
      <div class="modal-footer" style="margin:4px -22px -18px;">
        <button type="button" class="btn btn-ghost" data-close>Cancel</button>
        <button type="submit" class="btn btn-primary">${job ? 'Save & Re-score' : 'Create Role'}</button>
      </div>
    </form>
  `, 'modal-lg');

  wrap.querySelector('#job-form').onsubmit = async e => {
    e.preventDefault();
    const f = e.target;
    const lines = f.rubric_text.value.split('\n').map(l => l.trim()).filter(Boolean);
    const categories = lines.map((line, i) => {
      const [label, weight, kws] = line.split('|').map(s => (s || '').trim());
      return {
        id: label.toLowerCase().replace(/[^a-z0-9]+/g, '_') || `cat_${i}`,
        label: label || `Category ${i + 1}`,
        weight: Number(weight) || 25,
        keywords: (kws || '').split(',').map(k => k.trim()).filter(Boolean)
      };
    });

    const data = {
      title: f.title.value.trim(),
      department: f.department.value.trim(),
      work_mode: f.work_mode.value.trim(),
      location: f.work_mode.value.trim(),
      duration: f.duration.value.trim(),
      email_subject: f.email_subject.value.trim(),
      target_hires: Number(f.target_hires.value) || 2,
      stipend: f.stipend.value.trim(),
      summary: f.summary.value.trim(),
      responsibilities: f.responsibilities.value.split('\n').map(s => s.trim()).filter(Boolean),
      requirements: f.requirements.value.split('\n').map(s => s.trim()).filter(Boolean),
      hashtags: f.hashtags.value.trim(),
      scoring_rubric: { categories }
    };

    if (job) await api.updateJob(job.id, data);
    else await api.createJob({ ...data, perks: ['100% Remote flexibility', 'Certificate & LOR', 'Hands-on mentorship'] });

    toast(job ? 'Role updated & candidates re-scored!' : 'New role created!', 'success');
    close();
    await ctx.refreshData(false);
  };
}
