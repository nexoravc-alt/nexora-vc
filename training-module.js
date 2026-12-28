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
})();
