/* Pictorial Applied Visual Guides + Lab Focus for 4 Months track (16 Weeks · 48 Hours Live · Modules 1.1 - 5.4) */
window.GENAI_4M_LESSONS = {
  '1.1': `
    <div class="pic-drawer" id="lesson-4m-1-1" aria-hidden="true">
      <div class="pic-source">
        <span><strong>4 Months · Balanced Track (Applied Visual Guide)</strong> — Module 1.1</span>
        <span>AI &amp; Deep Learning Essentials · Weeks 1–3</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>From Classical ML to Modern Generative AI</h5></div>
        <p class="pic-lead">In the 4-month track, you connect <strong>intuition + hands-on behavior</strong>: see how loss, weights, and probabilities shape what an LLM actually outputs.</p>
        <div class="vs-wrap">
          <div class="vs-box">
            <span class="vs-tag">Discriminative AI</span>
            <h6>Predicts a Label or Number</h6>
            <p class="vs-mini">Learns boundaries: <em>P(label | input)</em>. Ideal for churn scoring, spam detection, and defect classification.</p>
            <div class="vs-bubble">Input → Score / Class (e.g. 92% Fraud)</div>
          </div>
          <div class="vs-badge">VS</div>
          <div class="vs-box gen">
            <span class="vs-tag">Generative AI</span>
            <h6>Models the Data Distribution</h6>
            <p class="vs-mini">Predicts next tokens step-by-step: <em>P(next token | history)</em> to draft text, code, SQL, and media.</p>
            <div class="vs-bubble">Prompt → Token Loop → Structured Output</div>
          </div>
        </div>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">2</span><h5>Hands-On Training Loop &amp; Sampling Controls</h5></div>
        <div class="tr-pipe">
          <div class="tr-box"><b>1. Forward</b><strong>Logits</strong><small>Raw token scores</small></div>
          <div class="tr-box"><b>2. Softmax</b><strong>Probabilities</strong><small>Sum to 100%</small></div>
          <div class="tr-box"><b>3. Loss</b><strong>Cross-Entropy</strong><small>Punish wrong guess</small></div>
          <div class="tr-box"><b>4. Backprop</b><strong>Gradients</strong><small>Direction to nudge</small></div>
          <div class="tr-box end"><b>5. Update</b><strong>Optimizer</strong><small>AdamW adjusts weights</small></div>
        </div>
        <div class="fc-words" style="margin-top:10px">
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">🌡️</span><strong>Temperature</strong></div><p>0.0–0.2 for extraction &amp; SQL; 0.7+ for brainstorming.</p></div>
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">🎯</span><strong>Top-p (Nucleus)</strong></div><p>Samples only from the top cumulative probability slice (e.g. 0.9).</p></div>
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">🧪</span><strong>Mini-Lab</strong></div><p>Compare outputs across Temp 0.0, 0.5, and 1.0 on 5 real prompts.</p></div>
        </div>
      </div>
    </div>
  `,

  '1.2': `
    <div class="pic-drawer" id="lesson-4m-1-2" aria-hidden="true">
      <div class="pic-source">
        <span><strong>4 Months · Balanced Track (Applied Visual Guide)</strong> — Module 1.2</span>
        <span>The Transformer Architecture · Weeks 1–3</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Inside One Transformer Block (Q, K, V Intuition)</h5></div>
        <p class="pic-lead">Every token creates three vectors — think of searching a library: <strong>Query</strong> (what I want), <strong>Key</strong> (book label), <strong>Value</strong> (book content).</p>
        <div class="tr-pipe">
          <div class="tr-box"><b>Tokens</b><strong>BPE Split</strong><small>IDs + cost control</small></div>
          <div class="tr-box"><b>Embed</b><strong>Vectors</strong><small>Dense meaning coords</small></div>
          <div class="tr-box"><b>Position</b><strong>RoPE / Pos</strong><small>Tracks token order</small></div>
          <div class="tr-box"><b>Self-Attn</b><strong>Q · Kᵀ → V</strong><small>Multi-head focus</small></div>
          <div class="tr-box end"><b>FFN + Norm</b><strong>Next Layer</strong><small>Refines prediction</small></div>
        </div>
        <div class="eq-pill"><span>📐 Attention Formula:</span> <span>Softmax( (Q · Kᵀ) / √d<sub>k</sub> ) · V</span></div>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">2</span><h5>Why Context Windows &amp; KV Caching Matter</h5></div>
        <div class="tl-grid">
          <div class="tl-card"><span class="tl-yr">Tokens = Bill</span><h6>Token Budget</h6><p>1,000 English words ≈ 1,300 tokens. Long prompts raise latency and cost.</p></div>
          <div class="tl-card nn"><span class="tl-yr">Memory Trick</span><h6>KV Cache</h6><p>Reuses past keys &amp; values so the model doesn’t recompute old words every step.</p></div>
          <div class="tl-card"><span class="tl-yr">Mini-Lab</span><h6>Tokenizer Check</h6><p>Compare token counts for English, Hindi, JSON, and Python snippets.</p></div>
        </div>
      </div>
    </div>
  `,

  '1.3': `
    <div class="pic-drawer" id="lesson-4m-1-3" aria-hidden="true">
      <div class="pic-source">
        <span><strong>4 Months · Balanced Track (Applied Visual Guide)</strong> — Module 1.3</span>
        <span>Model Selection &amp; Benchmarking · Weeks 1–3</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Scorecard: Choosing GPT, Gemini, LLaMA, or Mistral</h5></div>
        <div class="fc-words">
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">⚡</span><strong>Latency</strong></div><p>Time-to-first-token (TTFT) &amp; tokens/sec for chat vs batch jobs.</p></div>
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">💰</span><strong>Unit Economics</strong></div><p>Cost per 1M input/output tokens; route easy tasks to small models.</p></div>
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">🔒</span><strong>Data Privacy</strong></div><p>Self-host LLaMA/Mistral when PII or IP cannot leave your VPC.</p></div>
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">📏</span><strong>Context Length</strong></div><p>Match prompt size (8k vs 128k vs 1M) without wasting money.</p></div>
        </div>
        <div class="nf-super"><span>🧪 Lab: Benchmark 3 models on 15 domain tasks</span><span>📊 Track accuracy · speed · cost</span></div>
      </div>
    </div>
  `,

  '2.1': `
    <div class="pic-drawer" id="lesson-4m-2-1" aria-hidden="true">
      <div class="pic-source">
        <span><strong>4 Months · Balanced Track (Applied Visual Guide)</strong> — Module 2.1</span>
        <span>Systematic Prompt Engineering · Weeks 4–6</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Production Prompt Patterns</h5></div>
        <div class="tl-grid">
          <div class="tl-card"><span class="tl-yr">Pattern 1</span><h6>Few-Shot + Schema</h6><p>Show 2–3 input/output pairs and enforce strict JSON output for APIs.</p></div>
          <div class="tl-card nn"><span class="tl-yr">Pattern 2</span><h6>Tool-Calling Prompts</h6><p>Clear parameter descriptions + explicit instructions when NOT to call a tool.</p></div>
          <div class="tl-card"><span class="tl-yr">Pattern 3</span><h6>Refusal &amp; Fallback</h6><p>Instruct exact behavior when context is missing or prompt injection is spotted.</p></div>
        </div>
        <div class="eq-pill"><span>🧪 Mini-Lab:</span> <span>Build a reusable prompt template library with automated test cases &amp; version tags.</span></div>
      </div>
    </div>
  `,

  '2.2': `
    <div class="pic-drawer" id="lesson-4m-2-2" aria-hidden="true">
      <div class="pic-source">
        <span><strong>4 Months · Balanced Track (Applied Visual Guide)</strong> — Module 2.2</span>
        <span>RAG Pipeline Engineering · Weeks 4–6</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>End-to-End Ingestion &amp; Query Architecture</h5></div>
        <div class="tr-pipe">
          <div class="tr-box"><b>Ingest</b><strong>Parse + Clean</strong><small>PDF, tables, OCR</small></div>
          <div class="tr-box"><b>Chunk</b><strong>Overlap Split</strong><small>500 tok · 15% overlap</small></div>
          <div class="tr-box"><b>Embed</b><strong>Vector Index</strong><small>HNSW + metadata</small></div>
          <div class="tr-box"><b>Retrieve</b><strong>Top-k Filter</strong><small>Dept / date tags</small></div>
          <div class="tr-box end"><b>Generate</b><strong>Grounded Cite</strong><small>Source chunk IDs</small></div>
        </div>
        <div class="nf-super"><span>📎 Preserve section headers</span><span>🏷️ Metadata pre-filtering</span><span>🧪 Lab: Build working PDF RAG app</span></div>
      </div>
    </div>
  `,

  '2.3': `
    <div class="pic-drawer" id="lesson-4m-2-3" aria-hidden="true">
      <div class="pic-source">
        <span><strong>4 Months · Balanced Track (Applied Visual Guide)</strong> — Module 2.3</span>
        <span>Hybrid Search, Re-Ranking &amp; Evaluation · Weeks 4–6</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Retrieval Upgrade Stack</h5></div>
        <div class="vs-wrap">
          <div class="vs-box"><span class="vs-tag">Stage 1 · Recall</span><h6>BM25 + Dense Vector (RRF)</h6><p class="vs-mini">Combine keyword precision with semantic similarity using Reciprocal Rank Fusion to pull top 25 chunks.</p></div>
          <div class="vs-badge">➜</div>
          <div class="vs-box gen"><span class="vs-tag">Stage 2 · Precision</span><h6>Cross-Encoder Re-Ranker</h6><p class="vs-mini">Scores query + chunk together and passes only the sharpest top 3–5 passages into the LLM.</p></div>
        </div>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">2</span><h5>RAGAS-Style Evaluation Dashboard</h5></div>
        <div class="nf-bars">
          <div class="nf-row"><span>Ctx Recall</span><div class="nf-track"><div class="nf-fill" style="width:88%"></div></div><span>≥ 85%</span></div>
          <div class="nf-row"><span>Faithfulness</span><div class="nf-track"><div class="nf-fill" style="width:94%"></div></div><span>≥ 92%</span></div>
          <div class="nf-row"><span>Relevancy</span><div class="nf-track"><div class="nf-fill" style="width:86%"></div></div><span>≥ 85%</span></div>
        </div>
      </div>
    </div>
  `,

  '3.1': `
    <div class="pic-drawer" id="lesson-4m-3-1" aria-hidden="true">
      <div class="pic-source">
        <span><strong>4 Months · Balanced Track (Applied Visual Guide)</strong> — Module 3.1</span>
        <span>Fine-Tuning Decision Matrix · Weeks 7–9</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Prompt vs. RAG vs. Fine-Tuning Trade-Offs</h5></div>
        <div class="tl-grid">
          <div class="tl-card"><span class="tl-yr">Fastest</span><h6>Prompt Engineering</h6><p>Zero training. Great for logic, formatting, and quick experiments.</p><div class="tl-limit">⚠ Context-length bound</div></div>
          <div class="tl-card nn"><span class="tl-yr">Live Knowledge</span><h6>RAG System</h6><p>Swap documents anytime with citations and low hallucination risk.</p><div class="tl-limit">⚠ Needs good chunking</div></div>
          <div class="tl-card"><span class="tl-yr">Behavior / Cost</span><h6>Fine-Tuning</h6><p>Teaches domain jargon, strict format, or shrinks a 70B task into an 8B model.</p><div class="tl-limit">⚠ Needs clean eval set</div></div>
        </div>
      </div>
    </div>
  `,

  '3.2': `
    <div class="pic-drawer" id="lesson-4m-3-2" aria-hidden="true">
      <div class="pic-source">
        <span><strong>4 Months · Balanced Track (Applied Visual Guide)</strong> — Module 3.2</span>
        <span>Dedicated PEFT Focus: LoRA &amp; QLoRA · Weeks 7–9</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>How LoRA Low-Rank Adapters Work</h5></div>
        <p class="pic-lead">Instead of updating a huge weight matrix <strong>W</strong>, freeze it and learn two tiny matrices <strong>A × B</strong> of rank <em>r</em> (e.g. 8, 16, 32).</p>
        <div class="vs-wrap">
          <div class="vs-box"><span class="vs-tag">LoRA (FP16)</span><h6>Fast Adapter Training</h6><p class="vs-mini">Trains ~0.5–1% of parameters. Store one base model + swap small task adapters per customer.</p></div>
          <div class="vs-badge">+</div>
          <div class="vs-box gen"><span class="vs-tag">QLoRA (4-bit NF4)</span><h6>Single-GPU Friendly</h6><p class="vs-mini">Quantizes frozen base weights to 4-bit with paged optimizers so 7B–14B models fine-tune affordably.</p></div>
        </div>
        <div class="eq-pill"><span>🎛️ Key Knobs:</span> <span>rank (r) · alpha (α) · target modules (q/k/v/o) · learning rate</span></div>
      </div>
    </div>
  `,

  '3.3': `
    <div class="pic-drawer" id="lesson-4m-3-3" aria-hidden="true">
      <div class="pic-source">
        <span><strong>4 Months · Balanced Track (Applied Visual Guide)</strong> — Module 3.3</span>
        <span>Dataset Prep &amp; Fine-Tuning Lab Sprint · Weeks 7–9</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Structured Lab Workflow</h5></div>
        <div class="tr-pipe">
          <div class="tr-box"><b>Day 1</b><strong>Curate JSONL</strong><small>Dedup + format check</small></div>
          <div class="tr-box"><b>Day 2</b><strong>Baseline Eval</strong><small>Measure base model</small></div>
          <div class="tr-box"><b>Day 3</b><strong>Train QLoRA</strong><small>Track train/val loss</small></div>
          <div class="tr-box"><b>Day 4</b><strong>Error Analysis</strong><small>Spot overfitting</small></div>
          <div class="tr-box end"><b>Day 5</b><strong>Compare &amp; Save</strong><small>Merge or keep adapter</small></div>
        </div>
      </div>
    </div>
  `,

  '4.1': `
    <div class="pic-drawer" id="lesson-4m-4-1" aria-hidden="true">
      <div class="pic-source">
        <span><strong>4 Months · Balanced Track (Applied Visual Guide)</strong> — Module 4.1</span>
        <span>Multimodal Pipelines (Vision + Language) · Weeks 10–12</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Applied Multimodal Use Cases</h5></div>
        <div class="fc-words">
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">🧾</span><strong>Document Vision</strong></div><p>Extract structured JSON from invoices, diagrams, and scanned SOP tables.</p></div>
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">🔍</span><strong>Visual QA</strong></div><p>Ask VLMs to inspect product images, charts, or UI screenshots for defects.</p></div>
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">🎨</span><strong>Image Generation</strong></div><p>Control style, composition, and prompts in diffusion-based pipelines.</p></div>
        </div>
      </div>
    </div>
  `,

  '4.2': `
    <div class="pic-drawer" id="lesson-4m-4-2" aria-hidden="true">
      <div class="pic-source">
        <span><strong>4 Months · Balanced Track (Applied Visual Guide)</strong> — Module 4.2</span>
        <span>Agentic Workflows &amp; Orchestration · Weeks 10–12</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Stateful Graph Agents (LangGraph-Style)</h5></div>
        <div class="tr-pipe">
          <div class="tr-box"><b>State</b><strong>Shared Memory</strong><small>Messages + artifacts</small></div>
          <div class="tr-box"><b>Router</b><strong>LLM Planner</strong><small>Picks next node</small></div>
          <div class="tr-box"><b>Tools</b><strong>API / DB / Code</strong><small>Typed JSON calls</small></div>
          <div class="tr-box"><b>Check</b><strong>Human Gate</strong><small>Approve risky steps</small></div>
          <div class="tr-box end"><b>Exit</b><strong>Verified Output</strong><small>Stop on max steps</small></div>
        </div>
        <div class="nf-super"><span>🧠 Short-term vs long-term memory</span><span>🔄 Controlled retry loops</span><span>🧪 Lab: 2-agent research &amp; report flow</span></div>
      </div>
    </div>
  `,

  '5.1': `
    <div class="pic-drawer" id="lesson-4m-5-1" aria-hidden="true">
      <div class="pic-source">
        <span><strong>4 Months · Balanced Track (Applied Visual Guide)</strong> — Module 5.1</span>
        <span>Production RAG &amp; Agent Reliability · Weeks 13–16</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Engineering Beyond the Demo</h5></div>
        <div class="fc-words">
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">🔁</span><strong>Retries &amp; Fallbacks</strong></div><p>Handle 429 rate limits and fall back to a secondary model gracefully.</p></div>
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">⚡</span><strong>Semantic Caching</strong></div><p>Serve repeat queries instantaneously to cut token spend and latency.</p></div>
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">🔭</span><strong>Tracing</strong></div><p>Log every prompt, retrieved chunk, tool call, latency, and token cost.</p></div>
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">🛑</span><strong>Loop Caps</strong></div><p>Strict max-iterations &amp; token budgets stop runaway agent calls.</p></div>
        </div>
      </div>
    </div>
  `,

  '5.2': `
    <div class="pic-drawer" id="lesson-4m-5-2" aria-hidden="true">
      <div class="pic-source">
        <span><strong>4 Months · Balanced Track (Applied Visual Guide)</strong> — Module 5.2</span>
        <span>Model Serving, FastAPI &amp; Docker · Weeks 13–16</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Deployable GenAI Service Blueprint</h5></div>
        <div class="tr-pipe">
          <div class="tr-box"><b>Client</b><strong>Web / Mobile</strong><small>Streaming SSE</small></div>
          <div class="tr-box"><b>API</b><strong>FastAPI</strong><small>Auth + Pydantic</small></div>
          <div class="tr-box"><b>Package</b><strong>Docker</strong><small>Reproducible build</small></div>
          <div class="tr-box"><b>Serve</b><strong>vLLM Engine</strong><small>Continuous batching</small></div>
          <div class="tr-box end"><b>Observe</b><strong>Metrics</strong><small>TTFT · TPS · Errors</small></div>
        </div>
      </div>
    </div>
  `,

  '5.3': `
    <div class="pic-drawer" id="lesson-4m-5-3" aria-hidden="true">
      <div class="pic-source">
        <span><strong>4 Months · Balanced Track (Applied Visual Guide)</strong> — Module 5.3</span>
        <span>Responsible &amp; Trusted GenAI · Weeks 13–16</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Governance &amp; Guardrails Checklist</h5></div>
        <div class="tl-grid">
          <div class="tl-card"><span class="tl-yr">Input Shield</span><h6>Injection &amp; PII Masking</h6><p>Detect prompt injections and redact emails, IDs, and secrets before model calls.</p></div>
          <div class="tl-card nn"><span class="tl-yr">Output Shield</span><h6>Schema &amp; Grounding</h6><p>Verify citations exist in source docs and block unsafe/off-policy replies.</p></div>
          <div class="tl-card"><span class="tl-yr">Policy</span><h6>Model Cards &amp; Cost</h6><p>Document known limits, approval owners, and daily spend alerts.</p></div>
        </div>
      </div>
    </div>
  `,

  '5.4': `
    <div class="pic-drawer" id="lesson-4m-5-4" aria-hidden="true">
      <div class="pic-source">
        <span><strong>4 Months · Balanced Track (Applied Visual Guide)</strong> — Module 5.4</span>
        <span>Mentored Industry Capstone · Weeks 13–16 (12 Hours)</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>4-Week Capstone Execution Plan</h5></div>
        <div class="tr-pipe">
          <div class="tr-box"><b>Wk 13</b><strong>Scope &amp; Data</strong><small>KPIs + architecture</small></div>
          <div class="tr-box"><b>Wk 14</b><strong>Core Build</strong><small>RAG / Agent pipeline</small></div>
          <div class="tr-box"><b>Wk 15</b><strong>Eval &amp; Safety</strong><small>Metrics + guardrails</small></div>
          <div class="tr-box"><b>Wk 16a</b><strong>Deploy API</strong><small>Docker + live demo</small></div>
          <div class="tr-box end"><b>Wk 16b</b><strong>Review</strong><small>Prototype + report</small></div>
        </div>
      </div>
    </div>
  `
};
