/**
 * Industries Registry and Page Content.
 * Source: SAPHELON-Content-Master.md Section 0.5 & Section 9.
 * Expanded to 6 target sectors with alternating split blocks, bold lead-in capabilities,
 * capability pill badges, and high-resolution visuals.
 * Adheres to British/Indian English, acronym expansion, and strict deliverable claims.
 */

import { ROUTES } from '../routes';
import type { IndustrySector } from '../../types';

export const INDUSTRIES_LIST: IndustrySector[] = [
  {
    id: 'pharma',
    title: 'Pharmaceuticals & Life Sciences',
    intro:
      'Controlled automation, digital record keeping, and structured computer system validation support engineered for regulated life-sciences facilities.',
    capabilities: [
      {
        boldTitle: 'GAMP 5 V-Model Validation Support',
        description:
          'Structured authoring and execution assistance for User Requirements Specifications (URS), Functional Specifications (FS), and IQ/OQ/PQ qualification packages aligned with client quality systems.',
      },
      {
        boldTitle: '21 CFR Part 11 Electronic Records',
        description:
          'Auditing and technical review of secure electronic signatures, immutable audit trails, and strict role-based access control across computerised systems.',
      },
      {
        boldTitle: 'Cleanroom Environmental Monitoring',
        description:
          'Integration and qualification support for facility monitoring systems (FMS) tracking cleanroom differential pressure, temperature, and relative humidity.',
      },
      {
        boldTitle: 'Batch Process & CIP/SIP Automation',
        description:
          'Reliable recipe execution and cycle control for formulation, mixing, and Clean-in-Place / Steam-in-Place (CIP/SIP) automated skids.',
      },
    ],
    pills: [
      'GAMP 5 Lifecycle',
      '21 CFR Part 11',
      'Audit-Ready Records',
      'Cleanroom Monitoring',
    ],
    imageUrl: '/images/pharma-csv-facility.jpg',
    imageAlt: 'Pharmaceutical cleanroom facility with automated process vessels and qualification monitoring',
    badge: 'Regulated Cleanroom & CSV Facility',
    challenges: [
      'Demonstrating that computerised systems are fit for intended use with documented evidence',
      'Data integrity, immutable audit trails, and access control across manufacturing systems',
      'Paper-based, fragmented quality records slowing down batch release',
      'Keeping automation changes rigorously controlled and validated',
    ],
    howWeHelp: [
      'Automation and skid control system engineering',
      'Industrial IoT (IIoT) and cleanroom operational data visibility',
      'Software for defined quality and engineering workflows',
      'Computer System Validation (CSV) support and qualification execution',
      'AI use-case feasibility assessment where appropriate',
    ],
    services: [
      'Pharmaceutical & CSV Solutions',
      'Industrial Automation',
      'IIoT & Industry 4.0',
      'Software Solutions',
    ],
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing & Automotive Operations',
    intro:
      'Integrated automation, machine connectivity, and shop-floor visibility that streamline assembly, fabrication, and production operations.',
    capabilities: [
      {
        boldTitle: 'Real-Time OEE & Downtime Tracking',
        description:
          'Non-invasive sensor integration and telemetry dashboards calculating live Overall Equipment Effectiveness (OEE), availability, and production throughput.',
      },
      {
        boldTitle: 'Assembly Line & Cell PLC Programming',
        description:
          'Robust programmable logic controller (PLC) development, interlock synchronisation, and safety circuit engineering for discrete manufacturing stations.',
      },
      {
        boldTitle: 'Electronic Logbooks & Shift Handover',
        description:
          'Replacing manual paper logs with tamper-evident digital shift records (e-Logbooks), breakdown logs, and maintenance request tracking.',
      },
      {
        boldTitle: 'Shop Floor MES/ERP Connectivity',
        description:
          'Bidirectional data exchange bridging machine-level controllers to enterprise planning and Manufacturing Execution Systems (MES).',
      },
    ],
    pills: [
      'OEE Monitoring',
      'Assembly Line PLC',
      'Digital e-Logbooks',
      'MES/ERP Data Bridge',
    ],
    imageUrl: '/images/iiot-smart-factory.jpg',
    imageAlt: 'Smart factory robotic automation cell with IIoT telemetry and production monitoring',
    badge: 'Industry 4.0 Discrete Manufacturing Cell',
    challenges: [
      'Limited visibility of real-time machine status and root causes of downtime',
      'Manual, delayed end-of-shift production reporting',
      'Older equipment with limited built-in connectivity',
      'Data siloed in disconnected machines and proprietary systems',
    ],
    howWeHelp: [
      'Industrial automation and PLC retrofits',
      'Equipment connectivity and non-invasive sensor monitoring',
      'IIoT and Industry 4.0 initiatives',
      'Production and overall equipment effectiveness (OEE) dashboards',
      'Software-based workflow improvements',
    ],
    services: [
      'Industrial Automation',
      'IIoT & Industry 4.0',
      'Software Solutions',
      'Artificial Intelligence',
    ],
  },
  {
    id: 'chemicals',
    title: 'Chemicals & Process Industries',
    intro:
      'Reliable batch and continuous control architectures designed for demanding chemical synthesis, blending, and utility operations.',
    capabilities: [
      {
        boldTitle: 'Batch Automation & ISA-88 Structuring',
        description:
          'Modular recipe management, phase logic, and unit coordination for reactor systems, agitators, and automated dosing lines.',
      },
      {
        boldTitle: 'SCADA Process Visualisation & Alarms',
        description:
          'Centralised Supervisory Control and Data Acquisition (SCADA) screens providing intuitive graphic mimics, trend logging, dynamic alarms, and safety tracking.',
      },
      {
        boldTitle: 'Field Instrumentation & Networking',
        description:
          'Industrial Ethernet, Modbus, and fieldbus networking connecting flow meters, pressure transmitters, and temperature sensors across plant skids.',
      },
      {
        boldTitle: 'Automated Safety Interlocks & ESD Coordination',
        description:
          'Strict sequential logic interlocks, fail-safe shutdown triggers, and pump sequence protections to uphold process safety.',
      },
    ],
    pills: [
      'ISA-88 Batch Control',
      'SCADA Mimics & Alarms',
      'Process Instrumentation',
      'Safety Interlocks',
    ],
    imageUrl: '/images/service-industrial-automation.jpg',
    imageAlt: 'Chemical and continuous process automation skid with instrumentation and control loops',
    badge: 'Continuous & Batch Process Skid',
    challenges: [
      'Complex multi-product recipe changes with high risk of manual error',
      'Strict temperature, pressure, and dosing safety tolerances requiring fail-safe interlocking',
      'Legacy control panels lacking centralized supervisory visibility',
      'Fragmented batch records making quality audits laborious',
    ],
    howWeHelp: [
      'Structured batch automation and ISA-88 recipe execution',
      'Comprehensive SCADA engineering and alarm management',
      'Control panel upgrades and partner-built panel integration',
      'Digital batch reporting and process trend archives',
    ],
    services: [
      'Industrial Automation',
      'IIoT & Industry 4.0',
      'Software Solutions',
    ],
  },
  {
    id: 'water-utilities',
    title: 'Water & Wastewater Utilities (WTP / ETP / RO)',
    intro:
      'Automated supervisory control and remote telemetry for Water Treatment Plants (WTP), Effluent Treatment Plants (ETP), and Reverse Osmosis (RO) systems.',
    capabilities: [
      {
        boldTitle: 'Multi-Stage Treatment Cycle Automation',
        description:
          'Automated sequence control for chemical dosing, clarifier rake mechanisms, sand/carbon filtration backwashing, and sludge dewatering.',
      },
      {
        boldTitle: 'RO Skid Sequencing & Membrane Protection',
        description:
          'Precision high-pressure pump sequencing, automated membrane flush cycles, and conductivity/TDS monitoring safeguards.',
      },
      {
        boldTitle: 'Remote Telemetry & Edge Gateway Uplink',
        description:
          'Real-time cellular and industrial Ethernet telemetry streaming flow rates, pH, turbidity, and tank levels to central operations dashboards.',
      },
      {
        boldTitle: 'Regulatory Effluent Quality Logging',
        description:
          'Automated parameter recording, compliance threshold alerting, and tamper-resistant digital audit logging for environmental monitoring.',
      },
    ],
    pills: [
      'WTP / ETP Automation',
      'RO Skid Sequence Control',
      'Edge Telemetry Uplink',
      'Effluent Quality Logging',
    ],
    imageUrl: '/images/service-iiot-industry40.jpg',
    imageAlt: 'Water and wastewater utility treatment facility with automated pumps and telemetry sensors',
    badge: 'Industrial Water Treatment Infrastructure',
    challenges: [
      'Continuous 24/7 pumping and treatment without unexpected pump trip outages',
      'Manual backwash triggering causing inconsistent water quality and membrane fouling',
      'Remote utility plants with limited on-site engineering staff',
      'Strict regulatory compliance for continuous effluent discharge parameters',
    ],
    howWeHelp: [
      'Automated filtration and backwash logic sequencing',
      'Reverse Osmosis skid sequence control and pressure interlocks',
      'Remote edge gateway telemetry and cloud or on-premise monitoring',
      'Automated compliance logging and threshold alert dispatch',
    ],
    services: [
      'Industrial Automation',
      'IIoT & Industry 4.0',
      'Software Solutions',
    ],
  },
  {
    id: 'oem-machinery',
    title: 'OEM Machine Builders & Industrial Equipment',
    intro:
      'Custom control system engineering, standardised electrical schematics, and digital interface software for Original Equipment Manufacturers (OEMs).',
    capabilities: [
      {
        boldTitle: 'Standardised Machine PLC & HMI Architecture',
        description:
          'Modular, reusable codebases and intuitive touchscreens tailored for packaging, material handling, and special-purpose machines.',
      },
      {
        boldTitle: 'Control Panel Schematics & Partner Integration',
        description:
          'Professional electrical schematics, bill of materials (BOM), and partner-built panel integration support.',
      },
      {
        boldTitle: 'Plug-and-Play IIoT Gateway Provisioning',
        description:
          'Pre-configured edge connectivity enabling machine builders to offer remote diagnostics and digital service models to their customers.',
      },
      {
        boldTitle: 'Rigorous FAT Protocols & Commissioning',
        description:
          'Structured Factory Acceptance Testing (FAT) procedures and verification documentation ensuring rapid, hassle-free site commissioning.',
      },
    ],
    pills: [
      'Standardised Machine Logic',
      'Control Panel Schematics',
      'OEM Edge Gateway',
      'FAT Verification Support',
    ],
    imageUrl: '/images/service-software-solutions.jpg',
    imageAlt: 'OEM industrial machine control panel and operator touch interface during testing',
    badge: 'OEM Standardised Control Engineering',
    challenges: [
      'Each new machine requires custom programming, creating delivery delays',
      'Customers demanding remote diagnostic dashboards and digital connectivity',
      'Inconsistent electrical drawings and panel wiring documentation',
      'Extended on-site commissioning times eating into machine margins',
    ],
    howWeHelp: [
      'Modular, standardised PLC/HMI software libraries',
      'Clean electrical schematics and documentation packages',
      'Pre-configured edge gateway connectivity kits for remote monitoring',
      'Structured FAT/SAT verification templates for accelerated sign-offs',
    ],
    services: [
      'Industrial Automation',
      'IIoT & Industry 4.0',
      'Software Solutions',
    ],
  },
  {
    id: 'digital-transformation',
    title: 'Digitally Transforming Businesses',
    intro:
      'Pragmatic software development, operational dashboards, and practical AI discovery to modernise legacy workflows and data flow.',
    capabilities: [
      {
        boldTitle: 'Custom Operational Web Applications',
        description:
          'Purpose-built internal software tools, work-order management portals, and digital quality checklists that eliminate spreadsheet bottlenecks.',
      },
      {
        boldTitle: 'Practical Industrial AI Discovery & Feasibility',
        description:
          'Structured discovery evaluating pattern analytics on machine sensor telemetry, vision screening concepts, and data readiness.',
      },
      {
        boldTitle: 'Technical Knowledge Extraction & RAG',
        description:
          'Retrieval-Augmented Generation (RAG) search tools allowing technical staff to query engineering manuals and standard operating procedures quickly.',
      },
      {
        boldTitle: 'Enterprise OT / IT System Bridges',
        description:
          'Secure RESTful and WebSocket API integrations interconnecting shop-floor databases, edge gateways, and enterprise IT platforms.',
      },
    ],
    pills: [
      'Custom Web Applications',
      'Industrial AI Discovery',
      'RAG Technical Search',
      'OT / IT API Bridges',
    ],
    imageUrl: '/images/about-team-collaboration.jpg',
    imageAlt: 'Engineering and digital software specialists collaborating on industrial dashboard solutions',
    badge: 'Enterprise Digital Transformation Lab',
    challenges: [
      'Heavy reliance on spreadsheet-based tracking and manual coordination',
      'Information fragmented across disjointed departmental tools',
      'No clear, practical starting point for evaluating AI opportunities',
      'Difficulty judging which digital investments will provide actual returns',
    ],
    howWeHelp: [
      'Workflow digitisation and internal tool engineering',
      'Modern web applications and real-time operational dashboards',
      'API integrations connecting legacy systems to modern databases',
      'AI-assisted information extraction and document processing',
      'Use-case discovery and feasibility assessments',
    ],
    services: [
      'Software Solutions',
      'Artificial Intelligence',
      'IIoT & Industry 4.0',
    ],
  },
];

export const INDUSTRIES_CONTENT = {
  hero: {
    eyebrow: 'INDUSTRIES WE SUPPORT',
    title: 'Technology for Industry-Specific ',
    titleAccent: 'Challenges',
    subtitle:
      'Different industries face distinct operational, technical and compliance demands. We tailor our engineering, connectivity, validation, and software capabilities around the concrete requirements of your sector.',
  },
  sectors: INDUSTRIES_LIST,
  cta: {
    heading: 'Tell Us About Your Industry and Your Challenge.',
    subtitle:
      'We will review your requirements and discuss which services may be relevant.',
    buttonText: 'Get in Touch',
    buttonHref: ROUTES.contact,
  },
};
