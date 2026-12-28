import { icon } from '../icons.js';
import { esc, toast, confirmDialog, relDate } from '../utils.js';
import { api } from '../api.js';

export function renderSettings(container, ctx) {
  const { settings, templates, gmailStatus, state, refreshData } = ctx;
  const gs = gmailStatus || {};
  const isConnected = Boolean(gs.connected);
  const isConfigured = Boolean(gs.configured);
  const targetEmail = gs.email || gs.targetEmail || settings.hiring_email || 'nexoravc@gmail.com';
  const lastSummary = gs.lastSummary;
  const syncStats = gs.syncStats || {};
  const isSyncing = Boolean(state?.gmailSyncing);

  const statusBadge = isConnected
    ? `<span class="badge badge-success">${icon('check', 12)} Connected</span>`
    : isConfigured
      ? `<span class="badge badge-warn">Not connected</span>`
      : `<span class="badge badge-danger">OAuth env missing</span>`;

  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1>Workspace Settings &amp; Templates</h1>
        <p>Configure NexoraVC branding, hiring inbox email, communication templates, and database hygiene.</p>
      </div>
    </div>

    <div class="card" style="margin-bottom:18px;">
      <div class="card-header">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <h3>${icon('mail', 16)} Gmail CV Auto-Sync</h3>
          ${statusBadge}
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <a class="btn btn-secondary btn-sm" href="/api/auth/google">
            ${icon('link', 14)} ${isConnected ? 'Reconnect Gmail' : 'Connect Gmail'}
          </a>
          <button class="btn btn-primary btn-sm" id="btn-sync-gmail" ${(!isConnected || isSyncing) ? 'disabled' : ''}>
            ${icon('refresh', 14)} ${isSyncing ? 'Syncing…' : 'Sync Gmail'}
          </button>
        </div>
      </div>
      <div class="card-body" style="display:flex;flex-direction:column;gap:10px;">
        <div style="display:flex;gap:18px;flex-wrap:wrap;font-size:13px;color:var(--text-secondary);">
          <span><strong>Account:</strong> ${esc(targetEmail)}</span>
          <span><strong>Query:</strong> <code>${esc(gs.query || 'has:attachment')}</code></span>
          <span><strong>Synced messages:</strong> ${Number(syncStats.totalSynced || 0)} (${Number(syncStats.importedCount || 0)} imported)</span>
          ${syncStats.lastSyncedAt ? `<span><strong>Last sync:</strong> ${esc(relDate(syncStats.lastSyncedAt))}</span>` : ''}
        </div>
        ${lastSummary ? `
          <div style="background:var(--bg);border:1px solid var(--border);border-radius:9px;padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
            Last run scanned <strong>${Number(lastSummary.totalFound || 0)}</strong> emails:
            <strong>${Number(lastSummary.imported || 0)}</strong> imported,
            <strong>${Number(lastSummary.skippedDuplicate || 0)}</strong> duplicate(s) skipped,
            <strong>${Number(lastSummary.skippedNonCv || 0)}</strong> non-CV skipped${Number(lastSummary.errorCount || 0) ? `, <strong>${Number(lastSummary.errorCount)}</strong> error(s)` : ''}.
          </div>` : `
          <p class="muted" style="font-size:12.5px;">
            ${isConnected
              ? 'Click "Sync Gmail" to pull candidate emails and resume attachments, auto-score them, and add new applicants once.'
              : isConfigured
                ? `Authorize read-only Gmail access for ${esc(targetEmail)} to pull CV emails and attachments directly into your pipeline.`
                : 'Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in .env to enable Gmail OAuth.'}
          </p>`}
      </div>
    </div>

    <div class="grid-even">
      <div class="card">
        <div class="card-header"><h3>Organization &amp; Hiring Defaults</h3></div>
        <form class="card-body" id="set-form" style="display:flex;flex-direction:column;gap:12px;">
          <div class="form-field">
            <label>Company Name</label>
            <input class="input" name="company_name" value="${esc(settings.company_name || 'NexoraVC')}" />
          </div>
          <div class="form-field">
            <label>Tagline / Focus</label>
            <input class="input" name="company_tagline" value="${esc(settings.company_tagline || '')}" />
          </div>
          <div class="form-field">
            <label>Hiring Inbox Email</label>
            <input class="input" name="hiring_email" type="email" value="${esc(settings.hiring_email || 'nexoravc@gmail.com')}" />
          </div>
          <div class="form-field">
            <label>Default Application Email Subject</label>
            <input class="input" name="default_subject" value="${esc(settings.default_subject || 'Business Development Intern')}" />
          </div>
          <div class="form-field">
            <label>Recruiter Display Signature</label>
            <input class="input" name="recruiter_name" value="${esc(settings.recruiter_name || 'Hiring Team, NexoraVC')}" />
          </div>
          <div style="display:flex;justify-content:flex-end;margin-top:4px;">
            <button class="btn btn-primary" type="submit">${icon('check', 15)} Save Settings</button>
          </div>
        </form>
      </div>

      <div class="card">
        <div class="card-header"><h3>Data Management &amp; Backup</h3></div>
        <div class="card-body" style="display:flex;flex-direction:column;gap:14px;">
          <div style="background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:14px;">
            <div style="font-weight:700;font-size:13.5px;margin-bottom:4px;">Local SQLite Backup</div>
            <p class="muted" style="font-size:12.5px;margin-bottom:10px;">
              All jobs, candidates, notes, interviews, assignments, and uploaded CVs you add are stored locally in <code>data/</code> and <code>uploads/</code>.
            </p>
            <a class="btn btn-secondary btn-sm" href="/api/admin/export">${icon('download', 14)} Download Full JSON Backup</a>
          </div>
          <div style="background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:14px;">
            <div style="font-weight:700;font-size:13.5px;margin-bottom:4px;">Clean Workspace</div>
            <p class="muted" style="font-size:12.5px;">
              No hardcoded candidates, resumes, or interviews are loaded. Everything in your pipeline comes strictly from what you add or what applicants submit.
            </p>
          </div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h3>Email Communication Templates (${templates.length})</h3>
        <button class="btn btn-secondary btn-sm" id="btn-new-tpl">${icon('plus', 14)} New Template</button>
      </div>
      <div class="card-body">
        <div class="grid-even" style="margin-bottom:0;">
          ${templates.map(t => `
            <div style="border:1px solid var(--border);border-radius:11px;padding:14px;background:var(--bg);display:flex;flex-direction:column;gap:6px;">
              <div style="display:flex;align-items:center;justify-content:space-between;">
                <strong>${esc(t.name)}</strong>
                <span class="badge badge-neutral">${esc(t.category)}</span>
              </div>
              <div class="muted" style="font-size:12px;"><strong>Subject:</strong> ${esc(t.subject)}</div>
              <div style="font-size:12px;color:var(--text-secondary);white-space:pre-line;max-height:76px;overflow:hidden;">${esc(t.body)}</div>
              <div style="display:flex;gap:8px;margin-top:6px;">
                <button class="btn btn-secondary btn-xs" data-edit-tpl="${esc(t.id)}">${icon('note', 12)} Edit</button>
                <button class="btn btn-danger-ghost btn-xs" data-del-tpl="${esc(t.id)}">${icon('trash', 12)}</button>
              </div>
            </div>`).join('')}
        </div>
      </div>
    </div>
  `;

  const syncBtn = container.querySelector('#btn-sync-gmail');
  if (syncBtn) {
    syncBtn.onclick = async () => {
      if (state.gmailSyncing) return;
      state.gmailSyncing = true;
      renderSettings(container, ctx);
      try {
        const res = await api.syncGmail();
        toast(
          `Gmail sync complete: ${res.imported} imported, ${res.skippedDuplicate} duplicates skipped (${res.totalFound} scanned).`,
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

  container.querySelector('#set-form').onsubmit = async e => {
    e.preventDefault();
    const f = e.target;
    await api.saveSettings({
      company_name: f.company_name.value.trim(),
      company_tagline: f.company_tagline.value.trim(),
      hiring_email: f.hiring_email.value.trim(),
      default_subject: f.default_subject.value.trim(),
      recruiter_name: f.recruiter_name.value.trim()
    });
    toast('Settings saved!', 'success');
    await refreshData(false);
  };

  container.querySelector('#btn-new-tpl').onclick = () => openTemplateModal(null, refreshData);
  container.querySelectorAll('[data-edit-tpl]').forEach(b => b.onclick = () => {
    openTemplateModal(templates.find(t => t.id === b.dataset.editTpl), refreshData);
  });
  container.querySelectorAll('[data-del-tpl]').forEach(b => b.onclick = async () => {
    const ok = await confirmDialog({ title: 'Delete template?', message: 'Remove this email template?', confirmLabel: 'Delete', danger: true });
    if (!ok) return;
    await api.deleteTemplate(b.dataset.delTpl);
    toast('Template deleted', 'success');
    await refreshData(false);
  });
}

function openTemplateModal(tpl, refreshData) {
  const root = document.getElementById('modal-root');
  const wrap = document.createElement('div');
  wrap.className = 'modal-backdrop';
  wrap.innerHTML = `
    <div class="modal-card">
      <div class="modal-header">
        <h3>${tpl ? 'Edit Email Template' : 'New Email Template'}</h3>
        <button class="btn btn-ghost btn-icon" data-close>${icon('x', 18)}</button>
      </div>
      <form class="modal-body" id="tpl-form">
        <div class="form-grid">
          <div class="form-field">
            <label>Template Name</label>
            <input class="input" name="name" required value="${esc(tpl?.name || '')}" placeholder="e.g. Follow-up Nudge" />
          </div>
          <div class="form-field">
            <label>Category</label>
            <select class="select" name="category">
              ${['outreach', 'confirmation', 'screening', 'assignment', 'interview', 'offer', 'rejection'].map(c =>
                `<option value="${c}" ${tpl?.category === c ? 'selected' : ''}>${c}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="form-field">
          <label>Subject</label>
          <input class="input" name="subject" required value="${esc(tpl?.subject || '')}" placeholder="Subject line..." />
        </div>
        <div class="form-field">
          <label>Body <span class="muted">(Variables: {{name}}, {{role}}, {{company}}, {{reply_email}}, {{work_mode}}, {{duration}})</span></label>
          <textarea class="textarea" name="body" rows="8" required>${esc(tpl?.body || '')}</textarea>
        </div>
        <div class="modal-footer" style="margin:0 -22px -18px;">
          <button type="button" class="btn btn-ghost" data-close>Cancel</button>
          <button type="submit" class="btn btn-primary">Save Template</button>
        </div>
      </form>
    </div>`;
  const close = () => wrap.remove();
  wrap.querySelectorAll('[data-close]').forEach(b => b.onclick = close);
  wrap.onclick = e => { if (e.target === wrap) close(); };
  wrap.querySelector('#tpl-form').onsubmit = async e => {
    e.preventDefault();
    const f = e.target;
    const data = { name: f.name.value, category: f.category.value, subject: f.subject.value, body: f.body.value };
    if (tpl) await api.updateTemplate(tpl.id, data);
    else await api.createTemplate(data);
    toast('Template saved!', 'success');
    close();
    await refreshData(false);
  };
  root.appendChild(wrap);
}
