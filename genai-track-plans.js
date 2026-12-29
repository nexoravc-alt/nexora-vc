/* Structured Duration-Scaled Programme Plans (2M · 4M · 8M) following the Curriculum Content Generation Framework */
window.GENAI_TRACK_PLANS = {
  '2m': {
    title: '2 Months · Foundations & Practice Track',
    overview: 'A focused 8-week foundations-and-practice track (24 live hours · 3 hrs/week) designed to build working literacy across all five GenAI and Agentic AI modules. Compared with the 4- and 8-month tracks, the 2-month pace prioritises core concepts, guided walkthroughs, and compact integrated exercises rather than extended tuning labs or full production engineering. Extended fine-tuning, high-throughput serving, and multi-agent hardening are clearly labelled as introductions or independent follow-on study, and the capstone is a compact working prototype—not a production deployment.',
    assumptions: [
      'Live instruction: 8 weeks × 3 hrs/week = 24 live hours (planning assumption matching track schedule).',
      'Suggested independent practice: ~3–4 hrs/week (self-study, reading, and exercise completion).',
      'Delivery format: Live online or hybrid, tool-agnostic (named tools are examples, not mandatory).'
    ],
    audience: 'Technical beginners to early-career developers, analysts, or engineering students with basic Python/API familiarity looking for a structured entry into GenAI.',
    outcomes: [
      'Explain how tokenisation, embeddings, attention, and decoding parameters affect LLM outputs.',
      'Compare commercial API and open-weight models using capability, cost, and privacy constraints.',
      'Build a basic Retrieval-Augmented Generation (RAG) notebook and apply structured prompt templates.',
      'Recognise when prompting, RAG, or Parameter-Efficient Fine-Tuning (PEFT) fits a problem.',
      'Assemble a compact multimodal or single-workflow agentic prototype with basic safety checks.'
    ],
    scheduleCheck: 'Allocation check: 3 + 6 + 3 + 6 + 6 = 24 live hours across 8 weeks (fits 3 hrs/week exactly).',
    modules: [
      {
        id: 1, weeks: 'Week 1', hours: 3, depth: 'Core',
        purpose: 'Build first-principles intuition for how LLMs behave and how to pick a model responsibly.',
        canDo: 'Explain tokenisation, embeddings, self-attention, and model selection trade-offs in plain terms.',
        topicHours: '1.1 (1h) · 1.2 (1h) · 1.3 (1h)',
        activities: 'Visual architecture walkthrough, temperature/decoding live demo, and a 15-minute model comparison table exercise.',
        deliverable: '1-page Model Choice Worksheet comparing 2 API models and 1 open-weight model for a chosen use case.'
      },
      {
        id: 2, weeks: 'Weeks 2–3', hours: 6, depth: 'Core',
        purpose: 'Move from casual chatting to reliable prompting and grounded document Q&A.',
        canDo: 'Write structured retrieval-aware prompts and build a basic document chunking + vector search pipeline.',
        topicHours: '2.1 (2h) · 2.2 (2h) · 2.3 (2h · Intro)',
        activities: 'Prompt refactoring lab, guided chunking & vector lookup demo, and intro walkthrough of hybrid search and re-ranking.',
        deliverable: 'Small RAG Q&A prototype over 1 sample PDF with source citations and 5 unanswerable refusal tests.'
      },
      {
        id: 3, weeks: 'Week 4', hours: 3, depth: 'Optional / Intro',
        purpose: 'Understand the fine-tuning decision framework and preview PEFT without rushing unrealistic training claims.',
        canDo: 'Decide when to prompt, use RAG, or consider fine-tuning, and explain LoRA/QLoRA conceptually.',
        topicHours: '3.1 (1h) · 3.2 (1h · Intro) · 3.3 (1h · Demo)',
        activities: 'Case-study sorting drill (Prompt vs. RAG vs. FT) and instructor-led walkthrough of a pre-prepared LoRA notebook (extended training deferred to self-study).',
        deliverable: 'Decision memo justifying whether your prototype should stay prompt+RAG or later explore fine-tuning.'
      },
      {
        id: 4, weeks: 'Weeks 5–6', hours: 6, depth: 'Core',
        purpose: 'Introduce multimodal inputs and basic tool-using agent workflows.',
        canDo: 'Combine text + image inputs in a simple pipeline and map a single-agent tool-calling loop.',
        topicHours: '4.1 (2h) · 4.2 (4h)',
        activities: 'Vision-language extraction demo (invoice/diagram), tool-schema lab, and sketching a Planner → Tool → Check workflow.',
        deliverable: 'Single-workflow tool-using prototype (or multimodal extractor) handling 3–5 sample inputs.'
      },
      {
        id: 5, weeks: 'Weeks 7–8', hours: 6, depth: 'Intro / Prototype',
        purpose: 'Build awareness of reliability, API wrapping, and safe AI basics for a compact prototype.',
        canDo: 'Identify hallucination/privacy risks, wrap a prototype in a basic API endpoint, and present evaluation limits honestly.',
        topicHours: '5.1 (1.5h) · 5.2 (1.5h · Intro) · 5.3 (1h) · 5.4 (2h)',
        activities: 'Failure-mode checklist review, basic FastAPI/container walkthrough, guardrail checklist exercise, and live prototype showcase.',
        deliverable: 'Compact Industry Prototype (local or simple hosted demo—not a production deployment) with a 1-page summary.'
      }
    ],
    formative: 'Weekly 5-question concept checks, live prompt/RAG debugging drills, and brief end-of-module reflection prompts.',
    capstone: {
      label: 'Compact Prototype (Not a Production Deployment)',
      scope: 'One focused, narrow-scope RAG or single-agent prototype using a small sample dataset (10–30 documents or 5–10 test inputs), manual + basic checklist testing, and a concise 1–2 page summary noting known limitations.'
    },
    rubric: [
      ['Functionality', '25%', 'Core workflow runs end-to-end on the happy path and handles basic empty/missing input.'],
      ['Evaluation Quality', '20%', 'Includes 10+ test prompts with honest pass/fail notes and observed failures.'],
      ['Reliability & Scope', '15%', 'Avoids unnecessary complexity; documents timeouts, errors, and prototype limits.'],
      ['Responsible Use', '20%', 'Includes citations/refusal rules and avoids putting real personal/sensitive data into public APIs.'],
      ['Communication', '20%', 'Clear 5-minute walkthrough justifying model choice, pipeline diagram, and next steps.']
    ],
    included: [
      'First-principles coverage of all 5 modules in sequence (no silently omitted topics).',
      'Hands-on prompt structuring, starter RAG Q&A, and one basic multimodal or tool-calling exercise.',
      'Conceptual introduction to LoRA/QLoRA, API serving, guardrails, and responsible AI risks.'
    ],
    deferred: [
      'Multi-run QLoRA/DPO training sprints, dataset curation pipelines, and hyperparameter sweeps.',
      'Multi-tenant access control (ACL), production load testing, vLLM/quantisation tuning, and CI/CD eval gates.',
      'Production SLAs, monitoring stacks, and enterprise red-teaming (covered in 4- and 8-month tracks).'
    ],
    capability: 'By completion, learners can reasonably expect to understand GenAI fundamentals, build and test small prototypes using APIs or starter notebooks, spot common failure modes, and communicate informed trade-offs—not independently architect or operate high-traffic production AI systems.'
  },

  '4m': {
    title: '4 Months · Balanced Applied Track',
    overview: 'A balanced 16-week applied track (48 live hours · 3 hrs/week) combining conceptual clarity with guided labs, structured evaluation, and intermediate implementation. Compared with the 2-month fast track, every topic gets dedicated practice time—allowing learners to build an evaluated hybrid RAG app, execute a guided QLoRA fine-tuning run, wire a stateful multi-step agent workflow, and containerise a scoped API service. It strengthens applied engineering habits without claiming extensive large-scale production mastery.',
    assumptions: [
      'Live instruction: 16 weeks × 3 hrs/week = 48 live hours (planning assumption matching track schedule).',
      'Suggested independent practice: ~4–6 hrs/week (labs, debugging, dataset cleanup, and capstone build).',
      'Delivery format: Live online or hybrid, tool-agnostic (example tools: Python, FastAPI, vector DBs, PEFT/LoRA libraries).'
    ],
    audience: 'Developers, data analysts, QA/automation engineers, and technical learners comfortable with basic Python, JSON, and REST APIs.',
    outcomes: [
      'Explain Transformer mechanics (Q/K/V attention, KV caching, token billing) and benchmark models systematically.',
      'Build and evaluate a hybrid RAG pipeline (BM25 + dense vectors + re-ranking) against a golden test set.',
      'Curate a clean instruction dataset and execute a guided LoRA/QLoRA fine-tuning run compared to baseline.',
      'Design multimodal extraction and stateful multi-step agent workflows with human-approval checkpoints.',
      'Wrap an application in a containerised API with basic tracing, guardrails, and honest cost/latency estimates.'
    ],
    scheduleCheck: 'Allocation check: 9 + 9 + 9 + 9 + 12 = 48 live hours across 16 weeks (fits 3 hrs/week exactly).',
    modules: [
      {
        id: 1, weeks: 'Weeks 1–3', hours: 9, depth: 'Core + Lab',
        purpose: 'Connect neural foundations and Transformer internals directly to cost, latency, and output control.',
        canDo: 'Tune decoding parameters, count tokens accurately, compute embeddings similarity, and defend model choices using a scorecard.',
        topicHours: '1.1 (3h) · 1.2 (3h) · 1.3 (3h)',
        activities: 'Sampling experiments, tokenizer/embedding explorer lab, and 3-model benchmark sprint across 15 domain tasks.',
        deliverable: '1-page Architecture Decision Record (ADR) with latency, token-cost estimate, and benchmark scores.'
      },
      {
        id: 2, weeks: 'Weeks 4–6', hours: 9, depth: 'Expanded',
        purpose: 'Build measurable RAG quality rather than demo-only retrieval.',
        canDo: 'Implement retrieval-aware prompts, chunking with metadata filters, hybrid BM25+vector search, cross-encoder re-ranking, and RAGAS-style evaluation.',
        topicHours: '2.1 (3h) · 2.2 (3h) · 2.3 (3h)',
        activities: 'Prompt schema test suite, 30-page PDF ingestion lab, and dense-only vs. hybrid+re-rank comparison experiment.',
        deliverable: 'Evaluated RAG app + 25-question golden test set tracking Context Recall, Faithfulness, and Answer Relevancy.'
      },
      {
        id: 3, weeks: 'Weeks 7–9', hours: 9, depth: 'Expanded',
        purpose: 'Treat fine-tuning seriously with real dataset prep, QLoRA training, and baseline comparison.',
        canDo: 'Apply the Prompt vs. RAG vs. FT matrix, curate clean JSONL datasets, run a QLoRA experiment, and spot overfitting or forgetting.',
        topicHours: '3.1 (3h) · 3.2 (3h) · 3.3 (3h)',
        activities: 'JSONL dataset audit, guided QLoRA training lab (comparing rank r=8 vs. r=32), and targeted error-analysis re-run.',
        deliverable: 'Comparison report scoring Zero-Shot Base vs. Prompt+RAG vs. Fine-Tuned adapter on a frozen validation split.'
      },
      {
        id: 4, weeks: 'Weeks 10–12', hours: 9, depth: 'Expanded',
        purpose: 'Build practical multimodal extractors and controlled stateful agent workflows.',
        canDo: 'Extract validated JSON from documents/images and orchestrate a 2-agent or graph-based workflow with step caps and human review gates.',
        topicHours: '4.1 (4h) · 4.2 (5h)',
        activities: 'Invoice/diagram VLM extraction lab, workflow-vs-agent design review, and stateful tool-calling lab with retry guards.',
        deliverable: 'Multimodal extraction pipeline + 2-agent workflow with typed tool schemas and human-approval step.'
      },
      {
        id: 5, weeks: 'Weeks 13–16', hours: 12, depth: 'Expanded',
        purpose: 'Package a scoped application with practical reliability, API serving, and safety habits.',
        canDo: 'Add retries/fallbacks/logging, containerise a FastAPI service, apply input/output guardrails, and deliver a scoped capstone.',
        topicHours: '5.1 (3h) · 5.2 (3h) · 5.3 (3h) · 5.4 (3h)',
        activities: 'Reliability & caching lab, Docker/FastAPI streaming build, PII/injection guardrail drill, and mentored capstone demo.',
        deliverable: 'Scoped Capstone App (Dockerised API + simple UI + eval table + 2–4 page technical report).'
      }
    ],
    formative: 'Module-end quizzes, peer prompt/RAG code reviews, dataset QA checks before GPU runs, and weekly lab check-ins.',
    capstone: {
      label: 'Scoped Applied Capstone (Intermediate Deployment)',
      scope: 'One end-to-end RAG, multimodal, or 2-agent application on a clean curated dataset, packaged in Docker with a FastAPI endpoint, automated 25–40 query evaluation report, basic guardrails, and a 2–4 page architecture summary.'
    },
    rubric: [
      ['Functionality', '25%', 'End-to-end workflow runs reproducibly via README/Docker with clear inputs and structured outputs.'],
      ['Evaluation Quality', '25%', 'Compares baseline vs. improved version using measurable retrieval, task, or extraction metrics.'],
      ['Reliability', '15%', 'Implements retries, timeouts, step/token limits, and clear error handling on bad inputs.'],
      ['Responsible Use', '15%', 'Includes citation grounding, basic PII/injection checks, and documented cost/privacy limits.'],
      ['Communication', '20%', 'Concise technical report and live demo explaining design choices, failures, and trade-offs.']
    ],
    included: [
      'Guided hands-on labs across all 5 modules with structured evaluation habits.',
      'Real QLoRA fine-tuning run, baseline comparison, and dataset cleanup workflow.',
      'Hybrid RAG, multimodal extraction, 2-agent orchestration, and a Dockerised FastAPI capstone.'
    ],
    deferred: [
      'Multi-week DPO/ORPO alignment sweeps, multi-LoRA dynamic serving, and weight-merging research.',
      'Large-scale multi-tenant ACL security engineering, high-concurrency GPU load testing, and PagedAttention tuning.',
      'Enterprise LLMOps incident response, shadow rollouts, and formal compliance audits (covered in the 8-month track).'
    ],
    capability: 'By completion, learners can reasonably expect to design, build, evaluate, and package scoped GenAI applications (hybrid RAG, basic fine-tuning, multimodal pipelines, and simple agents) with sound engineering hygiene—while still benefiting from senior mentorship for large-scale production rollouts.'
  },

  '8m': {
    title: '8 Months · Deep Engineering & Production Track',
    overview: 'A comprehensive 32-week deep-dive track (96 live hours · 3 hrs/week) built for sustained conceptual mastery, iterative engineering, evaluation rigour, production architecture, AI safety, and mentored capstone delivery. Compared with the 2- and 4-month tracks, every module expands to multi-week sprints—including a dedicated 9-hour / 3-week PEFT & alignment block, multi-tenant access-controlled RAG, supervisor multi-agent workflows with durable checkpoints, inference optimisation, OWASP LLM threat modelling, and iterative technical defense checkpoints.',
    assumptions: [
      'Live instruction: 32 weeks × 3 hrs/week = 96 live hours (planning assumption matching track schedule).',
      'Suggested independent practice: ~6–8 hrs/week (implementation labs, ablations, tracking, and capstone engineering).',
      'Delivery format: Live online or hybrid with mentor code reviews, office hours, and midpoint/final defenses (tool-agnostic).'
    ],
    audience: 'Software engineers, ML/data practitioners, and ambitious technical builders ready for multi-month hands-on implementation and architecture reviews.',
    outcomes: [
      'Reason rigorously about Transformer internals (GQA, RoPE, FlashAttention, KV-cache VRAM) and multi-model routing TCO.',
      'Architect multi-tenant, ACL-filtered enterprise RAG systems with ablation-backed hybrid search, re-ranking, and debugging.',
      'Lead data-flywheel curation, 3-week LoRA/QLoRA/DPO tuning sprints, regression testing, and quantised export.',
      'Design multimodal retrieval/extraction pipelines and supervisor multi-agent systems with durable HITL checkpoints.',
      'Deploy monitored, guarded GenAI APIs with SLOs, red-team defense-in-depth, governance docs, and a defended capstone.'
    ],
    scheduleCheck: 'Allocation check: 18 + 18 + 18 + 18 + 24 = 96 live hours across 32 weeks (fits 3 hrs/week exactly).',
    modules: [
      {
        id: 1, weeks: 'Weeks 1–6', hours: 18, depth: 'Expanded (Deep Dive)',
        purpose: 'Build mechanical mastery of deep learning dynamics, modern Transformer anatomy, and enterprise model TCO.',
        canDo: 'Diagnose training/loss logs, compute KV-cache VRAM budgets, implement causal self-attention, and design tiered model routing.',
        topicHours: '1.1 (6h) · 1.2 (6h) · 1.3 (6h)',
        activities: 'Micro-autograd & bigram LM lab, 4-layer causal Transformer + attention map visualiser, and 50-task automated eval + TCO routing ADR.',
        deliverable: 'Mini-GPT notebook, VRAM capacity calculator, and executive Model Portfolio & Routing ADR.'
      },
      {
        id: 2, weeks: 'Weeks 7–12', hours: 18, depth: 'Expanded (Deep Dive)',
        purpose: 'Engineer versioned prompting, access-controlled ingestion, and systematically debugged enterprise retrieval.',
        canDo: 'CI-gate prompts against regressions, enforce RBAC pre-filtering, run multi-stage RRF/cross-encoder ablation tables, and separate retrieval vs. generation errors.',
        topicHours: '2.1 (6h) · 2.2 (6h) · 2.3 (6h)',
        activities: 'Red-team prompt injection lab, CDC incremental ingestion & ACL isolation tests, and 100-query RAGAS ablation sprint.',
        deliverable: 'Portfolio Build #1: Enterprise RAG System with ACL tests, ablation report, and CI evaluation script.'
      },
      {
        id: 3, weeks: 'Weeks 13–18', hours: 18, depth: 'Expanded (3-Wk PEFT)',
        purpose: 'Give fine-tuning and alignment sustained depth—three full weeks dedicated to PEFT theory, memory tuning, and preference alignment.',
        canDo: 'Design leakage-free data flywheels, execute LoRA/QLoRA/DPO ablations, detect catastrophic forgetting, and benchmark quantised serving builds.',
        topicHours: '3.1 (3h) · 3.2 (9h · 3 wks) · 3.3 (6h)',
        activities: 'Dataset QA scorecard, 3-week PEFT block (LoRA ablations → QLoRA/FlashAttn tuning → DPO & merging), and reproducible release sprint.',
        deliverable: 'Portfolio Build #2: Fine-Tuned Domain LLM API with 3+ tracked runs, forgetting checks, and ROI report.'
      },
      {
        id: 4, weeks: 'Weeks 19–24', hours: 18, depth: 'Expanded (Deep Dive)',
        purpose: 'Build vision-native multimodal systems and durable, auditable supervisor multi-agent workflows.',
        canDo: 'Compare OCR-RAG vs. vision-native retrieval, orchestrate multi-agent state graphs with MCP-style contracts, and measure trajectory efficiency.',
        topicHours: '4.1 (9h) · 4.2 (9h)',
        activities: 'High-res VLM extraction & controlled diffusion labs, stateful multi-agent build with HITL checkpoints, and failure-loop hardening.',
        deliverable: 'Portfolio Build #3: Multi-Agent Workflow + Multimodal Extraction Pipeline with trajectory eval metrics.'
      },
      {
        id: 5, weeks: 'Weeks 25–32', hours: 24, depth: 'Expanded (Production)',
        purpose: 'Engineer resilient LLMOps, optimised serving, 5-layer defense-in-depth safety, and a mentored industry capstone defense.',
        canDo: 'Define SLOs & distributed traces, benchmark vLLM/AWQ/FP8 under concurrency, execute OWASP LLM red-teaming, and defend architectural trade-offs live.',
        topicHours: '5.1 (6h) · 5.2 (6h) · 5.3 (6h) · 5.4 (6h)',
        activities: 'Gateway failover & shadow rollout lab, concurrency load testing, threat-model & Model Card workshop, and 15-minute live capstone defense.',
        deliverable: 'Portfolio Build #4 (Monitored GenAI API) + Build #5 (Defended Industry Capstone with RFC, evals & governance docs).'
      }
    ],
    formative: 'Bi-weekly code/architecture reviews, dataset & security gates before compute runs, midpoint design review (Week 16), and peer critiques.',
    capstone: {
      label: 'Full Mentored Industry Capstone & Live Technical Defense',
      scope: 'End-to-end production-minded system in a chosen domain (Healthcare, BFSI, Manufacturing, etc.) featuring an Architecture RFC, reproducible Docker Compose deployment, automated baseline-vs-final eval dashboard, cost/latency benchmarks, OWASP safety hardening, Model Card, and 15-minute live Q&A defense.'
    },
    rubric: [
      ['Functionality & Architecture', '25%', 'Clean modular system, justified RFC trade-offs, ACL/data boundaries, and reproducible local/cloud setup.'],
      ['Evaluation Quality', '25%', 'Golden test set, ablation table (baseline → final), error slices, and statistically honest metric reporting.'],
      ['Reliability & Serving', '20%', 'Retries/failover, tracing, concurrency/latency benchmarks (p50/p95 TTFT), and cost-control caps.'],
      ['Responsible Use & Safety', '15%', 'Defense-in-depth controls, PII scrubbing, red-team findings, Model Card, and residual risk disclosure.'],
      ['Communication & Defense', '15%', 'Clear technical report and live defense articulating trade-offs, limitations, and next scaling steps.']
    ],
    included: [
      'Full conceptual + mathematical foundations across Transformer internals, serving memory, and scaling.',
      'Extended hands-on iteration: 3-week PEFT/DPO block, CI prompt evals, ACL RAG, multimodal pipelines, and durable multi-agent graphs.',
      'LLMOps observability, concurrency benchmarking, OWASP LLM Top 10 safety hardening, and 5 portfolio-ready systems.'
    ],
    deferred: [
      'Multi-node distributed pre-training from scratch across hundreds of GPUs.',
      'Custom CUDA/Triton kernel engineering and frontier RL research beyond applied post-training.',
      'Jurisdiction-specific legal certification (consult domain legal/compliance teams before regulated launches).'
    ],
    capability: 'By completion, learners can reasonably expect to architect, implement, evaluate, harden, and defend production-minded GenAI and agentic systems end-to-end using sound engineering practices. Real-world production ownership still requires organisation-specific security review, infrastructure access, and ongoing operational monitoring—no course guarantees job placement.'
  }
};
