/* Pictorial Deep-Dive Architecture & Production Visual Guides for 8 Months track (32 Weeks · 96 Hours Live · Modules 1.1 - 5.4) */
window.GENAI_8M_LESSONS = {
  '1.1': `
    <div class="pic-drawer" id="lesson-8m-1-1" aria-hidden="true">
      <div class="pic-source">
        <span><strong>8 Months · Full Program (Deep-Dive Guide)</strong> — Module 1.1</span>
        <span>AI &amp; Deep Learning Foundations · Weeks 1–6 (18 Hours)</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>First-Principles Deep Learning Stack for LLM Engineers</h5></div>
        <p class="pic-lead">The 8-month program goes past intuition into <strong>math, scaling behavior, and debugging</strong> — so you can diagnose training curves, collapse, and inference limits like a senior engineer.</p>
        <div class="tr-pipe">
          <div class="tr-box"><b>Vectors</b><strong>Linear Algebra</strong><small>Dot products &amp; norms</small></div>
          <div class="tr-box"><b>Objective</b><strong>MLE / Loss</strong><small>Next-token perplexity</small></div>
          <div class="tr-box"><b>Dynamics</b><strong>Backprop</strong><small>Vanishing/exploding grad</small></div>
          <div class="tr-box"><b>Stability</b><strong>Norm &amp; Dropout</strong><small>RMSNorm · Residual</small></div>
          <div class="tr-box end"><b>Scale</b><strong>Scaling Laws</strong><small>Compute · Data · Params</small></div>
        </div>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">2</span><h5>Decoder-Only Pre-Training vs. Post-Training Stages</h5></div>
        <div class="tl-grid">
          <div class="tl-card"><span class="tl-yr">Stage 1</span><h6>Self-Supervised Pre-Training</h6><p>Trillions of tokens; builds world knowledge, grammar, and in-context reasoning.</p><div class="tl-limit">⚠ Raw completion only</div></div>
          <div class="tl-card nn"><span class="tl-yr">Stage 2</span><h6>SFT (Instruction Tuning)</h6><p>Curated prompt/response pairs turn a completer into a helpful assistant.</p></div>
          <div class="tl-card"><span class="tl-yr">Stage 3</span><h6>Preference Alignment</h6><p>RLHF / DPO aligns tone, safety boundaries, and multi-step helpfulness.</p></div>
        </div>
        <div class="nf-super"><span>🔬 Lab: Build micro-autograd &amp; bigram LM</span><span>📉 Plot train vs val perplexity</span></div>
      </div>
    </div>
  `,

  '1.2': `
    <div class="pic-drawer" id="lesson-8m-1-2" aria-hidden="true">
      <div class="pic-source">
        <span><strong>8 Months · Full Program (Deep-Dive Guide)</strong> — Module 1.2</span>
        <span>Transformer Internals &amp; Efficiency · Weeks 1–6</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Full Decoder Block Anatomy (Modern LLM Design)</h5></div>
        <div class="tr-pipe">
          <div class="tr-box"><b>1. Norm</b><strong>RMSNorm</strong><small>Pre-norm stability</small></div>
          <div class="tr-box"><b>2. GQA</b><strong>Causal Attention</strong><small>Grouped Q/K/V + RoPE</small></div>
          <div class="tr-box"><b>3. Add</b><strong>Residual</strong><small>Clean gradient path</small></div>
          <div class="tr-box"><b>4. MLP</b><strong>SwiGLU FFN</strong><small>Knowledge storage</small></div>
          <div class="tr-box end"><b>5. Head</b><strong>LM Projection</strong><small>Vocab logit vector</small></div>
        </div>
        <div class="eq-pill"><span>⚡ Memory Scaling:</span> <span>Standard Attn: <strong>O(N²)</strong> → FlashAttention tiles SRAM to cut HBM reads dramatically</span></div>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">2</span><h5>Long-Context &amp; Serving Mechanics</h5></div>
        <div class="fc-words">
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">📐</span><strong>RoPE Scaling</strong></div><p>Rotary positional embeddings extrapolate cleanly to longer windows (YaRN/NTK).</p></div>
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">🚀</span><strong>Grouped-Query Attn</strong></div><p>Shares K/V heads across Q groups to shrink KV-cache VRAM at inference.</p></div>
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">🔬</span><strong>Deep-Dive Lab</strong></div><p>Implement causal self-attention &amp; inspect attention maps layer by layer.</p></div>
        </div>
      </div>
    </div>
  `,

  '1.3': `
    <div class="pic-drawer" id="lesson-8m-1-3" aria-hidden="true">
      <div class="pic-source">
        <span><strong>8 Months · Full Program (Deep-Dive Guide)</strong> — Module 1.3</span>
        <span>Enterprise Model Portfolio &amp; TCO · Weeks 1–6</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Multi-Model Routing Architecture</h5></div>
        <div class="vs-wrap">
          <div class="vs-box"><span class="vs-tag">Tier 1 · Small &amp; Fast</span><h6>Classifier / 3B–8B Model</h6><p class="vs-mini">Handles 70% of traffic: routing, extraction, FAQ lookup, and simple summaries at a fraction of frontier cost.</p></div>
          <div class="vs-badge">⇄</div>
          <div class="vs-box gen"><span class="vs-tag">Tier 2 · Frontier / Specialist</span><h6>GPT · Gemini · Fine-Tuned Open</h6><p class="vs-mini">Reserved for hard reasoning, tool orchestration, long-context synthesis, and regulated on-prem workloads.</p></div>
        </div>
        <div class="nf-super"><span>🧮 Compute TCO model (API vs self-hosted GPU)</span><span>📜 Licensing &amp; compliance matrix</span><span>📊 Automated eval harness</span></div>
      </div>
    </div>
  `,

  '2.1': `
    <div class="pic-drawer" id="lesson-8m-2-1" aria-hidden="true">
      <div class="pic-source">
        <span><strong>8 Months · Full Program (Deep-Dive Guide)</strong> — Module 2.1</span>
        <span>Systematic Prompting &amp; Adversarial Testing · Weeks 7–12 (18 Hours)</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Prompt Engineering as Versioned Software</h5></div>
        <div class="tr-pipe">
          <div class="tr-box"><b>Spec</b><strong>System Contract</strong><small>Role + policy bounds</small></div>
          <div class="tr-box"><b>Schema</b><strong>Constrained JSON</strong><small>Grammar decoding</small></div>
          <div class="tr-box"><b>Test</b><strong>Golden Dataset</strong><small>Edge + negative cases</small></div>
          <div class="tr-box"><b>Red-Team</b><strong>Attack Suite</strong><small>Indirect injection</small></div>
          <div class="tr-box end"><b>CI Gate</b><strong>Regression Check</strong><small>Block bad deploys</small></div>
        </div>
      </div>
    </div>
  `,

  '2.2': `
    <div class="pic-drawer" id="lesson-8m-2-2" aria-hidden="true">
      <div class="pic-source">
        <span><strong>8 Months · Full Program (Deep-Dive Guide)</strong> — Module 2.2</span>
        <span>Enterprise RAG Data Architecture · Weeks 7–12</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Multi-Tenant Ingestion &amp; Access-Controlled Vector Store</h5></div>
        <div class="tl-grid">
          <div class="tl-card"><span class="tl-yr">Layout-Aware</span><h6>Smart Document Parsing</h6><p>Handles multi-column PDFs, nested tables, diagrams, and incremental change sync (CDC).</p></div>
          <div class="tl-card nn"><span class="tl-yr">Hierarchy</span><h6>Parent-Child Chunking</h6><p>Search tiny crisp child vectors while feeding rich parent paragraphs to the LLM.</p></div>
          <div class="tl-card"><span class="tl-yr">Security</span><h6>ACL Pre-Filtering</h6><p>Enforce user/role permissions at query time so restricted docs never leak into prompts.</p></div>
        </div>
      </div>
    </div>
  `,

  '2.3': `
    <div class="pic-drawer" id="lesson-8m-2-3" aria-hidden="true">
      <div class="pic-source">
        <span><strong>8 Months · Full Program (Deep-Dive Guide)</strong> — Module 2.3</span>
        <span>Advanced Retrieval, Debugging &amp; Evaluation · Weeks 7–12</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Query Transformation + Multi-Stage Ranking</h5></div>
        <div class="tr-pipe">
          <div class="tr-box"><b>Rewrite</b><strong>HyDE / Sub-Q</strong><small>Clarify vague queries</small></div>
          <div class="tr-box"><b>Recall</b><strong>Hybrid BM25+Vec</strong><small>RRF top-50 candidates</small></div>
          <div class="tr-box"><b>Filter</b><strong>Metadata/ACL</strong><small>Freshness &amp; scope</small></div>
          <div class="tr-box"><b>Rerank</b><strong>Cross-Encoder</strong><small>Top-5 high precision</small></div>
          <div class="tr-box end"><b>Audit</b><strong>Claim Verify</strong><small>Inline citations</small></div>
        </div>
        <div class="nf-bars" style="margin-top:10px">
          <div class="nf-row"><span>MRR / nDCG</span><div class="nf-track"><div class="nf-fill" style="width:91%"></div></div><span>Rank Quality</span></div>
          <div class="nf-row"><span>Faithfulness</span><div class="nf-track"><div class="nf-fill" style="width:95%"></div></div><span>Groundedness</span></div>
          <div class="nf-row"><span>Miss Rate</span><div class="nf-track"><div class="nf-fill low" style="width:14%"></div></div><span>Failure Triage</span></div>
        </div>
      </div>
    </div>
  `,

  '3.1': `
    <div class="pic-drawer" id="lesson-8m-3-1" aria-hidden="true">
      <div class="pic-source">
        <span><strong>8 Months · Full Program (Deep-Dive Guide)</strong> — Module 3.1</span>
        <span>Alignment, Data Flywheels &amp; Adaptation Strategy · Weeks 13–18 (18 Hours)</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Designing a Proprietary Data Flywheel</h5></div>
        <div class="vs-wrap">
          <div class="vs-box"><span class="vs-tag">When NOT to Fine-Tune</span><h6>Fast-Changing Facts</h6><p class="vs-mini">Prices, live policies, and daily inventory belong in RAG/tools — fine-tuning freezes stale facts.</p></div>
          <div class="vs-badge">VS</div>
          <div class="vs-box gen"><span class="vs-tag">When Fine-Tuning Wins</span><h6>Task Specialization &amp; Distillation</h6><p class="vs-mini">Distill a frontier teacher into a fast domain-tuned 8B model with 10× lower serving cost and strict style fidelity.</p></div>
        </div>
        <div class="nf-super"><span>🔁 User feedback → curated pairs → DPO/SFT</span><span>📊 Statistical significance checks</span></div>
      </div>
    </div>
  `,

  '3.2': `
    <div class="pic-drawer" id="lesson-8m-3-2" aria-hidden="true">
      <div class="pic-source">
        <span><strong>8 Months · Full Program (Deep-Dive Guide)</strong> — Module 3.2</span>
        <span>Three Full Weeks on PEFT Methods (LoRA · QLoRA · DPO) · Weeks 13–18</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>3-Week Deep-Dive PEFT Curriculum</h5></div>
        <div class="tl-grid">
          <div class="tl-card"><span class="tl-yr">PEFT Week 1</span><h6>LoRA &amp; Adapter Theory</h6><p>Intrinsic rank, adapter placement across attention + MLP layers, DoRA &amp; rank ablations.</p></div>
          <div class="tl-card nn"><span class="tl-yr">PEFT Week 2</span><h6>QLoRA &amp; Memory Tuning</h6><p>NF4 double quantization, gradient checkpointing, FlashAttention-2, and packing sequences.</p></div>
          <div class="tl-card"><span class="tl-yr">PEFT Week 3</span><h6>Alignment &amp; Merging</h6><p>DPO/ORPO preference tuning, multi-adapter serving, SLERP/TIES merges, and eval parity.</p></div>
        </div>
      </div>
    </div>
  `,

  '3.3': `
    <div class="pic-drawer" id="lesson-8m-3-3" aria-hidden="true">
      <div class="pic-source">
        <span><strong>8 Months · Full Program (Deep-Dive Guide)</strong> — Module 3.3</span>
        <span>Extended Lab Sprint: Experiment Tracking &amp; Catastrophic Forgetting · Weeks 13–18</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Reproducible Training &amp; Iteration Matrix</h5></div>
        <div class="tr-pipe">
          <div class="tr-box"><b>Data</b><strong>Synthetic + Real</strong><small>Quality filtering</small></div>
          <div class="tr-box"><b>Sweep</b><strong>Hyperparams</strong><small>LR · rank · epochs</small></div>
          <div class="tr-box"><b>Track</b><strong>Run Telemetry</strong><small>Loss + grad norms</small></div>
          <div class="tr-box"><b>Check</b><strong>Regression</strong><small>General skill retained?</small></div>
          <div class="tr-box end"><b>Ship</b><strong>Quantized GGUF/AWQ</strong><small>Benchmarked API</small></div>
        </div>
      </div>
    </div>
  `,

  '4.1': `
    <div class="pic-drawer" id="lesson-8m-4-1" aria-hidden="true">
      <div class="pic-source">
        <span><strong>8 Months · Full Program (Deep-Dive Guide)</strong> — Module 4.1</span>
        <span>Multimodal Systems Engineering · Weeks 19–24 (18 Hours)</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Vision-Language Architecture &amp; Diffusion Control</h5></div>
        <div class="fc-words">
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">🧩</span><strong>Patch Encoders</strong></div><p>How ViT/SigLIP encoders convert images into visual tokens fused with text attention.</p></div>
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">📐</span><strong>Spatial Grounding</strong></div><p>Structured extraction from engineering drawings, charts, tables, and QC camera feeds.</p></div>
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">🎛️</span><strong>Controlled Generation</strong></div><p>Latent diffusion, conditioning, consistency controls, and safety watermarking.</p></div>
        </div>
      </div>
    </div>
  `,

  '4.2': `
    <div class="pic-drawer" id="lesson-8m-4-2" aria-hidden="true">
      <div class="pic-source">
        <span><strong>8 Months · Full Program (Deep-Dive Guide)</strong> — Module 4.2</span>
        <span>Multi-Agent Architectures &amp; Governance · Weeks 19–24</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Supervisor + Specialist Multi-Agent Blueprint</h5></div>
        <div class="tr-pipe">
          <div class="tr-box"><b>Supervisor</b><strong>Task Graph</strong><small>Decompose &amp; delegate</small></div>
          <div class="tr-box"><b>Retrieval</b><strong>RAG Agent</strong><small>Cited enterprise facts</small></div>
          <div class="tr-box"><b>Executor</b><strong>Tool / Sandbox</strong><small>APIs · SQL · Code</small></div>
          <div class="tr-box"><b>Critic</b><strong>Verifier Agent</strong><small>Policy + fact audit</small></div>
          <div class="tr-box end"><b>HITL</b><strong>Approval Gate</strong><small>Checkpoint &amp; resume</small></div>
        </div>
        <div class="nf-super"><span>💾 Durable checkpoints</span><span>🧰 MCP-style tool contracts</span><span>⏱️ Cost &amp; step budgets per agent</span></div>
      </div>
    </div>
  `,

  '5.1': `
    <div class="pic-drawer" id="lesson-8m-5-1" aria-hidden="true">
      <div class="pic-source">
        <span><strong>8 Months · Full Program (Deep-Dive Guide)</strong> — Module 5.1</span>
        <span>Production Orchestration &amp; LLMOps · Weeks 25–32 (24 Hours)</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Full-Stack LLMOps &amp; Reliability Loop</h5></div>
        <div class="tl-grid">
          <div class="tl-card"><span class="tl-yr">Traffic</span><h6>Gateways &amp; Routing</h6><p>Rate limiting, semantic caching, fallback providers, and canary prompt rollouts.</p></div>
          <div class="tl-card nn"><span class="tl-yr">Observability</span><h6>End-to-End Traces</h6><p>Track span latency, token spend per tenant, retrieval drift, and failure clusters.</p></div>
          <div class="tl-card"><span class="tl-yr">Feedback</span><h6>Continuous Evals</h6><p>Sample live traffic weekly to catch silent accuracy decay before users do.</p></div>
        </div>
      </div>
    </div>
  `,

  '5.2': `
    <div class="pic-drawer" id="lesson-8m-5-2" aria-hidden="true">
      <div class="pic-source">
        <span><strong>8 Months · Full Program (Deep-Dive Guide)</strong> — Module 5.2</span>
        <span>High-Throughput Serving &amp; GPU Economics · Weeks 25–32</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Inference Optimization Stack (vLLM · FastAPI · Containers)</h5></div>
        <div class="fc-words">
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">📦</span><strong>PagedAttention</strong></div><p>Eliminates KV-cache fragmentation for dramatically higher concurrent batch sizes.</p></div>
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">🧊</span><strong>AWQ / GPTQ / FP8</strong></div><p>Quantize weights to cut VRAM &amp; boost tokens/sec while tracking accuracy delta.</p></div>
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">📈</span><strong>Load Testing</strong></div><p>Benchmark p50/p95 TTFT, inter-token latency, and autoscale triggers under surge.</p></div>
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">🐳</span><strong>Production API</strong></div><p>FastAPI streaming, health probes, structured logs, and zero-downtime deploys.</p></div>
        </div>
      </div>
    </div>
  `,

  '5.3': `
    <div class="pic-drawer" id="lesson-8m-5-3" aria-hidden="true">
      <div class="pic-source">
        <span><strong>8 Months · Full Program (Deep-Dive Guide)</strong> — Module 5.3</span>
        <span>Enterprise AI Safety, Privacy &amp; Governance · Weeks 25–32</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Defense-in-Depth Safety Architecture</h5></div>
        <div class="tr-pipe">
          <div class="tr-box"><b>Layer 1</b><strong>Auth + RBAC</strong><small>Tenant isolation</small></div>
          <div class="tr-box"><b>Layer 2</b><strong>Input Filter</strong><small>PII + injection block</small></div>
          <div class="tr-box"><b>Layer 3</b><strong>Tool Sandbox</strong><small>Least-privilege APIs</small></div>
          <div class="tr-box"><b>Layer 4</b><strong>Output Audit</strong><small>Grounding + policy</small></div>
          <div class="tr-box end"><b>Layer 5</b><strong>Governance</strong><small>Audit trail + docs</small></div>
        </div>
      </div>
    </div>
  `,

  '5.4': `
    <div class="pic-drawer" id="lesson-8m-5-4" aria-hidden="true">
      <div class="pic-source">
        <span><strong>8 Months · Full Program (Deep-Dive Guide)</strong> — Module 5.4</span>
        <span>Signature Industry Capstone · Weeks 25–32 (24 Hours)</span>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>8-Week Mentored Capstone Delivery Milestones</h5></div>
        <div class="tr-pipe">
          <div class="tr-box"><b>Wk 25–26</b><strong>RFP &amp; Design</strong><small>Problem · KPIs · Risk</small></div>
          <div class="tr-box"><b>Wk 27–28</b><strong>Data &amp; RAG</strong><small>Eval harness ready</small></div>
          <div class="tr-box"><b>Wk 29–30</b><strong>Agents / FT</strong><small>End-to-end pipeline</small></div>
          <div class="tr-box"><b>Wk 31</b><strong>Hardening</strong><small>Load test + safety</small></div>
          <div class="tr-box end"><b>Wk 32</b><strong>Defense</strong><small>Live demo + report</small></div>
        </div>
        <p class="pic-lead" style="margin:10px 0 0">Graduate with a <strong>production-grade prototype, benchmark dashboard, cost model, and architecture report</strong> ready to defend to technical leaders.</p>
      </div>
    </div>
  `
};
