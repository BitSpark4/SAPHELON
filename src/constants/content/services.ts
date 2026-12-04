/**
 * Services Registry, Hub Content, and Individual Service Page Content.
 * Source: SAPHELON-Content-Master.md Sections 0.4, 3, 4, 5, 6, 7, 8
 * and Phase 1 Scope-Locked Upgrades.
 * Strictly deliverable capabilities, British/Indian English spelling,
 * explicit CSV validation boundaries, and 3-column key solutions.
 */

import { ROUTES } from '../routes';
import type {
  ServiceRegistryItem,
  ServiceDetailContent,
} from '../../types';

export const SERVICES_REGISTRY: ServiceRegistryItem[] = [
  {
    id: '01',
    name: 'Industrial Automation',
    slug: 'industrial-automation',
    href: ROUTES.industrialAutomation,
    category: 'core',
    imageUrl: '/images/service-industrial-automation.jpg',
    cardText:
      'Control system engineering, integration and commissioning support for industrial environments.',
    keyAreas: [
      'PLC, SCADA and HMI engineering',
      'Batch & skid automation (CIP/SIP, ISA-88)',
      'Legacy migration & FAT/SAT commissioning',
    ],
  },
  {
    id: '02',
    name: 'IIoT & Industry 4.0',
    slug: 'iiot-industry-4-0',
    href: ROUTES.iiotIndustry40,
    category: 'core',
    imageUrl: '/images/service-iiot-industry40.jpg',
    cardText:
      'Industrial Internet of Things (IIoT) connectivity, real-time dashboards and smart-manufacturing foundations that make plant data useful.',
    keyAreas: [
      'Edge gateways & non-invasive sensor integration',
      'Real-time OEE dashboards & e-Logbooks',
      'Digital weighing scales & MES/ERP bridges',
    ],
  },
  {
    id: '03',
    name: 'Artificial Intelligence',
    slug: 'artificial-intelligence',
    href: ROUTES.artificialIntelligence,
    category: 'core',
    imageUrl: '/images/service-artificial-intelligence.jpg',
    cardText:
      'Practical AI for equipment data, documents and workflows, chosen by use case, not by trend.',
    keyAreas: [
      'Industrial use-case discovery & feasibility',
      'Equipment anomaly analytics & vision concepts',
      'Technical document extraction & RAG search',
    ],
  },
  {
    id: '04',
    name: 'Software Solutions',
    slug: 'software-solutions',
    href: ROUTES.softwareSolutions,
    category: 'core',
    imageUrl: '/images/service-software-solutions.jpg',
    cardText:
      'Custom web applications, dashboards and workflow tools built around how your teams really work.',
    keyAreas: [
      'Custom web applications & internal tools',
      'Operational reporting & shift dashboards',
      'Digital checklists & OT/IT API integrations',
    ],
  },
  {
    id: '05',
    name: 'Control Panel Design',
    slug: 'control-panel-design',
    href: ROUTES.controlPanelDesign,
    category: 'supporting',
    imageUrl: '/images/service-industrial-automation.jpg',
    cardText:
      'Electrical schematics, GA layouts, I/O schedules, BOM specifications, and wiring documentation engineered before build.',
    keyAreas: [
      'Electrical schematics & Single Line Diagrams (SLD)',
      'Panel GA layouts & terminal schedule documentation',
      'BOM component selection & partner-build support',
    ],
  },
  {
    id: '06',
    name: 'Application Modernisation',
    slug: 'application-modernisation',
    href: ROUTES.applicationModernisation,
    category: 'supporting',
    imageUrl: '/images/service-software-solutions.jpg',
    cardText:
      'Refactoring legacy desktop tools, databases, and spreadsheets into secure, maintainable web applications in phased cutovers.',
    keyAreas: [
      'Legacy software audits & business logic extraction',
      'Modern web interfaces (React) & REST/WebSocket APIs',
      'Database migration & CSV validation-ready cutover',
    ],
  },
  {
    id: '07',
    name: 'Technical Support & Validation',
    slug: 'technical-support-validation',
    href: ROUTES.technicalSupportValidation,
    category: 'supporting',
    imageUrl: '/images/service-industrial-automation.jpg',
    cardText:
      'Ongoing technical support, preventive health checks, and structured testing protocols (FAT/SAT) to ensure systems perform as specified.',
    keyAreas: [
      'Part 1 Support: Remote/on-site troubleshooting & health checks',
      'Part 2 Validate: Test planning, FAT & SAT execution support',
      'Deviation tracking & objective verification handover dossiers',
    ],
  },
  {
    id: '08',
    name: 'Pharmaceutical & CSV Solutions',
    slug: 'pharmaceutical-csv',
    href: ROUTES.pharmaceuticalCsv,
    category: 'specialised',
    isSpecialised: true,
    imageUrl: '/images/service-pharmaceutical-csv.jpg',
    cardText:
      'Structured Computer System Validation (CSV) support for computerised systems in pharmaceutical and regulated environments.',
    keyAreas: [
      'GAMP 5 V-Model lifecycle support (URS/FS/RTM)',
      'Qualification execution support (IQ/OQ/PQ)',
      '21 CFR Part 11 audit trails & cleanroom BMS/EMS',
    ],
  },
];

export const SERVICES_HUB_CONTENT = {
  hero: {
    eyebrow: 'OUR SERVICES',
    title: 'Integrated Engineering and ',
    titleAccent: 'Digital Solutions',
    subtitle:
      'From the plant floor to executive dashboards, our services address technical challenges across industrial operations and business workflows. Four core pillars are reinforced by three targeted supporting services and our specialised pharmaceutical computer system validation practice.',
  },
  whereToStart: {
    heading: 'Not Sure Where to Start?',
    subtitle: 'Find the right service entry point based on your immediate operational challenge:',
    scenarios: [
      {
        trigger: 'Your equipment needs better control or integration',
        serviceName: 'Industrial Automation',
        href: ROUTES.industrialAutomation,
      },
      {
        trigger: 'You want to see what your machines and plant are doing',
        serviceName: 'IIoT & Industry 4.0',
        href: ROUTES.iiotIndustry40,
      },
      {
        trigger: 'You have data or documents that people spend too long searching',
        serviceName: 'Artificial Intelligence',
        href: ROUTES.artificialIntelligence,
      },
      {
        trigger: 'You need a tool built around your own workflow',
        serviceName: 'Software Solutions',
        href: ROUTES.softwareSolutions,
      },
      {
        trigger: 'You need clean electrical schematics or panel engineering',
        serviceName: 'Control Panel Design',
        href: ROUTES.controlPanelDesign,
      },
      {
        trigger: 'Your existing software is slow, outdated, or hard to maintain',
        serviceName: 'Application Modernisation',
        href: ROUTES.applicationModernisation,
      },
      {
        trigger: 'You need hands-on technical support, testing, or acceptance verification',
        serviceName: 'Technical Support & Validation',
        href: ROUTES.technicalSupportValidation,
      },
      {
        trigger: 'You operate in a regulated pharmaceutical or life sciences environment',
        serviceName: 'Pharmaceutical & CSV',
        href: ROUTES.pharmaceuticalCsv,
      },
    ],
    note: 'Still unsure? Tell us what you are trying to achieve and we will point you in the right direction.',
  },
  engagement: {
    heading: 'How We Can Work Together',
    subtitle: 'Engagements are structured around clarity, control, and mutual commitment:',
    models: [
      {
        title: 'Assessment or consultation',
        description: 'Review of requirements, feasibility, existing architecture, and solution options.',
      },
      {
        title: 'Project-based engagement',
        description: 'Defined scope, milestones, deliverables, and acceptance criteria agreed up front.',
      },
      {
        title: 'Pilot, then scale',
        description: 'A focused, measurable pilot on a single line or process before scaling.',
      },
      {
        title: 'Ongoing support',
        description: 'Tailored support and maintenance arrangements to ensure continued reliability.',
      },
    ],
  },
  cta: {
    heading: 'Tell Us What You Need.',
    subtitle: 'Share your technical challenge with our engineering team.',
    buttonText: 'Discuss Your Project',
    buttonHref: ROUTES.contact,
  },
};

export const AUTOMATION_SERVICE_PAGE: ServiceDetailContent = {
  slug: 'industrial-automation',
  serviceNumber: '01',
  eyebrow: 'SERVICE 01',
  title: 'Industrial ',
  titleAccent: 'Automation',
  promise: 'Improve Control. Strengthen Operations.',
  intro:
    'Industrial automation helps businesses run processes more consistently, control equipment reliably and support efficient operations. SAPHELON works with you to understand your automation requirements and define the right engineering solution.',
  overview: {
    title: 'Precision Control from Field Devices to Supervisory Systems',
    subtitle: 'Robust control architectures engineered for reliability, safety, and operational longevity.',
    narrative: [
      'Modern manufacturing operations require control systems that execute repeatable cycles, respond safely to anomalies, and provide operators with instant visual feedback. At SAPHELON, we engineer control systems from the ground up—translating mechanical and chemical process requirements into structured PLC logic, dynamic SCADA visualisations, and organised electrical panel designs.',
      'Whether implementing automation on a newly designed skid, retrofitting an obsolete control platform, or preparing comprehensive FAT/SAT acceptance protocols, our engineering approach emphasises modularity, complete documentation, and seamless site commissioning.',
    ],
    diagramType: 'automation',
    highlights: [
      { label: 'PLC / SCADA', value: 'Multi-Vendor' },
      { label: 'Batch Standard', value: 'ISA-88' },
      { label: 'Commissioning', value: 'FAT / SAT' },
      { label: 'Engineering Hub', value: 'Pune, India' },
    ],
  },
  keySolutions: [
    {
      title: 'PLC, SCADA & HMI Engineering',
      visualType: 'plc',
      bullets: [
        'Structured programming (Ladder Logic, Function Block, Structured Text) across major industrial controller platforms',
        'Intuitive Human-Machine Interface (HMI) and Supervisory Control and Data Acquisition (SCADA) graphics with dynamic mimics',
        'Standardised faceplates, PID loop tuning, and intelligent alarm shelving to prevent operator fatigue',
        'Comprehensive I/O schedules, memory maps, and device networking architecture diagrams',
      ],
    },
    {
      title: 'Batch & Skid Automation (CIP/SIP & ISA-88)',
      visualType: 'batch',
      bullets: [
        'Modular recipe management, phase logic, and unit coordination structured according to ISA-88 standards',
        'Automated Clean-in-Place (CIP) and Steam-in-Place (SIP) cycle execution with temperature and conductivity verification',
        'Interlocked valve manifold control, dosing pumps, and tank level protections preventing cross-contamination',
        'Recipe setpoint validation and batch event logging for consistent multi-product processing',
      ],
    },
    {
      title: 'Legacy PLC & SCADA Migration',
      visualType: 'migration',
      bullets: [
        'Structured modernisation and replacement of obsolete PLCs, operator panels, and legacy SCADA systems',
        'Reverse engineering and translation of legacy control code into modern, maintainable architectures',
        'Phased cutover planning and drop-in swing-arm retrofits designed to avoid unplanned production downtime',
        'Pre-commissioning parallel testing and sequence verification against existing equipment',
      ],
    },
    {
      title: 'Control Panel Schematics & Partner Integration',
      visualType: 'panel',
      bullets: [
        'Electrical control schematics, Single Line Diagrams (SLD), and General Arrangement (GA) drawings',
        'Detailed bills of materials (BOM), terminal mapping, and safety circuit / emergency stop loop design',
        'Engineering supervision and wiring inspection for partner-built control panels and enclosures',
        'Segregation of high-voltage AC power and sensitive 24V DC instrumentation signals',
      ],
    },
    {
      title: 'FAT / SAT & Commissioning Support',
      visualType: 'testing',
      bullets: [
        'Structured Factory Acceptance Testing (FAT) with simulated I/O signals, fault injection, and interlock checks',
        'Site Acceptance Testing (SAT) verifying field device terminations, sensor ranges, and safety cutouts',
        'Cold loop checking, dry cycle runs, and hot process commissioning alongside your operational staff',
        'Detailed discrepancy logs, punch-list remediation, and signed commissioning handover records',
      ],
    },
    {
      title: 'Fieldbus & Device Communication',
      visualType: 'scada',
      bullets: [
        'Industrial Ethernet (Profinet, EtherNet/IP, Modbus TCP) network topology design and deployment',
        'Serial and fieldbus networking (RS-485, Modbus RTU, Profibus-DP) connecting drives and smart instruments',
        'Variable Frequency Drive (VFD) and servo motion controller parameterisation and speed coordination',
        'Network diagnostics, managed switch configuration, and electromagnetic noise mitigation',
      ],
    },
  ],
  areasHeading: 'What We Do',
  areas: [
    {
      title: 'PLC, SCADA and HMI engineering',
      description:
        'Programming, configuration and operator screens for programmable logic controllers (PLCs), supervisory control and data acquisition (SCADA) systems, and human-machine interfaces (HMIs).',
    },
    {
      title: 'Batch & Skid Automation',
      description:
        'ISA-88 recipe execution, automated CIP/SIP skid control, and valve manifold sequencing for consistent processing.',
    },
    {
      title: 'Control system integration',
      description:
        'Bringing machines, electrical panels and field devices together into one unified, controlled system.',
    },
    {
      title: 'Equipment communication & networking',
      description:
        'Connecting controllers, variable frequency drives, instruments and third-party equipment to exchange reliable data.',
    },
    {
      title: 'FAT, SAT and commissioning support',
      description:
        'Structured factory and site acceptance testing (FAT, SAT) and start-up support with clear engineering records. For ongoing post-commissioning maintenance and verification, explore our Technical Support & Validation service.',
    },
    {
      title: 'Upgrades, migrations and optimisation',
      description:
        'Migrating obsolete PLCs, investigating intermittent faults, retrofitting controls, and improving line performance. For routine system health audits and continuous support, see Technical Support & Validation.',
    },
  ],
  deliverablesHeading: 'Typical Deliverables',
  deliverablesNote: 'Deliverables vary depending on the agreed scope of work:',
  deliverables: [
    'Functional descriptions & software design specifications',
    'Control logic source files & PLC code archives',
    'Configured HMI touchscreens and SCADA visual mimics',
    'I/O schedules & alarm configuration matrices',
    'FAT and SAT test protocols, logs, and sign-offs',
    'Commissioning notes & site handover documentation',
    'As-built electrical control panel schematics',
  ],
  outcomesHeading: 'Outcomes We Aim For',
  outcomes: [
    'More consistent and repeatable process execution',
    'Clearer control requirements and documented logic',
    'Less reliance on manual intervention where appropriate',
    'Automation architectures that are easier to service and maintain',
  ],
  faqHeading: 'Frequently Asked Questions',
  faq: [
    {
      question: 'Can you work with our existing PLC or SCADA platform?',
      answer:
        'We review your current platform and constraints first. Platform compatibility, licensing, and integration scope are evaluated and confirmed during discovery.',
    },
    {
      question: 'Do you supply hardware?',
      answer:
        'Hardware supply depends on the specific project and is agreed in the detailed scope of work. We engineer schematics and collaborate with verified integration partners for physical enclosure fabrication.',
    },
    {
      question: 'Do you support FAT and SAT?',
      answer:
        'Yes. Structured testing support, verification protocols, and testing records are core parts of our delivery approach within agreed scope.',
    },
  ],
  ctaHeading: 'Ready to Modernise Your Control Systems?',
  ctaText: 'Speak with our automation engineers about your equipment and line requirements.',
  ctaButtonText: 'Discuss an Automation Project',
};

export const IIOT_SERVICE_PAGE: ServiceDetailContent = {
  slug: 'iiot-industry-4-0',
  serviceNumber: '02',
  eyebrow: 'SERVICE 02',
  title: 'IIoT & Industry ',
  titleAccent: '4.0',
  promise: 'Connect Equipment. Make Data Useful.',
  intro:
    'Connecting equipment creates the chance to see how your plant is really performing and decide with better information. SAPHELON helps you assess how IIoT (the Industrial Internet of Things) and Industry 4.0 approaches could fit your existing operations, without starting over.',
  overview: {
    title: 'Transform Machine Signals into Actionable Operational Intelligence',
    subtitle: 'Connecting plant floor assets to edge compute, live OEE dashboards, and enterprise platforms.',
    narrative: [
      'Industrial machines generate valuable operational telemetry every second—running speeds, temperatures, pressures, cycle counts, and trip codes. However, in many facilities, this data remains locked inside individual machine cabinets or lost in end-of-shift paper tallies.',
      'SAPHELON connects your equipment through non-invasive sensors and industrial edge gateways. We structure, buffer, and stream that data into real-time Overall Equipment Effectiveness (OEE) dashboards, digital logbooks, scale integrations, and enterprise systems, giving your operations and maintenance teams instant clarity.',
    ],
    diagramType: 'iiot',
    highlights: [
      { label: 'Edge Protocol', value: 'MQTT / OPC UA' },
      { label: 'Plant Visibility', value: 'Live OEE' },
      { label: 'Data Integrity', value: 'Store & Forward' },
      { label: 'Architecture', value: 'Cloud / On-Prem' },
    ],
  },
  keySolutions: [
    {
      title: 'Edge Gateways & Sensor Integration',
      visualType: 'edge',
      bullets: [
        'Industrial edge gateway deployment supporting Modbus, OPC UA, Profinet, and serial device drivers',
        'Non-invasive sensor retrofits for vibration, thermal monitoring, motor current, and pulse counting',
        'Store-and-forward edge data caching to prevent telemetry loss during intermittent plant network outages',
        'Secure outbound-only TLS/MQTT encryption preserving plant operational technology (OT) network security',
      ],
    },
    {
      title: 'Real-Time OEE & Production Dashboards',
      visualType: 'oee',
      bullets: [
        'Automated calculation of Overall Equipment Effectiveness (OEE): Availability, Performance rate, and Quality',
        'Live shift pacing, target vs. actual counters, and dynamic line bottleneck visualisations',
        'Categorised downtime tracking distinguishing mechanical breakdowns, changeovers, and material shortages',
        'Responsive browser-based visual displays for plant floor kiosks, tablets, and engineering desktops',
      ],
    },
    {
      title: 'Electronic Logbooks (e-Logbooks)',
      visualType: 'logbook',
      bullets: [
        'Digitised shift handover logs and equipment event tracking replacing paper-based records',
        'Standardised entries for line cleaning, minor stoppages, tooling changes, and maintenance checks',
        'Role-based digital sign-offs with immutable timestamps to strengthen traceability and accountability',
        'Instant historical query filters and automated PDF shift summaries for plant leadership',
      ],
    },
    {
      title: 'Digital Weighing & Scale Integration',
      visualType: 'scale',
      bullets: [
        'Direct serial (RS-232/485) and Ethernet data capture from industrial bench scales and platform balances',
        'Automated tare, gross, and net weight recording that removes manual transcription',
        'Pre-configured tolerance checking flagging overweight or underweight batch containers instantly',
        'Seamless integration with material tracking systems and quality inspection records',
      ],
    },
    {
      title: 'MES & ERP Data Connectivity',
      visualType: 'mes',
      bullets: [
        'Bidirectional data bridges linking plant controllers with Manufacturing Execution Systems (MES) and ERPs',
        'Automated work-order dispatch, recipe setpoint downloads, and batch material consumption recording',
        'Finished goods production counts and real-time scrap rate updates synced to business planning',
        'Standardised REST APIs and database connectors avoiding restrictive vendor-specific locks',
      ],
    },
    {
      title: 'Condition Monitoring & Automated Alerts',
      visualType: 'alerts',
      bullets: [
        'Continuous telemetry monitoring for critical motors, pump bearings, chillers, and compressors',
        'Rule-based threshold alerts dispatched via SMS, email, and web notifications before catastrophic trips',
        'Historical trend logging and baseline comparison tools to identify gradual mechanical wear',
        'Custom alert escalation ladders ensuring critical process breaches receive prompt engineering action',
      ],
    },
  ],
  areasHeading: 'What We Do',
  areas: [], // Retained for backwards compatibility, driven by subSections
  subSections: [
    {
      heading: 'Part 1: Industrial IoT (Connect)',
      subheading: 'Get data out of machines and into a form people can use.',
      items: [
        {
          title: 'Sensor and gateway integration',
          description:
            'Adding or using industrial sensors and edge gateways to read equipment signals accurately.',
        },
        {
          title: 'Edge data collection',
          description:
            'Collecting machine data close to the equipment, reliably, securely, and buffered during network dropouts.',
        },
        {
          title: 'Machine connectivity assessment',
          description:
            'Reviewing what telemetry and communications your existing equipment can already provide.',
        },
        {
          title: 'Cloud or on-premise data transfer',
          description:
            'Moving operational data to the destination that matches your enterprise IT and security requirements.',
        },
        {
          title: 'Real-time dashboards',
          description:
            'Live, browser-based views of operating status, line speeds, temperatures, and production counts.',
        },
        {
          title: 'Alerts and notifications',
          description:
            'Rule-based triggers that notify maintenance and operators via SMS or email when parameters breach thresholds.',
        },
      ],
    },
    {
      heading: 'Part 2: Industry 4.0 (Use)',
      subheading: 'Turn connected data into visibility, KPIs and a clear roadmap.',
      items: [
        {
          title: 'Smart-manufacturing assessment',
          description:
            'A thorough current-state review to uncover the highest-value digital opportunities for your plant.',
        },
        {
          title: 'MES and enterprise-system integration support',
          description:
            'Linking plant-floor data with Manufacturing Execution Systems (MES) and ERP enterprise platforms.',
        },
        {
          title: 'Production visibility',
          description:
            'Clear, shared shift-by-shift views of what is happening across the entire shop floor.',
        },
        {
          title: 'OEE and performance dashboards',
          description:
            'Calculating Overall Equipment Effectiveness (OEE) by tracking availability, performance rate, and quality.',
        },
        {
          title: 'Digital workflows & e-Logbooks',
          description:
            'Replacing manual paper logs and shift handovers with digital checklists and automated time-stamps.',
        },
        {
          title: 'Analytics-ready data foundations and phased roadmap',
          description:
            'Structuring, contextualising, and storing plant data properly so future AI and analytics can succeed.',
        },
      ],
    },
  ],
  principles: [
    'Start Small. Scale with Evidence — We recommend starting with an assessment or a focused pilot on one line or one machine group. You see real results, and the next phase is planned from evidence, budget and business priorities.',
  ],
  deliverablesHeading: 'Typical Deliverables',
  deliverablesNote: 'Deliverables vary depending on the agreed scope of work:',
  deliverables: [
    'Connectivity assessment & equipment readiness matrix',
    'Signal mapping & telemetry definitions',
    'Gateway configuration & network architecture diagram',
    'Live OEE and operational dashboard views',
    'Alert rules and notification escalation matrix',
    'e-Logbook workflow configuration and user permissions',
    'Scale integration interface & data bridge documentation',
    'MES/ERP data bridge specification & test records',
    'Pilot implementation plan & phased scaling roadmap',
    'Operational handover & maintenance documentation',
  ],
  outcomesHeading: 'Outcomes We Aim For',
  outcomes: [
    'Immediate visibility into selected production operations',
    'More accessible operational information for operators and plant managers',
    'Better-informed maintenance and production scheduling decisions',
    'A scalable, secure foundation for future digital initiatives',
  ],
  faqHeading: 'Frequently Asked Questions',
  faq: [
    {
      question: 'What is Industry 4.0 in plain terms?',
      answer:
        'It means connecting machines, data, and systems so people can see and act on what is happening in operations, and then building on that foundation step by step.',
    },
    {
      question: 'Do we have to replace our machines?',
      answer:
        'Not necessarily. We assess what your existing equipment can already provide and where an edge gateway or non-invasive sensor can unlock critical data without altering certified controller logic.',
    },
    {
      question: 'Where is our data stored?',
      answer:
        'Either on-premise on your local server or in the cloud. We determine the architecture during the design phase based strictly on your IT, security, and governance requirements.',
    },
  ],
  ctaHeading: 'Ready to Connect Your Plant Floor?',
  ctaText: 'Discover how machine connectivity and real-time dashboards can improve your operations.',
  ctaButtonText: 'Explore IIoT Solutions',
};

export const AI_SERVICE_PAGE: ServiceDetailContent = {
  slug: 'artificial-intelligence',
  serviceNumber: '03',
  eyebrow: 'SERVICE 03',
  title: 'Artificial ',
  titleAccent: 'Intelligence',
  promise: 'Apply AI Where It Creates Value.',
  intro:
    'AI can help teams work with equipment data, documents and repetitive workflows. SAPHELON approaches AI through use-case discovery, feasibility assessment and solution design, so you invest only where it makes sense.',
  overview: {
    title: 'Practical, Problem-First Artificial Intelligence for Industry',
    subtitle: 'Extract value from machine telemetry, documents, and technical knowledge—without the hype.',
    narrative: [
      'In industrial operations, the most effective AI implementations solve concrete, quantifiable friction: spotting anomalous telemetry patterns before a machine trips, extracting key specifications from dense PDF certificates, or providing engineers with instant answers from technical manuals.',
      'SAPHELON approaches industrial AI pragmatically. We evaluate your data readiness, test feasibility on a tight scope, and deploy robust machine learning models and Retrieval-Augmented Generation (RAG) assistants that integrate directly into the daily software tools your teams already use.',
    ],
    diagramType: 'ai',
    highlights: [
      { label: 'Evaluation', value: 'Use-Case First' },
      { label: 'Analytics', value: 'Anomaly Detection' },
      { label: 'Knowledge', value: 'RAG Search' },
      { label: 'Deployment', value: 'Private / On-Prem' },
    ],
  },
  keySolutions: [
    {
      title: 'Industrial Use-Case Discovery & Feasibility',
      visualType: 'discovery',
      bullets: [
        'Structured technical discovery evaluating plant bottlenecks and identifying where AI offers measurable ROI',
        'Data readiness audit assessing sensor history, sampling rates, timestamp alignment, and label quality',
        'Technical feasibility report defining algorithmic requirements and compute prerequisites',
        'Tight proof-of-concept (PoC) roadmap with clearly defined operational success criteria',
      ],
    },
    {
      title: 'Equipment Anomaly & Pattern Analytics',
      visualType: 'anomaly',
      bullets: [
        'Machine learning algorithms detecting anomalous patterns across multi-variable temperature, pressure, and vibration streams',
        'Unsupervised baseline modelling highlighting equipment degradation prior to threshold alarm triggers',
        'Correlation analytics linking subtle parameter shifts to upstream process variations',
        'Actionable health scores and predictive warning indicators fed into maintenance scheduling',
      ],
    },
    {
      title: 'Vision-Based Quality Inspection Concepts',
      visualType: 'vision',
      bullets: [
        'Feasibility assessment and prototyping for image-based automated defect identification on production lines',
        'Evaluation of optical requirements, camera positioning, and illumination parameters for reliable inspection',
        'Exploration of deep-learning classification models for label alignment, packaging seals, and surface defects',
        'Design of edge-computing camera architectures capable of running low-latency inference on the line',
      ],
    },
    {
      title: 'Document Extraction & Information Processing',
      visualType: 'extraction',
      bullets: [
        'Automated extraction of structured figures, tables, and test certificates from scanned engineering PDFs and batch records',
        'Optical Character Recognition (OCR) combined with layout-aware language models to parse vendor COAs',
        'Automated validation checks comparing extracted values against expected chemical or physical specifications',
        'Direct export of clean, structured data into SQL databases, ERP systems, or reporting dashboards',
      ],
    },
    {
      title: 'RAG Knowledge Search & Technical Query',
      visualType: 'rag',
      bullets: [
        'Retrieval-Augmented Generation (RAG) architecture indexing Standard Operating Procedures (SOPs), manuals, and work instructions',
        'Natural-language search enabling technicians to query troubleshooting steps and machine parameters in seconds',
        'Verifiable responses with exact source citations and page references to prevent model hallucinations',
        'Private on-premise or sovereign cloud vector storage ensuring strict technical IP confidentiality',
      ],
    },
    {
      title: 'Operational Workflow & AI Integration',
      visualType: 'workflow',
      bullets: [
        'Embedding AI inferences and predictions seamlessly into web dashboards, mobile tools, and existing operator UIs',
        'Human-in-the-loop review interfaces allowing domain engineers to validate or adjust model recommendations',
        'Continuous model performance tracking, drift detection, and scheduled retraining procedures',
        'Lightweight REST and WebSocket API endpoints serving fast inferences to plant software systems',
      ],
    },
  ],
  principles: [
    'Start with the problem, not the model — We define what business decision needs improvement before selecting any algorithms.',
    'Check the data first — Feasibility depends on what data exists, how clean it is, and whether it represents reality.',
    'Pilot before you commit — We prove tangible value on a tight scope before recommending enterprise deployment.',
  ],
  areasHeading: 'What We Do',
  areas: [
    {
      title: 'Use-case discovery and feasibility',
      description:
        'Identify which industrial and business problems suit AI, which do not, and what data prerequisites are required.',
    },
    {
      title: 'Equipment analytics and predictive maintenance',
      description:
        'Pattern and anomaly analysis on machine and process sensor data to flag potential mechanical issues earlier.',
    },
    {
      title: 'Vision-based quality checks',
      description:
        'Image-based inspection concepts and feasibility testing for automated defect identification in production.',
    },
    {
      title: 'Document processing and information extraction',
      description:
        'Pulling structured records, test figures, and metadata from batch records, technical reports, and vendor sheets.',
    },
    {
      title: 'Knowledge search and question-answering',
      description:
        'Enabling technical teams to query standard operating procedures, manuals, and internal documentation quickly.',
    },
    {
      title: 'Workflow automation and AI integration',
      description:
        'Embedding AI capabilities directly into the software tools and dashboards your engineering teams already use.',
    },
  ],
  deliverablesHeading: 'Typical Deliverables',
  deliverablesNote: 'Deliverables vary depending on the agreed scope of work:',
  deliverables: [
    'Use-case assessment & ROI prioritisation matrix',
    'Data readiness & quality review report',
    'Proof-of-concept (PoC) scope & test parameters',
    'Trained model weights & evaluation benchmark report',
    'RAG pipeline deployment & document vector index',
    'Solution architecture & technical design document',
    'Integration and deployment plan for operational software',
  ],
  outcomesHeading: 'Outcomes We Aim For',
  outcomes: [
    'Faster access to critical operational and procedure information',
    'Reduced manual effort for document-heavy and repetitive tasks',
    'Earlier visibility of abnormal equipment behaviour and parameter drift',
    'Structured foundations for data-assisted engineering decisions',
  ],
  faqHeading: 'Frequently Asked Questions',
  faq: [
    {
      question: 'Do we need a lot of data?',
      answer:
        'It depends on the specific use case. Document processing and RAG knowledge assistants can be deployed on existing SOPs immediately, whereas predictive telemetry models require representative historical sensor logs. Our feasibility assessment checks data availability and quality upfront.',
    },
    {
      question: 'Can AI be used in regulated environments?',
      answer:
        'Yes, but it requires careful controls around data integrity, traceability, and validation boundaries. We evaluate these requirements together during discovery.',
    },
    {
      question: 'How is our data handled and protected?',
      answer:
        'Hosting, access rights, and data confidentiality are agreed during the design stage according to your enterprise security standards. Models and knowledge indices can be deployed on private local servers or designated cloud tenancies.',
    },
  ],
  ctaHeading: 'Explore Practical AI for Your Operations',
  ctaText: 'Discuss your use case with our team to evaluate feasibility and return on investment.',
  ctaButtonText: 'Explore AI Opportunities',
};

export const SOFTWARE_SERVICE_PAGE: ServiceDetailContent = {
  slug: 'software-solutions',
  serviceNumber: '04',
  eyebrow: 'SERVICE 04',
  title: 'Software ',
  titleAccent: 'Solutions',
  promise: 'Software Designed Around Real Workflows.',
  intro:
    'Every business has processes that depend on accurate information, clear coordination and accessible systems. We turn defined requirements into practical digital applications, including the dashboards and tools that connect to your automation and industrial IoT work.',
  overview: {
    title: 'Custom Operational Software Engineered for Engineers and Plant Teams',
    subtitle: 'Bespoke web applications, operational reporting dashboards, and OT/IT integration pipelines.',
    narrative: [
      'Off-the-shelf software rarely fits the unique operational rhythms, handoffs, and equipment constraints of industrial and technical organisations. Teams often compensate with fragile spreadsheets, manual message threads, and duplicated data entry.',
      'SAPHELON designs and engineers custom web applications, production dashboards, and mobile-friendly digital checklists tailored to your exact workflows. We build robust, accessible tools that connect smoothly with your plant PLCs, edge gateways, and existing business software.',
    ],
    diagramType: 'software',
    highlights: [
      { label: 'Frontend Stack', value: 'React / TypeScript' },
      { label: 'Integration', value: 'REST / WebSocket' },
      { label: 'Access Control', value: 'Granular RBAC' },
      { label: 'Deployment', value: 'Docker / Cloud' },
    ],
  },
  keySolutions: [
    {
      title: 'Custom Web Applications',
      visualType: 'web-app',
      bullets: [
        'Tailored web applications designed around your exact operational workflows rather than generic rigid templates',
        'Responsive, modern user interfaces built with React, TypeScript, and accessible UI component frameworks',
        'Role-Based Access Control (RBAC) ensuring precise permissions for operators, supervisors, and managers',
        'High-performance backend services utilising Node.js, Python, or robust relational database architectures',
      ],
    },
    {
      title: 'Operational Reporting Dashboards',
      visualType: 'dashboard',
      bullets: [
        'Clean, intuitive visualisations of operational metrics, shift throughput, energy usage, and line efficiency',
        'Automated scheduled report generation in PDF and Excel formats delivered directly to stakeholder inboxes',
        'Interactive filtering, historical trend comparisons, and line-by-line drill-downs into raw production logs',
        'Real-time WebSocket subscriptions updating browser screens with sub-second latency as telemetry arrives',
      ],
    },
    {
      title: 'Digital Shift & Quality Checklists',
      visualType: 'checklist',
      bullets: [
        'Mobile and tablet-optimised digital checklists replacing paper clipboards on the production floor',
        'Step-by-step required validation prompts with photo attachments, pass/fail thresholds, and supervisor sign-offs',
        'Instant alert triggering when recorded values violate quality tolerances or safety limits',
        'Searchable, tamper-evident historical audit records for rapid compliance and internal reviews',
      ],
    },
    {
      title: 'OT / IT API Integrations',
      visualType: 'api',
      bullets: [
        'Secure data pipelines linking industrial control networks (SCADA, PLC, historians) with enterprise IT systems',
        'Standardised RESTful and WebSocket API endpoints documented with OpenAPI / Swagger specifications',
        'Resilient message queue architectures (e.g. RabbitMQ/Kafka) ensuring zero telemetry loss during interruptions',
        'Automated webhooks synchronizing shift schedules, work orders, and inventory status across applications',
      ],
    },
    {
      title: 'Data-Driven Internal Tools',
      visualType: 'internal-tools',
      bullets: [
        'Dedicated internal web applications that eliminate fragile spreadsheets, manual copy-pasting, and version confusion',
        'Strict schema validation and automated business logic checks preventing corrupt or incomplete data entry',
        'Centralised database storage establishing a single, authoritative source of operational truth',
        'Streamlined user flows designed specifically to minimise friction for busy operational staff',
      ],
    },
    {
      title: 'Modernisation & System Refactoring',
      visualType: 'modernisation',
      bullets: [
        'Auditing, refactoring, and upgrading legacy internal web tools and software applications',
        'Database migrations from legacy desktop files (Access, legacy SQL) to modern scalable engines',
        'Containerised packaging (Docker) enabling reliable deployments across local servers or cloud environments',
        'Comprehensive technical documentation, code comments, and handover administrator runbooks',
      ],
    },
  ],
  areasHeading: 'What We Do',
  areas: [
    {
      title: 'Custom web applications',
      description:
        'Tailored applications built around your exact operational workflows, rather than rigid off-the-shelf templates.',
    },
    {
      title: 'Dashboards and reporting',
      description:
        'Clean, clear visualisations of operational metrics, shift totals, and performance indicators used daily.',
    },
    {
      title: 'Workflow and task management',
      description:
        'Digital approvals, work orders, audit-trailed checklists, logs, and maintenance request tracking.',
    },
    {
      title: 'Data-driven internal tools',
      description:
        'Robust applications that eliminate fragile spreadsheets, manual copy-pasting, and communication bottlenecks.',
    },
    {
      title: 'API and system integration',
      description:
        'Connecting plant-floor databases, edge gateways, cloud services, and third-party enterprise tools.',
    },
    {
      title: 'Modernisation and enhancement',
      description:
        'Refactoring, updating, and extending legacy internal software tools that your business depends upon. For structured end-to-end modernisation programmes, see our dedicated Application Modernisation service.',
    },
  ],
  deliverablesHeading: 'Typical Deliverables',
  deliverablesNote: 'Deliverables vary depending on the agreed scope of work:',
  deliverables: [
    'User requirements & technical specification document',
    'Responsive interface wireframes & interactive prototypes',
    'Working web application with clean, maintainable code',
    'API documentation & database schema diagrams',
    'Role-based access matrix & security guidelines',
    'Deployment documentation & administrator handover notes',
  ],
  outcomesHeading: 'Outcomes We Aim For',
  outcomes: [
    'More organised, coordinated workflows across engineering teams',
    'Instant access to operational data without spreadsheet friction',
    'Reduction in administrative data re-entry and human error',
    'Full transparency across tracked business and technical processes',
  ],
  faqHeading: 'Frequently Asked Questions',
  faq: [
    {
      question: 'Can you build on top of what we already use?',
      answer:
        'Yes. We review your existing tools, databases, and APIs, and integrate or extend them wherever technically and economically feasible.',
    },
    {
      question: 'Who owns the software and source code?',
      answer:
        'Ownership, licensing terms, and IP rights are explicitly defined and agreed in the statement of work before development begins. SAPHELON delivers documented source code upon project completion.',
    },
    {
      question: 'Will we get documentation and source handover?',
      answer:
        'Yes. Complete handover documentation, architectural diagrams, deployment scripts, and administrator runbooks are standard project deliverables.',
    },
  ],
  ctaHeading: 'Need Software Built for Your Engineers?',
  ctaText: 'Let us build a web tool or dashboard tailored to your exact process requirements.',
  ctaButtonText: 'Discuss a Software Requirement',
};

export const PANEL_DESIGN_SERVICE_PAGE: ServiceDetailContent = {
  slug: 'control-panel-design',
  serviceNumber: '05',
  eyebrow: 'SERVICE 05',
  title: 'Control Panel ',
  titleAccent: 'Design',
  promise: 'Design It Right Before It Is Built.',
  intro:
    'Control panels are the physical backbone of industrial automation. Well-engineered electrical design ensures equipment safety, simplifies troubleshooting, and eliminates costly wiring errors during fabrication and commissioning.',
  overview: {
    title: 'Clear Schematics and Rigorous Layouts Engineered for Reliability',
    subtitle:
      'Complete electrical engineering packages from I/O schedules and schematics to terminal arrangements and partner-build coordination.',
    narrative: [
      'A well-designed control panel starts with disciplined engineering before a single wire is cut. At SAPHELON, we prepare detailed electrical schematics, component specifications, general arrangement (GA) drawings, and comprehensive terminal maps.',
      'Our documentation follows standard industrial electrical drafting practices, with clean separation between high-voltage power distribution and sensitive low-voltage instrumentation signals. We support you through fabrication and testing alongside your preferred panel builder or through an agreed manufacturing partner.',
    ],
    diagramType: 'panel-design',
    highlights: [
      { label: 'Electrical CAD', value: 'Standard-Compliant' },
      { label: 'Signal Safety', value: 'AC / DC Segregation' },
      { label: 'Deliverables', value: 'Complete BOM & GA' },
      { label: 'Fabrication', value: 'Partner-Built' },
    ],
  },
  keySolutions: [
    {
      title: 'Requirement Review & Panel Specification',
      visualType: 'discovery',
      bullets: [
        'Operational voltage, short-circuit withstand, and power distribution requirements review',
        'Enclosure ingress protection (IP/NEMA) selection based on ambient plant conditions',
        'Thermal management, internal heat dissipation, and cooling fan/air conditioner sizing',
        'Emergency stop safety loop design per applicable standards and safety relay circuit definitions',
      ],
    },
    {
      title: 'Electrical Schematics & Single Line Diagrams',
      visualType: 'panel',
      bullets: [
        'Detailed multi-sheet electrical schematics for three-phase power, control, and auxiliary circuits',
        'Single Line Diagrams (SLD) depicting incoming switchgear, circuit breakers, and busbars',
        'Standardised wire numbering, line cross-references, and component tag designations',
        'Segregated power supply circuits with surge protection devices (SPD) and DC power distribution',
      ],
    },
    {
      title: 'I/O Lists & Signal Definition',
      visualType: 'plc',
      bullets: [
        'Input/output (I/O) schedules categorising digital inputs, digital outputs, and analog signals',
        'Signal conditioning specifications for RTDs, thermocouples, 4-20mA loops, and load cells',
        'Field sensor power budgeting, fuse protection, and terminal channel assignments',
        'Multi-pair cable schedules and field junction box (JB) interconnection diagrams',
      ],
    },
    {
      title: 'Panel Layout & General Arrangement (GA)',
      visualType: 'panel',
      bullets: [
        'Dimensional GA drawings showing door elevations, sub-panel mounting plates, and gland plates',
        'Ergonomic component spacing ensuring adequate clearance for cable bending and heat dissipation',
        'DIN-rail layout, wire duct routing channels, and segregated trunking paths',
        'Door cutouts and mounting details for HMIs, pushbuttons, pilot lamps, and selector switches',
      ],
    },
    {
      title: 'BOM & Component Selection Support',
      visualType: 'checklist',
      bullets: [
        'Comprehensive bill of materials (BOM) specifying manufacturer part numbers and exact ratings',
        'Vendor-neutral component selection across Siemens, Schneider, ABB, Phoenix Contact, and Rockwell',
        'Calculation of contactor ratings, motor protection circuit breakers (MPCB), and overload relays',
        'Terminal block selection with test disconnect, fuse, and grounding terminal specifications',
      ],
    },
    {
      title: 'Wiring & Terminal Documentation',
      visualType: 'api',
      bullets: [
        'Point-to-point terminal connection schedules and multi-core cable termination schedules',
        'Terminal rail layouts with end clamps, partition plates, and wire ferruling designations',
        'Earthing and shielding documentation for low-voltage signal cables and VFD motor cables',
        'External field wiring interconnection diagrams between panel terminals and skid devices',
      ],
    },
    {
      title: 'Update of Existing Drawings (As-Built Redlines)',
      visualType: 'migration',
      bullets: [
        'Site surveys and reverse engineering of unrecorded control panel modifications and additions',
        'Redline conversion of marked-up paper schematics into modern, editable CAD drawing sets',
        'Verification of actual terminal connections against outdated historical documentation',
        'Archived revision control and PDF drawing packages prepared for plant maintenance teams',
      ],
    },
    {
      title: 'Support During Build & Testing',
      visualType: 'testing',
      bullets: [
        'Engineering supervision and drawing interpretation support during panel assembly',
        'Cold-wire continuity checks and point-to-point verification before initial power-up',
        'Live voltage checks, power sequencing, and phase rotation verification',
        'Pre-dispatch punch-list inspections to confirm compliance with schematics before site delivery',
      ],
    },
  ],
  areasHeading: 'What We Do',
  areas: [
    {
      title: 'Requirement review and panel specification',
      description:
        'Evaluating functional requirements, environmental ingress (IP rating), incoming power supply, and safety standards.',
    },
    {
      title: 'Electrical schematics and SLD authoring',
      description:
        'Multi-sheet schematics covering power distribution, control loops, safety interlocks, and auxiliary circuits.',
    },
    {
      title: 'I/O lists and signal definitions',
      description:
        'Structured digital and analog signal schedules matching field instrumentation to controller module terminals.',
    },
    {
      title: 'Panel layout and General Arrangement (GA)',
      description:
        'Dimensional internal component placement, DIN rail spacing, wire duct pathways, and front-door operator cutout plans.',
    },
    {
      title: 'BOM and component selection',
      description:
        'Detailed bill of materials (BOM) with manufacturer part codes, contactor ratings, circuit protection, and terminals.',
    },
    {
      title: 'Wiring and terminal documentation',
      description:
        'Clear point-to-point wiring schedules, ferruling numbering rules, and field interconnection drawings.',
    },
    {
      title: 'As-built drawing updates',
      description:
        'Surveying existing physical control panels and updating outdated schematics to match actual plant conditions.',
    },
    {
      title: 'Fabrication and testing support',
      description:
        'Collaborating with panel fabrication workshops to verify build fidelity, wiring continuity, and pre-commissioning checks.',
    },
  ],
  deliverablesHeading: 'Typical Deliverables',
  deliverablesNote: 'Deliverables vary depending on the agreed scope of work:',
  deliverables: [
    'Complete electrical schematic drawing package (CAD and PDF)',
    'Single Line Diagrams (SLD) & power distribution schematics',
    'General Arrangement (GA) drawings & dimensional door cutouts',
    'Categorised I/O schedules & instrument loop sheets',
    'Itemised Bill of Materials (BOM) with vendor part numbers',
    'Terminal block arrangement & field cable connection tables',
    'Panel inspection reports & pre-dispatch punch-lists',
  ],
  standardsNote:
    'SAPHELON provides electrical design, engineering documentation, and testing supervision. Physical panel fabrication, sheet-metal cutting, and enclosure assembly are carried out by an agreed panel builder or your preferred panel shop unless explicitly agreed otherwise.',
  scopeNotes: [
    'Our focus is on design accuracy, standards compliance, and clear documentation that minimises assembly errors.',
    'We work closely with the fabrication partner to inspect wiring, clarify schematic details, and ensure adherence to agreed engineering standards before equipment leaves the workshop.',
  ],
  outcomesHeading: 'Outcomes We Aim For',
  outcomes: [
    'Reduction of ambiguity and wiring errors during panel shop assembly',
    'Safe physical segregation between high-voltage power and sensitive signal circuits',
    'Standardised electrical designs that are straightforward for plant technicians to maintain',
    'Accurate as-built schematics that speed up future line modifications and troubleshooting',
  ],
  faqHeading: 'Frequently Asked Questions',
  faq: [
    {
      question: 'Do you manufacture the control panels in-house?',
      answer:
        'SAPHELON focuses strictly on electrical engineering, schematic design, BOM specification, and testing supervision. Physical fabrication, sheet-metal punching, and wiring assembly are carried out by an agreed panel builder or your preferred panel manufacturing partner.',
    },
    {
      question: 'Can you update old paper drawings for an existing panel?',
      answer:
        'Yes. We conduct site surveys, trace existing wiring connections, and convert obsolete or redlined paper drawings into clean, maintainable CAD schematics.',
    },
    {
      question: 'Which component brands do you support?',
      answer:
        'We work vendor-neutrally across major industrial switchgear and automation brands, including Siemens, Schneider Electric, ABB, Rockwell Automation, Phoenix Contact, and Weidmüller.',
    },
  ],
  ctaHeading: 'Need Precision Control Panel Engineering?',
  ctaText: 'Speak with our electrical design engineers about your panel requirements and drawings.',
  ctaButtonText: 'Discuss Panel Design',
};

export const MODERNISATION_SERVICE_PAGE: ServiceDetailContent = {
  slug: 'application-modernisation',
  serviceNumber: '06',
  eyebrow: 'SERVICE 06',
  title: 'Application ',
  titleAccent: 'Modernisation',
  promise: 'Keep What Works. Improve What Holds You Back.',
  intro:
    'Legacy operational tools and desktop applications often become fragile bottlenecks as businesses grow. SAPHELON evaluates your existing software assets, preserves established business logic, and transitions your tools into modern, secure web platforms through low-risk, phased delivery.',
  overview: {
    title: 'Revitalise Critical Legacy Systems Without Disrupting Operations',
    subtitle:
      'Migrate fragile spreadsheets, desktop databases, and outdated internal tools to robust, scalable web platforms.',
    narrative: [
      'Many operations rely on software developed years ago—desktop databases, Excel workbooks with complex macros, or unsupported client-server applications. While these systems carry indispensable business logic, they suffer from version conflicts, poor security, lack of remote access, and difficult maintenance.',
      'Our application modernisation service provides a disciplined path forward. We audit your existing code and databases, extract core operational rules, and rebuild tools using modern web architectures with responsive interfaces, robust REST APIs, and enterprise access controls—all deployed in manageable, non-disruptive phases.',
    ],
    diagramType: 'modernisation',
    highlights: [
      { label: 'Approach', value: 'Phased Cutover' },
      { label: 'Business Logic', value: 'Documented & Verified' },
      { label: 'Tech Stack', value: 'React / Web / APIs' },
      { label: 'Validation', value: 'Pharma-Ready (CSV)' },
    ],
  },
  keySolutions: [
    {
      title: 'Application Assessment & Code Audit',
      visualType: 'discovery',
      bullets: [
        'Deep audit of existing software architecture, database schemas, and codebase maintainability',
        'Identification of obsolete dependencies, security vulnerabilities, and technical debt',
        'Process mapping to separate active mission-critical workflows from redundant features',
        'Risk matrix and pragmatic modernisation roadmap with transparent cost-benefit trade-offs',
      ],
    },
    {
      title: 'Migration to Modern Web Platforms',
      visualType: 'web-app',
      bullets: [
        'Transition from legacy desktop platforms (VB6, MS Access, WinForms) to accessible web applications',
        'Modern responsive frontends built with React and TypeScript accessible across desktop and mobile browsers',
        'Cloud or on-premises server deployment options aligned with your internal IT security policies',
        'Zero client-side desktop software installation required for operators and end users',
      ],
    },
    {
      title: 'User Interface (UI) Refresh & Usability',
      visualType: 'dashboard',
      bullets: [
        'Ergonomic redesign eliminating cluttered multi-window menus and repetitive manual keystrokes',
        'High-contrast, plant-floor friendly layouts optimized for fast data entry and touch displays',
        'Contextual search, streamlined navigation, and automated input validation preventing common errors',
        'Interactive user testing and feedback loops ensuring rapid operator adoption with minimal retraining',
      ],
    },
    {
      title: 'API Enablement & System Integration',
      visualType: 'api',
      bullets: [
        'Wrapping legacy business logic in modern, documented RESTful and WebSocket APIs',
        'Bi-directional data bridges connecting modern web tools with plant PLCs, SCADA, and historians',
        'Secure webhooks synchronising production data with enterprise ERP, MES, and CRM platforms',
        'Comprehensive API documentation (OpenAPI / Swagger) facilitating future system extensions',
      ],
    },
    {
      title: 'Database & Data Migration',
      visualType: 'internal-tools',
      bullets: [
        'Migration of historical data from flat files, spreadsheets, and legacy SQL into modern relational databases',
        'Automated data cleansing, schema normalisation, and integrity validation scripts',
        'Data reconciliation and migration verification strategies with parallel validation runs against legacy records',
        'Automated scheduled database backups, point-in-time recovery, and encryption at rest',
      ],
    },
    {
      title: 'Performance, Security & Maintainability',
      visualType: 'alerts',
      bullets: [
        'Sub-second page load times and real-time data streaming replacing sluggish desktop queries',
        'Enterprise-grade authentication with Role-Based Access Control (RBAC) and single sign-on (SSO)',
        'Encrypted data transmission (TLS/HTTPS) and protection against common web vulnerabilities',
        'Clean, modular, and documented source code engineered for effortless long-term maintenance',
      ],
    },
    {
      title: 'Documentation & Knowledge Capture',
      visualType: 'rag',
      bullets: [
        'Extracting and documenting undocumented institutional business rules hidden in legacy macros',
        'Comprehensive software architecture documentation, system flowcharts, and ER diagrams',
        'Step-by-step user manuals, interactive onboarding guides, and video walkthroughs',
        'Administrator runbooks detailing backup schedules, deployment procedures, and troubleshooting',
      ],
    },
    {
      title: 'Phased Delivery & Risk-Managed Cutover',
      visualType: 'migration',
      bullets: [
        '5-step delivery methodology: Assess → Decide → Migrate in phases → Verify with users → Hand over',
        'Incremental release of high-value modules allowing teams to experience benefits early',
        'Parallel run periods where legacy and modern applications operate simultaneously for confidence',
        'Seamless coordination with our Pharmaceutical & CSV service for applications in regulated environments',
      ],
    },
  ],
  areasHeading: 'What We Do',
  areas: [
    {
      title: 'Application assessment',
      description:
        'Auditing codebase health, database schemas, active users, and technical dependencies to identify bottlenecks.',
    },
    {
      title: 'Migration to modern web platforms',
      description:
        'Rebuilding desktop tools and spreadsheets as browser-based applications using React, TypeScript, and modern backend stacks.',
    },
    {
      title: 'UI refresh and UX optimization',
      description:
        'Streamlining operator interfaces for faster data entry, clearer visual hierarchy, and multi-device usability.',
    },
    {
      title: 'API enablement and integration',
      description:
        'Exposing clean, authenticated APIs so modernised applications communicate effortlessly with other plant and enterprise systems.',
    },
    {
      title: 'Database and data migration',
      description:
        'Transferring historical records safely into structured relational databases with zero data loss.',
    },
    {
      title: 'Performance and security hardening',
      description:
        'Implementing encrypted communication, granular role-based permissions, and fast database query execution.',
    },
    {
      title: 'Documentation and knowledge capture',
      description:
        'Capturing unwritten business logic, building administrator runbooks, and providing end-user training materials.',
    },
    {
      title: 'Phased delivery and cutover',
      description:
        'Rolling out features incrementally with parallel testing to guarantee operational continuity.',
    },
  ],
  deliverablesHeading: 'Typical Deliverables',
  deliverablesNote: 'Deliverables vary depending on the agreed scope of work:',
  deliverables: [
    'Technical assessment & modernisation feasibility report',
    'Complete web application source code with clean architecture',
    'Database migration scripts & validated data cutover records',
    'Documented REST / WebSocket API specifications (OpenAPI)',
    'User journey documentation & operator reference guides',
    'Administrator runbook & automated backup procedures',
    'User acceptance testing (UAT) sign-off documentation',
  ],
  standardsNote:
    'For software systems deployed in regulated pharmaceutical or life sciences environments, our modernisation process can be coupled directly with formal Computer System Validation (CSV) under GAMP 5 principles to verify data integrity and maintain compliance.',
  scopeNotes: [
    'We adopt a phased 5-step delivery approach: Assess → Decide → Migrate in phases → Verify with users → Hand over.',
    'Where systems interact with GxP records, validation documentation (URS, FS, IQ/OQ) is coordinated via our dedicated Pharmaceutical & CSV Solutions team.',
  ],
  outcomesHeading: 'Outcomes We Aim For',
  outcomes: [
    'Reduction of desktop crashes, macro corruption, and file-locking bottlenecks',
    'Secure, authenticated multi-user access from any authorised browser or tablet',
    'Preservation of proven business logic while eliminating obsolete technology debt',
    'Scalable software foundations that support ongoing business growth and integrations',
  ],
  faqHeading: 'Frequently Asked Questions',
  faq: [
    {
      question: 'Will our day-to-day operations be interrupted during modernisation?',
      answer:
        'No. We follow a strict phased cutover methodology. The legacy system continues to run while modern modules are built and verified. Parallel runs are conducted until your team is confident in the new platform.',
    },
    {
      question: 'Can you migrate complex Excel sheets with VBA macros?',
      answer:
        'Yes. We extract the mathematical calculations, lookup tables, and workflow macros from your spreadsheets, document the underlying business rules, and implement them within robust web applications with strict input validation.',
    },
    {
      question: 'How do you handle software in regulated pharmaceutical facilities?',
      answer:
        'For regulated applications, we work hand-in-hand with our CSV practice, generating GAMP 5-aligned validation documents, user access matrices, and audit trail verifications to ensure 21 CFR Part 11 readiness.',
    },
  ],
  ctaHeading: 'Ready to Modernise Your Legacy Tools?',
  ctaText: 'Speak with our software engineers to review your existing tools and discuss a phased transition.',
  ctaButtonText: 'Discuss Application Modernisation',
};

export const TECH_SUPPORT_SERVICE_PAGE: ServiceDetailContent = {
  slug: 'technical-support-validation',
  serviceNumber: '07',
  eyebrow: 'SERVICE 07',
  title: 'Technical Support & ',
  titleAccent: 'Validation',
  promise: 'Keep Systems Running. Confirm They Work as Specified.',
  intro:
    'Reliable industrial operations require both responsive technical support to resolve equipment issues and structured validation to confirm systems function as intended. SAPHELON provides disciplined hands-on support and objective technical testing across automation and software environments.',
  overview: {
    title: 'Operational Continuity and Objective Verification Across Plant and Software',
    subtitle:
      'Split into two dedicated engineering disciplines: proactive technical support and structured functional verification.',
    narrative: [
      'Plant managers and engineering leads face two recurring challenges: keeping running systems stable when intermittent faults arise, and verifying that new or modified equipment functions strictly according to specifications before sign-off.',
      'SAPHELON provides structured engineering assistance across both domains. Part 1 covers ongoing technical support—from remote troubleshooting and preventive health checks to controlled change management. Part 2 covers rigorous technical validation—authoring detailed test cases, executing FAT and SAT protocols, and producing defensible test evidence.',
    ],
    diagramType: 'tech-support',
    highlights: [
      { label: 'Part 1: Support', value: 'Remote & On-Site' },
      { label: 'Part 2: Validate', value: 'FAT / SAT & Loop' },
      { label: 'Integrity', value: 'Traceable Evidence' },
      { label: 'Distinction', value: 'Technical vs. CSV' },
    ],
  },
  keySolutions: [
    {
      title: 'Remote & On-Site Engineering Support',
      visualType: 'alerts',
      bullets: [
        'Structured troubleshooting for unexpected PLC trips, communication dropouts, and HMI errors',
        'Rapid remote diagnostic sessions via secure plant VPN tunnels',
        'On-site engineering visits across Pune and Maharashtra industrial clusters for hardware diagnostics',
        'Clear, written incident reports documenting root causes and corrective actions taken',
      ],
    },
    {
      title: 'Preventive Health Checks & System Audits',
      visualType: 'checklist',
      bullets: [
        'Periodic inspection of control panel wiring, power supply voltages, and backup battery health',
        'Controller scan-time analysis, memory utilisation audits, and communication network traffic reviews',
        'Verification of software and database backup archives with test-restore procedures',
        'Actionable maintenance recommendations prioritising critical operational risks',
      ],
    },
    {
      title: 'Issue Tracking, Root-Cause Analysis & Fixes',
      visualType: 'discovery',
      bullets: [
        'Disciplined logging of recurring faults, process bottlenecks, and nuisance alarms',
        'Systematic root-cause analysis (5-Why, Ishikawa) distinguishing electrical, software, and mechanical triggers',
        'Definitive software logic patches and sensor calibration adjustments',
        'Post-fix monitoring to confirm permanent elimination of the reported failure mode',
      ],
    },
    {
      title: 'Controlled Changes & Engineering Updates',
      visualType: 'migration',
      bullets: [
        'Formally planned minor logic adjustments, setpoint limit expansions, and recipe additions',
        'Pre-change backup archiving and structured rollback plans for every modification',
        'Redline schematic updates reflecting minor field wiring modifications',
        'Immediate operator briefing on revised button functions or modified alarm limits',
      ],
    },
    {
      title: 'Test Planning & Test Case Authoring',
      visualType: 'testing',
      bullets: [
        'Creation of detailed test matrices derived directly from functional and design specifications',
        'Step-by-step test scripts defining prerequisites, exact operator actions, and expected criteria',
        'Boundary condition, negative testing, and fault-injection scenarios (e.g. wire break, e-stop trip)',
        'Pre-execution review and approval workflows with your engineering and quality stakeholders',
      ],
    },
    {
      title: 'FAT & SAT Execution Support',
      visualType: 'qualification',
      bullets: [
        'Factory Acceptance Testing (FAT) on simulation rigs prior to equipment dispatch',
        'Site Acceptance Testing (SAT) verifying field I/O wiring, drive rotations, and sensor loop accuracy',
        'Cold loop checks, sequence interlock verification, and full-load hot process commissioning',
        'Real-time discrepancy logging, punch-list tracking, and signed protocol witness records',
      ],
    },
    {
      title: 'Functional & Integration Testing',
      visualType: 'api',
      bullets: [
        'End-to-end testing of automated batch recipes, interlocks, and safety trip thresholds',
        'Verification of communication bridges between field PLCs, SCADA, and enterprise database systems',
        'Data throughput and latency stress-testing during peak plant production cycles',
        'Confirmation of alarm generation, audio/visual beacons, and notification escalation paths',
      ],
    },
    {
      title: 'Verification Summary & System Handover',
      visualType: 'dossier',
      bullets: [
        'Comprehensive Technical Verification Summary Report documenting all test outcomes',
        'Consolidation of executed test scripts, approved deviations, and calibration certificates',
        'Final acceptance punch-list closure and formal system handover to plant operations',
        'Complete technical file archiving for future plant reference and audit readiness',
      ],
    },
  ],
  areasHeading: 'What We Do',
  areas: [
    {
      title: 'Part 1: Remote and on-site troubleshooting',
      description:
        'Diagnosing PLC faults, communication timeouts, instrument calibration drifts, and software glitches.',
    },
    {
      title: 'Part 1: Preventive health checks',
      description:
        'Periodic audits of controller memory, communication traffic, panel power supplies, and backup validity.',
    },
    {
      title: 'Part 1: Issue tracking and root-cause analysis',
      description:
        'Systematic investigation of recurring anomalies to implement permanent software or electrical corrections.',
    },
    {
      title: 'Part 1: Controlled change management',
      description:
        'Carefully planned minor logic adjustments, setpoint modifications, and safe rollback procedures.',
    },
    {
      title: 'Part 1: Documentation and drawing maintenance',
      description:
        'Updating electrical schematics, I/O schedules, and functional specifications to reflect operational revisions.',
    },
    {
      title: 'Part 1: Operator and technician training',
      description:
        'Structured knowledge transfer on routine diagnostics, alarm responses, and system recovery procedures.',
    },
    {
      title: 'Part 2: Test planning and protocol development',
      description:
        'Authoring objective, step-by-step test cases derived from engineering design specifications.',
    },
    {
      title: 'Part 2: FAT and SAT execution support',
      description:
        'Witnessing and executing factory and site acceptance testing with rigorous discrepancy logging.',
    },
    {
      title: 'Part 2: Functional and integration verification',
      description:
        'End-to-end testing of automated sequences, safety cutoffs, and OT/IT data exchange channels.',
    },
    {
      title: 'Part 2: Test evidence and deviation management',
      description:
        'Recording raw test evidence, logging deviations, and supervising corrective action re-tests.',
    },
    {
      title: 'Part 2: Verification summary and handover',
      description:
        'Delivering structured test reports and signed acceptance packages ready for plant engineering sign-off.',
    },
  ],
  deliverablesHeading: 'Typical Deliverables',
  deliverablesNote: 'Deliverables vary depending on the agreed scope of work:',
  deliverables: [
    'System health check & audit reports with prioritised recommendations',
    'Root-cause failure analysis (RCFA) reports & logic patch notes',
    'As-built schematic redlines & updated I/O schedules',
    'Factory Acceptance Test (FAT) & Site Acceptance Test (SAT) protocols',
    'Executed test records with signed witness verification sheets',
    'Discrepancy logs & punch-list resolution sign-offs',
    'Technical Verification Summary Report & system handover binder',
  ],
  standardsNote:
    'Testing and Validation: What Is the Difference? In technical support and acceptance testing, validation confirms that a technical system operates according to engineering specifications and functional descriptions. In contrast, formal Computer System Validation (CSV) in regulated industries (such as pharmaceuticals) produces legally defensible qualification evidence aligned with GAMP 5 and 21 CFR Part 11 requirements. SAPHELON provides technical testing across all industrial sectors, and delivers formal CSV documentation specifically through our dedicated Pharmaceutical & CSV Solutions practice.',
  scopeNotes: [
    'Technical support is delivered on an agreed project, call-off, or scheduled maintenance basis with clear response frameworks.',
    'SAPHELON provides technical testing support and objective verification; formal system release and operational authorization remain the responsibility of the client engineering lead or facility manager.',
  ],
  outcomesHeading: 'Outcomes We Aim For',
  outcomes: [
    'Minimised unplanned plant downtime through disciplined technical troubleshooting',
    'Verified operational reliability before newly integrated equipment enters production',
    'Traceable, auditable testing evidence proving conformance to engineering specifications',
    'Confident, well-trained plant operators and maintenance technicians',
  ],
  faqHeading: 'Frequently Asked Questions',
  faq: [
    {
      question: 'How is Technical Validation different from Pharmaceutical CSV?',
      answer:
        'Technical validation verifies that an automation system or software tool works correctly according to its engineering design. Pharmaceutical Computer System Validation (CSV) is a formal regulatory process following GAMP 5 lifecycle models to produce legally mandated compliance records for audit authorities. We provide technical verification for all industries, and formal CSV through our specialised pharmaceutical practice.',
    },
    {
      question: 'Do you offer 24/7 SLA emergency contracts?',
      answer:
        'No. We provide structured technical support during agreed working windows, scheduled preventive maintenance visits, and planned project-based testing support. We do not make unverified 24/7 emergency response claims.',
    },
    {
      question: 'Can you support FAT at our equipment vendor’s facility?',
      answer:
      'Yes. We can support pre-shipment FAT at OEM machine builder or fabrication shop facilities by agreement, to execute protocols, verify I/O wiring, test interlocks, and ensure equipment is ready for site delivery.',
    },
  ],
  ctaHeading: 'Need Structured Support or Acceptance Testing?',
  ctaText: 'Speak with our engineering team about preventive health checks or upcoming FAT/SAT testing.',
  ctaButtonText: 'Discuss Support & Testing',
};

export const CSV_SERVICE_PAGE: ServiceDetailContent = {
  slug: 'pharmaceutical-csv',
  serviceNumber: '08',
  eyebrow: 'SPECIALISED SERVICE 08',
  title: 'Pharmaceutical & ',
  titleAccent: 'CSV Solutions',
  promise: 'Structured Validation Support for Computerised Systems.',
  intro:
    'Computer System Validation (CSV) helps demonstrate that a computerised system is suitable for its intended use and meets applicable requirements. SAPHELON offers this support for pharmaceutical and other regulated environments.',
  overview: {
    title: 'Disciplined Computer System Validation Across the Entire GAMP 5 Lifecycle',
    subtitle: 'Bridging engineering rigor and regulatory compliance for pharmaceutical computerised systems.',
    narrative: [
      'In pharmaceutical and life-sciences manufacturing, computerised systems controlling autoclaves, formulation vessels, packaging lines, and cleanroom monitoring must withstand rigorous regulatory scrutiny. Validation is not merely paperwork—it is the documented evidence that a system operates reliably, safely, and with uncompromised data integrity.',
      'SAPHELON provides specialised CSV engineering support throughout the GAMP 5 V-Model lifecycle. We author specifications, execute qualification protocols (IQ, OQ, PQ), review 21 CFR Part 11 audit trails, and qualify environmental monitoring systems—maintaining the strict professional boundary that SAPHELON provides technical and validation support while regulatory compliance release remains the authority of your Quality Assurance unit.',
    ],
    diagramType: 'csv',
    highlights: [
      { label: 'Lifecycle', value: 'GAMP 5 V-Model' },
      { label: 'Data Integrity', value: '21 CFR Part 11' },
      { label: 'Qualification', value: 'IQ / OQ / PQ' },
      { label: 'Role Boundary', value: 'Support Partner' },
    ],
  },
  keySolutions: [
    {
      title: 'GAMP 5 V-Model Lifecycle Support',
      visualType: 'gamp-v',
      bullets: [
        'Validation Master Plan (VMP) drafting and deliverables matrix aligned with GAMP 5 risk categories',
        'Authoring User Requirements Specifications (URS) and Functional & Design Specifications (FS/DS)',
        'Requirements Traceability Matrix (RTM) establishing bidirectional traceability between user needs and test cases',
        'System risk assessments (FMEA / GAMP risk analysis) establishing defensible testing scopes',
      ],
    },
    {
      title: 'Qualification Protocol Execution (IQ / OQ / PQ)',
      visualType: 'qualification',
      bullets: [
        'Authoring Installation Qualification (IQ), Operational Qualification (OQ), and Performance Qualification (PQ) scripts',
        'Supervised execution support capturing good documentation practices (GDP) compliant test evidence',
        'Structured deviation tracking, root-cause analysis, and CAPA resolution records during protocol runs',
        'Alignment with client internal Quality Management System (QMS) standard operating procedures',
      ],
    },
    {
      title: '21 CFR Part 11 Audit Trail & Access Reviews',
      visualType: 'cfr11',
      bullets: [
        'Detailed evaluation of electronic records, electronic signatures, and audit trail functionality across PLCs and SCADA',
        'Assessment of role-based user access controls, password aging, and unique operator identification safeguards',
        'Verification of system time-stamping integrity, backup recovery, and immutable event logging mechanisms',
        'Actionable gap analysis and technical remediation advice for legacy systems lacking native Part 11 features',
      ],
    },
    {
      title: 'Cleanroom BMS / EMS Monitoring Qualification',
      visualType: 'bms-ems',
      bullets: [
        'Qualification support for cleanroom Building Management Systems (BMS) and Environmental Monitoring Systems (EMS)',
        'Verification of sensor loops monitoring differential pressure, temperature, relative humidity, and air velocity',
        'Critical alarm limit testing, fail-safe cutovers, and notification escalation verification',
        'Data historian integrity verification ensuring cleanroom environmental trends remain audit-ready',
      ],
    },
    {
      title: 'CSV Gap Assessment & Remediation',
      visualType: 'gap-audit',
      bullets: [
        'Comprehensive audit of existing manufacturing and laboratory computerised systems against current standards',
        'Risk-prioritised matrix highlighting data integrity, procedural, and technological vulnerabilities',
        'Concrete remediation action plans with structured work packages and realistic timeline projections',
        'Periodic review protocols ensuring previously qualified systems maintain their validated operating state',
      ],
    },
    {
      title: 'Validation Summary & Handover Dossiers',
      visualType: 'dossier',
      bullets: [
        'Compilation of comprehensive Validation Summary Reports (VSR) synthesizing test outcomes and residual risks',
        'Complete validation handover dossier organising executed protocols, raw test records, and deviation closures',
        'Preparation of audit-ready documentation binders ready for review by internal Quality Assurance units',
        'Explicit adherence to the boundary that SAPHELON supports validation; formal release rests with your Quality Unit',
      ],
    },
  ],
  areasHeading: 'What We Do',
  areas: [
    {
      title: 'Validation planning and lifecycle support',
      description:
        'Developing a validation master plan (VMP) and deliverables matrix matched to system complexity and risk classification.',
    },
    {
      title: 'Requirements and traceability',
      description:
        'Formulating User Requirements Specifications (URS) and Functional Specifications linked to a traceability matrix.',
    },
    {
      title: 'Risk assessment',
      description:
        'Conducting risk-based analyses to determine the depth of testing and documentation required for each system feature.',
    },
    {
      title: 'Test protocols and evidence',
      description:
        'Authoring Installation, Operational, and Performance Qualification (IQ, OQ, PQ) scripts, and supervising test execution.',
    },
    {
      title: 'Gap assessment',
      description:
        'Evaluating existing legacy or newly installed computerised systems against prevailing regulatory guidelines.',
    },
    {
      title: 'Audit trail and electronic-record controls review',
      description:
        'Reviewing user access controls, audit trail configuration, and data integrity safeguards.',
    },
    {
      title: 'Acceptance testing support',
      description:
        'Supporting Factory and Site Acceptance Testing (FAT and SAT) with rigorous documentation standards.',
    },
    {
      title: 'Deviations, summary report and handover',
      description:
        'Recording deviations, root-cause analyses, the validation summary report (VSR), and final documentation packages.',
    },
  ],
  deliverablesHeading: 'Typical Deliverables',
  deliverablesNote: 'Deliverables vary depending on the agreed scope of work:',
  deliverables: [
    'Validation Plan (VP) & Deliverables Matrix',
    'User Requirement Specification (URS) & Traceability Matrix (TM)',
    'System Risk Assessment (RA) protocol & report',
    'Qualification protocols (IQ/OQ/PQ) & executed test evidence',
    'Deviation logs & CAPA resolution records',
    'Validation Summary Report (VSR)',
    'Complete validated handover dossier',
  ],
  standardsNote:
    'Our work can reference frameworks such as GAMP 5 (risk-based guidance for computerised systems in regulated industries) and 21 CFR Part 11 (US rules on electronic records and electronic signatures). These are areas we support. They do not imply certification, guaranteed compliance or regulatory approval. Applicability is decided for each client and system.',
  scopeNotes: [
    'The scope of CSV work depends on the system, its intended use, applicable regulations and guidance, and your quality management system. Responsibilities, deliverables and approval authority are agreed before work begins.',
    'SAPHELON does not claim that a system is compliant simply because validation documents have been prepared. Compliance decisions and approvals follow your own quality processes.',
  ],
  outcomesHeading: 'Outcomes We Aim For',
  outcomes: [
    'Clear, auditable documentation demonstrating fitness for intended use',
    'Traceability from user requirements through testing protocols to final evidence',
    'Consistent documentation standards matching your internal SOPs',
    'Seamless coordination between automation engineering and validation deliverables',
  ],
  faqHeading: 'Frequently Asked Questions',
  faq: [
    {
      question: 'Do you certify our systems?',
      answer:
        'No. We prepare, execute, and support validation work packages. Final approval, compliance endorsement, and release decisions remain strictly with your Quality Assurance unit.',
    },
    {
      question: 'Can you work to our SOPs and templates?',
      answer:
        'Yes. Our validation support is designed to adopt your internal quality procedures, document templates, and change control standards.',
    },
    {
      question: 'Do you also handle the automation side?',
      answer:
        'Yes. Our industrial automation and IIoT capabilities can be coordinated with validation documentation for the same system, saving time and eliminating vendor gaps.',
    },
  ],
  ctaHeading: 'Need Validation Support for Regulated Systems?',
  ctaText: 'Speak with our CSV team about your upcoming qualification package.',
  ctaButtonText: 'Discuss CSV Support',
};

export const SERVICE_PAGES_MAP: Record<string, ServiceDetailContent> = {
  'industrial-automation': AUTOMATION_SERVICE_PAGE,
  'iiot-industry-4-0': IIOT_SERVICE_PAGE,
  'artificial-intelligence': AI_SERVICE_PAGE,
  'software-solutions': SOFTWARE_SERVICE_PAGE,
  'control-panel-design': PANEL_DESIGN_SERVICE_PAGE,
  'application-modernisation': MODERNISATION_SERVICE_PAGE,
  'technical-support-validation': TECH_SUPPORT_SERVICE_PAGE,
  'pharmaceutical-csv': CSV_SERVICE_PAGE,
};
