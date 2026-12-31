/* Shared inline Export PDF Lead Gate — collects user details right inside a modal,
   sends them silently to nexoravc@gmail.com via FormSubmit AJAX (no enquiry page redirect),
   and then runs the page's PDF export callback. */
(function () {
  if (window.NexoraPdfLeadGate) return;

  const ADMIN_EMAIL = (window.NEXORAVC_PDF_EXPORT_CONFIG && window.NEXORAVC_PDF_EXPORT_CONFIG.adminEmail) || 'nexoravc@gmail.com';
  const STORAGE_KEY = 'nexoravc_pdf_lead_v1';

  const css = `
    .nlg-backdrop{position:fixed;inset:0;z-index:420;display:none;align-items:center;justify-content:center;padding:18px;background:rgba(7,18,32,.78);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
    .nlg-backdrop.open{display:flex}
    .nlg-card{width:min(480px,100%);max-height:92vh;overflow-y:auto;background:#0b1f33;color:#f1f5f9;border:1px solid rgba(100,225,223,.34);border-radius:18px;padding:24px 24px 20px;box-shadow:0 26px 70px rgba(0,0,0,.55);position:relative;font-family:Inter,"Segoe UI",Arial,sans-serif}
    .nlg-close{position:absolute;top:14px;right:14px;width:32px;height:32px;border-radius:50%;border:none;background:rgba(255,255,255,.08);color:#cbd5e1;font-size:19px;cursor:pointer;line-height:1}
    .nlg-close:hover{background:rgba(255,255,255,.18);color:#fff}
    .nlg-badge{display:inline-flex;align-items:center;gap:6px;font-size:10.5px;font-weight:800;letter-spacing:.9px;text-transform:uppercase;color:#64e1df;background:rgba(100,225,223,.12);border:1px solid rgba(100,225,223,.3);padding:4px 10px;border-radius:999px;margin-bottom:9px}
    .nlg-card h3{margin:0 0 6px;font-size:20px;color:#fff;line-height:1.2}
    .nlg-sub{margin:0 0 14px;font-size:12.8px;color:#b8cfe0;line-height:1.5}
    .nlg-sub strong{color:#64e1df}
    .nlg-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px}
    .nlg-field{display:flex;flex-direction:column;gap:4px;margin-bottom:10px}
    .nlg-grid .nlg-field{margin-bottom:0}
    .nlg-field label{font-size:11.8px;font-weight:700;color:#dbeafe}
    .nlg-input{width:100%;box-sizing:border-box;padding:9px 11px;border-radius:10px;border:1px solid rgba(255,255,255,.18);background:rgba(6,16,28,.78);color:#fff;font-size:13.5px;font-family:inherit;outline:none;transition:.15s}
    .nlg-input:focus{border-color:#64e1df;box-shadow:0 0 0 3px rgba(100,225,223,.18)}
    .nlg-status{min-height:18px;font-size:12.2px;font-weight:650;margin:4px 0 10px;color:#86efac}
    .nlg-status.err{color:#fca5a5}
    .nlg-status.info{color:#7dd3fc}
    .nlg-actions{display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap}
    .nlg-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:10px 16px;border-radius:10px;border:1px solid transparent;background:#10b7a5;color:#06202b;font-size:13px;font-weight:800;cursor:pointer;font-family:inherit;transition:.16s}
    .nlg-btn:hover:not(:disabled){background:#55d9ca}
    .nlg-btn:disabled{opacity:.6;cursor:not-allowed}
    .nlg-btn.ghost{background:transparent;border-color:rgba(255,255,255,.24);color:#e2e8f0}
    .nlg-btn.ghost:hover:not(:disabled){border-color:#64e1df;color:#64e1df;background:rgba(255,255,255,.06)}
    .nlg-note{margin:11px 0 0;font-size:11px;color:#8fa8bd;text-align:center;line-height:1.45}
    @media(max-width:520px){.nlg-grid{grid-template-columns:1fr}.nlg-card{padding:20px 16px 16px}}
  `;

  let mounted = false;
  let backdrop = null;
  let form = null;
  let statusEl = null;
  let submitBtn = null;
  let modLabel = null;
  let currentMeta = {};
  let pendingCb = null;

  function loadSaved() {
    try { return JSON.parse(sessionStorage.getItem(STORAGE_KEY) || 'null'); } catch (e) { return null; }
  }
  function saveLead(data) {
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (e) {}
  }

  function mount() {
    if (mounted) return;
    mounted = true;

    const st = document.createElement('style');
    st.id = 'nlg-style';
    st.textContent = css;
    document.head.appendChild(st);

    backdrop = document.createElement('div');
    backdrop.className = 'nlg-backdrop';
    backdrop.id = 'nlg-modal';
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.innerHTML = `
      <div class="nlg-card" role="dialog" aria-modal="true" aria-labelledby="nlg-title">
        <button type="button" class="nlg-close" id="nlg-close" aria-label="Close">×</button>
        <div class="nlg-badge">⬇ Export PDF</div>
        <h3 id="nlg-title">Enter Details to Download PDF</h3>
        <p class="nlg-sub">Exporting <strong id="nlg-module-name">Training Module</strong>. Your details are sent directly to <strong>${ADMIN_EMAIL}</strong> — no extra page opens.</p>
        <form id="nlg-form" action="https://formsubmit.co/${ADMIN_EMAIL}" method="post" autocomplete="on">
          <input type="text" name="_honey" tabindex="-1" autocomplete="off" style="display:none" aria-hidden="true">
          <div class="nlg-grid">
            <div class="nlg-field">
              <label for="nlg-name">Full Name *</label>
              <input class="nlg-input" id="nlg-name" type="text" placeholder="Your full name" autocomplete="name" required>
            </div>
            <div class="nlg-field">
              <label for="nlg-phone">Phone Number *</label>
              <input class="nlg-input" id="nlg-phone" type="tel" placeholder="+91 98765 43210" autocomplete="tel" required>
            </div>
          </div>
          <div class="nlg-field">
            <label for="nlg-email">Email Address *</label>
            <input class="nlg-input" id="nlg-email" type="email" placeholder="you@company.com" autocomplete="email" required>
          </div>
          <div class="nlg-field">
            <label for="nlg-org">Company / College (optional)</label>
            <input class="nlg-input" id="nlg-org" type="text" placeholder="Organization or institute name" autocomplete="organization">
          </div>
          <div class="nlg-field">
            <label for="nlg-note">Requirement / Note (optional)</label>
            <input class="nlg-input" id="nlg-note" type="text" placeholder="e.g. Individual learning, corporate batch, syllabus query">
          </div>
          <div class="nlg-status" id="nlg-status" role="status" aria-live="polite"></div>
          <div class="nlg-actions">
            <button type="button" class="nlg-btn ghost" id="nlg-cancel">Cancel</button>
            <button type="button" class="nlg-btn ghost" id="nlg-skip" style="display:none">Continue to PDF →</button>
            <button type="submit" class="nlg-btn" id="nlg-submit">Send &amp; Export PDF →</button>
          </div>
          <p class="nlg-note">Privacy notice: Submitted details are emailed to ${ADMIN_EMAIL} to log this PDF download.</p>
        </form>
      </div>
    `;
    document.body.appendChild(backdrop);

    form = document.getElementById('nlg-form');
    statusEl = document.getElementById('nlg-status');
    submitBtn = document.getElementById('nlg-submit');
    modLabel = document.getElementById('nlg-module-name');

    document.getElementById('nlg-close').onclick = close;
    document.getElementById('nlg-cancel').onclick = close;
    backdrop.addEventListener('click', (e) => { if (e.target === backdrop) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && backdrop.classList.contains('open')) close(); });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (form.elements._honey.value) return;

      const name = document.getElementById('nlg-name').value.trim();
      const phone = document.getElementById('nlg-phone').value.trim();
      const email = document.getElementById('nlg-email').value.trim();
      const org = document.getElementById('nlg-org').value.trim();
      const note = document.getElementById('nlg-note').value.trim();

      if (!name || !phone || !email) {
        statusEl.className = 'nlg-status err';
        statusEl.textContent = 'Please enter your name, phone number, and email address.';
        return;
      }

      const lead = { name, phone, email, org, note };
      saveLead(lead);

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';
      statusEl.className = 'nlg-status info';
      statusEl.textContent = `Sending details to ${ADMIN_EMAIL}…`;

      const moduleName = currentMeta.module || document.title.split('|')[0].trim() || 'Training Module';
      const trackInfo = currentMeta.track || 'Standard Curriculum';

      if (window.location.protocol === 'file:') {
        statusEl.className = 'nlg-status err';
        statusEl.textContent = 'Email sending requires the live website (https://) or a local server (http://) — cannot send from file://. Opening PDF export…';
        const cb = pendingCb;
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send & Export PDF →';
          close();
          if (typeof cb === 'function') cb(lead);
        }, 1600);
        return;
      }

      const payload = {
        'Full Name': name,
        'Email': email,
        'Phone': phone,
        'Company': org || 'N/A',
        'Requirement': note || 'PDF Download Request',
        'Module': moduleName,
        'Track': trackInfo,
        'Page URL': window.location.href,
        'Submitted Time (IST)': new Date().toLocaleString('en-IN', {
          timeZone: 'Asia/Kolkata',
          weekday: 'short',
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }) + ' IST',
        _replyto: email,
        _subject: '[PDF EXPORT] ' + moduleName + (trackInfo ? ' - ' + trackInfo : '') + ' - ' + name,
        _template: 'table',
        _captcha: 'false'
      };

      const skipBtn = document.getElementById('nlg-skip');
      if (skipBtn) skipBtn.style.display = 'none';

      let sendOk = false;
      try {
        const res = await fetch('https://formsubmit.co/ajax/' + ADMIN_EMAIL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload)
        });
        const rawText = await res.text();
        let result = {};
        try { result = JSON.parse(rawText); } catch (_) {}
        if (!res.ok || result.success === 'false' || result.success === false) {
          throw new Error(result.message || ('HTTP ' + res.status + (rawText ? ': ' + rawText.slice(0, 140) : '')));
        }
        sendOk = true;
        statusEl.className = 'nlg-status';
        statusEl.textContent = '✓ ' + (result.message || ('Details sent to ' + ADMIN_EMAIL + '!')) + ' Opening PDF export…';
      } catch (err) {
        console.error('[NexoraVC PDF Lead Gate] FormSubmit error:', err);
        statusEl.className = 'nlg-status err';
        statusEl.textContent = 'Email error: ' + (err && err.message ? err.message : 'Network error') +
          ' — Fix/retry above or click "Continue to PDF".';
        submitBtn.disabled = false;
        submitBtn.textContent = 'Retry Send →';
        if (skipBtn) {
          skipBtn.style.display = 'inline-flex';
          skipBtn.onclick = () => {
            const cb = pendingCb;
            close();
            if (typeof cb === 'function') cb(lead);
          };
        }
        return;
      }

      const cb = pendingCb;
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send & Export PDF →';
        close();
        if (typeof cb === 'function') cb(lead);
      }, sendOk ? 550 : 2200);
    });
  }

  function open(meta, onApproved) {
    mount();
    currentMeta = meta || {};
    pendingCb = onApproved;
    const saved = loadSaved();
    if (saved) {
      document.getElementById('nlg-name').value = saved.name || '';
      document.getElementById('nlg-phone').value = saved.phone || '';
      document.getElementById('nlg-email').value = saved.email || '';
      document.getElementById('nlg-org').value = saved.org || '';
      document.getElementById('nlg-note').value = saved.note || '';
    }
    modLabel.textContent = currentMeta.module || document.title.split('|')[0].trim() || 'Training Module';
    statusEl.className = 'nlg-status';
    statusEl.textContent = '';
    const skipBtn = document.getElementById('nlg-skip');
    if (skipBtn) skipBtn.style.display = 'none';
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send & Export PDF →';
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    setTimeout(() => document.getElementById('nlg-name').focus(), 40);
  }

  function close() {
    if (!backdrop) return;
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
  }

  window.NexoraPdfLeadGate = { open, close };
})();
