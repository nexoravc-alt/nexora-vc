/* Shared interactive module explorer & pipeline flow chart for NexoraVC training pages */
(function () {
  const data = window.NEXORAVC_MODULE_DATA;
  if (!data) return;

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  // Interactive Modules Explorer
  const modTabs = document.getElementById('mod-tabs');
  const modPanel = document.getElementById('mod-panel');
  const MODULES = data.modules || [];
  let activeMod = 0;

  function renderMod(idx) {
    if (!modPanel || !MODULES.length) return;
    activeMod = (idx + MODULES.length) % MODULES.length;
    const m = MODULES[activeMod];
    document.querySelectorAll('#mod-tabs .step-tab').forEach((b, i) => {
      b.classList.toggle('active', i === activeMod);
      b.setAttribute('aria-selected', i === activeMod ? 'true' : 'false');
    });
    modPanel.innerHTML = `
      <div>
        <span class="pill">Module ${esc(m.num)} · ${esc(m.short)}</span>
        <h3>${esc(m.title)}</h3>
        <div class="mod-meta">
          <span>Level: ${esc(m.level)}</span>
          <span>Duration: ${esc(m.duration)}</span>
          <span>Format: Live Lab</span>
        </div>
        <p>${esc(m.desc)}</p>
        <ul class="step-points">${m.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
        <div style="display:flex;gap:8px;margin-top:16px;flex-wrap:wrap;">
          <button type="button" class="btn secondary sm" id="mod-prev">← Prev Module</button>
          <button type="button" class="btn sm" id="mod-next">Next Module →</button>
        </div>
      </div>
      <div class="code-box">
        <div class="cb-head">
          <span class="cb-lbl">${esc(m.codeLabel)}</span>
          <button type="button" class="cb-copy" id="cb-copy-btn">Copy</button>
        </div>
        <pre class="code-eq">${esc(m.code)}</pre>
        <div class="code-meta">
          <div><strong>Hands-On Lab:</strong> ${esc(m.lab)}</div>
          <div><strong>Key Outcome:</strong> ${esc(m.outcome)}</div>
        </div>
      </div>
    `;
    document.getElementById('mod-prev').onclick = () => renderMod(activeMod - 1);
    document.getElementById('mod-next').onclick = () => renderMod(activeMod + 1);
    document.getElementById('cb-copy-btn').onclick = () => {
      const btn = document.getElementById('cb-copy-btn');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(m.code).then(() => {
          btn.textContent = 'Copied ✓';
          setTimeout(() => (btn.textContent = 'Copy'), 1400);
        }).catch(() => {});
      }
    };
  }

  if (modTabs && MODULES.length) {
    MODULES.forEach((m, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'step-tab';
      b.setAttribute('role', 'tab');
      b.innerHTML = `<span class="st-n">${esc(m.num)}</span> ${esc(m.short)}`;
      b.onclick = () => renderMod(i);
      modTabs.appendChild(b);
    });
    renderMod(0);
  }

  // Interactive 8-Stage Flow Chart
  const fcRow1 = document.getElementById('fc-row-1');
  const fcRow2 = document.getElementById('fc-row-2');
  const fcDetail = document.getElementById('fc-detail');
  const fcStatus = document.getElementById('fc-status');
  const fcPlayBtn = document.getElementById('fc-play');
  const STAGES = data.stages || [];
  let fcIdx = 0;
  let fcTimer = null;

  function makeNode(st, isFinal) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'fc-node' + (isFinal ? ' final-node' : '');
    b.dataset.fc = st.id;
    b.innerHTML = `
      <span class="fc-node-num"><span>Step ${esc(st.num)}</span><span>${esc(st.zone)}</span></span>
      <span class="fc-node-title">${esc(st.title)}</span>
      <span class="fc-node-sub">${esc(st.sub)}</span>
    `;
    b.onclick = () => { stopFc(); selectFc(st.id); };
    return b;
  }

  function selectFc(idx) {
    if (!STAGES.length || !fcDetail) return;
    fcIdx = (idx + STAGES.length) % STAGES.length;
    const st = STAGES[fcIdx];
    if (fcStatus) fcStatus.textContent = `Stage ${fcIdx + 1} of ${STAGES.length} · ${st.zone}`;
    document.querySelectorAll('.fc-node').forEach(el => {
      const id = Number(el.dataset.fc);
      el.classList.toggle('active', id === fcIdx);
      el.classList.toggle('passed', id < fcIdx);
    });
    fcDetail.innerHTML = `
      <div>
        <span class="pill">Stage ${esc(st.num)} · ${esc(st.zone)}</span>
        <h3>${esc(st.full)}</h3>
        <p>${esc(st.desc)}</p>
        <div class="fc-chips">${st.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
      </div>
      <div class="fc-qc">
        <div>
          <div class="fc-qc-lbl">Control &amp; Quality Gate</div>
          <p>${esc(st.qc)}</p>
        </div>
        <div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;">
          <button type="button" class="btn secondary sm" id="fc-d-prev">← Prev Stage</button>
          <button type="button" class="btn sm" id="fc-d-next">Next Stage →</button>
        </div>
      </div>
    `;
    document.getElementById('fc-d-prev').onclick = () => { stopFc(); selectFc(fcIdx - 1); };
    document.getElementById('fc-d-next').onclick = () => { stopFc(); selectFc(fcIdx + 1); };
  }

  function stopFc() {
    if (fcTimer) { clearInterval(fcTimer); fcTimer = null; }
    if (fcPlayBtn) fcPlayBtn.textContent = '▶ Play Flow Trace';
  }

  if (fcRow1 && fcRow2 && STAGES.length) {
    STAGES.slice(0, 4).forEach(st => fcRow1.appendChild(makeNode(st, false)));
    STAGES.slice(4, 8).forEach((st, i) => fcRow2.appendChild(makeNode(st, i === 3)));
    if (fcPlayBtn) {
      fcPlayBtn.onclick = () => {
        if (fcTimer) { stopFc(); return; }
        fcPlayBtn.textContent = '⏸ Pause Trace';
        fcTimer = setInterval(() => {
          selectFc(fcIdx >= STAGES.length - 1 ? 0 : fcIdx + 1);
        }, 1600);
      };
    }
    const prev = document.getElementById('fc-prev');
    const next = document.getElementById('fc-next');
    const reset = document.getElementById('fc-reset');
    if (prev) prev.onclick = () => { stopFc(); selectFc(fcIdx - 1); };
    if (next) next.onclick = () => { stopFc(); selectFc(fcIdx + 1); };
    if (reset) reset.onclick = () => { stopFc(); selectFc(0); };
    selectFc(0);
  }

  // Export PDF Buttons, Options Modal & Print View Builder (auto-mounted on every module page)
  (function initPdfExport() {
    const pageTitle = document.querySelector('.hero h1')?.textContent.trim() || 'NexoraVC Training Module';
    const eyebrow = document.querySelector('.hero .eyebrow')?.textContent.trim() || 'NexoraVC Training';
    const safeSlug = (document.title.split('|')[0] || 'NexoraVC_Module')
      .trim()
      .replace(/[^a-z0-9]+/gi, '_')
      .replace(/^_|_$/g, '');

    // Inject Export PDF button into navbar (before Request Training) and hero actions
    const navRight = document.querySelector('.nav-right');
    const heroActions = document.querySelector('.hero .actions');
    const triggerBtns = [];

    if (navRight && !document.getElementById('export-pdf-btn')) {
      const b = document.createElement('button');
      b.type = 'button';
      b.id = 'export-pdf-btn';
      b.className = 'btn outline sm';
      b.textContent = '⬇ Export PDF';
      const reqLink = navRight.querySelector('a.btn:not(.outline)');
      if (reqLink) navRight.insertBefore(b, reqLink);
      else navRight.appendChild(b);
      triggerBtns.push(b);
    }

    if (heroActions && !document.getElementById('export-pdf-hero')) {
      const b = document.createElement('button');
      b.type = 'button';
      b.id = 'export-pdf-hero';
      b.className = 'btn outline';
      b.textContent = '⬇ Export PDF';
      heroActions.appendChild(b);
      triggerBtns.push(b);
    }

    const modal = document.createElement('div');
    modal.className = 'pdf-backdrop';
    modal.id = 'pdf-modal';
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = `
      <div class="pdf-card" role="dialog" aria-modal="true" aria-labelledby="pdf-modal-title">
        <button type="button" class="pdf-close" id="pdf-close" aria-label="Close">×</button>
        <div class="pdf-badge">⬇ Export PDF</div>
        <h3 id="pdf-modal-title">Choose What to Export</h3>
        <p class="pdf-sub">Generate a clean, print-ready PDF brochure or handout for <strong>${esc(pageTitle)}</strong>.</p>
        <div class="pdf-opts" id="pdf-opts">
          <label class="pdf-opt selected">
            <input type="radio" name="pdfScope" value="full" checked>
            <div>
              <strong>Full Curriculum Pack</strong>
              <small>KPIs, comparison table, all ${MODULES.length} modules, capstone projects, cheat sheet &amp; delivery formats</small>
            </div>
          </label>
          <label class="pdf-opt">
            <input type="radio" name="pdfScope" value="modules">
            <div>
              <strong>All ${MODULES.length} Modules + Lab Reference</strong>
              <small>Every module expanded sequentially (not just the currently active tab)</small>
            </div>
          </label>
          <label class="pdf-opt">
            <input type="radio" name="pdfScope" value="current">
            <div>
              <strong id="pdf-current-label">Current Module Only</strong>
              <small>Export only the module currently open in the syllabus explorer</small>
            </div>
          </label>
          <label class="pdf-opt">
            <input type="radio" name="pdfScope" value="cheatsheet">
            <div>
              <strong>Quick-Reference Cheat Sheet</strong>
              <small>Compact 4-card desk reference for trainees</small>
            </div>
          </label>
          <label class="pdf-opt">
            <input type="radio" name="pdfScope" value="projects">
            <div>
              <strong>Capstone Projects Pack</strong>
              <small>All hands-on projects &amp; lab deliverables</small>
            </div>
          </label>
        </div>
        <div class="pdf-settings">
          <div>
            <span class="pdf-set-lbl">Orientation</span>
            <div class="pdf-seg" id="pdf-orient">
              <button type="button" data-orient="portrait" class="active">Portrait</button>
              <button type="button" data-orient="landscape">Landscape</button>
            </div>
          </div>
          <div>
            <span class="pdf-set-lbl">Options</span>
            <label class="pdf-check" id="pdf-code-wrap">
              <input type="checkbox" id="pdf-include-code" checked>
              <span>Include Reference Snippets</span>
            </label>
          </div>
        </div>
        <div class="pdf-actions">
          <button type="button" class="btn outline sm" id="pdf-cancel">Cancel</button>
          <button type="button" class="btn sm" id="pdf-confirm">Export / Save as PDF →</button>
        </div>
        <p class="pdf-hint">Opens your browser print dialog — choose <strong>Save as PDF</strong> as the destination.</p>
      </div>
    `;
    document.body.appendChild(modal);

    const printRoot = document.createElement('div');
    printRoot.id = 'print-root';
    printRoot.setAttribute('aria-hidden', 'true');
    document.body.appendChild(printRoot);

    const currentLbl = document.getElementById('pdf-current-label');
    const includeCodeEl = document.getElementById('pdf-include-code');
    const codeWrap = document.getElementById('pdf-code-wrap');
    let orientation = 'portrait';
    let pageStyleEl = null;
    let savedTitle = document.title;

    function selectedScope() {
      const el = document.querySelector('input[name="pdfScope"]:checked');
      return el ? el.value : 'full';
    }

    function syncOptionsUI() {
      const scope = selectedScope();
      modal.querySelectorAll('#pdf-opts .pdf-opt').forEach(lbl => {
        lbl.classList.toggle('selected', lbl.querySelector('input').checked);
      });
      const codeRelevant = scope === 'full' || scope === 'modules' || scope === 'current';
      codeWrap.classList.toggle('disabled', !codeRelevant);
    }

    function openPdfModal() {
      if (MODULES.length) {
        const m = MODULES[activeMod];
        currentLbl.textContent = `Current Module Only (Module ${m.num} · ${m.short})`;
      }
      syncOptionsUI();
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    }

    function closePdfModal() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    }

    function renderModCard(m, includeCode) {
      return `
        <div class="pr-mod">
          <div class="pr-mod-head">
            <h3>Module ${esc(m.num)} — ${esc(m.title)}</h3>
            <span class="pr-mod-meta">${esc(m.level)} · ${esc(m.duration)}</span>
          </div>
          <p>${esc(m.desc)}</p>
          <ul>${m.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
          ${includeCode && m.code ? `
            <div class="pr-code">
              <div class="pr-code-lbl">${esc(m.codeLabel)}</div>
              <pre>${esc(m.code)}</pre>
            </div>
          ` : ''}
          <div class="pr-lab"><strong>Hands-On Lab:</strong> ${esc(m.lab)} &nbsp;|&nbsp; <strong>Outcome:</strong> ${esc(m.outcome)}</div>
        </div>
      `;
    }

    function buildKpisHtml() {
      const cards = Array.from(document.querySelectorAll('.kpi-strip .kpi-card')).map(c => {
        const val = c.querySelector('.kpi-val')?.textContent.trim() || '';
        const lbl = c.querySelector('.kpi-label')?.textContent.trim() || '';
        return `<div class="pr-kpi"><strong>${esc(val)}</strong><span>${esc(lbl)}</span></div>`;
      }).join('');
      return cards ? `<div class="pr-kpis">${cards}</div>` : '';
    }

    function buildComparisonHtml() {
      const tbl = document.querySelector('table.cmp');
      if (!tbl) return '';
      const heading = tbl.closest('section')?.querySelector('h2')?.textContent.trim() || 'Comparison Overview';
      return `<div class="pr-section"><h2 class="pr-sec-title">${esc(heading)}</h2><table class="pr-table">${tbl.innerHTML}</table></div>`;
    }

    function buildProjectsHtml() {
      const sec = document.getElementById('projects');
      if (!sec) return '';
      const heading = sec.querySelector('h2')?.textContent.trim() || 'Capstone Projects';
      const cards = Array.from(sec.querySelectorAll('.card')).map(c => {
        const badge = c.querySelector('.num-badge')?.textContent.trim() || '';
        const title = c.querySelector('h3')?.textContent.trim() || '';
        const desc = c.querySelector('p')?.innerHTML || '';
        const tags = Array.from(c.querySelectorAll('.proj-tags span')).map(s => s.textContent.trim()).join(' · ');
        return `<div class="pr-card"><h4>${esc(badge ? badge + ' — ' : '')}${esc(title)}</h4><p>${desc}</p>${tags ? `<div class="pr-tags">${esc(tags)}</div>` : ''}</div>`;
      }).join('');
      return `<div class="pr-section"><h2 class="pr-sec-title">${esc(heading)}</h2><div class="pr-grid-3">${cards}</div></div>`;
    }

    function buildCheatSheetHtml() {
      const csCards = Array.from(document.querySelectorAll('.cs-list')).map(ul => {
        const card = ul.closest('.card');
        const title = card?.querySelector('h3')?.textContent.trim() || '';
        const items = Array.from(ul.querySelectorAll('li')).map(li => `<li>${li.innerHTML}</li>`).join('');
        return `<div class="pr-card"><h4>${esc(title)}</h4><ul>${items}</ul></div>`;
      }).join('');
      if (!csCards) return '';
      const sec = document.querySelector('.cs-list')?.closest('section');
      const heading = sec?.querySelector('h2')?.textContent.trim() || 'Quick-Reference Cheat Sheet';
      return `<div class="pr-section"><h2 class="pr-sec-title">${esc(heading)}</h2><div class="pr-grid-2">${csCards}</div></div>`;
    }

    function buildDeliveryHtml() {
      const sections = Array.from(document.querySelectorAll('main > section'));
      const delSec = sections.find(s => /Training Formats/i.test(s.textContent) && !s.id);
      if (!delSec) return '';
      const heading = delSec.querySelector('h2')?.textContent.trim() || 'Training Delivery Formats';
      const cards = Array.from(delSec.querySelectorAll('.card')).map(c => {
        const title = c.querySelector('h3')?.textContent.trim() || '';
        const desc = c.querySelector('p')?.textContent.trim() || '';
        const items = Array.from(c.querySelectorAll('li')).map(li => `<li>${li.innerHTML}</li>`).join('');
        return `<div class="pr-card"><h4>${esc(title)}</h4><p>${esc(desc)}</p><ul>${items}</ul></div>`;
      }).join('');
      return `<div class="pr-section"><h2 class="pr-sec-title">${esc(heading)}</h2><div class="pr-grid-3">${cards}</div></div>`;
    }

    function buildPrintHtml(scope, includeCode) {
      const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
      const subtitleMap = {
        full: `Complete Curriculum Brochure · ${MODULES.length} Modules, Capstones & Reference`,
        modules: `Syllabus & Lab Guide · All ${MODULES.length} Modules`,
        current: MODULES.length ? `Module Handout · Module ${MODULES[activeMod].num} — ${MODULES[activeMod].title}` : 'Module Handout',
        cheatsheet: 'Trainee Desk Reference · Quick-Reference Cheat Sheet',
        projects: 'Applied Learning Pack · Capstone Projects'
      };
      let body = '';
      if (scope === 'full') {
        body += buildKpisHtml();
        body += buildComparisonHtml();
        body += `<div class="pr-section"><h2 class="pr-sec-title">Complete ${MODULES.length}-Module Syllabus</h2>${MODULES.map(m => renderModCard(m, includeCode)).join('')}</div>`;
        body += buildProjectsHtml();
        body += buildCheatSheetHtml();
        body += buildDeliveryHtml();
      } else if (scope === 'modules') {
        body += `<div class="pr-section"><h2 class="pr-sec-title">All ${MODULES.length} Modules${includeCode ? ' & Reference Snippets' : ''}</h2>${MODULES.map(m => renderModCard(m, includeCode)).join('')}</div>`;
      } else if (scope === 'current' && MODULES.length) {
        body += `<div class="pr-section"><h2 class="pr-sec-title">Module Details</h2>${renderModCard(MODULES[activeMod], includeCode)}</div>`;
      } else if (scope === 'cheatsheet') {
        body += buildCheatSheetHtml();
      } else if (scope === 'projects') {
        body += buildProjectsHtml();
      }

      return `
        <div class="pr-header">
          <div>
            <div class="pr-eyebrow">NexoraVC · ${esc(eyebrow)}</div>
            <h1>${esc(pageTitle)}</h1>
            <p>${esc(subtitleMap[scope] || 'Training Brochure')}</p>
          </div>
          <div class="pr-meta">
            <strong>nexoravc@gmail.com</strong>
            Exported: ${esc(today)}
          </div>
        </div>
        ${body}
        <div class="pr-footer">
          <span>© 2026 NexoraVC · Open Industrial Digital Platform</span>
          <span>${esc(pageTitle)}</span>
        </div>
      `;
    }

    function cleanupPrint() {
      document.body.classList.remove('pdf-exporting');
      if (pageStyleEl) { pageStyleEl.remove(); pageStyleEl = null; }
      document.title = savedTitle;
    }

    function runPdfExport() {
      const scope = selectedScope();
      const includeCode = includeCodeEl.checked;
      const suffix = {
        full: 'Full_Curriculum',
        modules: `All_${MODULES.length}_Modules`,
        current: MODULES.length ? `Module_${MODULES[activeMod].num}_${MODULES[activeMod].short.replace(/[^a-z0-9]+/gi, '_')}` : 'Module',
        cheatsheet: 'Cheat_Sheet',
        projects: 'Capstone_Projects'
      }[scope];

      printRoot.innerHTML = buildPrintHtml(scope, includeCode);
      savedTitle = document.title;
      document.title = `${safeSlug}_${suffix}`;

      if (pageStyleEl) pageStyleEl.remove();
      pageStyleEl = document.createElement('style');
      pageStyleEl.textContent = `@page { size: A4 ${orientation}; margin: 12mm; }`;
      document.head.appendChild(pageStyleEl);

      closePdfModal();
      document.body.classList.add('pdf-exporting');

      const onAfter = () => {
        window.removeEventListener('afterprint', onAfter);
        cleanupPrint();
      };
      window.addEventListener('afterprint', onAfter);
      setTimeout(() => window.print(), 60);
    }

    function loadLeadGate(cb) {
      if (window.NexoraPdfLeadGate) { cb(); return; }
      const s = document.createElement('script');
      s.src = 'pdf-lead-gate.js?v=2';
      s.onload = cb;
      s.onerror = cb;
      document.head.appendChild(s);
    }

    function openPdfWithLead() {
      loadLeadGate(() => {
        if (window.NexoraPdfLeadGate) {
          window.NexoraPdfLeadGate.open({ module: pageTitle, track: eyebrow }, () => openPdfModal());
        } else {
          openPdfModal();
        }
      });
    }

    triggerBtns.forEach(b => (b.onclick = openPdfWithLead));
    document.getElementById('pdf-close').onclick = closePdfModal;
    document.getElementById('pdf-cancel').onclick = closePdfModal;
    document.getElementById('pdf-confirm').onclick = runPdfExport;
    modal.addEventListener('click', e => { if (e.target === modal) closePdfModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closePdfModal(); });
    modal.querySelectorAll('input[name="pdfScope"]').forEach(r => r.addEventListener('change', syncOptionsUI));
    modal.querySelectorAll('#pdf-orient button').forEach(btn => {
      btn.onclick = () => {
        orientation = btn.dataset.orient;
        modal.querySelectorAll('#pdf-orient button').forEach(b => b.classList.toggle('active', b === btn));
      };
    });
  })();

  // Direct-URL Access Gate (same credentials & session key as solar-semiconductor.html)
  (function initAuthGate() {
    const AUTH_KEY = 'nexoravc_topcon_auth';
    const EXPECTED_HASH = 'f9e0c4d27fcb60fedc982f2f413fa323627d1fca7ba7b0217df457d4482bd69d';
    const pageTitle = document.querySelector('.hero h1')?.textContent.trim() || 'Training Module';

    const overlay = document.createElement('div');
    overlay.className = 'gate-overlay';
    overlay.id = 'gate-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = `
      <div class="gate-card" id="gate-card" role="dialog" aria-modal="true" aria-labelledby="gate-title">
        <div class="gate-badge">🔒 Authorized Access</div>
        <h2 id="gate-title">NexoraVC Training Login</h2>
        <p>Enter your NexoraVC ID and password to access <strong>${esc(pageTitle)}</strong>.</p>
        <form id="gate-form" autocomplete="off">
          <div class="gate-field">
            <label for="gate-id">Login ID</label>
            <input class="gate-input" id="gate-id" type="text" placeholder="Enter your ID" required />
          </div>
          <div class="gate-field">
            <label for="gate-pw">Password</label>
            <div class="gate-wrap">
              <input class="gate-input" id="gate-pw" type="password" placeholder="Enter password" required style="padding-right:56px;" />
              <button type="button" class="gate-toggle" id="gate-toggle">Show</button>
            </div>
          </div>
          <div class="gate-err" id="gate-err"></div>
          <button type="submit" class="btn" style="width:100%;padding:11px;margin-bottom:10px;">Unlock &amp; Enter →</button>
          <a class="btn outline sm" href="training.html" style="width:100%;">← Back to Training Programs</a>
        </form>
      </div>
    `;
    document.body.appendChild(overlay);

    const navRight = document.querySelector('.nav-right');
    let lockBtn = document.getElementById('lock-page-btn');
    if (navRight && !lockBtn) {
      lockBtn = document.createElement('button');
      lockBtn.type = 'button';
      lockBtn.className = 'btn outline sm';
      lockBtn.id = 'lock-page-btn';
      lockBtn.title = 'Lock this page';
      lockBtn.textContent = '🔒 Lock';
      const reqLink = navRight.querySelector('a.btn:not(.outline)');
      if (reqLink) navRight.insertBefore(lockBtn, reqLink);
      else navRight.appendChild(lockBtn);
    }

    const card = document.getElementById('gate-card');
    const form = document.getElementById('gate-form');
    const idInp = document.getElementById('gate-id');
    const pwInp = document.getElementById('gate-pw');
    const errEl = document.getElementById('gate-err');
    const toggleBtn = document.getElementById('gate-toggle');

    function sha256Fallback(ascii) {
      function rightRotate(v, n) { return (v >>> n) | (v << (32 - n)); }
      const mathPow = Math.pow, maxWord = mathPow(2, 32), lp = 'length';
      let i, j, result = '', words = [], asciiBitLength = ascii[lp] * 8;
      let hash = [], k = [], primeCounter = 0, isComposite = {};
      for (let c = 2; primeCounter < 64; c++) {
        if (!isComposite[c]) {
          for (i = 0; i < 313; i += c) isComposite[i] = c;
          hash[primeCounter] = (mathPow(c, .5) * maxWord) | 0;
          k[primeCounter++] = (mathPow(c, 1 / 3) * maxWord) | 0;
        }
      }
      ascii += '\x80';
      while (ascii[lp] % 64 - 56) ascii += '\x00';
      for (i = 0; i < ascii[lp]; i++) {
        j = ascii.charCodeAt(i);
        if (j >> 8) return '';
        words[i >> 2] |= j << ((3 - i) % 4) * 8;
      }
      words[words[lp]] = ((asciiBitLength / maxWord) | 0);
      words[words[lp]] = (asciiBitLength);
      for (j = 0; j < words[lp];) {
        const w = words.slice(j, j += 16), oldHash = hash;
        hash = hash.slice(0, 8);
        for (i = 0; i < 64; i++) {
          const w15 = w[i - 15], w2 = w[i - 2];
          const a = hash[0], e = hash[4];
          const t1 = hash[7] + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) + ((e & hash[5]) ^ ((~e) & hash[6])) + k[i] +
            (w[i] = (i < 16) ? w[i] : (w[i - 16] + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) | 0);
          const t2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
          hash = [(t1 + t2) | 0].concat(hash);
          hash[4] = (hash[4] + t1) | 0;
        }
        for (i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
      }
      for (i = 0; i < 8; i++) {
        for (j = 3; j + 1; j--) {
          const b = (hash[i] >> (j * 8)) & 255;
          result += ((b < 16) ? 0 : '') + b.toString(16);
        }
      }
      return result;
    }

    async function hashPair(id, pw) {
      const text = id + '::' + pw;
      if (window.crypto && window.crypto.subtle) {
        try {
          const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
          return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
        } catch (e) {}
      }
      return sha256Fallback(text);
    }

    function showLock() {
      document.body.classList.add('locked');
      overlay.classList.add('open');
      overlay.setAttribute('aria-hidden', 'false');
      errEl.textContent = '';
      pwInp.value = '';
      setTimeout(() => idInp.focus(), 50);
    }

    function unlock() {
      document.body.classList.remove('locked');
      overlay.classList.remove('open');
      overlay.setAttribute('aria-hidden', 'true');
    }

    if (sessionStorage.getItem(AUTH_KEY) !== '1') showLock();
    if (lockBtn) lockBtn.onclick = () => { sessionStorage.removeItem(AUTH_KEY); showLock(); };
    toggleBtn.onclick = () => {
      const show = pwInp.type === 'password';
      pwInp.type = show ? 'text' : 'password';
      toggleBtn.textContent = show ? 'Hide' : 'Show';
    };
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const digest = await hashPair(idInp.value.trim(), pwInp.value);
      if (digest === EXPECTED_HASH) {
        sessionStorage.setItem(AUTH_KEY, '1');
        unlock();
      } else {
        errEl.textContent = 'Invalid ID or password. Please try again.';
        card.classList.remove('shake');
        void card.offsetWidth;
        card.classList.add('shake');
        pwInp.select();
      }
    });
  })();
})();
