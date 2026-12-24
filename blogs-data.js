/**
 * NexoraVC Blogs Data — Single source of truth for blogs.html and index.html#blogs.
 *
 * HOW TO ADD A NEW BLOG POST:
 * 1. Put your cover image inside the `assets/` folder (recommended: 16:10 landscape, JPG/PNG/WebP).
 * 2. Copy one object below, paste it at the TOP of `window.NEXORAVC_BLOGS`, and edit the fields:
 *    - `id`: unique URL slug using lowercase letters, numbers, and hyphens (e.g. "my-new-post").
 *    - `title`: article headline.
 *    - `category`: short tag (auto-creates a filter pill on blogs.html).
 *    - `author`: author name.
 *    - `date`: ISO date "YYYY-MM-DD" (posts are automatically sorted newest first).
 *    - `readTime`: e.g. "4 min read".
 *    - `image`: path to cover image in `assets/`.
 *    - `imageAlt`: descriptive alt text for accessibility.
 *    - `summary`: 1-2 sentence excerpt shown on cards.
 *    - `relatedLink` & `relatedLabel`: optional link to a related NexoraVC solution page.
 *    - `content`: array of blocks:
 *        { type: "p", text: "..." }
 *        { type: "h3", text: "..." }
 *        { type: "ul", items: ["...", "..."] }
 * 3. Save and upload/deploy the updated files. Both blogs.html and the latest 3 cards on index.html update automatically.
 */
window.NEXORAVC_BLOGS = [
  {
    id: "opc-ua-connected-shop-floor",
    title: "Building a Connected Shop Floor with OPC UA & PLC",
    category: "Connectivity",
    author: "NexoraVC Engineering Team",
    date: "2026-12-20",
    readTime: "4 min read",
    image: "assets/service-automation-engineering.jpg",
    imageAlt: "Engineers commissioning a PLC and SCADA industrial control panel",
    summary:
      "How structured machine data creates a reliable foundation for real-time shop-floor visibility, cycle-time tracking, and full traceability.",
    relatedLink: "connectivity.html",
    relatedLabel: "Explore Industrial Connectivity",
    content: [
      {
        type: "p",
        text: "Most factories already generate valuable machine data inside PLCs, sensors, and inspection stations. The real challenge is turning fragmented register maps and manual shift logs into consistent, structured information that operations teams can act on."
      },
      {
        type: "h3",
        text: "Start with a clear data model, not just raw tags"
      },
      {
        type: "p",
        text: "Before wiring dozens of machines into a dashboard, define the minimum signals needed to answer practical shift questions: machine state, production counts, cycle time, alarm codes, and key process parameters. Standardizing tag names across lines makes every downstream report and MES workflow easier to maintain."
      },
      {
        type: "ul",
        items: [
          "Use OPC UA where supported for structured, secure, vendor-neutral communication.",
          "Wrap legacy PLCs with reliable edge gateways so existing control logic stays untouched.",
          "Separate read-only telemetry from control commands to protect line safety and uptime."
        ]
      },
      {
        type: "h3",
        text: "Prove value on one bottleneck line first"
      },
      {
        type: "p",
        text: "Connecting a single critical line validates polling frequency, downtime reason codes, and operator workflows before scaling plant-wide. Once the team trusts the numbers on one line, expanding across additional assets becomes repeatable and fast."
      }
    ]
  },
  {
    id: "choosing-modular-mes-architecture",
    title: "Choosing a Modular MES Architecture",
    category: "MES & Architecture",
    author: "NexoraVC Engineering Team",
    date: "2026-12-12",
    readTime: "5 min read",
    image: "assets/hero-smart-factory.jpg",
    imageAlt: "Modern connected manufacturing line representing modular MES architecture",
    summary:
      "Key architectural considerations for scaling smoothly from a focused single-line pilot to plant-wide manufacturing execution.",
    relatedLink: "platform-architecture.html",
    relatedLabel: "Explore Platform Architecture",
    content: [
      {
        type: "p",
        text: "Replacing spreadsheets and disconnected shop-floor systems does not require a risky big-bang rollout. A modular MES architecture lets manufacturers solve their highest-impact operational bottleneck first and add capabilities as teams mature."
      },
      {
        type: "h3",
        text: "Keep layers cleanly separated"
      },
      {
        type: "p",
        text: "Separating equipment connectivity, core manufacturing execution, quality workflows, and enterprise ERP integration ensures that upgrading one machine or business application does not disrupt the entire plant."
      },
      {
        type: "ul",
        items: [
          "Equipment & Connectivity Layer: PLC, OPC UA, SECS/GEM, sensors, and edge gateways.",
          "Operations Layer: Work orders, routing, genealogy, QMS checks, and material traceability.",
          "Enterprise & Intelligence Layer: ERP sync, KPI dashboards, shift reporting, and Industrial AI."
        ]
      },
      {
        type: "h3",
        text: "Design for real operator workflows"
      },
      {
        type: "p",
        text: "Even the best architecture fails if shop-floor screens slow operators down. Prioritize minimal clicks, clear visual status indicators, barcode/RFID scanning where useful, and reliable handling of brief network interruptions."
      }
    ]
  },
  {
    id: "practical-industrial-ai-production",
    title: "Bringing Practical Industrial AI to Production",
    category: "Industrial AI",
    author: "NexoraVC Engineering Team",
    date: "2026-12-05",
    readTime: "4 min read",
    image: "assets/training-digital-transformation.jpg",
    imageAlt: "Industrial engineering team reviewing manufacturing analytics and digital transformation workflows",
    summary:
      "How to move from raw operational telemetry to meaningful anomaly detection, OEE insights, and actionable shop-floor decisions.",
    relatedLink: "industrial-ai.html",
    relatedLabel: "Explore Industrial AI",
    content: [
      {
        type: "p",
        text: "Industrial AI delivers the strongest results when built on top of clean, contextualized manufacturing data. Algorithms alone cannot compensate for missing downtime reasons, untagged product changeovers, or uncalibrated sensor streams."
      },
      {
        type: "h3",
        text: "Focus on high-signal manufacturing use cases"
      },
      {
        type: "ul",
        items: [
          "Micro-stop & cycle-time drift detection to catch throughput losses before shift end.",
          "Condition-based maintenance alerts from vibration, temperature, or current patterns.",
          "Root-cause correlation linking scrap spikes back to specific parameters, lots, or tooling."
        ]
      },
      {
        type: "h3",
        text: "Keep humans in the loop"
      },
      {
        type: "p",
        text: "Pair every alert with clear context — what deviated, when it started, which work order was running, and what recommended check the operator or maintenance engineer should perform next. Practical insights that teams actually trust drive lasting improvements in OEE and quality."
      }
    ]
  }
];
