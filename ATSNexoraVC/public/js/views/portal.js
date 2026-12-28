import { icon } from '../icons.js';
import { esc, copyText, toast } from '../utils.js';
import { api } from '../api.js';

export function renderPortal(root, ctx) {
  const activeJobs = (ctx.jobs || []).filter(j => j.status === 'active');
  const job = activeJobs[0] || ctx.jobs[0];
  const company = ctx.settings.company_name || 'NexoraVC';
  const email = ctx.settings.hiring_email || 'nexoravc@gmail.com';
  let submittedCandidate = null;
  let chosenFile = null;

  function draw() {
    if (!job) {
      root.innerHTML = `<div class="portal-shell"><div class="empty-state"><h3>No open roles right now</h3><button class="btn btn-primary" id="back-ats">Back to ATS</button></div></div>`;
      root.querySelector('#back-ats').onclick = () => ctx.navigate('pipeline');
      return;
    }

    root.innerHTML = `
      <div class="portal-shell">
        <header class="portal-nav">
          <div style="display:flex;align-items:center;gap:10px;">
            <div class="brand-mark" style="width:32px;height:32px;font-size:14px;">N<span class="brand-dot"></span></div>
            <div>
              <div style="font-weight:800;font-size:15px;letter-spacing:-0.02em;">${esc(company)} Careers</div>
              <div class="muted" style="font-size:11px;">Website Development &amp; Technical Training</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button class="btn btn-ghost btn-sm" id="portal-theme">${icon(ctx.state.theme === 'dark' ? 'sun' : 'moon', 15)}</button>
            <button class="btn btn-secondary btn-sm" id="portal-back">${icon('layout', 14)} Recruiter ATS</button>
          </div>
        </header>

        <section class="portal-hero">
          <div class="portal-hero-inner">
            <span class="hero-pill">${icon('sparkles', 13)} We’re Actively Hiring</span>
            <h1>${esc(job.title)} | ${esc(company)}</h1>
            <p>${esc(job.summary)}</p>
            <div class="hero-badges">
              <span class="hero-pill">${icon('mapPin', 13)} ${esc(job.work_mode)}</span>
              <span class="hero-pill">${icon('clock', 13)} ${esc(job.duration)}</span>
              <span class="hero-pill">${icon('award', 13)} ${esc(job.stipend)}</span>
            </div>
          </div>
        </section>

        <main class="portal-container">
          <!-- Left: Role Description -->
          <div class="portal-card">
            <h2 style="font-size:20px;margin-bottom:6px;">About the Opportunity</h2>
            <p class="muted" style="font-size:13.5px;line-height:1.6;">
              Join <strong>${esc(company)}</strong> and get hands-on exposure to B2B growth, startup &amp; college outreach, and real-world business development while collaborating directly with the core team.
            </p>

            <div class="divider"></div>

            <h3 style="font-size:15px;margin-bottom:4px;">Key Responsibilities</h3>
            <ul class="portal-list">
              ${(job.responsibilities || []).map(r => `<li>${esc(r)}</li>`).join('')}
            </ul>

            <h3 style="font-size:15px;margin:20px 0 4px;">Who Can Apply?</h3>
            <ul class="portal-list">
              ${(job.requirements || []).map(r => `<li>${esc(r)}</li>`).join('')}
            </ul>

            ${(job.perks || []).length ? `
              <h3 style="font-size:15px;margin:20px 0 4px;">What You’ll Gain</h3>
              <ul class="portal-list">
                ${job.perks.map(p => `<li>${esc(p)}</li>`).join('')}
              </ul>` : ''}

            <div class="portal-email-callout">
              <div style="font-weight:700;font-size:13.5px;display:flex;align-items:center;gap:6px;">
                ${icon('mail', 15)} Prefer to apply via Email?
              </div>
              <p style="font-size:13px;color:var(--text-secondary);">
                Submit your CV to <strong>${esc(email)}</strong> with the subject line <strong>${esc(job.email_subject)}</strong>.
              </p>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:2px;">
                <a class="btn btn-primary btn-xs" href="mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(job.email_subject)}">${icon('send', 12)} Email Application</a>
                <button class="btn btn-secondary btn-xs" id="copy-hiring-email">${icon('copy', 12)} Copy Email</button>
                <button class="btn btn-secondary btn-xs" id="copy-hiring-subj">${icon('copy', 12)} Copy Subject</button>
              </div>
            </div>

            <div class="chip-wrap" style="margin-top:18px;">
              ${(job.hashtags || '').split(/\s+/).filter(Boolean).map(t => `<span class="chip">${esc(t)}</span>`).join('')}
            </div>
          </div>

          <!-- Right: Live Application Form -->
          <div class="portal-card">
            ${submittedCandidate ? `
              <div style="text-align:center;padding:28px 12px;">
                <div style="width:62px;height:62px;border-radius:50%;background:var(--success-soft);color:var(--success);display:grid;place-items:center;margin:0 auto 14px;">
                  ${icon('check', 30)}
                </div>
                <h2 style="font-size:22px;margin-bottom:6px;">Application Submitted!</h2>
                <p class="muted" style="font-size:14px;max-width:360px;margin:0 auto 16px;">
                  Thank you, <strong>${esc(submittedCandidate.name)}</strong>! Your application for <strong>${esc(job.title)}</strong> is now live inside the ${esc(company)} ATS pipeline.
                </p>
                <div class="badge badge-accent" style="margin-bottom:20px;">Ref ID: ${esc(submittedCandidate.id)}</div>
                <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
                  <button class="btn btn-primary" id="view-in-ats">${icon('layout', 15)} View in Recruiter ATS</button>
                  <button class="btn btn-secondary" id="apply-another">Submit Another</button>
                </div>
              </div>
            ` : `
              <h2 style="font-size:20px;margin-bottom:4px;">Apply Instantly</h2>
              <p class="muted" style="font-size:13px;margin-bottom:18px;">Takes ~2 minutes. Your CV is parsed and scored automatically for faster review.</p>

              <form id="portal-form" style="display:flex;flex-direction:column;gap:13px;">
                <div class="form-grid">
                  <div class="form-field">
                    <label>Full Name *</label>
                    <input class="input" name="name" required placeholder="e.g. Riya Sharma" />
                  </div>
                  <div class="form-field">
                    <label>Email Address *</label>
                    <input class="input" name="email" type="email" required placeholder="you@college.edu" />
                  </div>
                  <div class="form-field">
                    <label>Phone / WhatsApp</label>
                    <input class="input" name="phone" placeholder="+91 98XXX XXXXX" />
                  </div>
                  <div class="form-field">
                    <label>LinkedIn Profile URL</label>
                    <input class="input" name="linkedin_url" placeholder="https://linkedin.com/in/..." />
                  </div>
                  <div class="form-field">
                    <label>College / University</label>
                    <input class="input" name="college" placeholder="Institution name" />
                  </div>
                  <div class="form-field">
                    <label>Status &amp; Grad Year</label>
                    <select class="select" name="current_status">
                      <option>Student</option>
                      <option>Final Year Student</option>
                      <option>Recent Graduate</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div class="form-field">
                    <label>City / Location</label>
                    <input class="input" name="location" placeholder="e.g. Mumbai, India" />
                  </div>
                  <div class="form-field">
                    <label>Where did you hear about us?</label>
                    <select class="select" name="source">
                      <option>LinkedIn</option>
                      <option>Career Portal</option>
                      <option>College Outreach</option>
                      <option>Email (nexoravc@gmail.com)</option>
                      <option>Referral</option>
                      <option>Instagram / WhatsApp</option>
                    </select>
                  </div>
                </div>

                <div class="form-field">
                  <label>Upload CV / Resume (PDF, DOCX, or TXT — max 8 MB)</label>
                  <div class="dropzone" id="portal-drop">
                    ${icon('upload', 20)}
                    <div style="font-weight:600;margin-top:6px;" id="portal-file-lbl">Click to upload or drag &amp; drop your CV</div>
                    <div class="form-hint">We'll securely store and match your skills against this role</div>
                    <input type="file" id="portal-file" accept=".pdf,.docx,.doc,.txt,.md" hidden />
                  </div>
                </div>

                ${(job.screening_questions || []).map(q => `
                  <div class="form-field">
                    <label>${esc(q.label)}</label>
                    ${q.type === 'select' ? `
                      <select class="select" name="q_${esc(q.id)}">
                        ${(q.options || []).map(o => `<option>${esc(o)}</option>`).join('')}
                      </select>` : q.type === 'textarea' ? `
                      <textarea class="textarea" name="q_${esc(q.id)}" rows="3" placeholder="${esc(q.placeholder || '')}"></textarea>` : `
                      <input class="input" name="q_${esc(q.id)}" placeholder="${esc(q.placeholder || '')}" />`}
                  </div>`).join('')}

                <div class="form-field">
                  <label>Or paste brief CV highlights / cover note</label>
                  <textarea class="textarea" name="cover_note" rows="3" placeholder="Highlight any outreach, Excel/Sheets, campus club, or sales experience..."></textarea>
                </div>

                <button class="btn btn-primary" type="submit" id="portal-submit" style="padding:11px;font-size:14px;">
                  ${icon('send', 15)} Submit Application
                </button>
              </form>
            `}
          </div>
        </main>
      </div>
    `;

    root.querySelector('#portal-back').onclick = () => ctx.navigate('pipeline');
    root.querySelector('#portal-theme').onclick = () => ctx.toggleTheme();
    const ce = root.querySelector('#copy-hiring-email');
    if (ce) ce.onclick = () => copyText(email, `Copied ${email}`);
    const cs = root.querySelector('#copy-hiring-subj');
    if (cs) cs.onclick = () => copyText(job.email_subject, 'Subject line copied!');

    if (submittedCandidate) {
      root.querySelector('#view-in-ats').onclick = async () => {
        await ctx.refreshData(false);
        ctx.navigate('pipeline');
        ctx.openCandidate(submittedCandidate.id);
      };
      root.querySelector('#apply-another').onclick = () => { submittedCandidate = null; chosenFile = null; draw(); };
      return;
    }

    const drop = root.querySelector('#portal-drop');
    const fileInp = root.querySelector('#portal-file');
    const fileLbl = root.querySelector('#portal-file-lbl');
    const setFile = f => {
      chosenFile = f || null;
      fileLbl.textContent = f ? `Selected: ${f.name} (${(f.size / 1024).toFixed(0)} KB)` : 'Click to upload or drag & drop your CV';
    };
    drop.onclick = () => fileInp.click();
    fileInp.onchange = () => setFile(fileInp.files[0]);
    drop.ondragover = e => { e.preventDefault(); drop.classList.add('drag-over'); };
    drop.ondragleave = () => drop.classList.remove('drag-over');
    drop.ondrop = e => { e.preventDefault(); drop.classList.remove('drag-over'); setFile(e.dataTransfer.files[0]); };

    root.querySelector('#portal-form').onsubmit = async e => {
      e.preventDefault();
      const btn = root.querySelector('#portal-submit');
      btn.disabled = true;
      btn.textContent = 'Submitting...';
      try {
        const fd = new FormData();
        const form = e.target;
        fd.append('job_id', job.id);
        fd.append('name', form.name.value.trim());
        fd.append('email', form.email.value.trim());
        fd.append('phone', form.phone.value.trim());
        fd.append('linkedin_url', form.linkedin_url.value.trim());
        fd.append('college', form.college.value.trim());
        fd.append('current_status', form.current_status.value);
        fd.append('location', form.location.value.trim());
        fd.append('source', form.source.value);
        fd.append('cover_note', form.cover_note.value.trim());

        const answers = {};
        for (const q of job.screening_questions || []) {
          const el = form.elements[`q_${q.id}`];
          if (el) answers[q.id] = el.value;
        }
        fd.append('screening_answers', JSON.stringify(answers));
        if (chosenFile) fd.append('resume', chosenFile);

        submittedCandidate = await api.createCandidate(fd);
        await ctx.refreshData(false);
        toast('Application received!', 'success');
        draw();
      } catch (err) {
        toast(err.message, 'error');
        btn.disabled = false;
        btn.innerHTML = `${icon('send', 15)} Submit Application`;
      }
    };
  }

  draw();
}
