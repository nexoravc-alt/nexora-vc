(function () {
  "use strict";

  // Guard against double initialization
  if (window.__nxRagInitialized) return;
  window.__nxRagInitialized = true;

  // Embedded website-only RAG knowledge base (excludes all HRMS Portal data)
  const RAG_KB = [
  {
    "page": "index.html",
    "href": "index.html#home",
    "pageTitle": "Nexoravc | Open Industrial Digital Platform",
    "section": "Make Your Next Manufacturing Challenge the Start of Digital Transformation.",
    "text": "Open Industrial Digitalization Platform Make Your Next Manufacturing Challenge the Start of Digital Transformation. Connect manufacturing operations, equipment, enterprise systems and industrial intelligence with an open platform built for real-world manufacturing. Explore Our Platform Request a Demo MES & ERP OPC UA & PLC SECS/GEM Industrial AI Production Operations Execution · Tracking · Traceability Connected Equipment PLC · OPC UA · SECS/GEM Quality & Materials QMS · WMS · Lifecycle Industrial Intelligence Analytics · AI · Insights"
  },
  {
    "page": "index.html",
    "href": "index.html#platform",
    "pageTitle": "Nexoravc | Open Industrial Digital Platform",
    "section": "One Platform. Every Manufacturing Operation Connected.",
    "text": "Unified Platform One Platform. Every Manufacturing Operation Connected. Bring shop-floor operations, enterprise systems and industrial data together with a modular, open architecture that evolves with your factory. Manufacturing Execution System Work orders, production tracking, routing, genealogy, traceability, dispatching and real-time shop-floor execution. Manufacturing Operations Management Coordinate production resources, workflows, planning, operations and performance across manufacturing. Quality Management System Inspection plans, process quality, non-conformance, corrective actions and quality traceability. Equipment Management Equipment lifecycle, maintenance, downtime, performance, reliability and preventive maintenance. Warehouse Management Inventory, material movement, warehouse execution, material traceability and shop-floor supply. Industrial AI Turn operational data into"
  },
  {
    "page": "index.html",
    "href": "index.html#solutions",
    "pageTitle": "Nexoravc | Open Industrial Digital Platform",
    "section": "Start with a Challenge. Expand Across Your Factory.",
    "text": "Modular & Scalable Start with a Challenge. Expand Across Your Factory. Deploy the capabilities you need, integrate with your existing systems and scale at your own pace. Enterprise Layer ERP · Planning · Business Apps Operations Layer MES · MOM · QMS · WMS Intelligence Layer Industrial AI · Analytics OPEN INTEGRATION Connectivity Layer OPC UA · PLC · APIs · SECS/GEM Shop Floor & Equipment Machines · Sensors · Lines · Robots"
  },
  {
    "page": "index.html",
    "href": "index.html#connectivity",
    "pageTitle": "Nexoravc | Open Industrial Digital Platform",
    "section": "Connect the Machines. Unlock the Data.",
    "text": "Industrial Integration Connect the Machines. Unlock the Data. Integrate equipment, automation, manufacturing systems and enterprise applications through industrial connectivity and open interfaces. OPC UA Structured industrial data exchange and interoperability across automation systems. PLC Connectivity Connect controllers, machine signals, process data and shop-floor automation. SECS/GEM Host-to-equipment communication and automation for semiconductor and compatible equipment. HSMS / SECS-II Equipment communication and data exchange using applicable industry standards. ERP Integration Connect business systems, production orders, materials and operational reporting. APIs & Data Enable application integration and build a connected foundation for industrial analytics."
  },
  {
    "page": "index.html",
    "href": "index.html#more-solutions",
    "pageTitle": "Nexoravc | Open Industrial Digital Platform",
    "section": "Manufacturing applications across your operation.",
    "text": "Explore Solutions Manufacturing applications across your operation. Explore dedicated capabilities and solution pages. MES Manufacturing execution and traceability. MOM Manufacturing operations coordination. QMS Connected quality processes. WMS Material flow and inventory. Equipment Management Maintenance and equipment lifecycle. Equipment Automation Machine and controller connectivity. Industrial AI Analytics and intelligence. Connectivity OPC UA, PLC and SECS/GEM. Discrete Manufacturing Digital workflows for discrete operations. Process Manufacturing Process production and records. Photovoltaics & New Energy Solar and new energy manufacturing."
  },
  {
    "page": "index.html",
    "href": "index.html#about",
    "pageTitle": "Nexoravc | Open Industrial Digital Platform",
    "section": "Your Factory. Your Data. Your Digital Future.",
    "text": "Our Approach Your Factory. Your Data. Your Digital Future. We believe manufacturing digital transformation should be open, modular and driven by real operational needs. Start with one machine, process or production line. Expand across operations, systems and facilities as your transformation evolves. Open by Design Integration-focused architecture built to connect diverse equipment and systems. Manufacturing First Solutions grounded in factory processes, operational constraints and practical needs. Built to Scale Modular capabilities that can grow from a pilot to a wider digital manufacturing ecosystem."
  },
  {
    "page": "index.html",
    "href": "index.html#services",
    "pageTitle": "Nexoravc | Open Industrial Digital Platform",
    "section": "Implementation & Support Services.",
    "text": "Services Implementation & Support Services. Practical engineering and deployment support to move from initial planning to connected daily operations. MES Implementation & Rollout Scoping, process mapping, configuration, pilot deployment and go-live support tailored to your production lines. System & Equipment Integration Connect ERP, PLC, OPC UA, SECS/GEM and shop-floor devices with reliable, maintainable data interfaces. Training & Ongoing Support Operator onboarding, administrator enablement, monitoring and continuous improvement as your operations evolve. Engineering & Technical Support Our Engineering & Technical Support Services. Specialized automation engineering, commissioning and technical manpower support built for demanding industrial operations. Engineering Industrial Automation Solutions End-to-end engineering expertise to design, integrate, commission and maintain reliable"
  },
  {
    "page": "index.html",
    "href": "index.html#internal-services",
    "pageTitle": "Nexoravc | Open Industrial Digital Platform",
    "section": "Core Operational & Internal Support.",
    "text": "Internal Services Core Operational & Internal Support. Dedicated internal services that keep your manufacturing systems, processes and teams running smoothly. System Administration & Maintenance User access management, routine health checks, configuration updates and preventive system maintenance. Data Governance & Reporting Maintain master data quality, audit readiness, traceability records and internal operational reporting. Internal Helpdesk & Enablement Day-to-day troubleshooting, documentation, SOP alignment and team onboarding across departments."
  },
  {
    "page": "index.html",
    "href": "index.html#add",
    "pageTitle": "Nexoravc | Open Industrial Digital Platform",
    "section": "Extend Your Platform with Add-Ons & Integrations.",
    "text": "Add Extend Your Platform with Add-Ons & Integrations. Add focused capabilities, connectors and digital workflows without rebuilding your core manufacturing stack. Custom Connectors & APIs Add integrations for existing machines, quality instruments, barcode/RFID hardware and enterprise applications. Custom Reports & Dashboards Build role-specific shop-floor boards, shift handovers and operational KPI views on top of live production data. Workflow & Module Extensions Start with core execution and add specialized rules, checklists, alerts and digital forms as requirements grow."
  },
  {
    "page": "index.html",
    "href": "index.html#blogs",
    "pageTitle": "Nexoravc | Open Industrial Digital Platform",
    "section": "Insights on Connected Manufacturing.",
    "text": "Blogs Insights on Connected Manufacturing. Explore practical guides and architecture perspectives across industrial connectivity, execution and analytics. Building a Connected Shop Floor with OPC UA & PLC How structured machine data creates a reliable foundation for real-time visibility and traceability. Choosing a Modular MES Architecture Key considerations for scaling from a single-line pilot to plant-wide manufacturing execution. Bringing Practical Industrial AI to Production Moving from collected operational data to anomaly detection, analytics and actionable insights. View All Articles"
  },
  {
    "page": "connectivity.html",
    "href": "connectivity.html",
    "pageTitle": "Industrial Connectivity",
    "section": "Industrial Connectivity",
    "text": "Nexoravc · Manufacturing Platform Industrial Connectivity Integrate ERP, MES, machines and automation systems through open industrial interfaces. Discuss Your Requirements Explore Architecture"
  },
  {
    "page": "connectivity.html",
    "href": "connectivity.html",
    "pageTitle": "Industrial Connectivity",
    "section": "Connected capabilities for real manufacturing",
    "text": "Capabilities Connected capabilities for real manufacturing Connectivity is the bridge between enterprise applications, manufacturing systems and equipment. Build integration around appropriate protocols, data models and interface patterns. OPC UA PLC integration SECS-II / GEM / HSMS ERP and application APIs Industrial data collection Integration architecture and security"
  },
  {
    "page": "connectivity.html",
    "href": "connectivity.html",
    "pageTitle": "Industrial Connectivity",
    "section": "Built to integrate with your manufacturing ecosystem.",
    "text": "Connected Operations Built to integrate with your manufacturing ecosystem. Select interfaces based on equipment capabilities, supported standards, operating environment and integration scope. Protocol support and implementation details are validated during project discovery. Enterprise ERP · Planning · Business systems Manufacturing MES · MOM · Quality · Warehouse Equipment PLC · OPC UA · SECS/GEM CONNECTED INDUSTRIAL DATA Factory & Operations People · Processes · Machines · Materials"
  },
  {
    "page": "connectivity.html",
    "href": "connectivity.html",
    "pageTitle": "Industrial Connectivity",
    "section": "Make your next manufacturing challenge the start of digital transformation.",
    "text": "Let's Start Make your next manufacturing challenge the start of digital transformation. Discuss your processes, equipment, integration needs and digitalization goals with Nexoravc. Contact Our Team"
  },
  {
    "page": "discrete-manufacturing.html",
    "href": "discrete-manufacturing.html",
    "pageTitle": "Discrete Manufacturing",
    "section": "Discrete Manufacturing",
    "text": "Nexoravc · Manufacturing Platform Discrete Manufacturing Digitalize assembly, machining, routing, genealogy and production execution. Discuss Your Requirements Explore Architecture"
  },
  {
    "page": "discrete-manufacturing.html",
    "href": "discrete-manufacturing.html",
    "pageTitle": "Discrete Manufacturing",
    "section": "Connected capabilities for real manufacturing",
    "text": "Capabilities Connected capabilities for real manufacturing Support discrete manufacturing environments with connected work orders, operations, material traceability, quality checkpoints and equipment data. Work order execution Routing and operation tracking Serial and component genealogy In-process quality Machine integration Production visibility"
  },
  {
    "page": "discrete-manufacturing.html",
    "href": "discrete-manufacturing.html",
    "pageTitle": "Discrete Manufacturing",
    "section": "Built to integrate with your manufacturing ecosystem.",
    "text": "Connected Operations Built to integrate with your manufacturing ecosystem. Adapt digital workflows to product, routing, line and work-center requirements—from individual stations to connected production lines. Enterprise ERP · Planning · Business systems Manufacturing MES · MOM · Quality · Warehouse Equipment PLC · OPC UA · SECS/GEM CONNECTED INDUSTRIAL DATA Factory & Operations People · Processes · Machines · Materials"
  },
  {
    "page": "discrete-manufacturing.html",
    "href": "discrete-manufacturing.html",
    "pageTitle": "Discrete Manufacturing",
    "section": "Make your next manufacturing challenge the start of digital transformation.",
    "text": "Let's Start Make your next manufacturing challenge the start of digital transformation. Discuss your processes, equipment, integration needs and digitalization goals with Nexoravc. Contact Our Team"
  },
  {
    "page": "equipment-automation.html",
    "href": "equipment-automation.html",
    "pageTitle": "Equipment Automation Platform",
    "section": "Equipment Automation Platform",
    "text": "Nexoravc · Manufacturing Platform Equipment Automation Platform Connect industrial equipment, controllers and automation data to digital operations. Discuss Your Requirements Explore Architecture"
  },
  {
    "page": "equipment-automation.html",
    "href": "equipment-automation.html",
    "pageTitle": "Equipment Automation Platform",
    "section": "Connected capabilities for real manufacturing",
    "text": "Capabilities Connected capabilities for real manufacturing Integrate machines and automation systems with manufacturing applications using configurable connectivity, data acquisition and interface services. PLC and controller integration OPC UA connectivity Machine signals and events Equipment data models Edge and gateway patterns Application integration interfaces"
  },
  {
    "page": "equipment-automation.html",
    "href": "equipment-automation.html",
    "pageTitle": "Equipment Automation Platform",
    "section": "Built to integrate with your manufacturing ecosystem.",
    "text": "Connected Operations Built to integrate with your manufacturing ecosystem. Build a practical connectivity layer that brings equipment signals and events into manufacturing workflows. Connectivity options depend on equipment, network, vendor and project requirements. Enterprise ERP · Planning · Business systems Manufacturing MES · MOM · Quality · Warehouse Equipment PLC · OPC UA · SECS/GEM CONNECTED INDUSTRIAL DATA Factory & Operations People · Processes · Machines · Materials"
  },
  {
    "page": "equipment-automation.html",
    "href": "equipment-automation.html",
    "pageTitle": "Equipment Automation Platform",
    "section": "Make your next manufacturing challenge the start of digital transformation.",
    "text": "Let's Start Make your next manufacturing challenge the start of digital transformation. Discuss your processes, equipment, integration needs and digitalization goals with Nexoravc. Contact Our Team"
  },
  {
    "page": "equipment-management.html",
    "href": "equipment-management.html",
    "pageTitle": "Equipment Management System",
    "section": "Equipment Management System",
    "text": "Nexoravc · Manufacturing Platform Equipment Management System Manage equipment lifecycle, maintenance activity and operational reliability. Discuss Your Requirements Explore Architecture"
  },
  {
    "page": "equipment-management.html",
    "href": "equipment-management.html",
    "pageTitle": "Equipment Management System",
    "section": "Connected capabilities for real manufacturing",
    "text": "Capabilities Connected capabilities for real manufacturing Centralize equipment records and maintenance workflows to support availability, reliability and maintenance planning across manufacturing assets. Equipment registry & asset hierarchy Preventive maintenance scheduling Maintenance work orders Downtime and event records Spare parts and maintenance history Reliability and utilization insights"
  },
  {
    "page": "equipment-management.html",
    "href": "equipment-management.html",
    "pageTitle": "Equipment Management System",
    "section": "Built to integrate with your manufacturing ecosystem.",
    "text": "Connected Operations Built to integrate with your manufacturing ecosystem. Link maintenance activities with operational context, equipment status and production impact to support better maintenance decisions. Enterprise ERP · Planning · Business systems Manufacturing MES · MOM · Quality · Warehouse Equipment PLC · OPC UA · SECS/GEM CONNECTED INDUSTRIAL DATA Factory & Operations People · Processes · Machines · Materials"
  },
  {
    "page": "equipment-management.html",
    "href": "equipment-management.html",
    "pageTitle": "Equipment Management System",
    "section": "Make your next manufacturing challenge the start of digital transformation.",
    "text": "Let's Start Make your next manufacturing challenge the start of digital transformation. Discuss your processes, equipment, integration needs and digitalization goals with Nexoravc. Contact Our Team"
  },
  {
    "page": "industrial-ai.html",
    "href": "industrial-ai.html",
    "pageTitle": "Industrial AI",
    "section": "Industrial AI",
    "text": "Nexoravc · Manufacturing Platform Industrial AI Transform manufacturing data into insights, prediction and decision support. Discuss Your Requirements Explore Architecture"
  },
  {
    "page": "industrial-ai.html",
    "href": "industrial-ai.html",
    "pageTitle": "Industrial AI",
    "section": "Connected capabilities for real manufacturing",
    "text": "Capabilities Connected capabilities for real manufacturing Create a foundation for industrial intelligence by contextualizing operational data and applying analytics and AI to manufacturing use cases. Operational Analytics Aggregate live OEE, cycle time, scrap and energy KPIs into clear shift-by-shift comparisons and trend dashboards. Anomaly & Pattern Detection Flag sudden thermal drift, vibration spikes, cycle slowdowns and unusual energy loads before breakdowns occur. Predictive Maintenance Estimate Remaining Useful Life (RUL) and schedule targeted preventive interventions based on real asset condition. Process Optimization Compare machine recipes, line balance and changeover durations to uncover repeatable throughput improvements. Quality & Production Context Correlate process parameters, material lots and operator shifts to isolate the true root causes behind defects. AI-Assisted"
  },
  {
    "page": "industrial-ai.html",
    "href": "industrial-ai.html",
    "pageTitle": "Industrial AI",
    "section": "Built to integrate with your manufacturing ecosystem.",
    "text": "Connected Operations Built to integrate with your manufacturing ecosystem. Industrial AI starts with reliable data, context and clear use cases. Nexoravc supports a path from connected data to analytics and progressively intelligent applications. Enterprise ERP · Planning · Business systems Manufacturing MES · MOM · Quality · Warehouse Equipment PLC · OPC UA · SECS/GEM CONNECTED INDUSTRIAL DATA Factory & Operations People · Processes · Machines · Materials"
  },
  {
    "page": "industrial-ai.html",
    "href": "industrial-ai.html",
    "pageTitle": "Industrial AI",
    "section": "Make your next manufacturing challenge the start of digital transformation.",
    "text": "Let's Start Make your next manufacturing challenge the start of digital transformation. Discuss your processes, equipment, integration needs and digitalization goals with Nexoravc. Contact Our Team"
  },
  {
    "page": "mes-product.html",
    "href": "mes-product.html",
    "pageTitle": "Manufacturing Execution System",
    "section": "Turn Production Complexity into Connected Execution.",
    "text": "Manufacturing Execution System Turn Production Complexity into Connected Execution. Coordinate production orders, processes, materials, quality and equipment in real time with a flexible MES designed for the realities of manufacturing. Explore MES Capabilities Request a Demo Real-time production Traceability Equipment connectivity Quality integration Manufacturing Overview ● LIVE OPERATIONS Production Orders Execution Dispatch & tracking Production Status Visibility Line & operation status Material Flow Traceable Consumption & genealogy Quality Control Integrated Checks & records Illustrative MES dashboard concept"
  },
  {
    "page": "mes-product.html",
    "href": "mes-product.html#capabilities",
    "pageTitle": "Manufacturing Execution System",
    "section": "Production Execution, Connected End to End.",
    "text": "Core Capabilities Production Execution, Connected End to End. Configure and coordinate shop-floor execution through modular capabilities that support your production processes and operational goals. Work Order Management Release, dispatch, track and manage production orders from planned work to completed output. Production Tracking Monitor production progress, quantities, operation status, shifts and work-in-process. ⌁ Routing & Workflow Define process sequences, operation steps, work instructions and execution rules. ◎ Product Genealogy Trace product, component, batch, serial number, process and production history. Quality at the Process Integrate inspection requirements, checkpoints, results, non-conformance and control plans. Material & Equipment Connect material availability, consumption, equipment status and production data collection."
  },
  {
    "page": "mes-product.html",
    "href": "mes-product.html",
    "pageTitle": "Manufacturing Execution System",
    "section": "From Production Events to Actionable Information.",
    "text": "Shop-floor Visibility From Production Events to Actionable Information. Build visibility across production lines and operations by collecting and contextualizing manufacturing data. Live Production Status Track orders, operations, work-in-process, output and production events with operational dashboards. Digital Work Instructions Deliver process instructions, standards and required information at the point of execution. Production Performance Analyze production quantities, cycle time, downtime and operational indicators where data is available. Exception & Event Management Capture deviations, process events and exceptions to support response and continuous improvement."
  },
  {
    "page": "mes-product.html",
    "href": "mes-product.html",
    "pageTitle": "Manufacturing Execution System",
    "section": "MES Connected with Your Factory Ecosystem.",
    "text": "Connected Manufacturing MES Connected with Your Factory Ecosystem. Integrate MES with enterprise applications, industrial automation, quality, material and equipment systems. 01 · ENTERPRISE ERP Orders, planning, master data and business integration. 02 · EXECUTION Nexoravc Production workflows, tracking, dispatch and execution. 03 · CONNECTIVITY OPC UA · PLC Equipment signals, data collection and automation interfaces. 04 · EQUIPMENT Machines & Lines Production equipment, controllers and shop-floor processes."
  },
  {
    "page": "mes-product.html",
    "href": "mes-product.html",
    "pageTitle": "Manufacturing Execution System",
    "section": "Adapt MES to Your Manufacturing Environment.",
    "text": "Designed for Different Production Models Adapt MES to Your Manufacturing Environment. Discrete Manufacturing Assembly, routing, serial tracking, component genealogy, work instructions and production tracking. Process Manufacturing Process steps, batch-related execution, production records, quality checks and process visibility. Photovoltaics & New Energy Production tracking, equipment data integration, process traceability and quality execution for new-energy manufacturing."
  },
  {
    "page": "mom.html",
    "href": "mom.html",
    "pageTitle": "Manufacturing Operations Management",
    "section": "Manufacturing Operations Management",
    "text": "Nexoravc · Manufacturing Platform Manufacturing Operations Management Coordinate production resources, processes and performance across your manufacturing operations. Discuss Your Requirements Explore Architecture"
  },
  {
    "page": "mom.html",
    "href": "mom.html",
    "pageTitle": "Manufacturing Operations Management",
    "section": "Connected capabilities for real manufacturing",
    "text": "Capabilities Connected capabilities for real manufacturing Plan, coordinate and continuously improve the execution of manufacturing operations. Nexoravc MOM connects people, processes, production resources and operational information to support responsive factory management. Operations coordination Production planning & dispatch Resource and capacity visibility Workflow and work instructions Performance monitoring Cross-system operational integration"
  },
  {
    "page": "mom.html",
    "href": "mom.html",
    "pageTitle": "Manufacturing Operations Management",
    "section": "Built to integrate with your manufacturing ecosystem.",
    "text": "Connected Operations Built to integrate with your manufacturing ecosystem. Bring production workflows, resource availability and execution status into a coordinated operational view. MOM helps connect planning intent with shop-floor execution while supporting continuous improvement. Enterprise ERP · Planning · Business systems Manufacturing MES · MOM · Quality · Warehouse Equipment PLC · OPC UA · SECS/GEM CONNECTED INDUSTRIAL DATA Factory & Operations People · Processes · Machines · Materials"
  },
  {
    "page": "mom.html",
    "href": "mom.html",
    "pageTitle": "Manufacturing Operations Management",
    "section": "Make your next manufacturing challenge the start of digital transformation.",
    "text": "Let's Start Make your next manufacturing challenge the start of digital transformation. Discuss your processes, equipment, integration needs and digitalization goals with Nexoravc. Contact Our Team"
  },
  {
    "page": "photovoltaics.html",
    "href": "photovoltaics.html",
    "pageTitle": "Photovoltaics & New Energy",
    "section": "Photovoltaics & New Energy",
    "text": "Nexoravc · Manufacturing Platform Photovoltaics & New Energy Connect photovoltaic and new-energy manufacturing with traceability and equipment integration. Discuss Your Requirements Explore Architecture"
  },
  {
    "page": "photovoltaics.html",
    "href": "photovoltaics.html",
    "pageTitle": "Photovoltaics & New Energy",
    "section": "Connected capabilities for real manufacturing",
    "text": "Capabilities Connected capabilities for real manufacturing Support manufacturing digitalization in solar and new-energy environments, connecting production execution, quality, material genealogy and automation data. Production execution & tracking Process and product traceability Quality and inspection records Equipment connectivity Material and lot genealogy Operational visibility"
  },
  {
    "page": "photovoltaics.html",
    "href": "photovoltaics.html",
    "pageTitle": "Photovoltaics & New Energy",
    "section": "Built to integrate with your manufacturing ecosystem.",
    "text": "Connected Operations Built to integrate with your manufacturing ecosystem. Build connected manufacturing workflows suited to photovoltaic and new-energy processes, with scope tailored to production technology and equipment. Enterprise ERP · Planning · Business systems Manufacturing MES · MOM · Quality · Warehouse Equipment PLC · OPC UA · SECS/GEM CONNECTED INDUSTRIAL DATA Factory & Operations People · Processes · Machines · Materials"
  },
  {
    "page": "photovoltaics.html",
    "href": "photovoltaics.html",
    "pageTitle": "Photovoltaics & New Energy",
    "section": "Make your next manufacturing challenge the start of digital transformation.",
    "text": "Let's Start Make your next manufacturing challenge the start of digital transformation. Discuss your processes, equipment, integration needs and digitalization goals with Nexoravc. Contact Our Team"
  },
  {
    "page": "platform-architecture.html",
    "href": "platform-architecture.html",
    "pageTitle": "Platform Architecture",
    "section": "Connect Every Layer of Your Manufacturing Ecosystem.",
    "text": "PLATFORM ARCHITECTURE Connect Every Layer of Your Manufacturing Ecosystem. Nexoravc brings enterprise systems, manufacturing operations, industrial connectivity, shop-floor equipment and intelligence together through an open, modular architecture. Talk to Our Team"
  },
  {
    "page": "platform-architecture.html",
    "href": "platform-architecture.html",
    "pageTitle": "Platform Architecture",
    "section": "A Unified Architecture for Connected Manufacturing",
    "text": "Bridge business systems and shop-floor reality while scaling digital capabilities over time. LAYER 1 · ENTERPRISE ERP & Business Systems Planning · Orders · Materials · Business Data · Enterprise Applications LAYER 2 · MANUFACTURING OPERATIONS MES · MOM · QMS · WMS · Equipment Management Execution · Quality · Warehouse · Maintenance · Operational Management LAYER 3 · INDUSTRIAL CONNECTIVITY OPC UA · PLC · SECS/GEM · HSMS · APIs Protocols · Data Collection · Integration · Communication LAYER 4 · SHOP FLOOR Machines · Controllers · Robots · Sensors Production Lines · Equipment · Process Data · Automation LAYER 5 · INTELLIGENCE Industrial AI · Analytics · Insights Predictive Insights · Optimization · Decision Support · Data Intelligence"
  },
  {
    "page": "platform-architecture.html",
    "href": "platform-architecture.html",
    "pageTitle": "Platform Architecture",
    "section": "What Each Layer Enables",
    "text": "Build a connected manufacturing environment while integrating with existing infrastructure. Enterprise Integration Synchronize orders, material plans and operational information between business systems and manufacturing. Manufacturing Execution Coordinate production, workflows, quality, material movement, equipment and shop-floor activities. Industrial Connectivity Integrate equipment and automation through supported protocols, interfaces and data services. Equipment & Automation Collect machine signals, production states, parameters and equipment information from connected assets. Data & Intelligence Transform factory data into dashboards, analytics, insights and AI-enabled use cases. Modular Scalability Start with a process or production line and extend to more operations and facilities."
  },
  {
    "page": "platform-architecture.html",
    "href": "platform-architecture.html",
    "pageTitle": "Platform Architecture",
    "section": "Start with a Challenge. Build Toward a Connected Factory.",
    "text": "Our open-platform approach supports phased implementation, integration with existing infrastructure and expansion based on manufacturing priorities. Discuss Your Architecture"
  },
  {
    "page": "process-manufacturing.html",
    "href": "process-manufacturing.html",
    "pageTitle": "Process Manufacturing",
    "section": "Process Manufacturing",
    "text": "Nexoravc · Manufacturing Platform Process Manufacturing Connect process operations, production records, quality and operational data. Discuss Your Requirements Explore Architecture"
  },
  {
    "page": "process-manufacturing.html",
    "href": "process-manufacturing.html",
    "pageTitle": "Process Manufacturing",
    "section": "Connected capabilities for real manufacturing",
    "text": "Capabilities Connected capabilities for real manufacturing Support process-oriented manufacturing with connected workflows, production records, quality context and equipment integration. Process and batch workflow support Production recording Quality checkpoints Material and lot traceability Process data integration Operational reporting"
  },
  {
    "page": "process-manufacturing.html",
    "href": "process-manufacturing.html",
    "pageTitle": "Process Manufacturing",
    "section": "Built to integrate with your manufacturing ecosystem.",
    "text": "Connected Operations Built to integrate with your manufacturing ecosystem. Configure digital workflows to reflect plant-specific process, material, quality and data requirements. Specific batch and recipe capabilities depend on implementation scope. Enterprise ERP · Planning · Business systems Manufacturing MES · MOM · Quality · Warehouse Equipment PLC · OPC UA · SECS/GEM CONNECTED INDUSTRIAL DATA Factory & Operations People · Processes · Machines · Materials"
  },
  {
    "page": "process-manufacturing.html",
    "href": "process-manufacturing.html",
    "pageTitle": "Process Manufacturing",
    "section": "Make your next manufacturing challenge the start of digital transformation.",
    "text": "Let's Start Make your next manufacturing challenge the start of digital transformation. Discuss your processes, equipment, integration needs and digitalization goals with Nexoravc. Contact Our Team"
  },
  {
    "page": "qms.html",
    "href": "qms.html",
    "pageTitle": "Quality Management System",
    "section": "Quality Management System",
    "text": "Nexoravc · Manufacturing Platform Quality Management System Build quality into every operation with connected inspections, records and corrective actions. Discuss Your Requirements Explore Architecture"
  },
  {
    "page": "qms.html",
    "href": "qms.html",
    "pageTitle": "Quality Management System",
    "section": "Connected capabilities for real manufacturing",
    "text": "Capabilities Connected capabilities for real manufacturing Digitize quality processes throughout production—from incoming materials and in-process checks to final inspection, non-conformance and corrective action. Inspection plans & checklists Incoming, in-process and final inspection Non-conformance management Corrective & preventive action workflows Quality records & traceability Quality trends and reporting"
  },
  {
    "page": "qms.html",
    "href": "qms.html",
    "pageTitle": "Quality Management System",
    "section": "Built to integrate with your manufacturing ecosystem.",
    "text": "Connected Operations Built to integrate with your manufacturing ecosystem. Connect quality checkpoints to production execution, materials and equipment context. Create consistent records and improve visibility into recurring quality issues. Enterprise ERP · Planning · Business systems Manufacturing MES · MOM · Quality · Warehouse Equipment PLC · OPC UA · SECS/GEM CONNECTED INDUSTRIAL DATA Factory & Operations People · Processes · Machines · Materials"
  },
  {
    "page": "qms.html",
    "href": "qms.html",
    "pageTitle": "Quality Management System",
    "section": "Make your next manufacturing challenge the start of digital transformation.",
    "text": "Let's Start Make your next manufacturing challenge the start of digital transformation. Discuss your processes, equipment, integration needs and digitalization goals with Nexoravc. Contact Our Team"
  },
  {
    "page": "wms.html",
    "href": "wms.html",
    "pageTitle": "Warehouse Management System",
    "section": "Warehouse Management System",
    "text": "Nexoravc · Manufacturing Platform Warehouse Management System Connect inventory, material movement and production supply with factory operations. Discuss Your Requirements Explore Architecture"
  },
  {
    "page": "wms.html",
    "href": "wms.html",
    "pageTitle": "Warehouse Management System",
    "section": "Connected capabilities for real manufacturing",
    "text": "Capabilities Connected capabilities for real manufacturing Coordinate material receiving, storage, inventory, picking, staging and replenishment. Nexoravc WMS helps connect warehouse activities to manufacturing demand and material traceability. Receiving & put-away Inventory visibility Picking, staging & line supply Lot and batch tracking Material movement & transactions ERP and MES integration"
  },
  {
    "page": "wms.html",
    "href": "wms.html",
    "pageTitle": "Warehouse Management System",
    "section": "Built to integrate with your manufacturing ecosystem.",
    "text": "Connected Operations Built to integrate with your manufacturing ecosystem. Support material flow from receiving through production consumption and finished-goods handling, with digital transaction records and integration touchpoints. Enterprise ERP · Planning · Business systems Manufacturing MES · MOM · Quality · Warehouse Equipment PLC · OPC UA · SECS/GEM CONNECTED INDUSTRIAL DATA Factory & Operations People · Processes · Machines · Materials"
  },
  {
    "page": "wms.html",
    "href": "wms.html",
    "pageTitle": "Warehouse Management System",
    "section": "Make your next manufacturing challenge the start of digital transformation.",
    "text": "Let's Start Make your next manufacturing challenge the start of digital transformation. Discuss your processes, equipment, integration needs and digitalization goals with Nexoravc. Contact Our Team"
  },
  {
    "page": "connected-equipment.html",
    "href": "connected-equipment.html",
    "pageTitle": "Connected Equipment",
    "section": "Connected Equipment",
    "text": "NexoraVC · PLC · OPC UA · SECS/GEM Connected Equipment Integrate PLCs, CNC controllers, molding presses, solar tools, robots and sensors through open industrial protocols and resilient edge gateways. View IoT Architecture Demo Talk to Our Team OPC UA PLC Signals SECS/GEM MQTT & Modbus"
  },
  {
    "page": "connected-equipment.html",
    "href": "connected-equipment.html",
    "pageTitle": "Connected Equipment",
    "section": "Turn raw machine signals into reliable structured data.",
    "text": "Supported Protocols & Integration Turn raw machine signals into reliable structured data. Connect both modern smart machines and legacy brownfield equipment with zero disruption to active production cycles. OPC UA Interoperability Browse structured machine nodes, subscribe to high-frequency tags and exchange contextual data across automation vendors. PLC & Controller Access Read states, cycle counts, alarms and process parameters from Siemens, Mitsubishi, Rockwell, Delta and Omron PLCs. SECS/GEM & HSMS Standardized host-to-equipment automation, recipe control, event reporting and alarms for solar and semiconductor tools. Edge Gateways & Buffering Store-and-forward edge collection keeps telemetry safe during temporary plant network outages with automatic backfill. ⚡ Energy & Utility Meters Integrate 3-phase power meters, compressed air flow sensors, chillers and temperature probes over"
  },
  {
    "page": "connected-equipment.html",
    "href": "connected-equipment.html",
    "pageTitle": "Connected Equipment",
    "section": "Secure OT-to-IT connectivity built for real factories.",
    "text": "Data Pipeline Secure OT-to-IT connectivity built for real factories. Keep machine control loops isolated while streaming clean real-time telemetry to dashboards and enterprise systems. Shop-Floor Assets PLCs · CNC · IMM · Presses · Meters Edge Gateway OPC UA · Modbus · SECS/GEM Broker & Historian MQTT · Time-Series · Alarms EXPLORE RELATED MODULES Industrial Connectivity Protocol overview Equipment Automation Controllers & gateways Platform Architecture 5-layer ecosystem"
  },
  {
    "page": "connected-equipment.html",
    "href": "connected-equipment.html",
    "pageTitle": "Connected Equipment",
    "section": "Connect your machines without replacing existing lines.",
    "text": "Let's Start Connect your machines without replacing existing lines. Share your PLC brands, equipment models and data goals so our automation engineers can design your integration plan. Request a Demo"
  },
  {
    "page": "production-operations.html",
    "href": "production-operations.html",
    "pageTitle": "Production Operations",
    "section": "Production Operations",
    "text": "NexoraVC · Execution · Tracking · Traceability Production Operations Orchestrate work orders, enforce production routing, monitor real-time line execution and build complete forward-and-backward genealogy across every shift. Open Live IoT Demo Talk to Our Team Work Orders Routing Control Serial Genealogy Shift Dispatching"
  },
  {
    "page": "production-operations.html",
    "href": "production-operations.html",
    "pageTitle": "Production Operations",
    "section": "Full execution visibility from order release to finished pack.",
    "text": "Core Capabilities Full execution visibility from order release to finished pack. Replace manual spreadsheets and delayed end-of-shift tally sheets with structured, real-time production execution workflows. Work Order Management Release, sequence, pause, split and close production orders synced directly with ERP planning schedules. Routing & Step Control Enforce process sequence interlocks so units cannot skip mandatory inspection, testing or assembly stations. Live WIP Tracking Track exact quantities, station dwell time, cycle pace and bottlenecks across every active line in real time. Serial & Lot Genealogy Capture parent-child component links, operator IDs, machine parameters and timestamps for instant recall readiness. ◷ Shift Handover & Dispatching Standardize shift targets, downtime logs, line changeovers and supervisor escalation queues. OEE & Loss Analysis Measure Availability,"
  },
  {
    "page": "production-operations.html",
    "href": "production-operations.html",
    "pageTitle": "Production Operations",
    "section": "End-to-end production execution loop.",
    "text": "Connected Flow End-to-end production execution loop. Connect business plans, shop-floor execution and traceable records inside one open architecture. ERP Order Release Schedule · BOM · Quantities MES Dispatch Routing · Workstations · SOPs Live Execution Cycle · Status · Downtime Traceability Record Genealogy · Audit · Yield EXPLORE RELATED MODULES MES Platform Core execution module MOM Suite Operations coordination Live IoT Demo 16 live dashboards"
  },
  {
    "page": "production-operations.html",
    "href": "production-operations.html",
    "pageTitle": "Production Operations",
    "section": "Digitize your shop-floor production execution.",
    "text": "Let's Start Digitize your shop-floor production execution. Share your line count, product mix and ERP setup with NexoraVC to plan a practical pilot rollout. Request a Demo"
  },
  {
    "page": "quality-materials.html",
    "href": "quality-materials.html",
    "pageTitle": "Quality & Materials",
    "section": "Quality & Materials",
    "text": "NexoraVC · QMS · WMS · Lifecycle Quality & Materials Link incoming material lots, in-process quality checks, CAPA workflows, FIFO warehouse movement and equipment/tooling lifecycles in one traceable chain. Explore Live IoT Demo Talk to Our Team Inspection & SPC NCR & CAPA FIFO Warehouse Tooling Lifecycle"
  },
  {
    "page": "quality-materials.html",
    "href": "quality-materials.html",
    "pageTitle": "Quality & Materials",
    "section": "Prevent defects and eliminate material blind spots.",
    "text": "Integrated Quality & Material Control Prevent defects and eliminate material blind spots. Keep raw materials, WIP buffers, quality holds and asset maintenance completely synchronized across production lines. Quality Inspection Plans Digitize incoming, in-process and final inspection checklists with automatic pass/fail limits and hold rules. ▲ NCR & CAPA Workflows Capture non-conformance events, assign root-cause investigations and track corrective/preventive actions to closure. WMS & FIFO Inventory Manage GRN inward, bin locations, FIFO/FEFO picking, cycle counts and dispatch readiness with barcode/RFID tracking. Line-Side Replenishment Trigger automated material supply requests from workstations before buffer stock runs dry and halts production. Lot & Batch Traceability Track supplier batch numbers through every process step directly into finished goods cartons and customer shipments."
  },
  {
    "page": "quality-materials.html",
    "href": "quality-materials.html",
    "pageTitle": "Quality & Materials",
    "section": "Every material, inspection and tool linked together.",
    "text": "Traceable Chain Every material, inspection and tool linked together. Deliver audit-ready documentation and faster root-cause analysis when quality deviations occur. Inbound GRN Supplier Lot · IQC Check FIFO Storage & Issue Bins · Barcode · Line Feed In-Process Quality SPC · Hold · CAPA Asset Lifecycle Molds · Dies · Calibration EXPLORE RELATED MODULES QMS Module Quality & CAPA WMS Module Warehouse & stock Equipment Lifecycle Assets & PM"
  },
  {
    "page": "quality-materials.html",
    "href": "quality-materials.html",
    "pageTitle": "Quality & Materials",
    "section": "Strengthen quality and inventory accuracy across your plant.",
    "text": "Let's Start Strengthen quality and inventory accuracy across your plant. Talk with NexoraVC about connecting incoming QC, warehouse bins and shop-floor material traceability. Request a Demo"
  },
  {
    "page": "nexoravc-enquiry-page.html",
    "href": "nexoravc-enquiry-page.html#about",
    "pageTitle": "Contact Us",
    "section": "Get in Touch",
    "text": "Let's build something better Get in Touch Tell us about your business goals, manufacturing challenges or technology requirements. Our team will be happy to connect. Home › Contact Us"
  },
  {
    "page": "nexoravc-enquiry-page.html",
    "href": "nexoravc-enquiry-page.html#services",
    "pageTitle": "Contact Us",
    "section": "Ready to Transform Your Business?",
    "text": "Let's Start Ready to Transform Your Business? Let's discuss how NexoraVC can support your automation, digital transformation, manufacturing and talent requirements. Talk to Our Team"
  },
  {
    "page": "index.html",
    "href": "index.html#engineering-services",
    "pageTitle": "Nexoravc | Open Industrial Digital Platform",
    "section": "Engineering & Technical Support Services",
    "text": "Specialized automation engineering, commissioning and technical manpower support. Industrial Automation Solutions: PLC & SCADA Engineering Support, Automation Service Engineers, Electrical & Control Engineers, and Field Service & Commissioning Engineers. Installation & Troubleshooting Support: Technical Manpower Deployment, Project-Based Engineering Support, and Technical Recruitment & Talent Solutions."
  },
  {
    "page": "about-us.html",
    "href": "about-us.html#our-story",
    "pageTitle": "About Us",
    "section": "Our Story",
    "text": "NexoraVC Private Limited bridges industrial engineering, modern digital software and skilled technical talent. From PLC/SCADA control systems and open MES platforms to custom HRMS and smart business applications, our focus is practical solutions that work reliably on the ground and deliver measurable clarity."
  },
  {
    "page": "about-us.html",
    "href": "about-us.html#our-expertise",
    "pageTitle": "About Us",
    "section": "Our Expertise",
    "text": "Four core pillars: Enterprise Software Development (custom software, AI-powered solutions, HRMS portals, ERP integrations, modern web applications), Talent Acquisition (technical recruitment, workforce planning, manpower deployment), Industrial Automation & Digital Transformation (PLC, SCADA, HMI, MES, OPC UA, SECS/GEM), and Training & Development (hands-on automation, digital transformation, corporate and institutional training)."
  },
  {
    "page": "about-us.html",
    "href": "about-us.html#success-stories",
    "pageTitle": "About Us",
    "section": "Success Stories",
    "text": "Practical outcomes across Connected Shop-Floor Visibility (MES & Automation), AI-Ready Business Applications (Enterprise Software including HRMS portals and smart restaurant demo), and Workforce & Commissioning Readiness (Talent & Training for automation, solar and electrical manufacturing teams)."
  },
  {
    "page": "about-us.html",
    "href": "about-us.html#our-leadership",
    "pageTitle": "About Us",
    "section": "Leadership — Vaibhav Singh (Co-Founder)",
    "text": "Vaibhav Singh is Co-Founder of NexoraVC. Education: MBA Finance, IIT Patna. He leads NexoraVC's strategic direction, business development, and technology-driven consulting initiatives. Core expertise: Business Strategy & Consulting, Digital Transformation & Industry 4.0, Industrial Automation & MES Solutions, Enterprise Software & AI Solutions, Talent Acquisition & HR Solutions, Strategic Partnerships & Business Development. Tagline: Building Smarter Businesses Through Technology, Strategy & Innovation."
  },
  {
    "page": "about-us.html",
    "href": "about-us.html#our-leadership",
    "pageTitle": "About Us",
    "section": "Leadership — Anamullah Ansari (Founding Member)",
    "text": "Anamullah Ansari is a Founding Member of NexoraVC. Education: M.Tech – Robotics, IIT Gandhinagar. Focus: Operational Excellence — streamlining manufacturing operations to boost output, cut waste, and ensure consistent quality. Key capabilities: Lean Execution (5S, Kaizen, VSM, SMED), Zero-Defect Quality (DMAIC, FMEA, Poka-Yoke), Asset Reliability (TPM, preventive maintenance, uptime, OEE), and Standardized Governance (SOPs, visual KPIs, Gemba discipline)."
  },
  {
    "page": "about-us.html",
    "href": "about-us.html#our-leadership",
    "pageTitle": "About Us",
    "section": "Leadership — Vivek Singh (Business Advisor)",
    "text": "Vivek Singh is Business Advisor at NexoraVC. Education: B.Tech (EEE), Ex Bosch Global Software Technology. Provides strategic guidance on technology development, supporting technical decision-making and practical engineering solutions. Core expertise: Embedded Systems Development, Electronics Hardware Design & Development, and Robotics & Automation."
  },
  {
    "page": "about-us.html",
    "href": "about-us.html#certifications-recognitions",
    "pageTitle": "About Us",
    "section": "Certifications & Recognitions",
    "text": "NexoraVC Certifications & Recognitions include Startup India (recognized under the Startup India initiative) and MSME Certificate (registered under Micro, Small & Medium Enterprises)."
  },
  {
    "page": "training.html",
    "href": "training.html#industrial-automation",
    "pageTitle": "Training & Development",
    "section": "Program 01 — Industrial Automation Training",
    "text": "Foundational and applied control-engineering skills covering automation hardware, communication and troubleshooting. Topics include: PLC logic, I/O wiring & diagnostics, HMI / SCADA visualization & alarms, Sensors, actuators & motion control, Robotics cell operation & safety."
  },
  {
    "page": "training.html",
    "href": "training.html#digital-transformation",
    "pageTitle": "Training & Development",
    "section": "Program 02 — Digital Transformation",
    "text": "Connect machines, shop-floor execution and enterprise systems into a scalable digital manufacturing ecosystem. Topics include: MES, MOM & ERP integration concepts, OPC UA, MQTT & shop-floor data flow, Live KPI dashboards & OEE tracking, Digital work instructions & traceability."
  },
  {
    "page": "training.html",
    "href": "training.html#manufacturing-automotive",
    "pageTitle": "Training & Development",
    "section": "Program 03 — Manufacturing & Automotive",
    "text": "Shop-floor training for high-volume assembly, machining and automotive lines focused on quality and genealogy. Topics include: Assembly routing & takt-time balance, Serial & sub-assembly genealogy, In-line quality checks & poka-yoke, Robotic cell & line monitoring."
  },
  {
    "page": "training.html",
    "href": "training.html#solar-semiconductor",
    "pageTitle": "Training & Development",
    "section": "Program 04 — Solar & Semiconductor Manufacturing",
    "text": "Precision cleanroom production, equipment integration and strict traceability for PV and semiconductor lines. Topics include: Wafer & solar cell lot traceability, SECS/GEM & HSMS communication, Cleanroom process & recipe control, Automated optical inspection & yield."
  },
  {
    "page": "training.html",
    "href": "training.html#mcb-manufacturing",
    "pageTitle": "Training & Development",
    "section": "Program 05 — MCB Manufacturing",
    "text": "MCB assembly lines, automated calibration and tripping test rigs, inline QC and unit-level traceability records. Topics include: MCB sub-assembly & line automation, Thermal & magnetic test workflows, Automated inspection & rejection logs, Batch traceability & compliance records."
  },
  {
    "page": "training.html",
    "href": "training.html#robotics-automation",
    "pageTitle": "Training & Development",
    "section": "Program 06 — Robotics & Automation",
    "text": "Industrial robotics fundamentals, workcell integration, end-effector applications and PLC-to-robot coordination. Topics include: Industrial robot basics & kinematics, Pick-and-place & conveyor integration, PLC, sensors & safety interlocks, Cell commissioning & troubleshooting."
  },
  {
    "page": "training.html",
    "href": "training.html#gen-ai-agentic-ai",
    "pageTitle": "Training & Development",
    "section": "Program 07 — Gen AI & Agentic AI",
    "text": "Build practical Generative AI workflows, RAG assistants and autonomous agent pipelines for real business use cases. Topics include: LLM fundamentals & prompt engineering, RAG & knowledge-base assistants, Multi-step Agentic AI workflows, Evaluating & deploying AI safely."
  },
  {
    "page": "training.html",
    "href": "training.html#manufacturing-engineering",
    "pageTitle": "Training & Development",
    "section": "Program 08 — Manufacturing Engineering",
    "text": "Process planning, cycle-time optimization, lean execution, quality control and structured shop-floor reliability. Topics include: Process planning & line balancing, Lean tools: 5S, Kaizen, VSM & SMED, Quality: DMAIC, FMEA & Poka-Yoke, TPM, SOPs & OEE governance."
  },
  {
    "page": "training.html",
    "href": "training.html#website-development",
    "pageTitle": "Training & Development",
    "section": "Program 09 — Website Development",
    "text": "Project-based training covering responsive design, clean frontend code, interactive forms and live deployment. Topics include: HTML5, CSS3 & responsive layouts, JavaScript interactivity & forms, UI/UX basics & performance checks, Git, GitHub & live site deployment."
  },
  {
    "page": "training.html",
    "href": "training.html#excel-vba-macro",
    "pageTitle": "Training & Development",
    "section": "Program 10 — Advanced MS Excel & VBA Macro",
    "text": "Master advanced Excel formulas, automated reporting trackers and custom VBA macro workflows for operations. Topics include: XLOOKUP, INDEX-MATCH & dynamic arrays, Pivot tables, slicers & MIS trackers, VBA scripting, loops & user forms, One-click report & shift automation."
  },
  {
    "page": "training.html",
    "href": "training.html#power-bi-data-visualization",
    "pageTitle": "Training & Development",
    "section": "Program 11 — Power BI & Data Visualization",
    "text": "Connect data sources, clean and model datasets, and build interactive executive and shop-floor KPI dashboards. Topics include: Power Query ETL & data cleaning, Star-schema modeling & DAX basics, Interactive OEE, sales & KPI reports, Publishing, sharing & scheduled refresh."
  },
  {
    "page": "training.html",
    "href": "training.html#programs",
    "pageTitle": "Training & Development",
    "section": "All 11 Training Programs Overview",
    "text": "NexoraVC offers 11 hands-on training programs: Industrial Automation Training, Digital Transformation, Manufacturing & Automotive, Solar & Semiconductor Manufacturing, MCB Manufacturing, Robotics & Automation, Gen AI & Agentic AI, Manufacturing Engineering, Website Development, Advanced MS Excel & VBA Macro, Power BI & Data Visualization. Contact nexoravc@gmail.com to plan a tailored session for engineering teams, plant operators or academic institutions."
  },
  {
    "page": "iot-platform.html",
    "href": "iot-platform.html",
    "pageTitle": "Demo IoT Projects",
    "section": "NexoraVC IoT Platform (17 Live Modules)",
    "text": "The interactive Demo IoT Projects platform includes 17 live modules: Shop Floor Dashboard, Injection Molding Dashboard, CNC Machine Dashboard, Press Shop Dashboard, Assembly Line Dashboard, Quality Management, Energy Monitoring, Predictive Maintenance, Production Planning, Plant Utility Monitoring, Mold & Die Management, Warehouse Management, IoT Architecture & Data Flow, ANDON Dashboard, Real Time Monitoring System, Analysis Report, Digitize WI (Work Instructions). Runs with simulated real-time OEE, ANDON monitoring, telemetry and downloadable CSV reports."
  },
  {
    "page": "iot-platform.html",
    "href": "iot-platform.html",
    "pageTitle": "Demo IoT Projects",
    "section": "Digitize WI (Work Instructions)",
    "text": "Digitize WI (Work Instructions) module provides paperless digital SOPs across stations (WI-ASM-01 Control Sub-Assembly, WI-IMM-04 Injection Molding Startup & Purge, WI-CNC-02 CNC Tool Change & Offset Check) with step-by-step interactive checklists, PPE safety cues, torque specs, revision control, progress tracking and operator sign-off."
  },
  {
    "page": "nexoravc_restaurant_management_demo.html",
    "href": "nexoravc_restaurant_management_demo.html",
    "pageTitle": "AI-Powered Restaurant Management System",
    "section": "Smart Restaurant Interactive Demo",
    "text": "Interactive Smart Restaurant Management System demo allowing guests to browse QR menus, place table orders, and sync instantly to the operations console, Kitchen Display queue, payments ledger, and AI insights."
  },
  {
    "page": "blogs.html",
    "href": "blogs.html",
    "pageTitle": "Blogs",
    "section": "NexoraVC Blogs & Insights",
    "text": "Read practical articles on MES architecture, industrial connectivity, Industrial AI and manufacturing operations on the Blogs page (Building a Connected Shop Floor with OPC UA & PLC; Choosing a Modular MES Architecture; Bringing Practical Industrial AI to Production). Filter by category or search directly."
  },
  {
    "page": "blogs.html",
    "href": "blogs.html?post=opc-ua-connected-shop-floor",
    "pageTitle": "Blogs",
    "section": "Building a Connected Shop Floor with OPC UA & PLC",
    "text": "Connectivity article (2026-12-20, 4 min read): How structured machine data creates a reliable foundation for real-time shop-floor visibility, cycle-time tracking, and full traceability. Most factories already generate valuable machine data inside PLCs, sensors, and inspection stations. The real challenge is turning fragmented register maps and manual shift logs into consistent, structured information that operations teams can act on. Start with a clear data model, not just raw tags Before wiring dozens of machines into a dashboard, define the minimum signals needed to answer practical shift questions: machine sta"
  },
  {
    "page": "blogs.html",
    "href": "blogs.html?post=choosing-modular-mes-architecture",
    "pageTitle": "Blogs",
    "section": "Choosing a Modular MES Architecture",
    "text": "MES & Architecture article (2026-12-12, 5 min read): Key architectural considerations for scaling smoothly from a focused single-line pilot to plant-wide manufacturing execution. Replacing spreadsheets and disconnected shop-floor systems does not require a risky big-bang rollout. A modular MES architecture lets manufacturers solve their highest-impact operational bottleneck first and add capabilities as teams mature. Keep layers cleanly separated Separating equipment connectivity, core manufacturing execution, quality workflows, and enterprise ERP integration ensures that upgrading one machine or business applica"
  },
  {
    "page": "blogs.html",
    "href": "blogs.html?post=practical-industrial-ai-production",
    "pageTitle": "Blogs",
    "section": "Bringing Practical Industrial AI to Production",
    "text": "Industrial AI article (2026-12-05, 4 min read): How to move from raw operational telemetry to meaningful anomaly detection, OEE insights, and actionable shop-floor decisions. Industrial AI delivers the strongest results when built on top of clean, contextualized manufacturing data. Algorithms alone cannot compensate for missing downtime reasons, untagged product changeovers, or uncalibrated sensor streams. Focus on high-signal manufacturing use cases Micro-stop & cycle-time drift detection to catch throughput losses before shift end. Condition-based maintenance alerts from vibration, temperature, or current patte"
  },
  {
    "page": "career.html",
    "href": "career.html#apply",
    "pageTitle": "Careers",
    "section": "Careers & Online CV Submission",
    "text": "Apply online at the Career page by filling your details (Name, Email, Phone, Role, College/Company, Location, LinkedIn) and uploading your CV (PDF, DOCX, DOC, TXT or MD, up to 5 MB). Applications and attached CVs are sent directly to nexoravc@gmail.com without leaving the page. Roles include Business Development Intern, Industrial Automation & Field Engineer, Enterprise Software / MES / AI Developer, Operational Excellence / Robotics Engineer, and Talent Acquisition & Training Specialist."
  },
  {
    "page": "review.html",
    "href": "review.html",
    "pageTitle": "Reviews",
    "section": "Client Reviews & Feedback",
    "text": "Visitors and clients can submit a star rating (1 to 5 stars), name, company, role, and review directly on the Review page under More in the header."
  },
  {
    "page": "nexoravc-enquiry-page.html",
    "href": "nexoravc-enquiry-page.html",
    "pageTitle": "Contact Us",
    "section": "NexoraVC Contact Details & Office Address",
    "text": "Contact NexoraVC Private Limited: Phone +91 89201 19581, Email nexoravc@gmail.com, Website www.nexoravc.com, LinkedIn nexoravc (https://www.linkedin.com/company/nexora-vc/posts/), WhatsApp https://wa.me/918920119581. Office address: 6th Floor, Tower B, Bhutani Alphathum, Sector 90, Noida, Uttar Pradesh – 201305. Use Talk to Our Team for project enquiries."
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
    founder: ["vaibhav", "singh", "leadership", "cofounder", "team"],
    cofounder: ["vaibhav", "singh", "leadership", "founder", "team"],
    leadership: ["vaibhav", "anamullah", "vivek", "founder", "team", "about"],
    leader: ["vaibhav", "anamullah", "vivek", "leadership", "team"],
    team: ["vaibhav", "anamullah", "vivek", "leadership", "about"],
    vaibhav: ["vaibhav", "singh", "mba", "patna", "cofounder"],
    anamullah: ["anamullah", "ansari", "iit", "gandhinagar", "robotics", "operational", "excellence"],
    ansari: ["anamullah", "ansari", "iit", "gandhinagar", "robotics"],
    vivek: ["vivek", "singh", "bosch", "embedded", "hardware", "advisor"],
    certificate: ["startup", "india", "msme", "certifications", "recognitions"],
    certification: ["startup", "india", "msme", "certifications", "recognitions"],
    certifications: ["startup", "india", "msme", "certifications", "recognitions"],
    recognition: ["startup", "india", "msme", "certifications", "recognitions"],
    recognitions: ["startup", "india", "msme", "certifications", "recognitions"],
    msme: ["msme", "certificate", "certifications", "recognitions"],
    startup: ["startup", "india", "recognition", "certifications"],
    career: ["career", "apply", "cv", "resume", "job", "jobs"],
    careers: ["career", "apply", "cv", "resume", "job", "jobs"],
    job: ["career", "apply", "cv", "resume", "intern"],
    jobs: ["career", "apply", "cv", "resume", "intern"],
    cv: ["career", "resume", "upload", "apply"],
    resume: ["career", "cv", "upload", "apply"],
    apply: ["career", "cv", "resume", "job"],
    review: ["review", "reviews", "feedback", "rating", "testimonial"],
    reviews: ["review", "feedback", "rating", "testimonial"],
    blog: ["blogs", "article", "articles", "insights"],
    blogs: ["blog", "article", "articles", "insights"],
    excel: ["excel", "vba", "macro", "spreadsheet", "training"],
    vba: ["excel", "vba", "macro", "spreadsheet", "training"],
    macro: ["excel", "vba", "macro", "training"],
    powerbi: ["power", "bi", "dax", "visualization", "dashboard", "training"],
    website: ["website", "web", "html", "css", "javascript", "development", "training"],
    genai: ["gen", "agentic", "llm", "rag", "ai", "training"],
    agentic: ["gen", "agentic", "llm", "rag", "ai", "training"],
    rag: ["gen", "agentic", "llm", "rag", "ai"],
    wi: ["digitize", "work", "instructions", "sop", "checklist"],
    sop: ["digitize", "work", "instructions", "wi", "checklist"],
    address: ["address", "office", "noida", "bhutani", "alphathum", "location", "contact"],
    office: ["address", "noida", "bhutani", "alphathum", "location", "contact"],
    location: ["address", "noida", "bhutani", "alphathum", "office", "contact"],
    phone: ["phone", "89201", "19581", "contact", "call", "whatsapp"],
    number: ["phone", "89201", "19581", "contact", "call"],
    restaurant: ["restaurant", "smart", "qr", "kitchen", "demo"],
    iot: ["iot", "platform", "demo", "modules", "digitize", "oee", "andon"],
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
    support: ["services", "engineering", "onboarding", "helpdesk", "maintenance"]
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

  const UI_NOISE_RE =
    /\b(Discuss Your Requirements|Explore Architecture|Explore MES Capabilities|Explore Our Platform|Open Live IoT Demo|View IoT Architecture Demo|Explore Live IoT Demo|Request a Demo|Contact Our Team|Talk to Our Team|View All Articles|Discuss Your Architecture|Home › Contact Us|Illustrative MES dashboard concept|Nexoravc · Manufacturing Platform)\b/gi;

  function cleanSnippet(rawText, section) {
    let t = String(rawText || "")
      .replace(/\s*\|\s*/g, " • ")
      .replace(/\bUse\s+Talk to Our Team\s+for\s+project\s+enquiries\.?/gi, "")
      .replace(UI_NOISE_RE, " ")
      .replace(/^(Let's Start|Capabilities|Connected Operations|Services|Internal Services|Blogs|Unified Platform|Modular & Scalable|Industrial Integration|Explore Solutions|Our Approach|Core Capabilities|Shop-floor Visibility|Connected Manufacturing|Designed for Different Production Models|Supported Protocols & Integration|Secure OT-to-IT connectivity built for real factories\.?|Let's build something better)\s+/i, "")
      .replace(/\s+/g, " ")
      .trim();

    if (section) {
      const escSec = String(section).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const stripped = t.replace(new RegExp("^" + escSec + "\\s*[.:—-]?\\s*", "i"), "").trim();
      // Keep the section name when stripping it would leave a dangling fragment like "module provides..."
      if (stripped && !/^(module|page|section|system|team|is|are|provides|offers|features)\b/i.test(stripped)) {
        t = stripped;
      }
    }

    t = t.replace(/^(Engineering|Field & Talent|Add)\s+(?=[A-Z])/i, "").trim();
    return t;
  }

  function trimToBudget(text, maxChars) {
    const clean = String(text || "").replace(/\s+/g, " ").trim();
    if (clean.length <= maxChars) return clean;

    const slice = clean.slice(0, maxChars);
    const sentEnd = Math.max(slice.lastIndexOf(". "), slice.lastIndexOf("! "), slice.lastIndexOf("? "));
    if (sentEnd >= Math.floor(maxChars * 0.5)) {
      return slice.slice(0, sentEnd + 1).trim();
    }
    const wordEnd = slice.lastIndexOf(" ");
    const base = (wordEnd > 40 ? slice.slice(0, wordEnd) : slice).replace(/[,;:\s—–•·-]+$/, "");
    return base + "…";
  }

  // Turn dense single-paragraph chunks into crisp, readable structured lines
  function structureChunk(section, rawText, isStructuredChunk) {
    const body = cleanSnippet(rawText, section);
    const lines = [];

    // Split out labeled sub-fields when present (Education, Focus, Core expertise, Key capabilities, Topics include)
    const labelSplit = body.split(/\s+(?=(?:Education|Focus|Core expertise|Key capabilities|Topics include):)/i);
    if (labelSplit.length > 1) {
      lines.push(trimToBudget(labelSplit[0], 140));
      for (let i = 1; i < labelSplit.length; i++) {
        const part = labelSplit[i].trim();
        if (!part) continue;
        if (/^Topics include:/i.test(part)) {
          lines.push("• " + trimToBudget(part, 280));
        } else {
          lines.push("• " + trimToBudget(part, 260));
        }
      }
      return lines.join("\n");
    }

    const maxLen = isStructuredChunk ? 360 : 260;
    const trimmed = trimToBudget(body, maxLen);
    return section && !trimmed.toLowerCase().startsWith(section.toLowerCase().slice(0, 14))
      ? section + "\n" + trimmed
      : trimmed;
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
        text: "I can only answer questions about NexoraVC's public website information — I don't have access to HRMS or internal employee details.\n\nFeel free to ask me about our MES platform, MOM, QMS, WMS, industrial connectivity, Demo IoT Projects, leadership, certifications, training programs, blogs, careers, or contact details!",
        sources: [],
      };
    }

    if (GREETING_RE.test(clean)) {
      return {
        text: "Hi! How can I help you today? You can ask me about:\n• Platform modules (MES, MOM, QMS, WMS, Equipment)\n• Demo IoT Projects (including Digitize WI)\n• Leadership & Startup India / MSME Certifications\n• 11 Training Programs, Blogs, Careers & Contact",
        sources: [],
      };
    }

    if (THANKS_RE.test(clean)) {
      return {
        text: "Happy to help! Let me know if you have any other questions about NexoraVC's platform, services, or training programs.",
        sources: [],
      };
    }

    // Concise structured answers for the most common broad questions
    if (/^(what\s+is|tell\s+me\s+about|about|who\s+is)\s+nexoravc\b/i.test(clean)) {
      return {
        text:
          "NexoraVC Private Limited bridges industrial engineering, digital software, and technical talent:\n" +
          "• Open Platforms — MES, MOM, QMS, WMS & Equipment Management\n" +
          "• Automation & IoT — PLC, OPC UA, SECS/GEM & 17 Demo IoT modules\n" +
          "• Software & Talent — Enterprise apps, staffing & 11 training programs",
        sources: [
          { label: "About Us", href: "about-us.html#our-story" },
          { label: "Platform Overview", href: "index.html#platform" },
        ],
      };
    }

    if (/\b(contact|reach|email|mail|phone|number|call|address|office|location|whatsapp)\b/i.test(clean) && !/\b(career|job|cv|resume|apply|review)\b/i.test(clean)) {
      return {
        text:
          "Contact NexoraVC Private Limited:\n" +
          "• Phone / WhatsApp: +91 89201 19581\n" +
          "• Email: nexoravc@gmail.com\n" +
          "• Website: www.nexoravc.com\n" +
          "• LinkedIn: nexoravc\n" +
          "• Office: 6th Floor, Tower B, Bhutani Alphathum, Sector 90, Noida, UP – 201305",
        sources: [{ label: "Contact Us", href: "nexoravc-enquiry-page.html" }],
      };
    }

    if (/^what\s+is\s+(an\s+|a\s+)?mes\??$/i.test(clean) || /^tell\s+me\s+about\s+mes\??$/i.test(clean)) {
      return {
        text:
          "NexoraVC MES (Manufacturing Execution System) connects shop-floor execution in real time:\n" +
          "• Work Orders — release, dispatch & live WIP tracking\n" +
          "• Routing & Traceability — operation control & serial genealogy\n" +
          "• Integration — links ERP, QMS, WMS & PLC/OPC UA machines",
        sources: [{ label: "Manufacturing Execution System", href: "mes-product.html" }],
      };
    }

    if (/\b(protocol|protocols)\b/i.test(clean) && /\b(support|supported|use|used|which|what|list|all|offer)\b/i.test(clean)) {
      return {
        text:
          "NexoraVC supports open industrial connectivity standards:\n" +
          "• OPC UA — structured cross-vendor data exchange\n" +
          "• PLC Connectivity — Siemens, Mitsubishi, Rockwell, Delta & Omron\n" +
          "• SECS/GEM & HSMS / SECS-II — solar & semiconductor equipment\n" +
          "• MQTT, Modbus & ERP / REST APIs — OT-to-IT integration",
        sources: [
          { label: "Industrial Connectivity", href: "connectivity.html" },
          { label: "Connected Equipment", href: "connected-equipment.html" },
        ],
      };
    }

    if (/\bengineering\b/i.test(clean) && /\b(service|services|support|offer|what)\b/i.test(clean)) {
      return {
        text:
          "Engineering & Technical Support Services:\n" +
          "• Industrial Automation — PLC/SCADA engineering, automation service, electrical/control & commissioning engineers\n" +
          "• Field & Talent Support — technical manpower deployment, project-based engineering & technical recruitment",
        sources: [{ label: "Engineering & Technical Support", href: "index.html#engineering-services" }],
      };
    }

    if (/\b(founders?|co-?founders?|leadership|leaders?)\b/i.test(clean) && !/\b(vaibhav|anamullah|vivek|ansari)\b/i.test(clean)) {
      return {
        text:
          "NexoraVC Leadership Team:\n" +
          "• Vaibhav Singh — Co-Founder (MBA Finance, IIT Patna)\n" +
          "• Anamullah Ansari — Founding Member (M.Tech – Robotics, IIT Gandhinagar)\n" +
          "• Vivek Singh — Business Advisor (B.Tech EEE, Ex Bosch Global Software Technology)",
        sources: [{ label: "About Us — Leadership", href: "about-us.html#our-leadership" }],
      };
    }

    if (/\b(blog|blogs|article|articles)\b/i.test(clean) && /\b(what|which|list|all|latest|have|show|read|offer)\b/i.test(clean)) {
      return {
        text:
          "Recent articles on NexoraVC Blogs:\n" +
          "• Building a Connected Shop Floor with OPC UA & PLC\n" +
          "• Choosing a Modular MES Architecture\n" +
          "• Bringing Practical Industrial AI to Production",
        sources: [{ label: "Blogs", href: "blogs.html" }],
      };
    }

    if (/\b(iot\s+demo|demo\s+iot|iot\s+projects?|iot\s+modules?)\b/i.test(clean) && !/\b(wi|work\s+instruction|sop)\b/i.test(clean)) {
      return {
        text:
          "Demo IoT Projects includes 17 live interactive modules:\n" +
          "• Shop Floor, ANDON, Real-Time Monitoring & Analysis Report\n" +
          "• Injection Molding, CNC, Press Shop & Assembly Line\n" +
          "• Quality, Energy, Predictive Maintenance & Plant Utility\n" +
          "• Planning, Warehouse, Mold & Die, IoT Architecture & Digitize WI",
        sources: [{ label: "Demo IoT Projects", href: "iot-platform.html" }],
      };
    }

    if (
      /\btraining\b/i.test(clean) &&
      /\b(program|programs|track|tracks|offer|available|list|all|what|courses?)\b/i.test(clean) &&
      !/\b(excel|vba|macro|power\s*bi|powerbi|dax|gen\s*ai|genai|agentic|rag|website|web|html|css|robotics|mcb|solar|semiconductor|automotive)\b/i.test(clean)
    ) {
      return {
        text:
          "NexoraVC offers 11 hands-on training programs:\n" +
          "• Industrial Automation Training\n" +
          "• Digital Transformation\n" +
          "• Manufacturing & Automotive\n" +
          "• Solar & Semiconductor Manufacturing\n" +
          "• MCB Manufacturing\n" +
          "• Robotics & Automation\n" +
          "• Gen AI & Agentic AI\n" +
          "• Manufacturing Engineering\n" +
          "• Website Development\n" +
          "• Advanced MS Excel & VBA Macro\n" +
          "• Power BI & Data Visualization",
        sources: [{ label: "Training & Development", href: "training.html#programs" }],
      };
    }

    const hits = retrieve(clean, 3);
    if (hits.length === 0 || hits[0].score < 1.35) {
      return {
        text: "I couldn't find that information on the NexoraVC website. Try asking about:\n• MES, MOM, QMS, WMS, Equipment or Demo IoT Projects (incl. Digitize WI)\n• Leadership (Vaibhav, Anamullah, Vivek) & Certifications (Startup India, MSME)\n• 11 Training Programs (Automation, Robotics, Gen AI, Excel VBA, Power BI)\n• Blogs, Careers & CV upload, Reviews, or Contact & Office Address",
        sources: [],
      };
    }

    const topScore = hits[0].score;
    const isStructuredChunk = (chunk) =>
      /Contact Details|Certifications|Leadership —|Digitize WI|Careers & Online CV|Program \d+/i.test(chunk.section);

    let relevant = [hits[0]];
    if (
      hits.length > 1 &&
      hits[1].score >= topScore * 0.78 &&
      !isStructuredChunk(hits[0].chunk)
    ) {
      const firstBody = cleanSnippet(hits[0].chunk.text, hits[0].chunk.section);
      const secondBody = cleanSnippet(hits[1].chunk.text, hits[1].chunk.section);
      if (firstBody.length < 180 && secondBody.slice(0, 50).toLowerCase() !== firstBody.slice(0, 50).toLowerCase()) {
        relevant.push(hits[1]);
      }
    }

    let formattedText;
    if (relevant.length === 1) {
      formattedText = structureChunk(
        relevant[0].chunk.section,
        relevant[0].chunk.text,
        isStructuredChunk(relevant[0].chunk)
      );
    } else {
      formattedText = relevant
        .map((h) => {
          const body = cleanSnippet(h.chunk.text, h.chunk.section);
          return `• ${h.chunk.section}: ${trimToBudget(body, 210)}`;
        })
        .join("\n");
    }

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
      text: formattedText,
      sources: Array.from(sourceMap.values()).slice(0, 2),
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
    "What is NexoraVC?",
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
      `<div><strong>Hi! How can I help you?</strong></div><div>Ask me anything about NexoraVC's platform, Demo IoT Projects, leadership & certifications, 11 training programs, blogs, careers, or contact details.</div>`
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
