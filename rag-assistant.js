(function () {
  "use strict";

  // Guard against double initialization
  if (window.__nxRagInitialized) return;
  window.__nxRagInitialized = true;

  // Embedded website-only RAG knowledge base (excludes all HRMS Portal data)
  const RAG_KB = [
  {
    "page": "connectivity.html",
    "href": "connectivity.html",
    "pageTitle": "Industrial Connectivity",
    "section": "Industrial Connectivity",
    "text": "Integrate ERP, MES, machines and automation systems through open industrial interfaces."
  },
  {
    "page": "connectivity.html",
    "href": "connectivity.html",
    "pageTitle": "Industrial Connectivity",
    "section": "Industrial Connectivity Capabilities",
    "text": "Industrial Connectivity capabilities include: OPC UA, PLC integration, SECS-II / GEM / HSMS, ERP and application APIs, Industrial data collection, Integration architecture and security. Connectivity is the bridge between enterprise applications, manufacturing systems and equipment. Build integration around appropriate protocols, data models and interface patterns."
  },
  {
    "page": "connectivity.html",
    "href": "connectivity.html",
    "pageTitle": "Industrial Connectivity",
    "section": "Built to integrate with your manufacturing ecosystem.",
    "text": "Select interfaces based on equipment capabilities, supported standards, operating environment and integration scope. Protocol support and implementation details are validated during project discovery."
  },
  {
    "page": "discrete-manufacturing.html",
    "href": "discrete-manufacturing.html",
    "pageTitle": "Discrete Manufacturing",
    "section": "Discrete Manufacturing",
    "text": "Digitalize assembly, machining, routing, genealogy and production execution."
  },
  {
    "page": "discrete-manufacturing.html",
    "href": "discrete-manufacturing.html",
    "pageTitle": "Discrete Manufacturing",
    "section": "Discrete Manufacturing Capabilities",
    "text": "Discrete Manufacturing capabilities include: Work order execution, Routing and operation tracking, Serial and component genealogy, In-process quality, Machine integration, Production visibility. Support discrete manufacturing environments with connected work orders, operations, material traceability, quality checkpoints and equipment data."
  },
  {
    "page": "discrete-manufacturing.html",
    "href": "discrete-manufacturing.html",
    "pageTitle": "Discrete Manufacturing",
    "section": "Built to integrate with your manufacturing ecosystem.",
    "text": "Adapt digital workflows to product, routing, line and work-center requirements—from individual stations to connected production lines."
  },
  {
    "page": "equipment-automation.html",
    "href": "equipment-automation.html",
    "pageTitle": "Equipment Automation Platform",
    "section": "Equipment Automation Platform",
    "text": "Connect industrial equipment, controllers and automation data to digital operations."
  },
  {
    "page": "equipment-automation.html",
    "href": "equipment-automation.html",
    "pageTitle": "Equipment Automation Platform",
    "section": "Equipment Automation Platform Capabilities",
    "text": "Equipment Automation Platform capabilities include: PLC and controller integration, OPC UA connectivity, Machine signals and events, Equipment data models, Edge and gateway patterns, Application integration interfaces. Integrate machines and automation systems with manufacturing applications using configurable connectivity, data acquisition and interface services."
  },
  {
    "page": "equipment-automation.html",
    "href": "equipment-automation.html",
    "pageTitle": "Equipment Automation Platform",
    "section": "Built to integrate with your manufacturing ecosystem.",
    "text": "Build a practical connectivity layer that brings equipment signals and events into manufacturing workflows. Connectivity options depend on equipment, network, vendor and project requirements."
  },
  {
    "page": "equipment-management.html",
    "href": "equipment-management.html",
    "pageTitle": "Equipment Management System",
    "section": "Equipment Management System",
    "text": "Manage equipment lifecycle, maintenance activity and operational reliability."
  },
  {
    "page": "equipment-management.html",
    "href": "equipment-management.html",
    "pageTitle": "Equipment Management System",
    "section": "Equipment Management System Capabilities",
    "text": "Equipment Management System capabilities include: Equipment registry & asset hierarchy, Preventive maintenance scheduling, Maintenance work orders, Downtime and event records, Spare parts and maintenance history, Reliability and utilization insights. Centralize equipment records and maintenance workflows to support availability, reliability and maintenance planning across manufacturing assets."
  },
  {
    "page": "equipment-management.html",
    "href": "equipment-management.html",
    "pageTitle": "Equipment Management System",
    "section": "Built to integrate with your manufacturing ecosystem.",
    "text": "Link maintenance activities with operational context, equipment status and production impact to support better maintenance decisions."
  },
  {
    "page": "index.html",
    "href": "index.html#home",
    "pageTitle": "NexoraVC Private Limited",
    "section": "Industrial Automation, Engineering & Training",
    "text": "Practical solutions for manufacturers, growing businesses and technical institutions."
  },
  {
    "page": "index.html",
    "href": "index.html",
    "pageTitle": "NexoraVC Private Limited",
    "section": "NexoraVC Private Limited",
    "text": "Industrial Automation & Digitalisation: PLC, SCADA & HMI • MES & Industry 4.0 • Plant control towers | Manufacturing Engineering: Solar & electrical manufacturing • Robotics & warehouse automation • Vision inspection & laser solutions | Business & HR Consulting: Recruitment • HR consulting • Business development | Industrial Training: Hands-on programs for colleges, polytechnics and working professionals"
  },
  {
    "page": "industrial-ai.html",
    "href": "industrial-ai.html",
    "pageTitle": "Industrial AI",
    "section": "Industrial AI",
    "text": "Transform manufacturing data into insights, prediction and decision support."
  },
  {
    "page": "industrial-ai.html",
    "href": "industrial-ai.html",
    "pageTitle": "Industrial AI",
    "section": "Industrial AI Capabilities",
    "text": "Industrial AI capabilities include: Operational analytics, Anomaly and pattern detection, Predictive maintenance concepts, Process insight and optimization, Production and quality data context, AI-assisted decision support. Create a foundation for industrial intelligence by contextualizing operational data and applying analytics and AI to manufacturing use cases."
  },
  {
    "page": "industrial-ai.html",
    "href": "industrial-ai.html",
    "pageTitle": "Industrial AI",
    "section": "Built to integrate with your manufacturing ecosystem.",
    "text": "Industrial AI starts with reliable data, context and clear use cases. Nexoravc supports a path from connected data to analytics and progressively intelligent applications."
  },
  {
    "page": "manufacturing-engineering.html",
    "href": "manufacturing-engineering.html#home",
    "pageTitle": "Nexoravc MES | Open Industrial Digital Platform",
    "section": "Make Your Next Manufacturing Challenge the Start of Digital Transformation.",
    "text": "Connect manufacturing operations, equipment, enterprise systems and industrial intelligence with an open platform built for real-world manufacturing."
  },
  {
    "page": "manufacturing-engineering.html",
    "href": "manufacturing-engineering.html#platform",
    "pageTitle": "Nexoravc MES | Open Industrial Digital Platform",
    "section": "One Platform. Every Manufacturing Operation Connected.",
    "text": "Bring shop-floor operations, enterprise systems and industrial data together with a modular, open architecture that evolves with your factory."
  },
  {
    "page": "manufacturing-engineering.html",
    "href": "manufacturing-engineering.html#platform",
    "pageTitle": "Nexoravc MES | Open Industrial Digital Platform",
    "section": "One Platform. Every Manufacturing Operation Connected.",
    "text": "Manufacturing Execution System: Work orders, production tracking, routing, genealogy, traceability, dispatching and real-time shop-floor execution. | Manufacturing Operations Management: Coordinate production resources, workflows, planning, operations and performance across manufacturing. | Quality Management System: Inspection plans, process quality, non-conformance, corrective actions and quality traceability."
  },
  {
    "page": "manufacturing-engineering.html",
    "href": "manufacturing-engineering.html#platform",
    "pageTitle": "Nexoravc MES | Open Industrial Digital Platform",
    "section": "One Platform. Every Manufacturing Operation Connected.",
    "text": "Equipment Management: Equipment lifecycle, maintenance, downtime, performance, reliability and preventive maintenance. | Warehouse Management: Inventory, material movement, warehouse execution, material traceability and shop-floor supply. | Industrial AI: Turn operational data into insights through analytics, anomaly detection and intelligent optimization."
  },
  {
    "page": "manufacturing-engineering.html",
    "href": "manufacturing-engineering.html#solutions",
    "pageTitle": "Nexoravc MES | Open Industrial Digital Platform",
    "section": "Start with a Challenge. Expand Across Your Factory.",
    "text": "Deploy the capabilities you need, integrate with your existing systems and scale at your own pace."
  },
  {
    "page": "manufacturing-engineering.html",
    "href": "manufacturing-engineering.html#industries",
    "pageTitle": "Nexoravc MES | Open Industrial Digital Platform",
    "section": "Technology Grounded in Manufacturing Reality.",
    "text": "Solutions shaped around production environments, process requirements, equipment and real operating constraints."
  },
  {
    "page": "manufacturing-engineering.html",
    "href": "manufacturing-engineering.html#industries",
    "pageTitle": "Nexoravc MES | Open Industrial Digital Platform",
    "section": "Technology Grounded in Manufacturing Reality.",
    "text": "Discrete Manufacturing: Assembly, machining, routing, genealogy, production tracking and shop-floor execution. | Process Manufacturing: Process operations, batch workflows, process monitoring, quality and data integration. | New Energy & Photovoltaics: Manufacturing traceability, process control, quality, equipment connectivity and digital operations."
  },
  {
    "page": "manufacturing-engineering.html",
    "href": "manufacturing-engineering.html#connectivity",
    "pageTitle": "Nexoravc MES | Open Industrial Digital Platform",
    "section": "Connect the Machines. Unlock the Data.",
    "text": "Integrate equipment, automation, manufacturing systems and enterprise applications through industrial connectivity and open interfaces."
  },
  {
    "page": "manufacturing-engineering.html",
    "href": "manufacturing-engineering.html#connectivity",
    "pageTitle": "Nexoravc MES | Open Industrial Digital Platform",
    "section": "Connect the Machines. Unlock the Data.",
    "text": "OPC UA: Structured industrial data exchange and interoperability across automation systems. | PLC Connectivity: Connect controllers, machine signals, process data and shop-floor automation. | SECS/GEM: Host-to-equipment communication and automation for semiconductor and compatible equipment. | HSMS / SECS-II: Equipment communication and data exchange using applicable industry standards. | ERP Integration: Connect business systems, production orders, materials and operational reporting."
  },
  {
    "page": "manufacturing-engineering.html",
    "href": "manufacturing-engineering.html#connectivity",
    "pageTitle": "Nexoravc MES | Open Industrial Digital Platform",
    "section": "Connect the Machines. Unlock the Data.",
    "text": "APIs & Data: Enable application integration and build a connected foundation for industrial analytics."
  },
  {
    "page": "manufacturing-engineering.html",
    "href": "manufacturing-engineering.html#more-solutions",
    "pageTitle": "Nexoravc MES | Open Industrial Digital Platform",
    "section": "Manufacturing applications across your operation.",
    "text": "Explore dedicated capabilities and solution pages."
  },
  {
    "page": "manufacturing-engineering.html",
    "href": "manufacturing-engineering.html#more-solutions",
    "pageTitle": "Nexoravc MES | Open Industrial Digital Platform",
    "section": "Manufacturing applications across your operation.",
    "text": "MES: Manufacturing execution and traceability. | MOM: Manufacturing operations coordination. | QMS: Connected quality processes. | WMS: Material flow and inventory. | Equipment Management: Maintenance and equipment lifecycle. | Equipment Automation: Machine and controller connectivity. | Industrial AI: Analytics and intelligence. | Connectivity: OPC UA, PLC and SECS/GEM. | Discrete Manufacturing: Digital workflows for discrete operations. | Process Manufacturing: Process production and records."
  },
  {
    "page": "manufacturing-engineering.html",
    "href": "manufacturing-engineering.html#more-solutions",
    "pageTitle": "Nexoravc MES | Open Industrial Digital Platform",
    "section": "Manufacturing applications across your operation.",
    "text": "Photovoltaics & New Energy: Solar and new energy manufacturing."
  },
  {
    "page": "manufacturing-engineering.html",
    "href": "manufacturing-engineering.html#about",
    "pageTitle": "Nexoravc MES | Open Industrial Digital Platform",
    "section": "Your Factory. Your Data. Your Digital Future.",
    "text": "We believe manufacturing digital transformation should be open, modular and driven by real operational needs. Start with one machine, process or production line. Expand across operations, systems and facilities as your transformation evolves."
  },
  {
    "page": "manufacturing-engineering.html",
    "href": "manufacturing-engineering.html#about",
    "pageTitle": "Nexoravc MES | Open Industrial Digital Platform",
    "section": "Your Factory. Your Data. Your Digital Future.",
    "text": "Open by Design: Integration-focused architecture built to connect diverse equipment and systems. | Manufacturing First: Solutions grounded in factory processes, operational constraints and practical needs. | Built to Scale: Modular capabilities that can grow from a pilot to a wider digital manufacturing ecosystem."
  },
  {
    "page": "manufacturing-engineering.html",
    "href": "manufacturing-engineering.html#services",
    "pageTitle": "Nexoravc MES | Open Industrial Digital Platform",
    "section": "Implementation & Support Services.",
    "text": "Practical engineering and deployment support to move from initial planning to connected daily operations. Operator onboarding, administrator enablement, monitoring and continuous improvement as your operations evolve. Specialized automation engineering, commissioning and technical manpower support built for demanding industrial operations. Key topics: Training & Ongoing Support →."
  },
  {
    "page": "manufacturing-engineering.html",
    "href": "manufacturing-engineering.html#services",
    "pageTitle": "Nexoravc MES | Open Industrial Digital Platform",
    "section": "Implementation & Support Services.",
    "text": "MES Implementation & Rollout: Scoping, process mapping, configuration, pilot deployment and go-live support tailored to your production lines. | System & Equipment Integration: Connect ERP, PLC, OPC UA, SECS/GEM and shop-floor devices with reliable, maintainable data interfaces."
  },
  {
    "page": "manufacturing-engineering.html",
    "href": "manufacturing-engineering.html#services",
    "pageTitle": "Nexoravc MES | Open Industrial Digital Platform",
    "section": "Implementation & Support Services.",
    "text": "✓Industrial Automation Solutions: End-to-end engineering expertise to design, integrate, commission and maintain reliable control and automation systems. PLC & SCADA Engineering SupportControl logic, HMI/SCADA visualization, diagnostics and system upgrades. Automation Service EngineersSkilled specialists supporting uptime, line tuning and preventive checks. Electrical & Control EngineersPanel validation, wiring checks, instrumentation and control reliability. Field Service & Commissioning EngineersOn-site installation oversight, I/O testing, start-up and smooth handover."
  },
  {
    "page": "manufacturing-engineering.html",
    "href": "manufacturing-engineering.html#services",
    "pageTitle": "Nexoravc MES | Open Industrial Digital Platform",
    "section": "Implementation & Support Services.",
    "text": "✓Installation & Troubleshooting Support: Responsive on-site support, project-ready engineering capacity and specialized talent solutions to keep production moving. Technical Manpower DeploymentQualified engineers and technicians deployed for operations, shutdowns and expansions. Project-Based Engineering SupportFlexible engineering execution aligned to project scope, milestones and timelines. Technical Recruitment & Talent SolutionsTargeted sourcing for automation, electrical, control and manufacturing roles."
  },
  {
    "page": "manufacturing-engineering.html",
    "href": "manufacturing-engineering.html#internal-services",
    "pageTitle": "Nexoravc MES | Open Industrial Digital Platform",
    "section": "Core Operational & Internal Support.",
    "text": "Dedicated internal services that keep your manufacturing systems, processes and teams running smoothly."
  },
  {
    "page": "manufacturing-engineering.html",
    "href": "manufacturing-engineering.html#internal-services",
    "pageTitle": "Nexoravc MES | Open Industrial Digital Platform",
    "section": "Core Operational & Internal Support.",
    "text": "System Administration & Maintenance: User access management, routine health checks, configuration updates and preventive system maintenance. | Data Governance & Reporting: Maintain master data quality, audit readiness, traceability records and internal operational reporting. | Internal Helpdesk & Enablement: Day-to-day troubleshooting, documentation, SOP alignment and team onboarding across departments."
  },
  {
    "page": "manufacturing-engineering.html",
    "href": "manufacturing-engineering.html#add",
    "pageTitle": "Nexoravc MES | Open Industrial Digital Platform",
    "section": "Extend Your Platform with Add-Ons & Integrations.",
    "text": "Add focused capabilities, connectors and digital workflows without rebuilding your core manufacturing stack."
  },
  {
    "page": "manufacturing-engineering.html",
    "href": "manufacturing-engineering.html#add",
    "pageTitle": "Nexoravc MES | Open Industrial Digital Platform",
    "section": "Extend Your Platform with Add-Ons & Integrations.",
    "text": "Custom Connectors & APIs: Add integrations for existing machines, quality instruments, barcode/RFID hardware and enterprise applications. | Custom Reports & Dashboards: Build role-specific shop-floor boards, shift handovers and operational KPI views on top of live production data. | Workflow & Module Extensions: Start with core execution and add specialized rules, checklists, alerts and digital forms as requirements grow."
  },
  {
    "page": "manufacturing-engineering.html",
    "href": "manufacturing-engineering.html#blogs",
    "pageTitle": "Nexoravc MES | Open Industrial Digital Platform",
    "section": "Insights on Connected Manufacturing.",
    "text": "Explore practical guides and architecture perspectives across industrial connectivity, execution and analytics."
  },
  {
    "page": "manufacturing-engineering.html",
    "href": "manufacturing-engineering.html#blogs",
    "pageTitle": "Nexoravc MES | Open Industrial Digital Platform",
    "section": "Insights on Connected Manufacturing.",
    "text": "Building a Connected Shop Floor with OPC UA & PLC: How structured machine data creates a reliable foundation for real-time visibility and traceability. | Choosing a Modular MES Architecture: Key considerations for scaling from a single-line pilot to plant-wide manufacturing execution. | Bringing Practical Industrial AI to Production: Moving from collected operational data to anomaly detection, analytics and actionable insights."
  },
  {
    "page": "mes-product.html",
    "href": "mes-product.html",
    "pageTitle": "Manufacturing Execution System",
    "section": "Turn Production Complexity into Connected Execution.",
    "text": "Coordinate production orders, processes, materials, quality and equipment in real time with a flexible MES designed for the realities of manufacturing."
  },
  {
    "page": "mes-product.html",
    "href": "mes-product.html#capabilities",
    "pageTitle": "Manufacturing Execution System",
    "section": "Production Execution, Connected End to End.",
    "text": "Configure and coordinate shop-floor execution through modular capabilities that support your production processes and operational goals."
  },
  {
    "page": "mes-product.html",
    "href": "mes-product.html#capabilities",
    "pageTitle": "Manufacturing Execution System",
    "section": "Production Execution, Connected End to End.",
    "text": "Work Order Management: Release, dispatch, track and manage production orders from planned work to completed output. | Production Tracking: Monitor production progress, quantities, operation status, shifts and work-in-process. | Routing & Workflow: Define process sequences, operation steps, work instructions and execution rules. | Product Genealogy: Trace product, component, batch, serial number, process and production history."
  },
  {
    "page": "mes-product.html",
    "href": "mes-product.html#capabilities",
    "pageTitle": "Manufacturing Execution System",
    "section": "Production Execution, Connected End to End.",
    "text": "Quality at the Process: Integrate inspection requirements, checkpoints, results, non-conformance and control plans. | Material & Equipment: Connect material availability, consumption, equipment status and production data collection."
  },
  {
    "page": "mes-product.html",
    "href": "mes-product.html",
    "pageTitle": "Manufacturing Execution System",
    "section": "From Production Events to Actionable Information.",
    "text": "Build visibility across production lines and operations by collecting and contextualizing manufacturing data."
  },
  {
    "page": "mes-product.html",
    "href": "mes-product.html",
    "pageTitle": "Manufacturing Execution System",
    "section": "From Production Events to Actionable Information.",
    "text": "Live Production Status: Track orders, operations, work-in-process, output and production events with operational dashboards. | Digital Work Instructions: Deliver process instructions, standards and required information at the point of execution. | Production Performance: Analyze production quantities, cycle time, downtime and operational indicators where data is available."
  },
  {
    "page": "mes-product.html",
    "href": "mes-product.html",
    "pageTitle": "Manufacturing Execution System",
    "section": "From Production Events to Actionable Information.",
    "text": "Exception & Event Management: Capture deviations, process events and exceptions to support response and continuous improvement."
  },
  {
    "page": "mes-product.html",
    "href": "mes-product.html",
    "pageTitle": "Manufacturing Execution System",
    "section": "MES Connected with Your Factory Ecosystem.",
    "text": "Integrate MES with enterprise applications, industrial automation, quality, material and equipment systems."
  },
  {
    "page": "mes-product.html",
    "href": "mes-product.html",
    "pageTitle": "Manufacturing Execution System",
    "section": "MES Connected with Your Factory Ecosystem.",
    "text": "ERP: Orders, planning, master data and business integration. | Nexoravc MES: Production workflows, tracking, dispatch and execution. | OPC UA · PLC: Equipment signals, data collection and automation interfaces. | Machines & Lines: Production equipment, controllers and shop-floor processes."
  },
  {
    "page": "mes-product.html",
    "href": "mes-product.html",
    "pageTitle": "Manufacturing Execution System",
    "section": "Adapt MES to Your Manufacturing Environment.",
    "text": "Discrete Manufacturing: Assembly, routing, serial tracking, component genealogy, work instructions and production tracking. | Process Manufacturing: Process steps, batch-related execution, production records, quality checks and process visibility. | Photovoltaics & New Energy: Production tracking, equipment data integration, process traceability and quality execution for new-energy manufacturing."
  },
  {
    "page": "mom.html",
    "href": "mom.html",
    "pageTitle": "Manufacturing Operations Management",
    "section": "Manufacturing Operations Management",
    "text": "Coordinate production resources, processes and performance across your manufacturing operations."
  },
  {
    "page": "mom.html",
    "href": "mom.html",
    "pageTitle": "Manufacturing Operations Management",
    "section": "Manufacturing Operations Management Capabilities",
    "text": "Manufacturing Operations Management capabilities include: Operations coordination, Production planning & dispatch, Resource and capacity visibility, Workflow and work instructions, Performance monitoring, Cross-system operational integration. Plan, coordinate and continuously improve the execution of manufacturing operations. Nexoravc MOM connects people, processes, production resources and operational information to support responsive factory management."
  },
  {
    "page": "mom.html",
    "href": "mom.html",
    "pageTitle": "Manufacturing Operations Management",
    "section": "Built to integrate with your manufacturing ecosystem.",
    "text": "Bring production workflows, resource availability and execution status into a coordinated operational view. MOM helps connect planning intent with shop-floor execution while supporting continuous improvement."
  },
  {
    "page": "photovoltaics.html",
    "href": "photovoltaics.html",
    "pageTitle": "Photovoltaics & New Energy",
    "section": "Photovoltaics & New Energy",
    "text": "Connect photovoltaic and new-energy manufacturing with traceability and equipment integration."
  },
  {
    "page": "photovoltaics.html",
    "href": "photovoltaics.html",
    "pageTitle": "Photovoltaics & New Energy",
    "section": "Photovoltaics & New Energy Capabilities",
    "text": "Photovoltaics & New Energy capabilities include: Production execution & tracking, Process and product traceability, Quality and inspection records, Equipment connectivity, Material and lot genealogy, Operational visibility. Support manufacturing digitalization in solar and new-energy environments, connecting production execution, quality, material genealogy and automation data."
  },
  {
    "page": "photovoltaics.html",
    "href": "photovoltaics.html",
    "pageTitle": "Photovoltaics & New Energy",
    "section": "Built to integrate with your manufacturing ecosystem.",
    "text": "Build connected manufacturing workflows suited to photovoltaic and new-energy processes, with scope tailored to production technology and equipment."
  },
  {
    "page": "platform-architecture.html",
    "href": "platform-architecture.html",
    "pageTitle": "Platform Architecture",
    "section": "Connect Every Layer of Your Manufacturing Ecosystem.",
    "text": "Nexoravc MES brings enterprise systems, manufacturing operations, industrial connectivity, shop-floor equipment and intelligence together through an open, modular architecture."
  },
  {
    "page": "platform-architecture.html",
    "href": "platform-architecture.html",
    "pageTitle": "Platform Architecture",
    "section": "A Unified Architecture for Connected Manufacturing",
    "text": "Bridge business systems and shop-floor reality while scaling digital capabilities over time."
  },
  {
    "page": "platform-architecture.html",
    "href": "platform-architecture.html",
    "pageTitle": "Platform Architecture",
    "section": "A Unified Architecture for Connected Manufacturing",
    "text": "ERP & Business Systems: Planning · Orders · Materials · Business Data · Enterprise Applications | MES · MOM · QMS · WMS · Equipment Management: Execution · Quality · Warehouse · Maintenance · Operational Management | OPC UA · PLC · SECS/GEM · HSMS · APIs: Protocols · Data Collection · Integration · Communication | Machines · Controllers · Robots · Sensors: Production Lines · Equipment · Process Data · Automation"
  },
  {
    "page": "platform-architecture.html",
    "href": "platform-architecture.html",
    "pageTitle": "Platform Architecture",
    "section": "A Unified Architecture for Connected Manufacturing",
    "text": "Industrial AI · Analytics · Insights: Predictive Insights · Optimization · Decision Support · Data Intelligence"
  },
  {
    "page": "platform-architecture.html",
    "href": "platform-architecture.html",
    "pageTitle": "Platform Architecture",
    "section": "What Each Layer Enables",
    "text": "Build a connected manufacturing environment while integrating with existing infrastructure. Synchronize orders, material plans and operational information between business systems and manufacturing. Coordinate production, workflows, quality, material movement, equipment and shop-floor activities. Integrate equipment and automation through supported protocols, interfaces and data services. Collect machine signals, production states, parameters and equipment information from connected assets. Transform factory data into dashboards, analytics, insights and AI-enabled use cases. Start with a process or production line and extend to more operations and facilities. Key topics: Enterprise Integration; Manufacturing Execution; Industrial Connectivity; Equipment & Automation; Data & Intelligence; Modular Scalability."
  },
  {
    "page": "platform-architecture.html",
    "href": "platform-architecture.html",
    "pageTitle": "Platform Architecture",
    "section": "Start with a Challenge. Build Toward a Connected Factory.",
    "text": "Our open-platform approach supports phased implementation, integration with existing infrastructure and expansion based on manufacturing priorities."
  },
  {
    "page": "process-manufacturing.html",
    "href": "process-manufacturing.html",
    "pageTitle": "Process Manufacturing",
    "section": "Process Manufacturing",
    "text": "Connect process operations, production records, quality and operational data."
  },
  {
    "page": "process-manufacturing.html",
    "href": "process-manufacturing.html",
    "pageTitle": "Process Manufacturing",
    "section": "Process Manufacturing Capabilities",
    "text": "Process Manufacturing capabilities include: Process and batch workflow support, Production recording, Quality checkpoints, Material and lot traceability, Process data integration, Operational reporting. Support process-oriented manufacturing with connected workflows, production records, quality context and equipment integration."
  },
  {
    "page": "process-manufacturing.html",
    "href": "process-manufacturing.html",
    "pageTitle": "Process Manufacturing",
    "section": "Built to integrate with your manufacturing ecosystem.",
    "text": "Configure digital workflows to reflect plant-specific process, material, quality and data requirements. Specific batch and recipe capabilities depend on implementation scope."
  },
  {
    "page": "qms.html",
    "href": "qms.html",
    "pageTitle": "Quality Management System",
    "section": "Quality Management System",
    "text": "Build quality into every operation with connected inspections, records and corrective actions."
  },
  {
    "page": "qms.html",
    "href": "qms.html",
    "pageTitle": "Quality Management System",
    "section": "Quality Management System Capabilities",
    "text": "Quality Management System capabilities include: Inspection plans & checklists, Incoming, in-process and final inspection, Non-conformance management, Corrective & preventive action workflows, Quality records & traceability, Quality trends and reporting. Digitize quality processes throughout production—from incoming materials and in-process checks to final inspection, non-conformance and corrective action."
  },
  {
    "page": "qms.html",
    "href": "qms.html",
    "pageTitle": "Quality Management System",
    "section": "Built to integrate with your manufacturing ecosystem.",
    "text": "Connect quality checkpoints to production execution, materials and equipment context. Create consistent records and improve visibility into recurring quality issues."
  },
  {
    "page": "training.html",
    "href": "training.html#top",
    "pageTitle": "Training & Ongoing Support",
    "section": "Practical Industrial Training Built for Real Production.",
    "text": "Equip engineers, operators and technical teams with hands-on skills across automation, digital manufacturing, cleanroom production and electrical switchgear lines."
  },
  {
    "page": "training.html",
    "href": "training.html#industrial-automation",
    "pageTitle": "Training & Ongoing Support",
    "section": "Industrial Automation Training",
    "text": "Build foundational and applied control-engineering skills covering modern factory automation hardware, industrial communication and safe troubleshooting workflows. Key topics: PLC logic, I/O wiring & diagnostics; HMI / SCADA visualization & alarms; Sensors, actuators & motion control; Robotics cell operation & safety."
  },
  {
    "page": "training.html",
    "href": "training.html#digital-transformation",
    "pageTitle": "Training & Ongoing Support",
    "section": "Digital Transformation",
    "text": "Guide operations and IT teams through connecting machines, shop-floor execution and enterprise systems into a transparent, scalable digital manufacturing ecosystem. Key topics: MES, MOM & ERP integration concepts; OPC UA, MQTT & shop-floor data flow; Live KPI dashboards & OEE tracking; Digital work instructions & traceability."
  },
  {
    "page": "training.html",
    "href": "training.html#manufacturing-automotive",
    "pageTitle": "Training & Ongoing Support",
    "section": "Manufacturing & Automotive",
    "text": "Practical shop-floor training aligned with high-volume assembly, machining and automotive production environments focused on quality, cycle time and complete component genealogy. Key topics: Assembly routing & takt-time balance; Serial & sub-assembly genealogy; In-line quality checks & poka-yoke; Robotic cell & line monitoring."
  },
  {
    "page": "training.html",
    "href": "training.html#solar-semiconductor",
    "pageTitle": "Training & Ongoing Support",
    "section": "Solar & Semiconductor Manufacturing",
    "text": "Specialized training on precision cleanroom production, high-speed equipment integration and strict traceability workflows for photovoltaic and semiconductor facilities. Key topics: Wafer & solar cell lot traceability; SECS/GEM & HSMS communication; Cleanroom process & recipe control; Automated optical inspection & yield."
  },
  {
    "page": "training.html",
    "href": "training.html#mcb-manufacturing",
    "pageTitle": "Training & Ongoing Support",
    "section": "MCB Manufacturing",
    "text": "Domain-focused training covering miniature circuit breaker assembly lines, automated calibration and tripping test rigs, inline quality control and unit-level manufacturing records. Key topics: MCB sub-assembly & line automation; Thermal & magnetic test workflows; Automated inspection & rejection logs; Batch traceability & compliance records."
  },
  {
    "page": "training.html",
    "href": "training.html",
    "pageTitle": "Training & Ongoing Support",
    "section": "Beyond the Classroom — Continuous Enablement.",
    "text": "Training is paired with practical documentation and responsive support so your teams stay confident through rollout, scale-up and day-to-day operations."
  },
  {
    "page": "training.html",
    "href": "training.html",
    "pageTitle": "Training & Ongoing Support",
    "section": "Beyond the Classroom — Continuous Enablement.",
    "text": "Operator Onboarding: Role-specific walkthroughs, station guides and standard operating checklists for shop-floor teams. | Administrator Enablement: Configuration, user access, master data governance and routine diagnostics for internal owners. | Continuous Improvement: Periodic refresher sessions, new-module enablement and feedback loops as production evolves."
  },
  {
    "page": "training.html",
    "href": "training.html#contact",
    "pageTitle": "Training & Ongoing Support",
    "section": "Need Tailored Training for Your Team or Institution?",
    "text": "Share your target track, team size and equipment setup. We will help shape a practical agenda covering classroom concepts and hands-on manufacturing workflows."
  },
  {
    "page": "wms.html",
    "href": "wms.html",
    "pageTitle": "Warehouse Management System",
    "section": "Warehouse Management System",
    "text": "Connect inventory, material movement and production supply with factory operations."
  },
  {
    "page": "wms.html",
    "href": "wms.html",
    "pageTitle": "Warehouse Management System",
    "section": "Warehouse Management System Capabilities",
    "text": "Warehouse Management System capabilities include: Receiving & put-away, Inventory visibility, Picking, staging & line supply, Lot and batch tracking, Material movement & transactions, ERP and MES integration. Coordinate material receiving, storage, inventory, picking, staging and replenishment. Nexoravc WMS helps connect warehouse activities to manufacturing demand and material traceability."
  },
  {
    "page": "wms.html",
    "href": "wms.html",
    "pageTitle": "Warehouse Management System",
    "section": "Built to integrate with your manufacturing ecosystem.",
    "text": "Support material flow from receiving through production consumption and finished-goods handling, with digital transaction records and integration touchpoints."
  },
  {
    "page": "platform-architecture.html",
    "href": "platform-architecture.html",
    "pageTitle": "Platform Architecture",
    "section": "5-Layer Open Manufacturing Architecture",
    "text": "Nexoravc MES uses a 5-layer open, modular architecture: 1) Enterprise Layer (ERP, Planning, Business Applications), 2) Operations Layer (MES, MOM, QMS, WMS), 3) Intelligence Layer (Industrial AI, Analytics), 4) Connectivity Layer (OPC UA, PLC, APIs, SECS/GEM, HSMS / SECS-II), and 5) Shop Floor & Equipment Layer (Machines, Sensors, Lines, Robots)."
  },
  {
    "page": "manufacturing-engineering.html",
    "href": "manufacturing-engineering.html#contact",
    "pageTitle": "Contact & Social Links",
    "section": "Contact NexoraVC",
    "text": "You can contact NexoraVC / Nexoravc MES to request a demo, discuss a project, or inquire about training: Email: nexoravc@gmail.com | Website: www.nexoravc.com | LinkedIn: https://www.linkedin.com/company/nexora-vc/posts/ | WhatsApp: Available via the WhatsApp button at the bottom of every page."
  }
];

  const STOPWORDS = new Set([
    "a", "an", "the", "and", "or", "but", "is", "are", "was", "were", "be",
    "been", "being", "to", "of", "in", "for", "on", "with", "at", "by", "from",
    "as", "into", "about", "like", "through", "after", "over", "between", "out",
    "against", "during", "without", "before", "under", "around", "among", "do",
    "does", "did", "doing", "has", "have", "had", "will", "would", "shall",
    "should", "can", "could", "may", "might", "must", "what", "which", "who",
    "whom", "whose", "where", "when", "why", "how", "all", "any", "both", "each",
    "few", "more", "most", "other", "some", "such", "no", "nor", "not", "only",
    "own", "same", "so", "than", "too", "very", "just", "me", "my", "you", "your",
    "we", "our", "us", "they", "their", "them", "it", "its", "this", "that",
    "these", "those", "tell", "give", "show", "explain", "know", "info", "details"
  ]);

  const SYNONYMS = {
    mes: ["manufacturing", "execution", "system", "mes"],
    mom: ["manufacturing", "operations", "management", "mom"],
    qms: ["quality", "management", "system", "qms", "inspection", "capa", "conformance"],
    wms: ["warehouse", "management", "system", "wms", "inventory", "material"],
    pv: ["photovoltaics", "solar", "energy"],
    solar: ["photovoltaics", "solar", "wafer"],
    semiconductor: ["semiconductor", "wafer", "secs", "gem", "cleanroom"],
    secs: ["secs", "gem", "hsms", "semiconductor"],
    gem: ["secs", "gem", "hsms", "semiconductor"],
    opc: ["opc", "ua", "connectivity", "protocol"],
    plc: ["plc", "controller", "automation", "connectivity"],
    protocols: ["opc", "ua", "plc", "secs", "gem", "hsms", "api", "erp", "connectivity"],
    protocol: ["opc", "ua", "plc", "secs", "gem", "hsms", "api", "erp", "connectivity"],
    mcb: ["mcb", "breaker", "switchgear", "circuit"],
    auto: ["automotive", "assembly", "discrete"],
    car: ["automotive", "assembly", "discrete"],
    vehicle: ["automotive", "assembly", "discrete"],
    inventory: ["wms", "warehouse", "material", "inventory"],
    warehouse: ["wms", "warehouse", "material"],
    quality: ["qms", "quality", "inspection", "capa", "conformance"],
    capa: ["qms", "corrective", "conformance", "quality"],
    maintenance: ["equipment", "management", "maintenance", "reliability", "lifecycle"],
    machine: ["equipment", "automation", "plc", "machine", "sensors"],
    machines: ["equipment", "automation", "plc", "machines", "sensors"],
    robot: ["robotics", "automation", "automotive", "robotic"],
    ai: ["industrial", "ai", "analytics", "anomaly", "intelligence", "insights"],
    analytics: ["industrial", "ai", "analytics", "dashboards", "kpi"],
    train: ["training", "onboarding", "enablement", "programs"],
    course: ["training", "programs", "track"],
    courses: ["training", "programs", "tracks"],
    learn: ["training", "onboarding", "programs"],
    layers: ["layer", "architecture", "5-layer", "modular"],
    layer: ["layer", "architecture", "5-layer", "modular"],
    contact: ["contact", "email", "linkedin", "whatsapp", "demo", "nexoravc@gmail.com"],
    email: ["email", "contact", "nexoravc@gmail.com"],
    mail: ["email", "contact", "nexoravc@gmail.com"],
    reach: ["contact", "email", "linkedin", "whatsapp"],
    demo: ["demo", "contact", "request", "nexoravc@gmail.com"],
    linkedin: ["linkedin", "contact", "social"],
    whatsapp: ["whatsapp", "contact", "social"],
    addon: ["add", "extensions", "connectors", "custom", "reports"],
    addons: ["add", "extensions", "connectors", "custom", "reports"],
    plugin: ["add", "extensions", "connectors", "custom"],
    support: ["services", "ongoing", "onboarding", "helpdesk", "maintenance"]
  };

  // Explicit blocklist: never answer HRMS or internal employee questions
  const HRMS_BLOCK_RE =
    /\b(hrms|hr\s*portal|payroll|payslip|payslips|salary|ctc|attendance\s*report|my\s*attendance|leave\s*balance|form\s*12bb|mediclaim|resignation|employee\s*login|hr\s*admin|priya\s*sharma|arjun\s*patel|emp-\d+|password|login\s*credentials)\b/i;

  const GREETING_RE =
    /^(hi|hello|hey|hii|hola|namaste|good\s*(morning|afternoon|evening)|greetings|yo)[\s!.?]*$/i;

  const THANKS_RE = /^(thanks|thank\s*you|thx|ty|great|awesome|cool|ok|okay|bye|goodbye)[\s!.?]*$/i;

  function stem(word) {
    let w = word;
    if (w.length > 5 && w.endsWith("ing")) w = w.slice(0, -3);
    else if (w.length > 4 && w.endsWith("ies")) w = w.slice(0, -3) + "y";
    else if (w.length > 4 && w.endsWith("ed")) w = w.slice(0, -2);
    else if (w.length > 4 && w.endsWith("es")) w = w.slice(0, -2);
    else if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) w = w.slice(0, -1);
    return w;
  }

  function tokenize(text) {
    return (text || "")
      .toLowerCase()
      .replace(/[^\w\s@./+-]/g, " ")
      .split(/\s+/)
      .map((t) => t.replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, ""))
      .filter((t) => t.length > 1 && !STOPWORDS.has(t));
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Build inverted document frequency (IDF) index over the embedded website corpus
  const docs = RAG_KB.map((chunk, idx) => {
    const fileTokens = tokenize(chunk.page.replace(/\.html$/i, "").replace(/-/g, " ")).map(stem);
    const titleTokens = tokenize(chunk.pageTitle).map(stem);
    const secTokens = tokenize(chunk.section).map(stem);
    const bodyTokens = tokenize(chunk.text).map(stem);
    const tf = new Map();
    const addTokens = (arr, weight) => {
      for (const tok of arr) {
        tf.set(tok, (tf.get(tok) || 0) + weight);
      }
    };
    addTokens(fileTokens, 2.8);
    addTokens(titleTokens, 2.6);
    addTokens(secTokens, 3.0);
    addTokens(bodyTokens, 1.0);
    const docLen = bodyTokens.length + secTokens.length * 1.5 + titleTokens.length;
    return {
      idx,
      chunk,
      tf,
      docLen,
      lowerTitle: (chunk.pageTitle + " " + chunk.section).toLowerCase(),
      lowerText: chunk.text.toLowerCase(),
    };
  });

  const df = new Map();
  let totalLen = 0;
  for (const d of docs) {
    totalLen += d.docLen;
    for (const tok of d.tf.keys()) {
      df.set(tok, (df.get(tok) || 0) + 1);
    }
  }
  const N = docs.length || 1;
  const avgLen = totalLen / N || 1;

  function idf(tok) {
    const freq = df.get(tok) || 0;
    return Math.log(1 + (N - freq + 0.5) / (freq + 0.5));
  }

  function retrieve(query, topK = 3) {
    const rawTokens = tokenize(query);
    if (rawTokens.length === 0) return [];

    // Expand query with domain synonyms (lower weight for expanded terms)
    const qWeights = new Map();
    for (const t of rawTokens) {
      const s = stem(t);
      qWeights.set(s, Math.max(qWeights.get(s) || 0, 1.0));
      const syns = SYNONYMS[t] || SYNONYMS[s];
      if (syns) {
        for (const syn of syns) {
          const ss = stem(syn);
          if (!qWeights.has(ss)) qWeights.set(ss, 0.65);
        }
      }
    }

    const qPhrase = query.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
    const k1 = 1.25;
    const b = 0.55;

    const scored = [];
    for (const d of docs) {
      let score = 0;
      let matchedTerms = 0;
      for (const [tok, qw] of qWeights.entries()) {
        const f = d.tf.get(tok) || 0;
        if (f > 0) {
          matchedTerms += 1;
          const denom = f + k1 * (1 - b + b * (d.docLen / avgLen));
          score += idf(tok) * ((f * (k1 + 1)) / denom) * qw;
        }
      }
      if (score <= 0) continue;

      // Exact phrase bonus
      if (qPhrase.length >= 4) {
        if (d.lowerTitle.includes(qPhrase)) score *= 1.65;
        else if (d.lowerText.includes(qPhrase)) score *= 1.3;
      }

      // Multi-term coverage boost
      const coverage = matchedTerms / Math.max(1, rawTokens.length);
      score *= 0.8 + coverage * 0.45;

      // Slightly prefer rich descriptive chunks over ultra-short hero taglines when scores are close
      if (d.chunk.text.length >= 130) score *= 1.1;

      scored.push({ chunk: d.chunk, score });
    }

    scored.sort((a, b2) => b2.score - a.score);

    // Deduplicate near-identical snippets
    const picked = [];
    const seenTexts = new Set();
    for (const item of scored) {
      const sig = item.chunk.text.slice(0, 80).toLowerCase();
      if (seenTexts.has(sig)) continue;
      seenTexts.add(sig);
      picked.push(item);
      if (picked.length >= topK) break;
    }
    return picked;
  }

  function answerQuery(query) {
    const clean = (query || "").trim();
    if (!clean) {
      return {
        text: "Please type a question and I'll search the NexoraVC website for you.",
        sources: [],
      };
    }

    if (HRMS_BLOCK_RE.test(clean)) {
      return {
        text: "I can only answer questions about NexoraVC's public website information — I don't have access to HRMS or internal employee details.\n\nFeel free to ask me about our MES platform, MOM, QMS, WMS, industrial connectivity (OPC UA, PLC, SECS/GEM), training programs, industries, or contact details!",
        sources: [],
      };
    }

    if (GREETING_RE.test(clean)) {
      return {
        text: "Hi! How can I help you today? You can ask me about NexoraVC MES, platform modules (MOM, QMS, WMS, Equipment), connectivity protocols, industries, services, training programs, or how to contact us.",
        sources: [],
      };
    }

    if (THANKS_RE.test(clean)) {
      return {
        text: "Happy to help! Let me know if you have any other questions about NexoraVC's platform, services, or training programs.",
        sources: [],
      };
    }

    // Special clean synthesis for broad "what training programs" query
    if (/\btraining\b/i.test(clean) && /\b(program|programs|track|tracks|offer|available|list|all|what)\b/i.test(clean)) {
      return {
        text:
          "NexoraVC offers 5 practical industrial training programs:\n" +
          "• Industrial Automation Training (PLC, HMI/SCADA, sensors, robotics)\n" +
          "• Digital Transformation (MES/MOM/ERP, OPC UA, MQTT, KPI dashboards)\n" +
          "• Manufacturing & Automotive (assembly routing, genealogy, poka-yoke)\n" +
          "• Solar & Semiconductor Manufacturing (cleanroom, SECS/GEM, optical inspection)\n" +
          "• MCB Manufacturing (automated assembly, thermal/magnetic test rigs, traceability)",
        sources: [{ label: "Training & Ongoing Support", href: "training.html" }],
      };
    }

    const hits = retrieve(clean, 3);
    if (hits.length === 0 || hits[0].score < 1.35) {
      return {
        text: "I couldn't find that information on the NexoraVC website. Try asking about:\n• MES, MOM, QMS, WMS or Equipment modules\n• Platform architecture & protocols (OPC UA, PLC, SECS/GEM)\n• Industries (Discrete, Process, Solar & New Energy)\n• Training programs, services, or contact details",
        sources: [],
      };
    }

    const topScore = hits[0].score;
    const relevant = hits.filter((h, idx) => idx === 0 || h.score >= topScore * 0.56);

    const lines = relevant.map((h) => {
      const text = h.chunk.text.replace(/\s*\|\s*/g, " • ");
      return relevant.length > 1
        ? `• ${h.chunk.section}: ${text}`
        : text;
    });

    const sourceMap = new Map();
    for (const h of relevant) {
      if (!sourceMap.has(h.chunk.href)) {
        sourceMap.set(h.chunk.href, {
          label: h.chunk.pageTitle,
          href: h.chunk.href,
        });
      }
    }

    return {
      text: lines.join("\n"),
      sources: Array.from(sourceMap.values()).slice(0, 3),
    };
  }

  function formatAnswerHtml(text) {
    const escaped = escapeHtml(text);
    const lines = escaped.split("\n");
    return lines
      .map((line) => {
        if (line.startsWith("• ")) {
          return `<div class="nx-rag-bullet">${line}</div>`;
        }
        return line ? `<div>${line}</div>` : `<div class="nx-rag-gap"></div>`;
      })
      .join("");
  }

  const STORAGE_KEY = "nx_rag_dismissed";
  const QUICK_PROMPTS = [
    "What is NexoraVC MES?",
    "What training programs do you offer?",
    "Which industrial protocols are supported?",
    "How can I contact NexoraVC?",
  ];

  function createWidget() {
    if (document.getElementById("nx-rag-root")) return;

    const root = document.createElement("div");
    root.id = "nx-rag-root";
    root.className = "nx-rag-root";
    root.innerHTML = `
      <div class="nx-rag-window" id="nx-rag-window" role="dialog" aria-label="NexoraVC Website Assistant" aria-hidden="true">
        <div class="nx-rag-head">
          <div class="nx-rag-head-info">
            <span class="nx-rag-avatar" aria-hidden="true">
              <img src="assets/nexoravc-logo-mark.svg" alt="" width="20" height="17">
            </span>
            <div>
              <strong>NexoraVC Assistant</strong>
              <span class="nx-rag-status"><i aria-hidden="true"></i>Website Guide</span>
            </div>
          </div>
          <button type="button" class="nx-rag-close" id="nx-rag-close" aria-label="Minimize assistant">&times;</button>
        </div>
        <div class="nx-rag-messages" id="nx-rag-messages" aria-live="polite"></div>
        <div class="nx-rag-chips" id="nx-rag-chips">
          ${QUICK_PROMPTS.map(
            (q) =>
              `<button type="button" class="nx-rag-chip" data-q="${escapeHtml(q)}">${escapeHtml(q)}</button>`
          ).join("")}
        </div>
        <form class="nx-rag-form" id="nx-rag-form" autocomplete="off">
          <input type="text" class="nx-rag-input" id="nx-rag-input" placeholder="Ask about our website..." aria-label="Ask a question about NexoraVC">
          <button type="submit" class="nx-rag-send" aria-label="Send message">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
          </button>
        </form>
      </div>
      <button type="button" class="nx-rag-launcher" id="nx-rag-launcher" aria-label="Open NexoraVC Assistant" aria-expanded="false">
        <span class="nx-rag-launcher-dot" aria-hidden="true"></span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zm-2 11H6v-2h12v2zm0-4H6V7h12v2z"/></svg>
        <span class="nx-rag-launcher-text">Help</span>
      </button>
    `;
    document.body.appendChild(root);

    const win = root.querySelector("#nx-rag-window");
    const closeBtn = root.querySelector("#nx-rag-close");
    const launcher = root.querySelector("#nx-rag-launcher");
    const messagesEl = root.querySelector("#nx-rag-messages");
    const chipsEl = root.querySelector("#nx-rag-chips");
    const form = root.querySelector("#nx-rag-form");
    const input = root.querySelector("#nx-rag-input");

    function appendMessage(role, html, sources) {
      const msg = document.createElement("div");
      msg.className = `nx-rag-msg nx-rag-msg-${role}`;
      const bubble = document.createElement("div");
      bubble.className = "nx-rag-bubble";
      bubble.innerHTML = html;
      if (sources && sources.length > 0) {
        const srcWrap = document.createElement("div");
        srcWrap.className = "nx-rag-sources";
        srcWrap.innerHTML = sources
          .map(
            (s) =>
              `<a class="nx-rag-source" href="${escapeHtml(s.href)}">${escapeHtml(s.label)} →</a>`
          )
          .join("");
        bubble.appendChild(srcWrap);
      }
      msg.appendChild(bubble);
      messagesEl.appendChild(msg);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function setOpen(open, saveChoice) {
      win.classList.toggle("is-open", open);
      win.setAttribute("aria-hidden", open ? "false" : "true");
      launcher.classList.toggle("is-hidden", open);
      launcher.setAttribute("aria-expanded", open ? "true" : "false");
      if (saveChoice) {
        try {
          sessionStorage.setItem(STORAGE_KEY, open ? "0" : "1");
        } catch (e) {
          // ignore storage errors on restricted file:// contexts
        }
      }
    }

    function handleAsk(question) {
      const q = (question || "").trim();
      if (!q) return;
      appendMessage("user", escapeHtml(q));
      input.value = "";

      const typing = document.createElement("div");
      typing.className = "nx-rag-msg nx-rag-msg-bot nx-rag-typing";
      typing.innerHTML = `<div class="nx-rag-bubble"><span></span><span></span><span></span></div>`;
      messagesEl.appendChild(typing);
      messagesEl.scrollTop = messagesEl.scrollHeight;

      window.setTimeout(() => {
        typing.remove();
        const res = answerQuery(q);
        appendMessage("bot", formatAnswerHtml(res.text), res.sources);
      }, 220);
    }

    // Initial welcome greeting
    appendMessage(
      "bot",
      `<div><strong>Hi! How can I help you?</strong></div><div>Ask me anything about NexoraVC's platform, industrial connectivity, industries, services, or training programs.</div>`
    );

    closeBtn.addEventListener("click", () => setOpen(false, true));
    launcher.addEventListener("click", () => {
      setOpen(true, true);
      window.setTimeout(() => input.focus(), 120);
    });

    chipsEl.querySelectorAll(".nx-rag-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        handleAsk(chip.getAttribute("data-q") || "");
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      handleAsk(input.value);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && win.classList.contains("is-open")) {
        setOpen(false, true);
      }
    });

    // Auto-pop up when the website opens (unless minimized earlier in this browser tab)
    let wasDismissed = false;
    try {
      wasDismissed = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch (e) {
      wasDismissed = false;
    }

    if (!wasDismissed) {
      window.setTimeout(() => setOpen(true, false), 550);
    }
  }

  // Expose minimal API for testing/debugging
  window.NexoraVCRag = { answerQuery, retrieve };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", createWidget);
  } else {
    createWidget();
  }
})();
