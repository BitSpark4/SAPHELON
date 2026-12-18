/**
 * ============================================================================
 * SAPHELON WEBSITE — SINGLE SOURCE OF TRUTH FOR ALL WEBSITE CONTENT
 * ============================================================================
 *
 * Every piece of copy, navigation label, service detail, industry sector,
 * FAQ, legal notice, brand guideline, and SEO metadata used across the
 * SAPHELON website is stored in this single file (`WEBSITE_CONTENT`).
 *
 * Structure:
 *  0. Global (Brand, Navigation, Footer, Glossary)
 *  1. Home Page (/)
 *  2. About Us — Unified with Company Overview (/about)
 *  3. Services Registry & Hub (/services)
 *  4. Individual Service Detail Pages (/services/:slug — Services 01–08)
 *  5. Industries (/industries)
 *  6. Our Approach (/our-approach)
 *  7. Careers (/careers)
 *  8. Contact Us (/contact)
 *  9. Legal Pages & 404 (/privacy-policy, /terms-of-use, *)
 * 10. Brand & Logo Guidelines (/guidelines)
 * 11. SEO Metadata (All Routes)
 */

import { ROUTES, EXTERNAL_LINKS } from './routes';
import type {
  BrandConstants,
  NavLinkItem,
  NavServiceDropdownItem,
  ServiceRegistryItem,
  ServiceDetailContent,
  IndustrySector,
  ApproachPhase,
  EngagementModel,
  CareersContent,
  FounderProfile,
  SeoMeta,
} from '../types';

// ============================================================================
// 0. GLOBAL — BRAND, NAVIGATION, FOOTER & GLOSSARY
// ============================================================================

export const BRAND: BrandConstants = {
  brandName: 'SAPHELON',
  legalName: 'Saphelon Labs Private Limited',
  tagline: 'Engineering Confidence.',
  descriptor: 'Industrial Technology, Software & AI Solutions',
  eyebrow: 'INDUSTRIAL TECHNOLOGY. DIGITAL SOLUTIONS.',
  location: 'Pune, Maharashtra, India',
  email: 'info@saphelon.com',
  phone: '+91 99889 97808',
  phones: [
    { display: '+91 99889 97808', href: EXTERNAL_LINKS.phone },
    { display: '+91 7028242253', href: EXTERNAL_LINKS.secondaryPhone },
  ],
  website: null, // [TBD]
  address: null, // Hidden until supplied; Pune, Maharashtra, India shown currently
  cin: null, // Hidden until supplied
  gstin: null, // [TBD: registration in process; add last]
  companyProfilePdf: null, // [TBD: to be supplied in about 1 week; hidden until then]
  linkedin: null, // [TBD: hide icons until real URLs exist]
  youtube: null, // [TBD: hide icons until real URLs exist]
};

export const SERVICES_DROPDOWN_ITEMS: NavServiceDropdownItem[] = [
  // Core Services
  {
    name: 'Industrial & Process Automation',
    slug: 'industrial-automation',
    href: ROUTES.industrialAutomation,
    category: 'core',
  },
  {
    name: 'IIoT & Industrial Intelligence',
    slug: 'iiot-industry-4-0',
    href: ROUTES.iiotIndustry40,
    category: 'core',
  },
  {
    name: 'AI, Vision & Immersive Analytics',
    slug: 'artificial-intelligence',
    href: ROUTES.artificialIntelligence,
    category: 'core',
  },
  {
    name: 'Software Solutions, WMS & Modernisation',
    slug: 'software-solutions',
    href: ROUTES.softwareSolutions,
    category: 'core',
  },

  // Engineering & Lifecycle Services
  {
    name: 'PLC Control Panel Engineering',
    slug: 'control-panel-design',
    href: ROUTES.controlPanelDesign,
    category: 'supporting',
  },
  {
    name: 'Plant, Electrical & Mechanical Engineering',
    slug: 'plant-engineering',
    href: ROUTES.plantEngineering,
    category: 'supporting',
  },
  {
    name: 'Field Service, AMC & Verification',
    slug: 'technical-support-validation',
    href: ROUTES.technicalSupportValidation,
    category: 'supporting',
  },
  {
    name: 'Pharmaceutical & CSV Solutions',
    slug: 'pharmaceutical-csv',
    href: ROUTES.pharmaceuticalCsv,
    category: 'supporting',
  },
];

export const ABOUT_DROPDOWN_ITEMS: NavServiceDropdownItem[] = [
  {
    name: 'About Us',
    href: ROUTES.about,
  },
  {
    name: 'Careers',
    href: ROUTES.careers,
  },
];

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: ROUTES.home },
  {
    label: 'About Us',
    href: ROUTES.about,
    dropdown: ABOUT_DROPDOWN_ITEMS,
  },
  {
    label: 'Services',
    href: ROUTES.services,
    dropdown: SERVICES_DROPDOWN_ITEMS,
  },
  { label: 'Industries', href: ROUTES.industries },
  { label: 'Our Approach', href: ROUTES.approach },
  { label: 'Contact Us', href: ROUTES.contact },
];

export const NAV_CTA = {
  label: 'Discuss Your Project',
  href: ROUTES.contact,
};

export const FOOTER_CONTENT = {
  brandName: BRAND.brandName,
  tagline: BRAND.tagline,
  descriptor: BRAND.descriptor,
  company: BRAND.legalName,
  location: BRAND.location,
  email: BRAND.email,
  phone: BRAND.phone,
  phones: BRAND.phones || [{ display: BRAND.phone, href: EXTERNAL_LINKS.phone }],
  phoneLink: EXTERNAL_LINKS.phone,
  emailLink: EXTERNAL_LINKS.email,

  quickLinksTitle: 'Quick Links',
  quickLinks: [
    { label: 'Home', href: ROUTES.home },
    { label: 'About Us', href: ROUTES.about },
    { label: 'Services', href: ROUTES.services },
    { label: 'Industries', href: ROUTES.industries },
    { label: 'Our Approach', href: ROUTES.approach },
    { label: 'Careers', href: ROUTES.careers },
    { label: 'Contact Us', href: ROUTES.contact },
  ],

  servicesTitle: 'Our Services',
  servicesLinks: [
    { label: 'Industrial & Process Automation', href: ROUTES.industrialAutomation },
    { label: 'IIoT & Industrial Intelligence', href: ROUTES.iiotIndustry40 },
    { label: 'AI, Vision & Immersive Analytics', href: ROUTES.artificialIntelligence },
    { label: 'Software Solutions, WMS & Modernisation', href: ROUTES.softwareSolutions },
  ],
  servicesMoreLink: {
    label: 'More Services →',
    href: ROUTES.services,
  },

  contactTitle: 'Get in Touch',
  copyright: '© 2026 SAPHELON Labs Private Limited. All rights reserved.',
  privacyPolicyText: 'Privacy Policy',
  privacyPolicyHref: ROUTES.privacyPolicy,
  termsText: 'Terms of Use',
  termsHref: ROUTES.termsOfUse,

  // Pending items stored as null; hidden in UI until provided
  gstin: BRAND.gstin,
  linkedin: BRAND.linkedin,
  youtube: BRAND.youtube,
};

export const GLOSSARY: Record<string, string> = {
  PLC: 'Programmable logic controller',
  SCADA: 'Supervisory control and data acquisition',
  HMI: 'Human-machine interface',
  IIoT: 'Industrial Internet of Things',
  OEE: 'Overall equipment effectiveness',
  MES: 'Manufacturing execution system',
  LIMS: 'Laboratory information management system',
  CSV: 'Computer System Validation',
  AMC: 'Annual Maintenance Contract',
  'FAT / SAT': 'Factory acceptance testing / Site acceptance testing',
  'GAMP 5': 'Risk-based guidance for computerised systems in regulated industries',
  '21 CFR Part 11': 'US rules on electronic records and electronic signatures',
  BOM: 'Bill of materials',
  'I/O': 'Input/output',
  API: 'Application programming interface',
  'P&ID': 'Piping and instrumentation diagram',
  PFD: 'Process flow diagram',
  MCC: 'Motor control centre',
  WMS: 'Warehouse management system',
  RUL: 'Remaining useful life',
  CAPA: 'Corrective and preventive action',
};

export const getAcronymExpansion = (term: string): string | undefined => {
  return GLOSSARY[term];
};

// ============================================================================
// 1. HOME PAGE (/)
// ============================================================================

export const HOME_CONTENT = {
  hero: {
    eyebrow: 'INDUSTRIAL TECHNOLOGY. DIGITAL SOLUTIONS.',
    titlePrefix: 'Engineering ',
    titleAccent: 'Confidence.',
    subtitle:
      'Industrial automation, plant & electrical engineering, real-time IIoT intelligence, AI and custom software—turning shop-floor signals into shift-level decisions.',
    primaryCtaText: 'Discuss Your Project',
    primaryCtaHref: ROUTES.contact,
    secondaryCtaText: 'Explore Our Services',
    secondaryCtaHref: ROUTES.services,
  },
  about: {
    eyebrow: 'WHO WE ARE',
    title: 'Technology that works where it matters.',
    p1: 'SAPHELON is an engineering and technology company in Pune. We help organisations address industrial, operational and digital challenges with practical, thoughtfully designed solutions.',
    p2: 'Our work brings together industrial automation, connectivity, software engineering and AI. For pharmaceutical organisations, we also offer computerised system validation and ongoing CSV AMC support.',
    p3: 'We understand your environment before we recommend a solution, because technology creates value only when it solves a real business need.',
    linkText: 'Learn More About Us',
    linkHref: ROUTES.about,
    imageUrl: '/images/about-team-collaboration.jpg',
    imageAlt: 'SAPHELON engineering team analyzing IIoT architecture in engineering lab',
    imageBadge: 'Multi-Disciplinary Engineering Lab',
  },
  services: {
    eyebrow: 'OUR CORE SERVICES',
    title: 'Integrated Engineering and Industrial Intelligence',
    subtitle:
      'Four core automation and digital pillars backed by PLC panel engineering, multidisciplinary plant engineering, field commissioning, and pharma CSV.',
    exploreText: 'Explore All Services',
    exploreHref: ROUTES.services,
    supportingOverline: 'ENGINEERING, FIELD & VALIDATION SERVICES',
    supportingTitle: 'Engineering, Field & Validation Services',
  },
  pipeline: {
    eyebrow: 'INDUSTRIAL INTELLIGENCE FOR PLANTS',
    title: 'From Machine Signal to Shift-Level Decision',
    subtitle:
      'Your plant already has sensors, PLCs, and energy meters running. Connect existing assets—without rip-and-replace—and turn live telemetry into action while the shift is still running.',
    imageUrl: '/images/iiot-smart-factory.jpg',
    imageAlt: 'Connected IIoT smart factory infrastructure and robotic automation cell',
    imageBadge: '5-Layer Edge & OT Telemetry',
    steps: [
      {
        id: '01',
        name: 'Control & Field',
        description:
          'PLCs, DCS, instrumentation, meters and safety interlocks running processes reliably on the plant floor.',
      },
      {
        id: '02',
        name: 'Connect & Buffer',
        description:
          'Industrial gateways speaking Modbus, OPC-UA, MQTT, PROFINET and EtherNet/IP—with edge data validation.',
      },
      {
        id: '03',
        name: 'Visualise & Energy',
        description:
          'Live OEE/MEE, downtime CAPA, WMS traceability and machine-level energy intelligence across utilities.',
      },
      {
        id: '04',
        name: 'Predict & Train',
        description:
          'AI/ML asset health scoring, Vision PPE/safety alerts, RAG knowledge search and AR/VR digital twins.',
      },
    ],
    note: 'Deploy one module or the full stack—on-premise, cloud, or air-gapped inside your OT network.',
  },
  csv: {
    eyebrow: 'PHARMACEUTICAL CSV CAPABILITY',
    title: 'Pharmaceutical & CSV Solutions',
    tagline: 'Automation that is built to be validated.',
    description:
      'We provide Computer System Validation (CSV) and ongoing CSV Annual Maintenance Contract (AMC) support for pharmaceutical and regulated environments—focused on documented evidence, intended use, risk-based testing, periodic review, change control documentation, audit trail review, and re-qualification support.',
    imageUrl: '/images/pharma-csv-facility.jpg',
    imageAlt: 'Automated pharmaceutical validation cleanroom and bioreactor packaging line',
    imageBadge: 'GAMP 5 & 21 CFR Part 11 Aligned',
    chips: [
      'Validation Planning',
      'Requirements & Traceability',
      'Risk-Based Testing & Re-Qualification',
      'CSV AMC: Periodic & Audit Trail Review',
    ],
    ctaText: 'Explore Pharmaceutical & CSV Solutions',
    ctaHref: ROUTES.pharmaceuticalCsv,
  },
  industries: {
    eyebrow: 'INDUSTRIES WE SUPPORT',
    title: 'Built Around Your Industry’s Challenges',
    subtitle:
      'From pharmaceuticals, oil & gas, and food & beverage to automotive, heavy engineering, and utilities, our engineering starts with the demands of your sector.',
    linkText: 'View All 12 Industries',
    linkHref: ROUTES.industries,
  },
  why: {
    eyebrow: 'WHY SAPHELON',
    title: 'Engineered for Operational Results',
    points: [
      {
        id: '01',
        title: 'Works with your existing machines',
        description:
          'No rip-and-replace: connects across Modbus, OPC-UA, MQTT, PROFINET and major PLC/DCS platforms.',
      },
      {
        id: '02',
        title: 'Engineering and digital, together',
        description:
          'Plant engineering, PLC panels, instrumentation, IIoT, software and AI delivered under one accountable team.',
      },
      {
        id: '03',
        title: 'Your data, your deployment choice',
        description:
          'Deploy on-premise, in the cloud, or air-gapped inside your OT network alongside existing SCADA, CMMS and ERP.',
      },
      {
        id: '04',
        title: 'Deploy in weeks, scale with evidence',
        description:
          'Start with one critical line, feeder or module, prove operational value, and expand systematically.',
      },
      {
        id: '05',
        title: 'Client-first execution & traceability',
        description:
          'Multi-domain specialists delivering documented schematics, P&IDs, FAT/SAT records and SLA-backed support.',
      },
    ],
  },
  approach: {
    eyebrow: 'OUR APPROACH',
    sectionOverline: 'OUR DELIVERY PROCESS',
    title: 'A Structured Path from Idea to Impact',
    subtitle:
      'A collaborative and transparent approach that turns your requirements into reliable, scalable solutions.',
    ctaText: 'Learn More About Our Approach',
    ctaHref: ROUTES.approach,
    stepMetadata: [
      {
        badge: 'Discovery Phase',
        deliverable: 'Requirement Traceability Matrix',
        summary: 'Discuss constraints, audit legacy systems, map data flows & define success criteria.',
      },
      {
        badge: 'Architecture Phase',
        deliverable: 'Approved Functional Design (FDS)',
        summary: 'Plan hardware/software topology, specify components, and draft validation matrices.',
      },
      {
        badge: 'Execution Phase',
        deliverable: 'FAT & SAT Verified System',
        summary: 'Program automation logic, build software pipelines, and conduct rigorous on-site tests.',
      },
      {
        badge: 'Lifecycle Phase',
        deliverable: 'Commissioning Handover & AMC',
        summary: 'Deliver validation dossier, train plant operators, and maintain long-term reliability.',
      },
    ],
  },
  cta: {
    eyebrow: "LET'S BUILD TOGETHER",
    title: 'Have an Engineering or Digital Challenge to Solve?',
    description:
      'Tell us about your requirements. Our team will discuss the context, the outcomes you expect and a practical way forward.',
    primaryCtaText: 'Start a Conversation',
    primaryCtaHref: ROUTES.contact,
    secondaryCtaText: 'Email Us Directly',
    secondaryCtaHref: EXTERNAL_LINKS.email,
  },
};

// ============================================================================
// 2. ABOUT US — UNIFIED WITH COMPANY OVERVIEW (/about)
// ============================================================================

export const ABOUT_CONTENT = {
  hero: {
    eyebrow: 'ABOUT SAPHELON',
    title: 'Built on Engineering. Driven by ',
    titleAccent: 'Possibility.',
    subtitle:
      'We bring together industrial engineering, digital technology and a forward-looking approach to problem-solving, to support reliable operations, better information flow and continuous improvement.',
    hubTitle: 'COMPANY SNAPSHOT & DOMAIN HUB',
    hubRows: [
      {
        stickerVariant: 'office' as const,
        title: BRAND.legalName,
        meta: 'Incorporated in Pune, Maharashtra',
      },
      {
        stickerVariant: 'location' as const,
        title: BRAND.location,
        meta: 'Engineering & Digital Delivery Hub',
      },
      {
        stickerVariant: 'domains' as const,
        title: '4 Integrated Domains · 8 Capabilities',
        meta: 'Full-Stack OT/IT & Software Delivery',
      },
      {
        stickerVariant: 'compliance' as const,
        title: 'GAMP 5 & 21 CFR Part 11 Aligned',
        meta: 'Regulated Pharma & CSV Ready',
      },
    ],
  },
  overview: {
    overline: 'WHO WE ARE',
    title: 'Technology that works where it matters.',
    imageUrl: '/images/about-team-collaboration.jpg',
    imageAlt: 'SAPHELON cross-disciplinary engineers collaborating in Pune lab on automation and software architectures',
    imageBadge: 'Pune Engineering & Technology Lab',
    stickerVariant: 'engineering-lab' as const,
    highlights: [
      { num: '8 Services', label: '4 Domains' },
      { num: 'Pune', label: 'Engineering Hub' },
      { num: 'GAMP 5', label: 'Validation Support' },
    ],
    p1: 'Saphelon Labs Private Limited is a Pune-based company focused on industrial technology and digital solutions. Our services span industrial automation, IIoT (Industrial Internet of Things) and Industry 4.0, AI, software solutions & application modernisation, complemented by Annual Maintenance Contracts (AMC) and Computer System Validation (CSV) support for pharmaceutical environments.',
    p2: 'We believe successful technology starts with understanding how a business operates. By connecting technical requirements with operational priorities, we aim to build solutions that are relevant, usable and aligned with your objectives.',
  },
  missionVision: {
    mission: {
      label: 'Our Mission',
      stickerVariant: 'mission' as const,
      text: 'To help businesses address engineering and digital challenges through practical, reliable and thoughtfully designed technology solutions.',
    },
    vision: {
      label: 'Our Vision',
      stickerVariant: 'vision' as const,
      text: 'To be a trusted technology partner for industrial and pharmaceutical organisations as they modernise operations, connect systems and adopt new possibilities.',
    },
  },
  atAGlance: {
    overline: 'SAPHELON AT A GLANCE',
    title: 'Executive Snapshot & Engineering Domains',
    subtitle:
      'Key corporate foundations and the four integrated technical domains that connect physical machine control to enterprise intelligence.',
    snapshot: {
      legalName: BRAND.legalName,
      location: BRAND.location,
      focus: BRAND.descriptor,
      servicesCount: '8 Integrated Capabilities',
      registeredOffice: BRAND.address,
      cin: BRAND.cin,
      gstin: BRAND.gstin,
    },
    domainsOverline: 'ENGINEERING DOMAINS',
    domainsTitle: 'Capabilities Across the Full Operational Stack',
    domainsSubtitle:
      'Four integrated engineering disciplines connecting plant-floor machinery, edge telemetry, custom enterprise software, and GAMP 5 validation.',
    capabilityGroups: [
      {
        id: '01',
        name: 'Control & Plant Engineering',
        stickerVariant: 'domain-control' as const,
        description:
          'PLC/DCS automation, instrumentation & P&IDs, PLC panel engineering, and multidisciplinary plant, electrical & mechanical engineering.',
        services: [
          {
            name: 'Industrial & Process Automation',
            href: ROUTES.industrialAutomation,
            description:
              'PLC/DCS programming, HMI/SCADA, batch & safety logic, field instrumentation, Hook-Up diagrams, and P&IDs.',
          },
          {
            name: 'PLC Control Panel Engineering',
            href: ROUTES.controlPanelDesign,
            description:
              'PLC panel schematics, GA layouts, BOM selection, terminal documentation, and panel testing & FAT records.',
          },
          {
            name: 'Plant, Electrical & Mechanical Engineering',
            href: ROUTES.plantEngineering,
            description:
              'Plant simulation, HV/LV & MCC design, arc flash studies, 3D CAD (AutoCAD/SolidWorks), HVAC & thermal analysis.',
          },
        ],
      },
      {
        id: '02',
        name: 'Connect & Analyse',
        stickerVariant: 'domain-connect' as const,
        description:
          'Industrial intelligence that turns existing machine, energy, and CCTV signals into shift-level decisions and predictive insights.',
        services: [
          {
            name: 'IIoT & Industrial Intelligence',
            href: ROUTES.iiotIndustry40,
            description:
              '5-layer edge connectivity, real-time OEE/MEE & CAPA, Energy Intelligence, e-Logbooks, and MES/ERP bridges.',
          },
          {
            name: 'AI, Vision & Immersive Analytics',
            href: ROUTES.artificialIntelligence,
            description:
              'Predictive asset health & RUL, Vision safety/PPE & ANPR analytics, AR/VR digital twins, and RAG search.',
          },
        ],
      },
      {
        id: '03',
        name: 'Build & Modernise',
        stickerVariant: 'domain-build' as const,
        description:
          'Custom operational modules, OEE portals, Asset Traceability & WMS, and phased legacy application modernisation.',
        services: [
          {
            name: 'Software Solutions, WMS & Modernisation',
            href: ROUTES.softwareSolutions,
            description:
              'Custom web control modules, Warehouse Management Systems (WMS), OT/IT APIs, and legacy refactoring.',
          },
          {
            name: 'Dedicated Legacy Modernisation Track',
            href: ROUTES.applicationModernisation,
            description:
              'Structured re-platforming of legacy desktop tools, Access databases, and macro spreadsheets.',
          },
        ],
      },
      {
        id: '04',
        name: 'Field Support & Assure',
        stickerVariant: 'domain-assure' as const,
        description:
          'Commissioning, calibration, remote diagnostics, SLA-backed Annual Maintenance Contracts (AMC), and regulated CSV validation.',
        services: [
          {
            name: 'Field Service, AMC & Verification',
            href: ROUTES.technicalSupportValidation,
            description:
              'On-site start-up & handover, remote troubleshooting, calibration, supply chain coordination, and FAT/SAT.',
          },
          {
            name: 'Pharmaceutical & CSV Solutions',
            href: ROUTES.pharmaceuticalCsv,
            description:
              'Structured GAMP 5 V-Model validation support (URS, FS, IQ/OQ/PQ, RTM), 21 CFR Part 11 reviews, and CSV AMC.',
          },
        ],
      },
    ],
  },
  values: {
    overline: 'OUR VALUES',
    title: 'What We Stand For',
    items: [
      {
        id: '01',
        title: 'Engineering Integrity',
        stickerVariant: 'value-integrity' as const,
        description:
          'Decisions based on technical requirements, sound engineering practice and clear expectations.',
      },
      {
        id: '02',
        title: 'Practical Innovation',
        stickerVariant: 'value-innovation' as const,
        description:
          'Technology chosen for a defined need, never for its own sake.',
      },
      {
        id: '03',
        title: 'Accountability',
        stickerVariant: 'value-accountability' as const,
        description:
          'Clear deliverables, open communication and ownership of agreed commitments.',
      },
      {
        id: '04',
        title: 'Continuous Improvement',
        stickerVariant: 'value-improvement' as const,
        description:
          'Better processes, usability and long-term maintainability for every solution delivered.',
      },
    ],
  },
  nameAndMark: {
    eyebrow: 'THE NAME AND THE MARK',
    title: 'Why SAPHELON',
    p1: 'The name draws on sapere, the Latin verb meaning to know, understand and apply wisdom. It reflects how we work: understand first, then build.',
    p2: 'Our mark is a geometric S built from two identical halves. One stands for human understanding, the other for engineering precision, and the channel between them is the clear path we create by removing complexity.',
  },
  principles: {
    overline: 'METHODOLOGY',
    title: 'How We Work',
    flowSteps: ['Understand', 'Design', 'Implement', 'Support'],
    p: 'We start from your process and your constraints, agree scope and acceptance criteria up front, and keep requirements, tests and decisions traceable through to handover.',
    linkText: 'See Our Approach',
    linkHref: ROUTES.approach,
  },
  leadership: {
    overline: 'LEADERSHIP',
    title: 'Leadership',
    p: "SAPHELON's leadership combines deep engineering expertise, business strategy, and disciplined project delivery to build long-term customer partnerships.",
    showSection: false,
    showFounderCards: true,
    founders: [
      {
        name: 'Rakesh Jaiswal',
        title: 'Director, Business & Client Relations',
        role: 'Founder & CEO',
        qualification: 'B.Tech in Electrical Engineering',
        bio: 'Rakesh Jaiswal leads business strategy, client partnerships, and enterprise delivery at Saphelon Labs Private Limited. With over ten years of hands-on leadership across complex industrial and regulated programmes, he has guided compliant, audit-ready engagements across pharmaceutical and manufacturing organisations—including Emcure Pharmaceuticals, Mylan Laboratories, Mondelēz International, and Cipla.',
        imageUrl: '/images/rakesh-jaiswal.jpeg',
        tags: [],
        experience: '10+ Years',
        linkedin: '',
      },
      {
        name: 'Vishal Bhurke',
        title: 'Director, Operations & Delivery',
        role: 'Co-Founder & COO',
        qualification: '',
        bio: 'Vishal Bhurke leads operational execution and project delivery at Saphelon Labs Private Limited. Focusing on structured execution, cross-functional coordination, and operational governance, he ensures every engineering engagement moves cleanly from defined requirements to reliable, maintainable production outcomes.',
        imageUrl: '/images/vishal-bhurke.jpg',
        tags: [],
        experience: '',
        linkedin: '',
      },
    ] as FounderProfile[],
  },
  cta: {
    heading: "Let's Build the Right Solution for Your Business.",
    subtitle: 'Share your operational or digital requirements with our engineering team.',
    buttonText: 'Discuss Your Project',
    buttonHref: ROUTES.contact,
  },
};

// ============================================================================
// 3. SERVICES REGISTRY & SERVICES HUB (/services)
// ============================================================================

export const SERVICES_REGISTRY: ServiceRegistryItem[] = [
  {
    id: '01',
    name: 'Industrial & Process Automation',
    slug: 'industrial-automation',
    href: ROUTES.industrialAutomation,
    category: 'core',
    imageUrl: '/images/service-industrial-automation.jpg',
    cardText:
      'Custom automation flows, PLC/DCS programming (Siemens, Allen-Bradley, Mitsubishi), HMI/SCADA deployment, and field instrumentation with P&ID documentation.',
    keyAreas: [
      'Custom automation flows, PLC/DCS & HMI/SCADA',
      'Logic, safety, batching & sequence configuration',
      'Field instrumentation, Hook-Up diagrams & P&IDs',
    ],
  },
  {
    id: '02',
    name: 'IIoT & Industrial Intelligence',
    slug: 'iiot-industry-4-0',
    href: ROUTES.iiotIndustry40,
    category: 'core',
    imageUrl: '/images/iiot-smart-factory.jpg',
    cardText:
      '5-layer OT-to-edge connectivity turning existing machines and meters into live OEE/MEE, downtime CAPA, and machine-level energy intelligence.',
    keyAreas: [
      'Edge connectivity (Modbus, OPC-UA, MQTT, PROFINET)',
      'Smart Manufacturing: OEE/MEE, CAPA & e-Logbooks',
      'Energy Intelligence: power, utilities & idle waste',
    ],
  },
  {
    id: '03',
    name: 'AI, Vision & Immersive Analytics',
    slug: 'artificial-intelligence',
    href: ROUTES.artificialIntelligence,
    category: 'core',
    imageUrl: '/images/service-artificial-intelligence.jpg',
    cardText:
      'AI/ML predictive maintenance, CCTV safety and operational Vision analytics, AR/VR digital twins, and technical RAG knowledge search.',
    keyAreas: [
      'Predictive asset health & Remaining Useful Life',
      'Vision IQ: PPE, intrusion, fire/smoke & ANPR alerts',
      'Immersive AR/VR training, digital twins & RAG search',
    ],
  },
  {
    id: '04',
    name: 'Software Solutions, WMS & Modernisation',
    slug: 'software-solutions',
    href: ROUTES.softwareSolutions,
    secondaryLinkText: 'Explore Legacy Modernisation →',
    secondaryHref: ROUTES.applicationModernisation,
    category: 'core',
    imageUrl: '/images/service-software-solutions.jpg',
    cardText:
      'Custom control modules, OEE/downtime portals, real-time Asset Traceability & WMS, OT/IT APIs, and phased modernisation of legacy tools.',
    keyAreas: [
      'Custom control dashboards & OEE/downtime portals',
      'Asset Traceability & Warehouse Management (WMS)',
      'OT/IT APIs & phased legacy software modernisation',
    ],
  },
  {
    id: '05',
    name: 'PLC Control Panel Engineering',
    slug: 'control-panel-design',
    href: ROUTES.controlPanelDesign,
    category: 'supporting',
    imageUrl: '/images/service-control-panel-design.jpg',
    cardText:
      'PLC-related control panel engineering, electrical schematics, GA layouts, I/O schedules, BOMs, and panel testing & FAT documentation.',
    keyAreas: [
      'PLC panel schematics, SLDs & GA layouts',
      'I/O schedules, BOM selection & terminal wiring',
      'Panel testing, FAT documentation & partner-build coordination',
    ],
  },
  {
    id: '06',
    name: 'Plant, Electrical & Mechanical Engineering',
    slug: 'plant-engineering',
    href: ROUTES.plantEngineering,
    category: 'supporting',
    imageUrl: '/images/service-plant-engineering.jpg',
    cardText:
      'Plant layout simulation, HV/LV & MCC electrical design, arc flash studies, 3D CAD (AutoCAD/SolidWorks), HVAC, and thermal/stress analysis.',
    keyAreas: [
      'Plant simulation, utilities, PFD & energy audits',
      'HV/LV systems, MCCs, arc flash & substation design',
      '3D CAD (AutoCAD/SolidWorks), HVAC & stress analysis',
    ],
  },
  {
    id: '07',
    name: 'Field Service, AMC & Verification',
    slug: 'technical-support-validation',
    href: ROUTES.technicalSupportValidation,
    category: 'supporting',
    imageUrl: '/images/service-field-support-amc.jpg',
    cardText:
      'On-site commissioning and start-up, field instrumentation calibration, remote diagnostics, supply chain coordination, and SLA-backed AMC.',
    keyAreas: [
      'Commissioning, on-site start-up & operational handover',
      'Remote diagnostics, repair, calibration & FAT/SAT',
      'SLA-backed AMC for Automation & OT/IT Infrastructure',
    ],
  },
  {
    id: '08',
    name: 'Pharmaceutical & CSV Solutions',
    slug: 'pharmaceutical-csv',
    href: ROUTES.pharmaceuticalCsv,
    category: 'supporting',
    imageUrl: '/images/service-pharmaceutical-csv.jpg',
    cardText:
      'Structured Computer System Validation (CSV) and ongoing CSV AMC support—including periodic reviews, change control documentation, audit trail reviews, and re-qualification—for pharmaceutical and regulated environments.',
    keyAreas: [
      'GAMP 5 V-Model lifecycle support (URS/FS/RTM)',
      'Qualification execution (IQ/OQ/PQ) & 21 CFR Part 11 reviews',
      'Ongoing CSV AMC: periodic review, change control & re-qualification',
    ],
  },
];

export const SERVICES_HUB_CONTENT = {
  hero: {
    eyebrow: 'OUR SERVICES',
    title: 'Integrated Engineering and ',
    titleAccent: 'Industrial Intelligence',
    subtitle:
      'Eight equal engineering and digital services spanning automation, IIoT, AI, software & WMS, PLC panel engineering, plant engineering, field commissioning, and pharmaceutical CSV.',
    primaryCtaLabel: 'Explore Core Pillars',
    secondaryCtaLabel: 'Not Sure Where to Start?',
    matrixTitle: '8 CAPABILITIES · 4 TECHNICAL DOMAINS',
    domainRows: [
      {
        id: '01',
        name: 'Control & Plant Engineering',
        services: 'Process Automation, PLC Panel Engineering & Plant/Electrical/Mechanical',
        targetId: 'core-pillars',
        stickerVariant: 'automation' as const,
      },
      {
        id: '02',
        name: 'Connect & Analyse',
        services: 'IIoT & Industrial Intelligence · AI, Vision & Immersive',
        targetId: 'core-pillars',
        stickerVariant: 'iiot' as const,
      },
      {
        id: '03',
        name: 'Build & Modernise',
        services: 'Custom Control Software, WMS & Legacy Modernisation',
        targetId: 'core-pillars',
        stickerVariant: 'software' as const,
      },
      {
        id: '04',
        name: 'Field Support & Assure',
        services: 'Field Commissioning, SLA AMC & Pharmaceutical CSV',
        targetId: 'supporting-services',
        stickerVariant: 'pharma-csv' as const,
      },
    ],
  },
  jumpLinks: [
    { label: 'Core Services (01–04)', targetId: 'core-pillars' },
    { label: 'Engineering & Validation (05–08)', targetId: 'supporting-services' },
    { label: 'Solution Finder', targetId: 'solution-finder' },
    { label: 'Engagement Models', targetId: 'engagement-models' },
  ],
  coreSection: {
    overline: 'CORE CAPABILITIES',
    title: 'The Four Core Pillars',
    subtitle:
      'Foundational automation, industrial intelligence, applied AI, and operational software connecting plant equipment to real-time decisions.',
    badges: {
      'industrial-automation': 'PLC / DCS / P&IDs',
      'iiot-industry-4-0': 'OEE, Energy & 5-Layer IIoT',
      'artificial-intelligence': 'Predictive AI, Vision & AR/VR',
      'software-solutions': 'Dashboards, WMS & Modernisation',
    } as Record<string, string>,
    stickers: {
      'industrial-automation': 'automation',
      'iiot-industry-4-0': 'iiot',
      'artificial-intelligence': 'ai',
      'software-solutions': 'software',
    } as Record<string, string>,
  },
  supportingSection: {
    overline: 'ENGINEERING, FIELD & VALIDATION',
    title: 'Engineering, Field & Validation Services',
    subtitle:
      'PLC-related control panel engineering, multidisciplinary plant, electrical & mechanical engineering, on-site commissioning and SLA-backed AMC, and pharmaceutical CSV validation.',
    badges: {
      'control-panel-design': 'Schematics, GA & FAT',
      'plant-engineering': 'HV/LV, 3D CAD & Sim',
      'technical-support-validation': 'Commissioning & AMC',
      'pharmaceutical-csv': 'GAMP 5 & 21 CFR Part 11',
    } as Record<string, string>,
    stickers: {
      'control-panel-design': 'panel',
      'plant-engineering': 'plant',
      'technical-support-validation': 'amc',
      'pharmaceutical-csv': 'pharma-csv',
    } as Record<string, string>,
  },
  whereToStart: {
    overline: 'SOLUTION FINDER',
    heading: 'Not Sure Where to Start?',
    subtitle: 'Find the right service entry point based on your immediate operational challenge:',
    scenarios: [
      {
        trigger: 'Your plant needs PLC/DCS control, SCADA, or P&ID instrumentation engineering',
        serviceName: 'View Industrial & Process Automation',
        href: ROUTES.industrialAutomation,
        stickerVariant: 'automation' as const,
      },
      {
        trigger: 'You want live OEE/MEE, downtime CAPA, and machine-level energy intelligence',
        serviceName: 'View IIoT & Industrial Intelligence',
        href: ROUTES.iiotIndustry40,
        stickerVariant: 'iiot' as const,
      },
      {
        trigger: 'You need predictive asset health, CCTV safety vision, AR/VR training, or RAG search',
        serviceName: 'View AI, Vision & Immersive',
        href: ROUTES.artificialIntelligence,
        stickerVariant: 'ai' as const,
      },
      {
        trigger: 'You need custom control dashboards, Asset Traceability & WMS, or legacy upgrades',
        serviceName: 'View Software, WMS & Modernisation',
        href: ROUTES.softwareSolutions,
        stickerVariant: 'software' as const,
      },
      {
        trigger: 'You need PLC control panel schematics, GA layouts, BOMs, or FAT documentation',
        serviceName: 'View PLC Panel Engineering',
        href: ROUTES.controlPanelDesign,
        stickerVariant: 'panel' as const,
      },
      {
        trigger: 'You need plant simulation, HV/LV & MCC design, 3D CAD, HVAC, or stress analysis',
        serviceName: 'View Plant, Electrical & Mechanical',
        href: ROUTES.plantEngineering,
        stickerVariant: 'plant' as const,
      },
      {
        trigger: 'You need commissioning start-up, calibration, remote diagnostics, or preventive AMC',
        serviceName: 'View Field Service, AMC & Verification',
        href: ROUTES.technicalSupportValidation,
        stickerVariant: 'amc' as const,
      },
      {
        trigger: 'You operate in a regulated pharmaceutical or life sciences environment',
        serviceName: 'View Pharmaceutical & CSV',
        href: ROUTES.pharmaceuticalCsv,
        stickerVariant: 'pharma-csv' as const,
      },
    ],
    note: 'Still unsure? Tell us what you are trying to achieve and we will point you in the right direction.',
  },
  engagement: {
    overline: 'COLLABORATION',
    heading: 'How We Can Work Together',
    subtitle: 'Engagements are structured around clarity, control, and mutual commitment:',
    models: [
      {
        bestFor: 'BEST FOR: EARLY DISCOVERY',
        stickerVariant: 'review' as const,
        title: 'Assessment or Consultation',
        description: 'Review of requirements, feasibility, existing architecture, and solution options.',
      },
      {
        bestFor: 'BEST FOR: TURNKEY DELIVERY',
        stickerVariant: 'engineering-lab' as const,
        title: 'Project-Based Engagement',
        description: 'Defined scope, milestones, deliverables, and acceptance criteria agreed up front.',
      },
      {
        bestFor: 'BEST FOR: SINGLE-LINE VALIDATION',
        stickerVariant: 'value-improvement' as const,
        title: 'Pilot, Then Scale',
        description: 'A focused, measurable pilot on a single line or process before scaling.',
      },
      {
        bestFor: 'BEST FOR: LIFECYCLE UPTIME & CSV',
        stickerVariant: 'amc' as const,
        title: 'Ongoing Support & AMC',
        description:
          'Annual Maintenance Contracts (AMC) for Automation, OT/IT, and CSV—covering preventive health checks, SLA-backed troubleshooting, change control, and periodic validation reviews.',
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

// ============================================================================
// 4. INDIVIDUAL SERVICE DETAIL PAGES (/services/:slug — Services 01–08)
// ============================================================================

export const SERVICE_DETAIL_SHARED = {
  overviewOverline: 'SERVICE OVERVIEW',
  diagramTabLabel: 'System Architecture',
  photoTabLabel: 'Engineering Environment',
  keySolutionsOverline: 'DELIVERABLE TECHNICAL CAPABILITIES',
  keySolutionsTitle: 'Our Key Solutions',
  keySolutionsSubtitle:
    'Structured engineering capabilities delivered with transparent scope, concrete deliverables, and documented acceptance criteria:',
  outcomesNote: 'Strategic outcomes driven by disciplined execution:',
  frameworkPrefix: 'Framework Alignment: ',
  faqOverline: 'COMMON QUESTIONS',
};

export const AUTOMATION_SERVICE_PAGE: ServiceDetailContent = {
  slug: 'industrial-automation',
  serviceNumber: '01',
  eyebrow: 'SERVICE 01',
  title: 'Industrial & Process ',
  titleAccent: 'Automation',
  promise: 'Custom Automation Flows. Field Instrumentation to Supervisory Control.',
  intro:
    'SAPHELON develops tailored automation flows combining hardware, software, and analytics—delivering PLC and DCS programming, HMI/SCADA deployment, and complete field instrumentation and P&ID documentation.',
  overview: {
    title: 'Precision Control from Field Instrumentation to Supervisory Systems',
    subtitle: 'Robust PLC, DCS, SCADA, and instrumentation engineering built for zero-defect, maintainable plant operations.',
    narrative: [
      'Modern facilities rely on deterministic control systems that manage complex logic, safety interlocks, batching, and sequence coordination cleanly. SAPHELON engineers custom automation flows across leading PLC and DCS platforms—including Siemens, Allen-Bradley, Mitsubishi, Schneider, and Delta—paired with intuitive HMI/SCADA visualisations and process data logging.',
      'Beyond controller programming, we support your project from the field layer up with rugged field instrumentation engineering and full documentation packages—including Instrumentation Schedules, Hook-Up Diagrams, Instrument Indexes, and Piping & Instrumentation Diagrams (P&IDs)—through to FAT, SAT, and site commissioning.',
    ],
    diagramType: 'automation',
    highlights: [
      { label: 'Controllers', value: 'PLC & DCS' },
      { label: 'Platforms', value: 'Siemens / AB / Mitsubishi' },
      { label: 'Documentation', value: 'P&IDs & Hook-Ups' },
      { label: 'Commissioning', value: 'FAT / SAT' },
    ],
  },
  keySolutions: [
    {
      title: 'Custom Automation Flows & PLC/DCS Programming',
      visualType: 'plc',
      bullets: [
        'Bespoke automation flows combining industrial hardware, control software, and operational analytics',
        'Structured PLC and DCS programming (Siemens, Allen-Bradley, Mitsubishi, Schneider, Delta) in Ladder, FBD, and Structured Text',
        'Dedicated logic for machine safety, batching, sequence management, and multi-station coordination',
        'Standardised faceplates, PID loop tuning, and rationalised alarm management to reduce operator fatigue',
      ],
    },
    {
      title: 'HMI / SCADA Systems & Process Monitoring',
      visualType: 'scada',
      bullets: [
        'Supervisory Control and Data Acquisition (SCADA) and Human-Machine Interface (HMI) screens with live process mimics',
        'Continuous process monitoring, historian trend capture, and automated data logging',
        'Remote monitoring and IIoT integration connecting plant-floor controllers to operational dashboards',
        'Role-based operator access, batch event tracking, and clear diagnostic fault messaging',
      ],
    },
    {
      title: 'Field Instrumentation & P&ID Documentation',
      visualType: 'panel',
      bullets: [
        'Selection and integration of rugged field instrumentation engineered for demanding industrial environments',
        'Authoring of Piping & Instrumentation Diagrams (P&ID) and complete Instrument Indexes',
        'Detailed Instrumentation Schedules, cable/junction box routing, and Hook-Up Diagrams',
        'Loop sheet preparation and 4–20mA / smart transmitter calibration range definitions',
      ],
    },
    {
      title: 'Batch & Skid Automation (CIP/SIP & ISA-88)',
      visualType: 'batch',
      bullets: [
        'Modular recipe management, phase logic, and unit coordination structured according to ISA-88 standards',
        'Automated Clean-in-Place (CIP) and Steam-in-Place (SIP) cycle execution with temperature and conductivity verification',
        'Interlocked valve manifold control, dosing pumps, and tank level protections preventing cross-contamination',
        'Recipe setpoint verification and batch event logging for consistent multi-product processing',
      ],
    },
    {
      title: 'Legacy PLC & SCADA Migration',
      visualType: 'migration',
      bullets: [
        'Structured modernisation and replacement of obsolete PLCs, operator panels, and legacy SCADA systems',
        'Reverse engineering and translation of legacy control code into clean, maintainable modern architectures',
        'Phased cutover planning and retrofit engineering designed to minimise unplanned production downtime',
        'Pre-commissioning simulation and sequence verification against existing equipment behaviour',
      ],
    },
    {
      title: 'Fieldbus Networking & FAT/SAT Commissioning',
      visualType: 'testing',
      bullets: [
        'Industrial Ethernet (PROFINET, EtherNet/IP, Modbus TCP) and fieldbus (RS-485, Modbus RTU, Profibus-DP) topologies',
        'Variable Frequency Drive (VFD) and servo motion parameterisation and speed synchronisation',
        'Factory Acceptance Testing (FAT) with simulated I/O and fault injection prior to dispatch',
        'Site Acceptance Testing (SAT), cold/hot loop checks, and signed operational handover documentation',
      ],
    },
  ],
  areasHeading: 'What We Do',
  areas: [
    {
      title: 'Custom automation & system configuration',
      description:
        'Bespoke logic, safety, batching, and sequence management code tailored to your equipment and process flows.',
    },
    {
      title: 'PLC, DCS, HMI & SCADA engineering',
      description:
        'Programming and deployment across Siemens, Allen-Bradley, Mitsubishi, and other industrial control platforms.',
    },
    {
      title: 'Field instrumentation & documentation support',
      description:
        'Instrumentation Schedules, Hook-Up Diagrams, Instrument Indexes, and Piping & Instrumentation Diagrams (P&IDs).',
    },
    {
      title: 'Process monitoring, logging & IIoT bridge',
      description:
        'Reliable data logging, remote monitoring hooks, and fieldbus networking across drives and smart instruments.',
    },
    {
      title: 'Upgrades, migrations & FAT/SAT commissioning',
      description:
        'Migrating obsolete controllers and executing structured factory and site acceptance tests.',
    },
  ],
  deliverablesHeading: 'Typical Deliverables',
  deliverablesNote: 'Deliverables vary depending on the agreed scope of work:',
  deliverables: [
    'Functional descriptions & software design specifications',
    'Control logic source files & PLC/DCS program archives',
    'Configured HMI touchscreens and SCADA visual mimics',
    'P&IDs, Instrument Index, Instrumentation Schedules & Hook-Up Diagrams',
    'I/O schedules & alarm configuration matrices',
    'FAT and SAT test protocols, logs, and commissioning handover records',
  ],
  outcomesHeading: 'Outcomes We Aim For',
  outcomes: [
    'Zero-defect process execution with consistent, repeatable cycle control',
    'Complete instrumentation and control documentation for faster maintenance',
    'Seamless integration across field sensors, drives, PLCs, and SCADA',
    'Maintainable automation architectures ready for IIoT connectivity',
  ],
  faqHeading: 'Frequently Asked Questions',
  faq: [
    {
      question: 'Which PLC, DCS, and SCADA platforms do you support?',
      answer:
        'We work across major industrial platforms including Siemens, Allen-Bradley (Rockwell), Mitsubishi, Schneider Electric, and Delta, matching your plant standards and licensing.',
    },
    {
      question: 'Do you prepare instrumentation documentation such as P&IDs and Hook-Up diagrams?',
      answer:
        'Yes. We prepare Instrumentation Schedules, Instrument Indexes, Hook-Up Diagrams, and P&ID documentation alongside PLC/SCADA engineering.',
    },
    {
      question: 'Do you support FAT and SAT?',
      answer:
        'Yes. Structured Factory Acceptance Testing (FAT), Site Acceptance Testing (SAT), loop checking, and signed commissioning handover are core parts of our delivery.',
    },
  ],
  ctaHeading: 'Ready to Modernise Your Control & Instrumentation?',
  ctaText: 'Speak with our automation engineers about your PLC, SCADA, or plant instrumentation requirements.',
  ctaButtonText: 'Discuss an Automation Project',
};

export const IIOT_SERVICE_PAGE: ServiceDetailContent = {
  slug: 'iiot-industry-4-0',
  serviceNumber: '02',
  eyebrow: 'SERVICE 02',
  title: 'IIoT & Industrial ',
  titleAccent: 'Intelligence',
  promise: 'Industrial Intelligence for Plants That Run on Data.',
  intro:
    'Your plant already has the sensors, PLCs, and energy meters spinning. SAPHELON connects to the equipment you already own and brings OEE/MEE tracking, downtime CAPA analysis, energy intelligence, and 5-layer edge connectivity into one live operational view—while the shift is still running.',
  overview: {
    title: 'Connect Existing Machines. Turn Telemetry into Shift-Level Decisions.',
    subtitle: '5-layer OT-to-Edge Industrial Intelligence engineered to run alongside your SCADA, CMMS, and BI systems.',
    narrative: [
      'Most plants only discover energy waste, unrecorded micro-stops, or machine bottlenecks after the month closes. SAPHELON Industrial Intelligence connects non-invasively to your installed base—speaking Modbus TCP/RTU, OPC-UA, MQTT, RS-485, EtherNet/IP, PROFINET, BACnet, REST API, and WebSockets across Siemens, Rockwell, Schneider, Mitsubishi, and Delta controls.',
      'Deploy one module or scale across the plant. Whether hosted on-premise, in the cloud, or fully air-gapped inside your OT network, data quality is validated at the edge so your operations stay resilient without requiring permanent cloud connectivity.',
    ],
    diagramType: 'iiot',
    highlights: [
      { label: 'Protocols', value: 'OPC-UA / MQTT / Modbus' },
      { label: 'Core Modules', value: 'OEE, MEE & Energy' },
      { label: 'Deployment', value: 'On-Prem / Cloud / Air-Gap' },
      { label: 'Rollout', value: 'Phased in Weeks' },
    ],
  },
  keySolutions: [
    {
      title: 'Smart Manufacturing & Process Excellence (OEE / MEE)',
      visualType: 'oee',
      bullets: [
        'Real-time Overall Equipment Effectiveness (OEE) and MEE calculated automatically across lines and shifts',
        'Categorised downtime analysis with integrated Corrective and Preventive Action (CAPA) workflows',
        'Capacity utilisation tracking, shift pacing, and AI-assisted root-cause analysis on downtime events',
        'Auto-generated shift, daily, and weekly operational reports replacing manual paper tallies',
      ],
    },
    {
      title: 'Energy Intelligence & Sustainability Monitoring',
      visualType: 'alerts',
      bullets: [
        'Electrical telemetry: kW, kVAR, kVA, power factor, voltage, current, THD, and harmonics per feeder or machine',
        'Multi-utility tracking across steam, compressed air, water, gas, and solar generation against grid draw',
        'Specific energy consumption per unit, tonne, or batch and real-time energy cost per shift',
        'Idle-waste detection highlighting machines consuming power while running unloaded or stopped',
      ],
    },
    {
      title: '5-Layer End-to-End Connectivity & Edge Intelligence',
      visualType: 'edge',
      bullets: [
        'Field & Control layers: sensors, energy meters, ACBs/MCCBs, PLCs, and industrial gateways (Modbus, OPC-UA, PROFINET, EtherNet/IP, BACnet)',
        'Network & Server layers: Ethernet/IP and fibre backbones feeding on-premise, cloud, or air-gapped OT servers',
        'Edge Intelligence: local data-quality validation, store-and-forward buffering, and edge FFT/anomaly baselines',
        'Coexists alongside SCADA, CMMS, and BI systems—providing intelligence without replacing systems of record',
      ],
    },
    {
      title: 'Electronic Logbooks (e-Logbooks)',
      visualType: 'logbook',
      bullets: [
        'Digitised shift handover logs and equipment event tracking replacing paper-based shop-floor records',
        'Standardised entries for line cleaning, minor stoppages, tooling changes, and maintenance checks',
        'Role-based digital sign-offs with immutable timestamps strengthening traceability and accountability',
        'Instant historical query filters and automated PDF shift summaries for plant leadership',
      ],
    },
    {
      title: 'Digital Weighing & Scale Integration',
      visualType: 'scale',
      bullets: [
        'Direct serial (RS-232/485) and Ethernet data capture from industrial bench scales and platform balances',
        'Automated tare, gross, and net weight recording removing manual transcription errors',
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
        'Finished goods production counts and real-time scrap updates synced to enterprise planning',
        'Standardised REST APIs, WebSockets, and database connectors avoiding vendor lock-in',
      ],
    },
  ],
  areasHeading: 'How SAPHELON Connects Your Plant',
  areas: [],
  subSections: [
    {
      heading: 'Part 1: Five-Layer End-to-End Connectivity',
      subheading: 'Works with your existing machines—no rip-and-replace required.',
      items: [
        {
          title: '1. Field Layer',
          description:
            'Sensors, energy meters, ACBs and MCCBs on Modbus RS-485 loops, alongside existing PLCs and plant cameras.',
        },
        {
          title: '2. Control & Protocol Gateways',
          description:
            'Industrial gateways speaking Modbus TCP/IP & RTU, OPC-UA, MQTT, RS-485, EtherNet/IP, PROFINET, BACnet, REST API, and WebSockets.',
        },
        {
          title: '3. Resilient Plant Network',
          description:
            'Segmented Ethernet/IP backbones and fibre links between panel rooms preserving strict OT security.',
        },
        {
          title: '4. Flexible Server Deployment',
          description:
            'Deploy on-premise, in your cloud tenancy, or fully air-gapped inside the OT network under data-residency policies.',
        },
        {
          title: '5. Edge Intelligence',
          description:
            'Data quality validation, store-and-forward buffering, and local FFT/anomaly baselines that operate even without constant cloud links.',
        },
      ],
    },
    {
      heading: 'Part 2: Why Plants Choose This Architecture',
      subheading: 'Built around practical plant operations and backed by automation expertise.',
      items: [
        {
          title: 'Works with your installed base',
          description:
            'Connects cleanly to Rockwell, Schneider, Siemens, Mitsubishi, and Delta controllers without replacing equipment.',
        },
        {
          title: 'Works alongside existing systems',
          description:
            'Complements your existing SCADA, CMMS, MES, and BI platforms rather than forcing disruptive replacements.',
        },
        {
          title: 'Deploy in weeks, expand by value',
          description:
            'Start with one critical machine, production line, or electrical feeder and scale across plants once proven.',
        },
        {
          title: 'Real-time shift accountability',
          description:
            'Unifies OEE/MEE, downtime CAPA, energy cost per unit, and digital logbooks in one live operational view.',
        },
      ],
    },
  ],
  principles: [
    'Start Small. Scale with Evidence — Begin with one critical machine, line, or utility feeder, verify live OEE and energy visibility within weeks, and expand across your plant.',
  ],
  deliverablesHeading: 'Typical Deliverables',
  deliverablesNote: 'Deliverables vary depending on the agreed scope of work:',
  deliverables: [
    'Machine connectivity audit & 5-layer OT/IT architecture diagram',
    'Edge gateway configuration, protocol mapping & signal definitions',
    'Live OEE/MEE, downtime CAPA & shift reporting dashboards',
    'Energy intelligence views (electrical parameters, utilities & idle waste)',
    'e-Logbook workflow configuration & weighing scale interfaces',
    'MES/ERP REST/WebSocket bridges & operational handover documentation',
  ],
  outcomesHeading: 'Outcomes We Aim For',
  outcomes: [
    'Same-shift visibility into OEE losses, bottlenecks, and downtime root causes',
    'Real-time control over energy waste across feeders, lines, and plant utilities',
    'Elimination of manual shift tallies and paper logbook delays',
    'Secure, scalable data foundations ready for predictive AI analytics',
  ],
  faqHeading: 'Frequently Asked Questions',
  faq: [
    {
      question: 'Do we have to replace our existing PLCs, meters, or SCADA?',
      answer:
        'No. Our connectivity layer works with your installed base over Modbus, OPC-UA, MQTT, PROFINET, EtherNet/IP, and RS-485—running alongside your existing SCADA, CMMS, and ERP systems.',
    },
    {
      question: 'Where is our operational data stored?',
      answer:
        'Your data stays where your governance policies dictate—on-premise, in your cloud tenancy, or fully air-gapped inside your OT network.',
    },
    {
      question: 'Can we start with just OEE or Energy Intelligence on one line?',
      answer:
        'Yes. You can deploy a single module on one critical machine or feeder in weeks and expand across additional modules and lines on the same gateway and data layer.',
    },
  ],
  ctaHeading: 'Turn Your Plant Telemetry into Shift-Level Decisions',
  ctaText: 'Speak with our IIoT team to map your existing machines, energy meters, and OEE goals.',
  ctaButtonText: 'Explore Industrial Intelligence',
};

export const AI_SERVICE_PAGE: ServiceDetailContent = {
  slug: 'artificial-intelligence',
  serviceNumber: '03',
  eyebrow: 'SERVICE 03',
  title: 'AI, Vision & ',
  titleAccent: 'Immersive Analytics',
  promise: 'Predict Failures Early. Turn CCTV & SOPs into Actionable Intelligence.',
  intro:
    'SAPHELON applies AI/ML predictive maintenance, real-time Vision safety and operations analytics, AR/VR digital twins, and technical RAG knowledge search—solving concrete plant bottlenecks from vibration monitoring to floor safety and operator training.',
  overview: {
    title: 'Predictive Asset Health, Vision Intelligence & Digital Twins for Industry',
    subtitle: 'Practical AI, video analytics, and immersive AR/VR modules engineered around real plant equipment and SOPs.',
    narrative: [
      'Critical machines rarely fail without early physical symptoms, and most plant CCTV footage goes completely unreviewed. SAPHELON turns triaxial vibration, temperature, and acoustic telemetry into early warning health scores and Remaining Useful Life (RUL) indicators—while converting existing plant cameras into live PPE, safety, fire/smoke, dock, and ANPR alerts.',
      'Alongside predictive and vision analytics, our Immersive Intelligence capabilities transform your SOPs, drawings, and P&IDs into interactive VR training simulators, AR field assistance overlays, and 3D plant layout twins—paired with private RAG search across technical manuals and batch records.',
    ],
    diagramType: 'ai',
    highlights: [
      { label: 'Maintenance', value: 'Health Score & RUL' },
      { label: 'Vision IQ', value: 'Safety / PPE / ANPR' },
      { label: 'Immersive', value: 'AR / VR Digital Twins' },
      { label: 'Knowledge', value: 'Private RAG Search' },
    ],
  },
  keySolutions: [
    {
      title: 'AI/ML Predictive Maintenance & Asset Health',
      visualType: 'anomaly',
      bullets: [
        'Models learn each machine’s normal operating profile from triaxial vibration, temperature, and noise streams',
        'Per-machine Asset Health Score (0–100) with historical degradation trends and early-warning alerts',
        'Automatic diagnostics and maintenance recommendations detailing fault type, risk level, and corrective actions',
        'Remaining Useful Life (RUL) tracking showing estimated days to warning and critical thresholds',
      ],
    },
    {
      title: 'Vision IQ — Safety, Security & Operations Analytics',
      visualType: 'vision',
      bullets: [
        'Turns existing plant CCTV feeds into real-time safety, security, and operational intelligence',
        'Automated PPE compliance detection, restricted-zone intrusion alerts, and fire/smoke detection',
        'Cargo and loading dock operational monitoring plus Automated Number Plate Recognition (ANPR) vehicle tracking',
        'Low-latency edge video inference integrated directly with plant notification ladders and dashboards',
      ],
    },
    {
      title: 'Immersive Intelligence — AR/VR & Digital Twins',
      visualType: 'workflow',
      bullets: [
        'VR simulation training allowing operators to practise real procedures safely until sequences become muscle memory',
        'AR field assistance overlaying instructions and highlighted machine parts directly on physical equipment',
        'SOP-to-3D animation converting written procedures, drawings, and P&IDs into step-by-step visual guides',
        'Safety & emergency simulators (fire response, high-voltage work, working at height) and 3D plant layout testing',
      ],
    },
    {
      title: 'Document Extraction & Batch Record Processing',
      visualType: 'extraction',
      bullets: [
        'Automated extraction of structured figures, tables, and test data from scanned engineering PDFs and batch records',
        'Optical Character Recognition (OCR) combined with layout-aware parsing for vendor Certificates of Analysis (COA)',
        'Automated tolerance checks comparing extracted parameters against expected process specifications',
        'Direct export of validated structured records into SQL databases, ERP systems, and dashboards',
      ],
    },
    {
      title: 'RAG Knowledge Search & Technical Query',
      visualType: 'rag',
      bullets: [
        'Retrieval-Augmented Generation (RAG) indexing Standard Operating Procedures (SOPs), manuals, and maintenance logs',
        'Natural-language search enabling technicians to query troubleshooting steps and parameters in seconds',
        'Verifiable answers with exact source citations and page references to prevent hallucinations',
        'Private on-premise or dedicated cloud vector storage preserving strict technical IP confidentiality',
      ],
    },
    {
      title: 'Use-Case Discovery & Data Readiness Audits',
      visualType: 'discovery',
      bullets: [
        'Structured technical discovery evaluating plant bottlenecks to prioritise high-impact AI initiatives',
        'Data readiness audit assessing sensor sampling rates, timestamp alignment, and CCTV/document coverage',
        'Focused proof-of-concept (PoC) scoping with clear operational acceptance criteria before full rollout',
        'Human-in-the-loop review workflows embedding model predictions into daily operator and maintenance tools',
      ],
    },
  ],
  principles: [
    'Start with the operational bottleneck — We target measurable maintenance, safety, training, or knowledge friction before selecting models.',
    'Validate data & edge readiness first — We audit sensor quality, camera angles, and SOP coverage prior to deployment.',
    'Prove value on a tight scope — Pilot on critical assets or a single zone before scaling across facilities.',
  ],
  areasHeading: 'What We Do',
  areas: [
    {
      title: 'Predictive maintenance & asset health',
      description:
        'Triaxial vibration, temperature, and acoustic pattern analytics producing Asset Health Scores, diagnostics, and RUL estimates.',
    },
    {
      title: 'Vision IQ safety & dock analytics',
      description:
        'Real-time PPE detection, zone intrusion, fire/smoke alerts, cargo/dock monitoring, and ANPR on existing CCTV cameras.',
    },
    {
      title: 'Immersive AR/VR & digital twins',
      description:
        'VR SOP training, AR field overlays, 3D animations from P&IDs, emergency simulators, and 3D plant layout models.',
    },
    {
      title: 'Document extraction & RAG search',
      description:
        'Structured extraction from COAs and batch sheets plus cited natural-language search across engineering SOPs and manuals.',
    },
  ],
  deliverablesHeading: 'Typical Deliverables',
  deliverablesNote: 'Deliverables vary depending on the agreed scope of work:',
  deliverables: [
    'AI use-case & data/camera readiness assessment',
    'Predictive Asset Health Score, fault diagnostics & RUL dashboards',
    'Vision IQ safety, PPE, fire/smoke & ANPR alert pipelines',
    'VR training modules, AR field guides & 3D plant twin assets',
    'Private RAG knowledge index & document extraction pipelines',
    'Solution architecture & operator/maintenance handover documentation',
  ],
  outcomesHeading: 'Outcomes We Aim For',
  outcomes: [
    'Planned maintenance ahead of unexpected equipment breakdowns',
    'Continuous, automated visibility into plant safety, PPE, and gate/dock operations',
    'Faster, repeatable operator onboarding without competing with live production hours',
    'Instant access to cited SOPs and automated document data capture',
  ],
  faqHeading: 'Frequently Asked Questions',
  faq: [
    {
      question: 'Can Vision IQ work with our existing plant CCTV cameras?',
      answer:
        'Yes. We evaluate camera placement, resolution, and lighting during discovery so analytics can run over existing RTSP/IP camera streams where suitable.',
    },
    {
      question: 'How do you build AR/VR training and digital twins?',
      answer:
        'We convert your existing SOPs, engineering drawings, and P&IDs into interactive 3D equipment models, step-by-step animations, and safe VR simulation scenarios.',
    },
    {
      question: 'How is our plant data and IP protected?',
      answer:
        'Models, camera feeds, and RAG knowledge indices can run on-premise inside your facility network or in dedicated private cloud environments according to your IT governance.',
    },
  ],
  ctaHeading: 'Explore Predictive, Vision & Immersive AI for Your Plant',
  ctaText: 'Discuss your maintenance, safety vision, or AR/VR training use cases with our engineering team.',
  ctaButtonText: 'Explore AI & Vision Capabilities',
};

export const SOFTWARE_SERVICE_PAGE: ServiceDetailContent = {
  slug: 'software-solutions',
  serviceNumber: '04',
  eyebrow: 'SERVICE 04',
  title: 'Software Solutions, WMS & ',
  titleAccent: 'Modernisation',
  promise: 'Custom Control Modules, WMS & Software Built Around Real Operations.',
  intro:
    'SAPHELON builds bespoke operational software—from customised control modules and live OEE/downtime dashboards to Asset Traceability & Warehouse Management Systems (WMS), OT/IT API bridges, and phased modernisation of legacy desktop tools.',
  overview: {
    title: 'Custom Control Software, Asset Traceability & Legacy Modernisation',
    subtitle:
      'Replace fragile spreadsheets and legacy tools with real-time control modules, OEE portals, WMS, and maintainable web platforms.',
    narrative: [
      'Every plant has critical workflows—dispatch, material traceability, shift checklists, downtime reviews, and custom equipment interfaces—that off-the-shelf software fails to match. Teams end up bridging the gap with fragile spreadsheets, outdated desktop tools, and manual re-entry.',
      'SAPHELON engineers tailored web applications, customised operational control modules, OEE/downtime dashboards, and real-time Warehouse Management & Asset Traceability Systems (WMS) using React, TypeScript, and resilient REST/WebSocket APIs—and modernises legacy software cleanly in phased cutovers. For dedicated legacy re-platforming programmes, explore our Application Modernisation track (/services/application-modernisation).',
    ],
    diagramType: 'software',
    highlights: [
      { label: 'Control UI', value: 'Custom Dashboards' },
      { label: 'Operations', value: 'OEE & Downtime' },
      { label: 'Logistics', value: 'Asset & WMS' },
      { label: 'Stack', value: 'React / REST / WS' },
    ],
  },
  keySolutions: [
    {
      title: 'Customised Control Modules & Dashboards',
      visualType: 'web-app',
      bullets: [
        'Digitally control every aspect of plant workflows through bespoke, role-based web modules',
        'Responsive interfaces built with React, TypeScript, and accessible UI component architectures',
        'Granular Role-Based Access Control (RBAC) separating operators, supervisors, and engineering admins',
        'High-performance backend services with relational databases and structured audit logging',
      ],
    },
    {
      title: 'OEE, Downtime & Operational Reporting',
      visualType: 'dashboard',
      bullets: [
        'Clear operational portals surfacing OEE, downtime metrics, bottleneck trends, and shift throughput',
        'Automated scheduled report generation in PDF and Excel formats delivered to plant stakeholders',
        'Interactive filtering, historical trend comparisons, and line-by-line drill-downs into production logs',
        'Real-time WebSocket updates refreshing browser views with sub-second telemetry latency',
      ],
    },
    {
      title: 'Asset Traceability & Warehouse Management (WMS)',
      visualType: 'internal-tools',
      bullets: [
        'Real-time Warehouse Management Systems (WMS) tracking raw materials, WIP, and finished goods',
        'Barcode, QR, and RFID asset traceability linking batch genealogy, pallet movements, and dispatch',
        'Centralised relational storage eliminating version confusion and manual stock spreadsheets',
        'Strict schema validation and business-rule checks preventing incomplete inventory entries',
      ],
    },
    {
      title: 'Digital Shift & Quality Checklists',
      visualType: 'checklist',
      bullets: [
        'Mobile and tablet-optimised digital checklists replacing paper clipboards on the production floor',
        'Required validation prompts with photo attachments, tolerance checks, and supervisor sign-offs',
        'Instant alert triggering when recorded parameters fall outside quality or safety limits',
        'Searchable, tamper-evident historical records supporting internal audits and compliance reviews',
      ],
    },
    {
      title: 'OT / IT API Integrations',
      visualType: 'api',
      bullets: [
        'Secure data pipelines linking industrial control networks (SCADA, PLC, historians) with enterprise IT and ERP',
        'Standardised RESTful and WebSocket API endpoints documented with OpenAPI specifications',
        'Resilient message queue architectures ensuring zero telemetry loss during network interruptions',
        'Automated synchronisation of shift schedules, work orders, and inventory counts across platforms',
      ],
    },
    {
      title: 'Application Modernisation & Refactoring',
      visualType: 'modernisation',
      bullets: [
        'Auditing, refactoring, and upgrading legacy internal web tools, desktop software, and macro spreadsheets',
        'Database migrations from legacy desktop files (Access, legacy SQL) to modern scalable engines',
        'Containerised packaging (Docker) enabling reliable deployment across on-premise servers or cloud',
        'Complete technical documentation, source handover, and administrator runbooks',
      ],
    },
  ],
  areasHeading: 'What We Do',
  areas: [
    {
      title: 'Customised control modules',
      description:
        'Bespoke web dashboards and operational modules built around your exact shop-floor and business workflows.',
    },
    {
      title: 'OEE & downtime metrics',
      description:
        'Live visibility into line bottlenecks, shift totals, and productivity trends with automated reporting.',
    },
    {
      title: 'Asset traceability & WMS',
      description:
        'Real-time warehouse management, barcode/RFID tracking, and material genealogy across plant operations.',
    },
    {
      title: 'OT/IT APIs & legacy modernisation',
      description:
        'Connecting plant-floor systems to enterprise tools and refactoring legacy desktop software in phased cutovers.',
    },
  ],
  deliverablesHeading: 'Typical Deliverables',
  deliverablesNote: 'Deliverables vary depending on the agreed scope of work:',
  deliverables: [
    'User requirements & technical specification document',
    'Responsive interface wireframes & interactive prototypes',
    'Working web application, WMS module, or OEE portal with documented source code',
    'API documentation & relational database schema diagrams',
    'Role-based access matrix & security guidelines',
    'Deployment scripts & administrator handover runbooks',
  ],
  standardsNote:
    'Looking for a dedicated legacy desktop, MS Access, or spreadsheet re-platforming programme? Visit our Application Modernisation track (/services/application-modernisation) for full phased cutover and CSV-ready migration details.',
  outcomesHeading: 'Outcomes We Aim For',
  outcomes: [
    'Unified visibility across production, warehouse, and engineering workflows',
    'Elimination of fragile spreadsheets and manual data re-entry',
    'Real-time traceability from raw material receipt through finished dispatch',
    'Maintainable software systems owned and operated cleanly by your team',
  ],
  faqHeading: 'Frequently Asked Questions',
  faq: [
    {
      question: 'Can you build WMS and asset traceability integrated with our plant floor?',
      answer:
        'Yes. We design real-time Warehouse Management Systems and asset traceability modules connected directly to barcode/RFID scanners, weighing scales, PLCs, and your ERP.',
    },
    {
      question: 'Who owns the software and source code?',
      answer:
        'Ownership, licensing terms, and IP rights are explicitly defined in the statement of work. SAPHELON delivers documented source code upon project completion.',
    },
    {
      question: 'Can you modernise our existing desktop tools or Access/Excel systems?',
      answer:
        'Yes. We audit existing business logic, migrate data cleanly to modern relational databases, and roll out browser-based replacements in phased cutovers.',
    },
  ],
  ctaHeading: 'Need Custom Control Software, WMS, or Modernisation?',
  ctaText: 'Discuss your workflow, traceability, or legacy modernisation requirements with our software team.',
  ctaButtonText: 'Discuss a Software Requirement',
};

export const PANEL_DESIGN_SERVICE_PAGE: ServiceDetailContent = {
  slug: 'control-panel-design',
  serviceNumber: '05',
  eyebrow: 'SERVICE 05',
  title: 'PLC Control Panel ',
  titleAccent: 'Engineering',
  promise: 'PLC-Related Panel Engineering, Schematics & FAT Testing.',
  intro:
    'SAPHELON provides PLC-related control panel engineering—delivering electrical schematic design, General Arrangement (GA) layouts, I/O schedules, Bill of Materials (BOM) selection, wiring documentation, and panel testing & FAT records. Physical enclosure manufacturing is coordinated through partner panel builders.',
  overview: {
    title: 'PLC Control Panel Engineering, Schematics & Testing Documentation',
    subtitle:
      'Complete electrical engineering packages, PLC/HMI panel integration, and Factory Acceptance Testing (FAT)—built right before assembly.',
    narrative: [
      'Reliable automation begins with clean PLC panel engineering before a single wire is terminated. SAPHELON engineers multi-sheet electrical schematics, Single Line Diagrams (SLD), General Arrangement (GA) layouts, I/O lists, and terminal schedules with strict segregation between AC power distribution and sensitive 24V DC instrumentation signals.',
      'We deliver turnkey PLC-related panel engineering, testing, and FAT documentation—supporting panel testing, continuity checks, and PLC/HMI verification alongside your preferred fabrication partner (SAPHELON focuses on engineering, integration, and testing rather than standalone sheet-metal enclosure manufacturing).',
    ],
    diagramType: 'panel-design',
    highlights: [
      { label: 'Focus', value: 'PLC Control Panels' },
      { label: 'Signal Safety', value: 'AC / DC Segregation' },
      { label: 'Deliverables', value: 'Schematics, GA & BOM' },
      { label: 'Verification', value: 'Panel Testing & FAT' },
    ],
  },
  keySolutions: [
    {
      title: 'PLC Panel Specification & Requirement Review',
      visualType: 'discovery',
      bullets: [
        'Operational voltage, fault-level withstand, and power distribution review for PLC & automation panels',
        'Enclosure ingress protection (IP) selection aligned to ambient plant floor conditions',
        'Thermal load estimation, heat dissipation, and cooling fan/air conditioner sizing',
        'Emergency stop and safety relay loop engineering tailored to machine hazards',
      ],
    },
    {
      title: 'Electrical Schematics & Single Line Diagrams',
      visualType: 'panel',
      bullets: [
        'Multi-sheet electrical schematics for three-phase power, PLC control, and auxiliary circuits',
        'Single Line Diagrams (SLD) detailing incoming switchgear, circuit breakers, and busbars',
        'Standardised wire numbering, line cross-references, and component tag designations',
        'Segregated DC power supply circuits with surge protection devices (SPD) and distribution',
      ],
    },
    {
      title: 'I/O Lists & Signal Conditioning',
      visualType: 'plc',
      bullets: [
        'Input/output (I/O) schedules mapping digital inputs, digital outputs, and analog channels',
        'Signal definitions for RTDs, thermocouples, 4–20mA loops, encoders, and load cells',
        'Field sensor power budgeting, fuse protection, and PLC module channel assignments',
        'Multi-pair cable schedules and field junction box (JB) interconnection drawings',
      ],
    },
    {
      title: 'Panel Layout & General Arrangement (GA)',
      visualType: 'panel',
      bullets: [
        'Dimensional GA drawings showing door elevations, mounting plates, and gland plate layouts',
        'Ergonomic component spacing ensuring adequate clearance for cable bending and airflow',
        'DIN-rail layout, wire duct routing channels, and segregated trunking pathways',
        'Door cutouts and mounting details for HMIs, pushbuttons, pilot lamps, and selector switches',
      ],
    },
    {
      title: 'BOM & Component Selection',
      visualType: 'checklist',
      bullets: [
        'Itemised Bill of Materials (BOM) specifying vendor part numbers, quantities, and electrical ratings',
        'Vendor-neutral component selection across Siemens, Schneider, ABB, Rockwell, and Phoenix Contact',
        'Sizing of contactors, Motor Protection Circuit Breakers (MPCB), VFDs, and overload relays',
        'Terminal block schedules with test disconnect, fused, and grounding terminal designations',
      ],
    },
    {
      title: 'Wiring Schedules & As-Built Redlines',
      visualType: 'migration',
      bullets: [
        'Point-to-point terminal connection schedules, wire ferruling tags, and field cable tables',
        'Earthing and shielding specifications for low-voltage instrumentation and VFD motor cables',
        'Site surveys and reverse engineering of existing panels to convert paper redlines into clean CAD sets',
        'Revision-controlled as-built schematic archives for plant maintenance teams',
      ],
    },
    {
      title: 'Panel Testing & FAT Documentation',
      visualType: 'testing',
      bullets: [
        'Engineering supervision during partner-built panel wiring and assembly',
        'Cold-wire continuity checks, point-to-point verification, and insulation checks prior to power-up',
        'Live power sequencing, PLC/HMI rack diagnostics, and simulated I/O functional tests',
        'Formal Factory Acceptance Test (FAT) protocols, discrepancy logs, and pre-dispatch punch-lists',
      ],
    },
  ],
  areasHeading: 'What We Do',
  areas: [
    {
      title: 'PLC panel schematic & SLD design',
      description:
        'Multi-sheet schematics covering power distribution, PLC control loops, safety interlocks, and auxiliary circuits.',
    },
    {
      title: 'GA layouts, I/O schedules & BOMs',
      description:
        'Dimensional internal layouts, DIN rail/duct spacing, door HMI cutouts, and complete itemised BOMs.',
    },
    {
      title: 'Wiring documentation & as-built updates',
      description:
        'Point-to-point terminal schedules, ferruling designations, and CAD updates for legacy panels.',
    },
    {
      title: 'Panel testing & FAT documentation',
      description:
        'Continuity verification, simulated I/O checks, FAT protocol execution, and partner-build supervision.',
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
    'Panel testing records & FAT documentation packages',
  ],
  standardsNote:
    'SAPHELON specialises in PLC-related control panel engineering, electrical schematics, BOM specification, panel testing, and FAT documentation. Standalone sheet-metal fabrication and general panel manufacturing are not performed in-house; physical enclosure assembly is carried out through qualified fabrication partners or your preferred panel shop.',
  scopeNotes: [
    'Our focus is on design accuracy, safe power/signal segregation, and clear documentation that eliminates wiring errors.',
    'We coordinate directly with partner panel builders to inspect wiring, execute PLC panel testing, and complete FAT sign-off before site delivery.',
  ],
  outcomesHeading: 'Outcomes We Aim For',
  outcomes: [
    'Zero wiring ambiguity during panel assembly and site termination',
    'Safe physical segregation between AC power distribution and sensitive PLC/instrumentation signals',
    'Complete FAT-tested PLC control panels ready for smooth site commissioning',
    'Accurate as-built schematics that accelerate maintenance and future line upgrades',
  ],
  faqHeading: 'Frequently Asked Questions',
  faq: [
    {
      question: 'Does SAPHELON manufacture control panel enclosures in-house?',
      answer:
        'No — SAPHELON does not perform standalone sheet-metal or general panel manufacturing. We deliver PLC-related control panel engineering, schematics, GA layouts, BOMs, PLC/HMI integration, and panel testing & FAT documentation, working alongside qualified fabrication partners for physical enclosure assembly.',
    },
    {
      question: 'Can you update old paper drawings for an existing PLC panel?',
      answer:
        'Yes. We conduct site surveys, trace existing terminal wiring, and convert outdated or redlined paper drawings into clean, maintainable CAD schematics.',
    },
    {
      question: 'Which PLC and switchgear brands do you support?',
      answer:
        'We work vendor-neutrally across major industrial brands including Siemens, Allen-Bradley (Rockwell), Mitsubishi, Schneider Electric, ABB, and Phoenix Contact.',
    },
  ],
  ctaHeading: 'Need Precision PLC Control Panel Engineering?',
  ctaText: 'Speak with our engineers about PLC panel schematics, BOMs, and FAT documentation.',
  ctaButtonText: 'Discuss PLC Panel Engineering',
};

export const PLANT_ENGINEERING_SERVICE_PAGE: ServiceDetailContent = {
  slug: 'plant-engineering',
  serviceNumber: '06',
  eyebrow: 'SERVICE 06',
  title: 'Plant, Electrical & ',
  titleAccent: 'Mechanical Engineering',
  promise: 'Concept-to-Commissioning Multidisciplinary Plant Engineering.',
  intro:
    'SAPHELON delivers full-scale plant, electrical, and mechanical engineering solutions—spanning process layout and plant simulation, HV/LV power and MCC design, 3D CAD modelling, HVAC and thermal stress analysis, and energy-efficiency audits.',
  overview: {
    title: 'Integrated Plant, Power & Mechanical Engineering for Operational Excellence',
    subtitle:
      'From Process Flow Diagrams (PFD) and electrical load studies to 3D CAD models and substation commissioning.',
    narrative: [
      'Greenfield expansions and brownfield plant upgrades demand seamless coordination across process layout, utility sizing, electrical power distribution, and mechanical equipment engineering. When these disciplines work in silos, projects suffer rework, space clashes, and energy inefficiencies.',
      'SAPHELON unites plant engineering, electrical power design, and 3D mechanical CAD simulation under one engineering roof—focusing on process optimisation, safety systems integration, cost efficiency, and practical retrofit execution.',
    ],
    diagramType: 'plant-engineering',
    highlights: [
      { label: 'Plant', value: 'Layout & Simulation' },
      { label: 'Electrical', value: 'HV/LV, MCC & Arc Flash' },
      { label: 'Mechanical', value: 'AutoCAD / SolidWorks' },
      { label: 'Audits', value: 'Energy & Thermal' },
    ],
  },
  keySolutions: [
    {
      title: 'Plant Engineering & Process Simulation',
      visualType: 'discovery',
      bullets: [
        'Process layout design, Process Flow Diagrams (PFD), and end-to-end plant simulation',
        'Utility engineering design across steam, compressed air, chilled water, and process piping',
        'Machinery and equipment selection aligned to throughput, maintainability, and lifecycle cost',
        'Safety systems integration alongside environmental and energy-efficiency audits',
      ],
    },
    {
      title: 'Electrical Engineering Solutions (HV / LV & MCC)',
      visualType: 'panel',
      bullets: [
        'High and low voltage (HV/LV) electrical system architecture and load calculations',
        'Motor Control Centre (MCC) engineering, feeder scheduling, and switchgear coordination',
        'Arc flash analysis, earthing/grounding studies, and short-circuit protection reviews',
        'Industrial substation design, installation supervision, and commissioning support',
      ],
    },
    {
      title: 'Mechanical Engineering & Equipment Design',
      visualType: 'plc',
      bullets: [
        'Industrial rotating and fluid equipment engineering covering pumps, fans, and compressors',
        'HVAC and industrial ducting systems engineered for cleanrooms, process halls, and utilities',
        'Retrofit and equipment replacement planning designed around live plant constraints',
        'Detailed fabrication drawings, tolerances, and mechanical bill of materials',
      ],
    },
    {
      title: '3D CAD Modelling, Piping & Stress Analysis',
      visualType: 'workflow',
      bullets: [
        'Detailed 3D mechanical and plant modelling using AutoCAD and SolidWorks',
        'Piping flexibility and thermal stress analysis preventing expansion and vibration failures',
        'Structural and mechanical finite-element analysis for skids, supports, and platforms',
        'Clash detection and digital walk-through models prior to site fabrication',
      ],
    },
  ],
  areasHeading: 'What We Do',
  areas: [
    {
      title: 'Plant layout, utilities & energy audits',
      description:
        'Process simulation, PFD authoring, utility sizing, safety integration, and environmental/energy audits.',
    },
    {
      title: 'HV/LV power, MCCs & substations',
      description:
        'Electrical load calculations, Motor Control Centres, arc flash & grounding studies, and substation commissioning.',
    },
    {
      title: 'Mechanical systems & HVAC',
      description:
        'Pumps, fans, compressors, HVAC/ducting engineering, and brownfield retrofit planning.',
    },
    {
      title: '3D CAD & simulation (AutoCAD / SolidWorks)',
      description:
        '3D mechanical modelling alongside piping, thermal, and structural stress analysis.',
    },
  ],
  deliverablesHeading: 'Typical Deliverables',
  deliverablesNote: 'Deliverables vary depending on the agreed scope of work:',
  deliverables: [
    'Process Flow Diagrams (PFD) & plant simulation reports',
    'Electrical load calculations, SLDs, MCC schedules & arc flash studies',
    '3D CAD assemblies & fabrication drawings (AutoCAD / SolidWorks)',
    'Piping, thermal & structural stress analysis reports',
    'Utility engineering, HVAC ducting & equipment sizing sheets',
    'Energy-efficiency audit findings & retrofit execution plans',
  ],
  outcomesHeading: 'Outcomes We Aim For',
  outcomes: [
    'Clash-free plant layouts and right-sized utility and electrical infrastructure',
    'Safer, resilient HV/LV power distribution with verified grounding and arc flash margins',
    'Lower energy consumption through targeted utility and mechanical efficiency upgrades',
    'Faster brownfield retrofits backed by accurate 3D CAD and simulation models',
  ],
  faqHeading: 'Frequently Asked Questions',
  faq: [
    {
      question: 'Which CAD and engineering tools does SAPHELON support?',
      answer:
        'We prepare 2D/3D mechanical and plant models in AutoCAD and SolidWorks alongside electrical load, arc flash, thermal, and piping stress analysis deliverables.',
    },
    {
      question: 'Can you handle brownfield plant retrofits without halting operations?',
      answer:
        'Yes. We perform site surveys, model existing clearances in 3D CAD, and plan phased electrical and mechanical cutovers around scheduled shutdown windows.',
    },
    {
      question: 'How does Plant Engineering connect with your Automation and IIoT teams?',
      answer:
        'Our plant, electrical, and mechanical engineers collaborate directly with our PLC/SCADA and IIoT specialists—ensuring PFDs, P&IDs, MCCs, instrumentation, and edge telemetry align seamlessly.',
    },
  ],
  ctaHeading: 'Planning a Plant Expansion, Utility Upgrade, or Retrofit?',
  ctaText: 'Speak with our plant, electrical, and mechanical engineering team about your project scope.',
  ctaButtonText: 'Discuss Plant Engineering',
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
  title: 'Field Service, AMC & ',
  titleAccent: 'Verification',
  promise: 'On-Site Commissioning. Remote Diagnostics. SLA-Backed AMC.',
  intro:
    'From technical procurement and on-site commissioning start-ups to field instrumentation calibration, remote troubleshooting, SLA-backed Annual Maintenance Contracts (AMC), and FAT/SAT verification—SAPHELON keeps your plant running reliably.',
  overview: {
    title: 'Field Service Engineering, Supply Chain Support & Lifecycle AMC',
    subtitle:
      'On-ground commissioning and calibration paired with remote diagnostics, preventive AMC, and defensible FAT/SAT verification.',
    narrative: [
      'Industrial systems need experienced engineering support both during project start-up and throughout daily plant operations. Unexpected PLC trips, drifted sensors, vendor procurement bottlenecks, or unverified field modifications can halt production for hours.',
      'SAPHELON combines hands-on Field Service Engineering and Supply Chain coordination with SLA-backed Annual Maintenance Contracts (AMC) for Automation and OT/IT Infrastructure—plus structured FAT and SAT execution so every system is commissioned on time and handed over with complete records.',
    ],
    diagramType: 'tech-support',
    highlights: [
      { label: 'Field Service', value: 'Start-Up & Calibration' },
      { label: 'Remote', value: 'Diagnostics & Support' },
      { label: 'AMC Coverage', value: 'Automation & OT/IT' },
      { label: 'Verification', value: 'FAT / SAT Handover' },
    ],
  },
  keySolutions: [
    {
      title: 'Commissioning & On-Site Expertise',
      visualType: 'testing',
      bullets: [
        'Accurate, on-time project start-ups with systematic cold and hot commissioning sequences',
        'Field I/O verification, motor rotation checks, and full operational handover to plant staff',
        'On-site engineering support across industrial clusters for hardware and loop diagnostics',
        'Punch-list tracking, discrepancy closure, and signed commissioning handover packs',
      ],
    },
    {
      title: 'Remote Diagnostics & Troubleshooting',
      visualType: 'alerts',
      bullets: [
        'Secure remote diagnostics, fault reporting, and rapid troubleshooting from anywhere',
        'Root-cause investigation for intermittent PLC trips, drive faults, and network dropouts',
        'Clear incident reports detailing root causes, patches applied, and preventive fixes',
        'SLA-backed response windows tailored to your plant shift schedule',
      ],
    },
    {
      title: 'Supply Chain, Calibration & Field Services',
      visualType: 'api',
      bullets: [
        'Technical procurement support and multi-vendor engineering coordination',
        'Real-time instrumentation diagnostics, field troubleshooting, repair, and loop calibration',
        'On-site testing and verification of field sensors, transmitters, and control valves',
        'Pre-change backup archiving and controlled field modification records',
      ],
    },
    {
      title: 'Annual Maintenance Contracts (AMC) & Health Checks',
      visualType: 'checklist',
      bullets: [
        'Scheduled preventive health checks for PLC/SCADA controllers, edge gateways, and plant networks',
        'OT/IT infrastructure care covering OPC-UA/MQTT brokers, historians, and backup-restore testing',
        'Ongoing CSV AMC support (periodic reviews, change control, audit trail checks) in coordination with Service 08',
        'Controller scan-time, memory utilisation, and control panel power/battery inspections',
      ],
    },
    {
      title: 'FAT & SAT Execution & Verification Dossiers',
      visualType: 'qualification',
      bullets: [
        'Authoring step-by-step FAT and SAT test matrices derived from functional specifications',
        'Fault-injection, interlock, and safety trip verification on test rigs and installed lines',
        'End-to-end integration testing across PLCs, SCADA, and enterprise databases',
        'Consolidated Technical Verification Summary Reports and signed witness sheets',
      ],
    },
  ],
  areasHeading: 'What We Do',
  areas: [
    {
      title: 'Commissioning & operational handover',
      description:
        'On-site start-up execution, loop checks, and structured handover to plant operations.',
    },
    {
      title: 'Supply chain & field calibration',
      description:
        'Technical procurement, vendor coordination, field repair, diagnostics, and instrumentation calibration.',
    },
    {
      title: 'Remote diagnostics & SLA AMC',
      description:
        'Remote troubleshooting, preventive system health checks, backups, and Automation/OT-IT AMC.',
    },
    {
      title: 'FAT & SAT verification',
      description:
        'Objective acceptance test planning, execution, discrepancy closure, and handover documentation.',
    },
  ],
  deliverablesHeading: 'Typical Deliverables',
  deliverablesNote: 'Deliverables vary depending on the agreed scope of work:',
  deliverables: [
    'Commissioning checklists & signed operational handover packs',
    'Instrumentation calibration & field diagnostic records',
    'AMC preventive health check & root-cause analysis (RCFA) reports',
    'As-built schematic redlines & updated I/O schedules',
    'Factory Acceptance Test (FAT) & Site Acceptance Test (SAT) protocols',
    'Technical Verification Summary Reports & witness verification sheets',
  ],
  standardsNote:
    'Testing and Validation Distinction: Technical verification confirms that automation and OT/IT systems operate as specified in engineering designs. For formal GAMP 5 and 21 CFR Part 11 regulatory validation in regulated industries, SAPHELON delivers structured CSV and CSV AMC through our Pharmaceutical & CSV Solutions practice (/services/pharmaceutical-csv), with final approval remaining with your Quality Assurance unit.',
  scopeNotes: [
    'Annual Maintenance Contracts (AMC) and remote/on-site support are delivered under agreed SLA response windows and preventive visit schedules.',
  ],
  outcomesHeading: 'Outcomes We Aim For',
  outcomes: [
    'Faster, predictable plant commissioning and smooth operational handover',
    'Minimised unplanned downtime through preventive AMC checks and remote diagnostics',
    'Accurate, calibrated field instrumentation and verified safety interlocks',
    'Traceable FAT/SAT test evidence proving conformance to engineering specifications',
  ],
  faqHeading: 'Frequently Asked Questions',
  faq: [
    {
      question: 'What does an Annual Maintenance Contract (AMC) with SAPHELON cover?',
      answer:
        'Our AMC packages cover Industrial Automation (PLCs, SCADA, HMIs, PLC panels), OT/IT Infrastructure (edge gateways, historians, operational software), and Pharmaceutical CSV maintenance under agreed SLA response windows.',
    },
    {
      question: 'Do you provide both on-site commissioning and remote troubleshooting?',
      answer:
        'Yes. Our field engineers handle on-site start-ups, calibration, and SAT execution, while our remote support desk provides secure VPN diagnostics and rapid troubleshooting.',
    },
    {
      question: 'Can you support FAT at an equipment vendor’s facility?',
      answer:
        'Yes. We execute pre-shipment FAT protocols at OEM or panel-builder facilities to verify wiring, I/O, and interlocks prior to site dispatch.',
    },
  ],
  ctaHeading: 'Need Field Commissioning, AMC, or FAT/SAT Verification?',
  ctaText: 'Speak with our engineering team about start-up support, calibration, remote diagnostics, or AMC packages.',
  ctaButtonText: 'Discuss Field Support & AMC',
};

export const CSV_SERVICE_PAGE: ServiceDetailContent = {
  slug: 'pharmaceutical-csv',
  serviceNumber: '08',
  eyebrow: 'SERVICE 08',
  title: 'Pharmaceutical & ',
  titleAccent: 'CSV Solutions',
  promise: 'Structured Validation & Ongoing CSV AMC Support for Computerised Systems.',
  intro:
    'Computer System Validation (CSV) helps demonstrate that a computerised system is suitable for its intended use and meets applicable requirements. SAPHELON offers project-based CSV execution and ongoing CSV Annual Maintenance Contracts (AMC)—covering periodic reviews, change control documentation, audit trail reviews, and re-qualification support—for pharmaceutical and regulated environments.',
  overview: {
    title: 'Disciplined Computer System Validation & Lifecycle CSV AMC Across GAMP 5',
    subtitle:
      'Bridging engineering rigor, initial qualification, and ongoing CSV AMC compliance support for pharmaceutical computerised systems.',
    narrative: [
      'In pharmaceutical and life-sciences manufacturing, computerised systems controlling autoclaves, formulation vessels, packaging lines, and cleanroom monitoring must withstand rigorous regulatory scrutiny—both at initial qualification and continuously throughout their operational lifecycle.',
      'SAPHELON provides structured CSV engineering support throughout the GAMP 5 V-Model lifecycle as well as ongoing CSV Annual Maintenance Contracts (AMC). We author specifications, execute qualification protocols (IQ, OQ, PQ), conduct periodic system and 21 CFR Part 11 audit trail reviews, prepare change control documentation, and support re-qualification—maintaining the strict professional boundary that SAPHELON provides technical and validation support while regulatory compliance release remains the authority of your Quality Assurance unit.',
    ],
    diagramType: 'csv',
    highlights: [
      { label: 'Lifecycle', value: 'GAMP 5 V-Model' },
      { label: 'Data Integrity', value: '21 CFR Part 11' },
      { label: 'Qualification', value: 'IQ / OQ / PQ' },
      { label: 'Ongoing Support', value: 'CSV AMC' },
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
      title: 'CSV Annual Maintenance Contracts (AMC) & Periodic Reviews',
      visualType: 'gap-audit',
      bullets: [
        'Scheduled periodic system reviews to verify previously qualified systems remain in a validated state',
        'Change control impact assessments and validation documentation updates following software, PLC, or hardware changes',
        'Routine 21 CFR Part 11 audit trail, user access matrix, and backup/restore evidence reviews',
        'Targeted re-qualification protocol authoring and execution support following upgrades or CAPA closures',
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
      title: 'Ongoing CSV AMC support',
      description:
        'Annual Maintenance Contracts for periodic validation reviews, change control documentation, audit trail reviews, and re-qualification support.',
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
    'Periodic review reports, audit trail review logs & change control packages (CSV AMC)',
    'Deviation logs & CAPA resolution records',
    'Validation Summary Report (VSR) & complete validated handover dossier',
  ],
  standardsNote:
    'Our work can reference frameworks such as GAMP 5 (risk-based guidance for computerised systems in regulated industries) and 21 CFR Part 11 (US rules on electronic records and electronic signatures). These are areas we support. They do not imply certification, guaranteed compliance or regulatory approval. Applicability is decided for each client and system.',
  scopeNotes: [
    'The scope of CSV and CSV AMC work depends on the system, its intended use, applicable regulations and guidance, and your quality management system. Responsibilities, deliverables and approval authority are agreed before work begins.',
    'SAPHELON does not claim that a system is compliant simply because validation documents have been prepared. Compliance decisions and approvals follow your own quality processes.',
  ],
  outcomesHeading: 'Outcomes We Aim For',
  outcomes: [
    'Clear, auditable documentation demonstrating fitness for intended use',
    'Continuous validated-state maintenance through structured CSV AMC reviews',
    'Traceability from user requirements through testing protocols to final evidence',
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
      question: 'Do you offer Annual Maintenance Contracts (AMC) for ongoing CSV?',
      answer:
        'Yes. Our CSV AMC packages provide scheduled periodic reviews, change control validation documentation, 21 CFR Part 11 audit trail and user access reviews, and re-qualification support aligned with your internal SOPs.',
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
  ctaHeading: 'Need Validation or CSV AMC Support for Regulated Systems?',
  ctaText: 'Speak with our CSV team about your upcoming qualification package or ongoing CSV Annual Maintenance Contract.',
  ctaButtonText: 'Discuss CSV Support',
};

export const SERVICE_PAGES_MAP: Record<string, ServiceDetailContent> = {
  'industrial-automation': AUTOMATION_SERVICE_PAGE,
  'iiot-industry-4-0': IIOT_SERVICE_PAGE,
  'artificial-intelligence': AI_SERVICE_PAGE,
  'software-solutions': SOFTWARE_SERVICE_PAGE,
  'control-panel-design': PANEL_DESIGN_SERVICE_PAGE,
  'plant-engineering': PLANT_ENGINEERING_SERVICE_PAGE,
  'application-modernisation': MODERNISATION_SERVICE_PAGE,
  'technical-support-validation': TECH_SUPPORT_SERVICE_PAGE,
  'pharmaceutical-csv': CSV_SERVICE_PAGE,
};

// ============================================================================
// 5. INDUSTRIES (/industries)
// ============================================================================

export const INDUSTRIES_LIST: IndustrySector[] = [
  {
    id: 'pharma',
    number: '01',
    categoryId: 'process',
    categoryLabel: 'Process & Regulated',
    featuredOnHome: true,
    filterLabel: 'Pharma & Life Sciences',
    title: 'Pharmaceuticals & Life Sciences',
    intro:
      'Controlled automation, digital record keeping, and structured computer system validation (CSV) and CSV AMC support engineered for regulated life-sciences facilities.',
    challengeSummary:
      'Regulated manufacturing and QA teams must prove computerised systems remain fit for intended use with intact audit trails, access controls, and inspection-ready documentation.',
    deliverableHighlights: [
      'GAMP 5 V-Model specifications, IQ/OQ/PQ protocols & RTM packages',
      '21 CFR Part 11 audit trail, electronic signature & access reviews',
      'Cleanroom BMS/EMS qualification & ongoing CSV AMC periodic reviews',
    ],
    serviceTags: ['Automation', 'IIoT', 'CSV', 'AMC'],
    capabilities: [
      {
        boldTitle: 'GAMP 5 V-Model Validation & CSV AMC Support',
        description:
          'Structured authoring and execution assistance for User Requirements Specifications (URS), Functional Specifications (FS), IQ/OQ/PQ qualification packages, and ongoing CSV AMC periodic reviews.',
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
      'CSV AMC & Periodic Review',
      'Cleanroom Monitoring',
    ],
    imageUrl: '/images/pharma-csv-facility.jpg',
    imageAlt: 'Pharmaceutical cleanroom facility with automated process vessels and qualification monitoring',
    badge: 'Regulated Cleanroom & CSV Facility',
    statusBadge: 'GAMP 5 & 21 CFR Part 11',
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
      'Computer System Validation (CSV) and ongoing CSV AMC support',
      'AI use-case feasibility assessment where appropriate',
    ],
    services: [
      'Pharmaceutical & CSV Solutions',
      'Industrial & Process Automation',
      'IIoT & Industrial Intelligence',
      'Software Solutions, WMS & Modernisation',
    ],
  },
  {
    id: 'chemicals',
    number: '02',
    categoryId: 'process',
    categoryLabel: 'Process & Regulated',
    featuredOnHome: true,
    filterLabel: 'Chemicals & Process',
    title: 'Chemicals & Process Industries',
    intro:
      'Reliable batch and continuous control architectures, P&ID instrumentation, and safety interlocks designed for chemical synthesis, blending, and utility operations.',
    challengeSummary:
      'Multi-product reactor recipes, strict safety interlocks, and legacy control panels create operational risk when batch records and supervisory views remain fragmented.',
    deliverableHighlights: [
      'ISA-88 modular batch recipe control & dosing sequence logic',
      'Centralised SCADA mimics, P&IDs, Hook-Up diagrams & safety interlocks',
      'Fieldbus instrumentation integration & digital batch trend logs',
    ],
    serviceTags: ['Automation', 'Instrumentation', 'IIoT', 'AMC'],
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
        boldTitle: 'Field Instrumentation & P&ID Documentation',
        description:
          'Industrial Ethernet, Modbus, and fieldbus networking alongside Instrumentation Schedules, Hook-Up Diagrams, and P&IDs.',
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
      'P&IDs & Instrumentation',
      'Safety Interlocks',
    ],
    imageUrl: '/images/industry-chemicals.jpg',
    imageAlt: 'Automated chemical synthesis plant with stainless-steel reactors, process piping, and instrumentation',
    badge: 'Continuous & Batch Process Skid',
    statusBadge: 'Batch & Continuous Control',
    services: [
      'Industrial & Process Automation',
      'IIoT & Industrial Intelligence',
      'Plant, Electrical & Mechanical Engineering',
    ],
  },
  {
    id: 'food-beverage',
    number: '03',
    categoryId: 'process',
    categoryLabel: 'Process & Regulated',
    featuredOnHome: true,
    filterLabel: 'Food & Beverage',
    title: 'Food & Beverage Manufacturing',
    intro:
      'High-speed bottling, packaging, CIP/SIP automation, live OEE/MEE tracking, and cold-chain energy intelligence engineered for food and beverage plants.',
    challengeSummary:
      'Packaging and beverage lines lose margin to unrecorded micro-stops, slow changeovers, manual batch tallies, and unmonitored refrigeration and steam energy loads.',
    deliverableHighlights: [
      'High-speed line PLC/HMI control & automated CIP hygiene sequences',
      'Live OEE/MEE dashboards, downtime CAPA & shift productivity reports',
      'Batch traceability, WMS dispatch tracking & utility energy monitoring',
    ],
    serviceTags: ['Automation', 'OEE & IIoT', 'Energy', 'WMS'],
    capabilities: [
      {
        boldTitle: 'Packaging, Bottling & CIP Automation',
        description:
          'Deterministic PLC/HMI control, recipe management, and automated Clean-in-Place sequences across filling, sealing, and conveyor lines.',
      },
      {
        boldTitle: 'Live OEE & Downtime CAPA Tracking',
        description:
          'Real-time monitoring of shift speeds, micro-stoppages, changeover losses, and root-cause corrective actions.',
      },
      {
        boldTitle: 'Energy & Utility Intelligence',
        description:
          'Tracking refrigeration, compressed air, steam, and electrical consumption per batch or SKU to reduce idle waste.',
      },
      {
        boldTitle: 'Lot Traceability & WMS Integration',
        description:
          'Barcode/RFID material genealogy, checkweigher integration, and warehouse dispatch tracking.',
      },
    ],
    pills: [
      'Packaging & Bottling OEE',
      'CIP Hygiene Control',
      'Cold-Chain Energy',
      'Lot & WMS Traceability',
    ],
    imageUrl: '/images/industry-food-beverage.jpg',
    imageAlt: 'Automated food and beverage stainless-steel bottling line with optical sensors',
    badge: 'Automated Food & Beverage Line',
    statusBadge: 'High-Speed OEE & Traceability',
    services: [
      'Industrial & Process Automation',
      'IIoT & Industrial Intelligence',
      'Software Solutions, WMS & Modernisation',
    ],
  },
  {
    id: 'oil-gas',
    number: '04',
    categoryId: 'process',
    categoryLabel: 'Process & Regulated',
    featuredOnHome: true,
    filterLabel: 'Oil & Gas',
    title: 'Oil, Gas & Petrochemicals',
    intro:
      'Rugged field instrumentation, P&ID/Hook-Up engineering, PLC/DCS process control, HV/LV electrical studies, and remote telemetry for oil and gas assets.',
    challengeSummary:
      'Upstream, midstream, and terminal facilities demand high-reliability instrumentation, piping stress integrity, hazardous-area safety interlocks, and remote visibility.',
    deliverableHighlights: [
      'P&IDs, Instrument Indexes, Hook-Up Diagrams & piping thermal stress analysis',
      'PLC/DCS safety logic, tank farm SCADA & remote telemetry gateways',
      'Vision fire/smoke & zone intrusion alerts alongside predictive pump/compressor health',
    ],
    serviceTags: ['Automation', 'Plant Eng.', 'Vision IQ', 'Field Service'],
    capabilities: [
      {
        boldTitle: 'DCS/PLC Process Control & Safety Logic',
        description:
          'Robust sequence, ESD interlock, and custody-transfer automation across pumping skids, manifolds, and tank terminals.',
      },
      {
        boldTitle: 'Instrumentation & Piping Engineering',
        description:
          'Complete P&IDs, Instrumentation Schedules, Hook-Up Diagrams, PFDs, and piping/thermal stress analysis.',
      },
      {
        boldTitle: 'Predictive Rotating Asset Health',
        description:
          'Triaxial vibration and temperature monitoring for critical compressors, pumps, and transfer motors.',
      },
      {
        boldTitle: 'Site Safety & Perimeter Vision Analytics',
        description:
          'Real-time CCTV analytics for PPE compliance, restricted-zone intrusion, fire/smoke alerts, and tanker ANPR.',
      },
    ],
    pills: [
      'PLC / DCS & Safety Logic',
      'P&IDs & Hook-Up Diagrams',
      'Piping Stress Analysis',
      'Predictive & Vision Safety',
    ],
    imageUrl: '/images/industry-oil-gas.jpg',
    imageAlt: 'Oil, natural gas, and petrochemical terminal pipelines with digital flow transmitters and storage spheres',
    badge: 'Process & Terminal Engineering',
    statusBadge: 'Instrumentation & Process Control',
    services: [
      'Industrial & Process Automation',
      'Plant, Electrical & Mechanical Engineering',
      'AI, Vision & Immersive Analytics',
    ],
  },
  {
    id: 'manufacturing',
    number: '05',
    categoryId: 'manufacturing',
    categoryLabel: 'Manufacturing, Textile & OEM',
    featuredOnHome: true,
    filterLabel: 'Automobile & Manufacturing',
    title: 'Automobile & Discrete Manufacturing',
    intro:
      'Assembly line automation, robotic cell integration, press/weld/paint shop telemetry, poka-yoke traceability, and real-time OEE monitoring for automotive OEMs and Tier-1/Tier-2 suppliers.',
    challengeSummary:
      'Automotive OEMs and Tier-1/Tier-2 suppliers face cycle-time bottlenecks, manual shift reporting, and strict zero-defect poka-yoke and part genealogy requirements.',
    deliverableHighlights: [
      'Assembly line PLC/HMI engineering & robotic cell safety integration',
      'Press, weld & paint shop telemetry with real-time OEE & energy dashboards',
      'Poka-yoke interlocks, barcode/RFID traceability & MES/ERP bridges',
    ],
    serviceTags: ['Automation', 'IIoT', 'Software & WMS', 'AI'],
    capabilities: [
      {
        boldTitle: 'Assembly Line & Robotic Cell Integration',
        description:
          'Robust PLC engineering, safety interlocks, and station synchronisation for automotive assembly lines and robotic cells.',
      },
      {
        boldTitle: 'Press, Weld & Paint Shop Telemetry & OEE',
        description:
          'Non-invasive sensor integration and live OEE/MEE dashboards tracking cycle times, availability, and downtime CAPA.',
      },
      {
        boldTitle: 'Poka-Yoke & Part Traceability Systems',
        description:
          'Error-proofing interlocks, barcode/RFID part genealogy, torque verification, and WMS dispatch traceability.',
      },
      {
        boldTitle: 'Shop Floor MES/ERP & Digital e-Logbooks',
        description:
          'Bidirectional data bridges connecting controllers to MES, ERP planning, and digital shift logbooks.',
      },
    ],
    pills: [
      'Automotive OEM & Tier-1/2',
      'Robotic Cell & Assembly PLC',
      'Poka-Yoke & Traceability',
      'Press/Weld/Paint OEE',
    ],
    imageUrl: '/images/industry-automobile-manufacturing.jpg',
    imageAlt: 'Automated automotive assembly and robotic welding line with car chassis and multi-axis industrial robots',
    badge: 'Automobile & Discrete Manufacturing Cell',
    statusBadge: 'Robotic Cell & Line OEE',
    services: [
      'Industrial & Process Automation',
      'IIoT & Industrial Intelligence',
      'Software Solutions, WMS & Modernisation',
      'AI, Vision & Immersive Analytics',
    ],
  },
  {
    id: 'textile',
    number: '06',
    categoryId: 'manufacturing',
    categoryLabel: 'Manufacturing, Textile & OEM',
    featuredOnHome: true,
    filterLabel: 'Textile Manufacturing',
    title: 'Textile & Spinning/Weaving Mills',
    intro:
      'Precision drive and tension control, loom and spinning telemetry, humidification/HVAC automation, machine-level energy intelligence, and fabric lot traceability for textile mills.',
    challengeSummary:
      'High-speed spinning, weaving, and dyeing floors experience yarn breaks, humidification swings, unmonitored compressor/chiller energy waste, and manual loom-stoppage logging.',
    deliverableHighlights: [
      'VFD/PLC drive synchronisation, yarn tension loops & dyeing batch automation',
      'Live loom/spindle OEE monitoring, stoppage categorisation & energy per kg/metre',
      'Mill HVAC/humidification control, predictive motor health & fabric WMS tracking',
    ],
    serviceTags: ['Automation', 'IIoT & Energy', 'HVAC & Eng.', 'WMS'],
    capabilities: [
      {
        boldTitle: 'Loom, Spinning & Dyeing Control Systems',
        description:
          'Synchronised VFD/PLC drive control, tension regulation, and automated temperature/dosing sequences for dyeing and finishing lines.',
      },
      {
        boldTitle: 'Real-Time Mill OEE & Stoppage Analytics',
        description:
          'Automated tracking of warp/weft stops, spindle efficiency, shift output, and AI root-cause downtime classification.',
      },
      {
        boldTitle: 'Mill Energy & Compressed Air Intelligence',
        description:
          'Monitoring kW/kVA, power factor, compressed air, steam, and specific energy consumption per kilogram or metre produced.',
      },
      {
        boldTitle: 'Humidification HVAC & Predictive Asset Health',
        description:
          'Automated relative-humidity HVAC control paired with vibration monitoring on blowers, compressors, and main drive motors.',
      },
    ],
    pills: [
      'Spinning & Weaving OEE',
      'Dyeing Batch Control',
      'Energy per kg / metre',
      'Humidification & HVAC',
    ],
    imageUrl: '/images/industry-textile.jpg',
    imageAlt: 'Automated textile weaving mill with precision tension sensors and stainless PLC control cabinets',
    badge: 'Automated Textile & Weaving Mill',
    statusBadge: 'Mill Telemetry & Energy Control',
    services: [
      'Industrial & Process Automation',
      'IIoT & Industrial Intelligence',
      'Plant, Electrical & Mechanical Engineering',
      'Software Solutions, WMS & Modernisation',
    ],
  },
  {
    id: 'oem-machinery',
    number: '07',
    categoryId: 'manufacturing',
    categoryLabel: 'Manufacturing, Textile & OEM',
    featuredOnHome: false,
    filterLabel: 'OEM Machine Builders',
    title: 'OEM Machine Builders & Industrial Equipment',
    intro:
      'Custom control system engineering, standardised PLC panel schematics, and plug-and-play IIoT connectivity for Original Equipment Manufacturers (OEMs).',
    challengeSummary:
      'Machine builders lose delivery margin rewriting custom PLC logic per order, managing inconsistent panel drawings, and spending weeks commissioning on customer sites.',
    deliverableHighlights: [
      'Modular, reusable machine PLC/HMI libraries & custom operator UIs',
      'CAD electrical schematics, GA panel layouts & complete BOMs',
      'Plug-and-play IIoT remote diagnostics & structured FAT protocols',
    ],
    serviceTags: ['Automation', 'PLC Panels', 'IIoT', 'FAT/SAT'],
    capabilities: [
      {
        boldTitle: 'Standardised Machine PLC & HMI Architecture',
        description:
          'Modular, reusable codebases and intuitive touchscreens tailored for packaging, material handling, and special-purpose machines.',
      },
      {
        boldTitle: 'PLC Control Panel Engineering & FAT',
        description:
          'Clean electrical schematics, bill of materials (BOM), panel testing, and partner-built enclosure coordination.',
      },
      {
        boldTitle: 'Plug-and-Play IIoT Gateway Provisioning',
        description:
          'Pre-configured edge connectivity enabling machine builders to offer remote diagnostics and digital service models.',
      },
      {
        boldTitle: 'Rigorous FAT Protocols & Commissioning',
        description:
          'Structured Factory Acceptance Testing (FAT) procedures and verification documentation ensuring rapid site commissioning.',
      },
    ],
    pills: [
      'Standardised Machine Logic',
      'PLC Panel Schematics',
      'OEM Edge Gateway',
      'FAT Verification Support',
    ],
    imageUrl: '/images/industry-oem-machinery.jpg',
    imageAlt: 'Custom OEM packaging and automation machine with safety guarding, HMI panel, and FAT engineer',
    badge: 'OEM Standardised Control Engineering',
    statusBadge: 'Custom OEM PLC Panels',
    services: [
      'Industrial & Process Automation',
      'PLC Control Panel Engineering',
      'IIoT & Industrial Intelligence',
    ],
  },
  {
    id: 'heavy-engineering',
    number: '08',
    categoryId: 'manufacturing',
    categoryLabel: 'Manufacturing, Textile & OEM',
    featuredOnHome: false,
    filterLabel: 'Heavy Engineering',
    title: 'Heavy Engineering & Capital Equipment',
    intro:
      '3D CAD mechanical design, structural and thermal stress analysis, CNC/shop-floor OEE, predictive vibration analytics, and crane/safety Vision IQ for heavy engineering plants.',
    challengeSummary:
      'Heavy fabrication and machining bays struggle with unplanned critical-machine trips, high peak-demand power costs, and safety monitoring around overhead cranes and bays.',
    deliverableHighlights: [
      '3D CAD (AutoCAD/SolidWorks), structural/thermal stress analysis & retrofit plans',
      'Machine-level energy monitoring, CNC OEE & predictive triaxial vibration health',
      'Vision IQ PPE compliance, zone intrusion alerts & cargo/bay tracking',
    ],
    serviceTags: ['Plant & Mech. Eng.', 'Predictive AI', 'Vision IQ', 'Energy'],
    capabilities: [
      {
        boldTitle: '3D CAD, Structural & Thermal Simulation',
        description:
          'Mechanical engineering in AutoCAD and SolidWorks covering equipment design, structural analysis, and plant retrofits.',
      },
      {
        boldTitle: 'Predictive Health on Heavy Assets',
        description:
          'Triaxial vibration, thermal, and acoustic monitoring delivering Asset Health Scores and Remaining Useful Life indicators.',
      },
      {
        boldTitle: 'Shop-Floor Energy & Peak-Load Control',
        description:
          'Feeder-level electrical monitoring (kW, power factor, harmonics) to eliminate idle machine energy waste.',
      },
      {
        boldTitle: 'Vision Safety & Crane Zone Alerts',
        description:
          'Automated CCTV detection for PPE adherence, restricted crane/weld zones, and gate ANPR.',
      },
    ],
    pills: [
      '3D CAD & Stress Analysis',
      'Predictive Asset Health',
      'Feeder Energy Monitoring',
      'Vision PPE & Zone Safety',
    ],
    imageUrl: '/images/industry-heavy-engineering.jpg',
    imageAlt: 'Heavy engineering manufacturing hall with CNC machining centers and gantry crane',
    badge: 'Heavy Machining & Structural Engineering',
    statusBadge: '3D CAD & Asset Health',
    services: [
      'Plant, Electrical & Mechanical Engineering',
      'AI, Vision & Immersive Analytics',
      'IIoT & Industrial Intelligence',
    ],
  },
  {
    id: 'pulp-paper',
    number: '09',
    categoryId: 'manufacturing',
    categoryLabel: 'Manufacturing, Textile & OEM',
    featuredOnHome: false,
    filterLabel: 'Pulp & Paper',
    title: 'Pulp & Paper Processing',
    intro:
      'Continuous process PLC/DCS control, coordinated web tension and drive engineering, steam and power utility audits, and predictive bearing monitoring for paper mills.',
    challengeSummary:
      'Continuous pulp digesters and high-speed paper machines cannot tolerate unscheduled bearing failures, drive speed drift, or high steam and water energy losses.',
    deliverableHighlights: [
      'Coordinated multi-drive PLC/DCS speed & tension loops with P&ID documentation',
      'Continuous predictive vibration & temperature alerts on rolls, pumps & gearboxes',
      'Steam, water & electrical specific-energy intelligence per tonne of paper',
    ],
    serviceTags: ['Automation', 'Plant Eng.', 'Predictive AI', 'Energy'],
    capabilities: [
      {
        boldTitle: 'Continuous Pulping & Web Control',
        description:
          'PLC/DCS sequence, consistency, and multi-motor speed/tension coordination across wet-end and dry-end sections.',
      },
      {
        boldTitle: 'Roll & Gearbox Predictive Maintenance',
        description:
          'Early fault diagnostics and Remaining Useful Life scoring across high-speed rollers, refiners, and vacuum pumps.',
      },
      {
        boldTitle: 'Steam, Water & Power Efficiency',
        description:
          'Real-time monitoring of boiler steam, process water, and MCC electrical loads per tonne produced.',
      },
      {
        boldTitle: 'Legacy Control & SCADA Migration',
        description:
          'Phased upgrades of ageing DCS/PLC racks and operator stations during planned mill shutdowns.',
      },
    ],
    pills: [
      'PLC / DCS Web Control',
      'Predictive Roll Health',
      'Steam & Power per Tonne',
      'Shutdown Retrofit',
    ],
    imageUrl: '/images/industry-pulp-paper.jpg',
    imageAlt: 'Automated pulp and paper mill rolling line with precision optical web tension sensors',
    badge: 'Continuous Mill Automation',
    statusBadge: 'Drive Sync & Predictive Health',
    services: [
      'Industrial & Process Automation',
      'IIoT & Industrial Intelligence',
      'AI, Vision & Immersive Analytics',
    ],
  },
  {
    id: 'energy-utilities',
    number: '10',
    categoryId: 'utilities',
    categoryLabel: 'Utilities & Infrastructure',
    featuredOnHome: true,
    filterLabel: 'Energy & Utilities',
    title: 'Energy & Power Utilities',
    intro:
      'HV/LV electrical engineering, substation design, MCC coordination, arc flash and grounding studies, and real-time power quality and solar-vs-grid telemetry.',
    challengeSummary:
      'Industrial campuses and utility operators struggle with blind spots in feeder harmonics, power factor penalties, solar-vs-grid balancing, and substation protection coordination.',
    deliverableHighlights: [
      'HV/LV system architecture, electrical load studies, MCCs & arc flash analysis',
      'Substation design, commissioning support & SCADA energy monitoring',
      'Live kW, kVAR, kVA, THD, harmonics & solar-vs-grid intelligence dashboards',
    ],
    serviceTags: ['Electrical Eng.', 'Energy IIoT', 'SCADA', 'Field Service'],
    capabilities: [
      {
        boldTitle: 'HV/LV System & Substation Engineering',
        description:
          'Load calculations, Motor Control Centres (MCC), substation design, earthing/grounding, and arc flash studies.',
      },
      {
        boldTitle: 'Feeder-Level Power Quality Telemetry',
        description:
          'Real-time capture of kW, kVAR, kVA, power factor, voltage, current, THD, and harmonics across ACBs and MCCBs.',
      },
      {
        boldTitle: 'Multi-Utility & Solar-vs-Grid Balancing',
        description:
          'Unified visibility across electrical grid draw, rooftop/captive solar, steam, compressed air, water, and gas.',
      },
      {
        boldTitle: 'Commissioning & Preventive AMC',
        description:
          'Protection verification, meter loop testing, and ongoing preventive health audits.',
      },
    ],
    pills: [
      'HV/LV & Substation Design',
      'Arc Flash & Grounding',
      'Power Quality & THD',
      'Solar vs. Grid Telemetry',
    ],
    imageUrl: '/images/industry-energy-utilities.jpg',
    imageAlt: 'Modern industrial electrical substation and energy telemetry control gallery',
    badge: 'Power Distribution & Energy Intelligence',
    statusBadge: 'HV/LV & Smart Energy Monitoring',
    services: [
      'Plant, Electrical & Mechanical Engineering',
      'IIoT & Industrial Intelligence',
      'Field Service, AMC & Verification',
    ],
  },
  {
    id: 'water-utilities',
    number: '11',
    categoryId: 'utilities',
    categoryLabel: 'Utilities & Infrastructure',
    featuredOnHome: true,
    filterLabel: 'Water & Wastewater',
    title: 'Water & Wastewater Utilities (WTP / ETP / RO)',
    intro:
      'Automated supervisory control and remote telemetry for Water Treatment Plants (WTP), Effluent Treatment Plants (ETP), and Reverse Osmosis (RO) systems.',
    challengeSummary:
      'Utility plants run continuously with remote pump stations and strict effluent compliance thresholds where manual backwashing leads to membrane fouling and downtime.',
    deliverableHighlights: [
      'Automated filtration backwash & RO skid sequence protection',
      'Edge gateway telemetry streaming flow, pH, turbidity & tank levels',
      'Tamper-resistant regulatory effluent logging & threshold alerts',
    ],
    serviceTags: ['Automation', 'IIoT', 'Software', 'AMC'],
    capabilities: [
      {
        boldTitle: 'Multi-Stage Treatment Cycle Automation',
        description:
          'Automated sequence control for chemical dosing, clarifier rakes, sand/carbon filtration backwashing, and sludge dewatering.',
      },
      {
        boldTitle: 'RO Skid Sequencing & Membrane Protection',
        description:
          'Precision high-pressure pump sequencing, automated membrane flush cycles, and conductivity/TDS safeguards.',
      },
      {
        boldTitle: 'Remote Telemetry & Edge Gateway Uplink',
        description:
          'Real-time industrial Ethernet and cellular telemetry streaming flow rates, pH, turbidity, and tank levels.',
      },
      {
        boldTitle: 'Regulatory Effluent Quality Logging',
        description:
          'Automated parameter recording, compliance threshold alerting, and tamper-resistant digital audit logs.',
      },
    ],
    pills: [
      'WTP / ETP Automation',
      'RO Skid Sequence Control',
      'Edge Telemetry Uplink',
      'Effluent Quality Logging',
    ],
    imageUrl: '/images/industry-water-utilities.jpg',
    imageAlt: 'Industrial water and wastewater treatment plant with RO membrane pressure vessels, pumps, and telemetry',
    badge: 'Industrial Water Treatment Infrastructure',
    statusBadge: 'SCADA & Remote Telemetry',
    services: [
      'Industrial & Process Automation',
      'IIoT & Industrial Intelligence',
      'Software Solutions, WMS & Modernisation',
    ],
  },
  {
    id: 'infrastructure',
    number: '12',
    categoryId: 'utilities',
    categoryLabel: 'Utilities & Infrastructure',
    featuredOnHome: false,
    filterLabel: 'Civil & Infrastructure',
    title: 'Civil Construction & Infrastructure Projects',
    intro:
      'HVAC and ducting engineering, utility pumping automation, BACnet/Modbus building telemetry, 3D CAD modelling, and safety/ANPR Vision analytics for infrastructure facilities.',
    challengeSummary:
      'Large infrastructure sites and commercial plants require unified monitoring across HVAC, chilled water, electrical risers, site perimeter security, and multi-contractor handovers.',
    deliverableHighlights: [
      'Utility HVAC/ducting engineering, structural CAD & electrical load distribution',
      'BACnet/Modbus BMS/SCADA integration across chillers, pumps & substations',
      'Vision IQ perimeter intrusion, fire/smoke & vehicle ANPR intelligence',
    ],
    serviceTags: ['Plant & Mech. Eng.', 'BACnet / IIoT', 'Vision IQ', 'Field Service'],
    capabilities: [
      {
        boldTitle: 'Utility & HVAC Engineering',
        description:
          'Design of industrial HVAC/ducting systems, chilled-water pumping stations, and structural/mechanical supports.',
      },
      {
        boldTitle: 'BACnet / SCADA Infrastructure Telemetry',
        description:
          'Centralised monitoring of air handling units, ventilation fans, generators, and power risers.',
      },
      {
        boldTitle: 'Perimeter Safety & Vehicle ANPR',
        description:
          'Automated CCTV detection for restricted zones, PPE compliance, fire/smoke hazards, and gate vehicle tracking.',
      },
      {
        boldTitle: 'Commissioning & Operational Handover',
        description:
          'Structured SAT testing, calibration records, and as-built CAD documentation packages.',
      },
    ],
    pills: [
      'HVAC & Utility Systems',
      'BACnet / SCADA BMS',
      'ANPR & Site Safety Vision',
      'SAT & As-Built Handover',
    ],
    imageUrl: '/images/industry-infrastructure.jpg',
    imageAlt: 'Active civil construction and infrastructure site with elevated viaduct works, tower cranes, and site engineers',
    badge: 'Infrastructure & Utility Engineering',
    statusBadge: 'BMS, HVAC & Telemetry',
    services: [
      'Plant, Electrical & Mechanical Engineering',
      'IIoT & Industrial Intelligence',
      'AI, Vision & Immersive Analytics',
    ],
  },
  {
    id: 'digital-transformation',
    number: '13',
    categoryId: 'utilities',
    categoryLabel: 'Utilities & Infrastructure',
    featuredOnHome: false,
    filterLabel: 'Digital Transformation',
    title: 'Digitally Transforming Enterprises',
    intro:
      'Custom control software, real-time Asset Traceability & WMS, legacy application modernisation, AR/VR digital twins, and private RAG knowledge search.',
    challengeSummary:
      'Operations teams outgrow macro-heavy spreadsheets, legacy desktop databases, and paper SOPs without a low-risk, air-gap-friendly path to modern web workflows and practical AI.',
    deliverableHighlights: [
      'Phased legacy desktop & spreadsheet modernisation to React web platforms',
      'Custom control modules, Asset Traceability & Warehouse Management (WMS)',
      'AR/VR SOP training twins, OCR extraction & private RAG search',
    ],
    serviceTags: ['Software & WMS', 'Modernisation', 'AI & AR/VR', 'IIoT'],
    capabilities: [
      {
        boldTitle: 'Custom Operational Apps & WMS',
        description:
          'Purpose-built control dashboards, Warehouse Management Systems (WMS), and digital shift checklists eliminating spreadsheets.',
      },
      {
        boldTitle: 'Immersive AR/VR & Digital Twins',
        description:
          'VR operator training modules, AR machine overlays, and 3D plant models generated from your SOPs and P&IDs.',
      },
      {
        boldTitle: 'Technical Knowledge Extraction & RAG',
        description:
          'Retrieval-Augmented Generation (RAG) search tools allowing staff to query engineering manuals and SOPs with citations.',
      },
      {
        boldTitle: 'Enterprise OT / IT System Bridges',
        description:
          'Secure RESTful and WebSocket APIs connecting plant historians and edge gateways with ERP, CMMS, and BI platforms.',
      },
    ],
    pills: [
      'Custom Apps & WMS',
      'AR / VR Digital Twins',
      'RAG Technical Search',
      'OT / IT API Bridges',
    ],
    imageUrl: '/images/service-immersive-intelligence.jpg',
    imageAlt: 'Industrial engineer inspecting 3D digital twin and operational telemetry on tablet',
    badge: 'Enterprise Digital Transformation',
    statusBadge: 'WMS, Modernisation & Twins',
    services: [
      'Software Solutions, WMS & Modernisation',
      'AI, Vision & Immersive Analytics',
      'IIoT & Industrial Intelligence',
    ],
  },
];

export const INDUSTRIES_STANDARDS = [
  {
    title: '21 CFR Part 11 & GAMP 5',
    description: 'Audit-ready validation & electronic records',
  },
  {
    title: 'ISA-88 / ISA-95',
    description: 'Standardised batch & enterprise-control integration',
  },
  {
    title: 'OPC-UA / MQTT / PROFINET',
    description: 'Vendor-neutral 5-layer plant-floor connectivity',
  },
  {
    title: 'FAT / SAT & SLA AMC',
    description: 'Verified commissioning & lifecycle maintenance',
  },
];

export const INDUSTRIES_CONTENT = {
  hero: {
    eyebrow: 'INDUSTRIES WE SUPPORT',
    title: 'Engineering & Intelligence Across ',
    titleAccent: '13 Sectors',
    subtitle:
      'Structured across Process & Regulated Industries, Discrete/Textile & Heavy Manufacturing, and Utilities & Digital Enterprises—we align automation, plant engineering, IIoT, and software with the realities of your sector.',
    matrixTitle: 'Sector Coverage Matrix',
    matrixBadge: '13 TARGET SECTORS',
  },
  allFilterLabel: 'All Sectors',
  cardCtaText: 'Discuss Sector Solution →',
  standardsOverline: 'SHARED FOUNDATIONS',
  standardsTitle: 'Cross-Industry Engineering & Connectivity Foundations',
  standards: INDUSTRIES_STANDARDS,
  sectors: INDUSTRIES_LIST,
  cta: {
    heading: 'Tell Us About Your Industry and Your Challenge.',
    subtitle:
      'We will review your operational context and recommend the right engineering or digital scope.',
    buttonText: 'Get in Touch',
    buttonHref: ROUTES.contact,
  },
};

// ============================================================================
// 6. OUR APPROACH (/our-approach)
// ============================================================================

export const APPROACH_STRIP_STEPS = [
  {
    id: '01',
    title: 'Understand',
    description: 'Discuss and analyse requirements',
  },
  {
    id: '02',
    title: 'Design',
    description: 'Plan the right solution',
  },
  {
    id: '03',
    title: 'Implement',
    description: 'Execute with focus and quality',
  },
  {
    id: '04',
    title: 'Support',
    description: 'Ensure long-term value',
  },
];

export const APPROACH_PHASES: ApproachPhase[] = [
  {
    phaseId: '01',
    name: 'Understand',
    summary: 'Discovery and rigorous scope definition before recommending any technology.',
    stages: [
      {
        stageNumber: 1,
        title: 'Discovery and requirement understanding',
        description:
          'We discuss the current situation, business objectives, technical environment, constraints and expected outcomes.',
      },
      {
        stageNumber: 2,
        title: 'Scope and solution definition',
        description:
          'We set out the work, deliverables, dependencies, responsibilities, assumptions and acceptance criteria.',
      },
    ],
    deliverables: [
      'Site & Legacy Audit',
      'User Requirement Specification (URS)',
      'Defined Scope & Timeline',
    ],
  },
  {
    phaseId: '02',
    name: 'Design',
    summary: 'Architectural planning aligned with operational constraints and long-term maintainability.',
    stages: [
      {
        stageNumber: 3,
        title: 'Technical planning and design',
        description:
          'We shape an approach that fits the project, considering compatibility, operational needs, risk and maintainability.',
      },
    ],
    deliverables: [
      'Functional Design Spec (FDS)',
      'Electrical Schematics & I/O List',
      'Requirement Traceability Matrix (RTM)',
    ],
  },
  {
    phaseId: '03',
    name: 'Implement',
    summary: 'Focused engineering execution followed by traceable verification testing.',
    stages: [
      {
        stageNumber: 4,
        title: 'Implementation and development',
        description:
          'We carry out the agreed engineering, integration, documentation or software work.',
      },
      {
        stageNumber: 5,
        title: 'Verification and review',
        description:
          'We review completed work against agreed requirements and record issues or outstanding items.',
      },
    ],
    deliverables: [
      'PLC / SCADA / Web Build',
      'FAT & SAT Test Protocols',
      'Deviation & Issue Log',
    ],
  },
  {
    phaseId: '04',
    name: 'Support',
    summary: 'Controlled handover, knowledge transfer, and sustainable AMC lifecycle arrangements.',
    stages: [
      {
        stageNumber: 6,
        title: 'Handover and next steps',
        description:
          'We provide the agreed deliverables and discuss operational handover, Annual Maintenance Contracts (AMC), or further development.',
      },
    ],
    deliverables: [
      'As-Built & Validation Dossier',
      'Operator & Admin Training',
      'AMC & Preventive Health SLA',
    ],
  },
];

export const APPROACH_QUALITY_GATES = [
  {
    gate: 'GATE 01',
    title: 'Scope & URS Lock',
    description: 'Requirements & acceptance criteria agreed before build',
  },
  {
    gate: 'GATE 02',
    title: 'Design Freeze (FDS / Schematics)',
    description: 'Traceable architecture & compliance sign-off',
  },
  {
    gate: 'GATE 03',
    title: 'FAT & SAT Verification',
    description: 'Documented factory & site acceptance testing',
  },
  {
    gate: 'GATE 04',
    title: 'Handover & AMC Readiness',
    description: 'As-built dossier, operator training & SLA support',
  },
];

export const APPROACH_DELIVERY_TRACKS = [
  {
    id: 'industrial' as const,
    tabLabel: 'Track A — Industrial Automation, OT/IT & Software',
    badge: 'TRACK A · INDUSTRIAL & OT/IT',
    title: 'Industrial Automation, OT/IT & Software',
    summary:
      'Focused on minimal line downtime, phased legacy cutovers, FAT/SAT performance verification, and rapid return on investment across manufacturing and utility plants.',
    focusAreas: [
      'Minimal production line downtime',
      'Phased legacy PLC & software cutovers',
      'FAT / SAT performance verification',
      'Rapid operational ROI',
    ],
    phaseExecution: [
      {
        phaseId: '01',
        phaseName: 'Understand',
        detail:
          'Audit existing PLCs, control panels, edge telemetry gaps, or legacy spreadsheets with clear cutover boundaries.',
      },
      {
        phaseId: '02',
        phaseName: 'Design',
        detail:
          'Specify control logic topology, electrical schematics, OEE/IIoT data pipelines, or modern web application architecture.',
      },
      {
        phaseId: '03',
        phaseName: 'Implement',
        detail:
          'Execute panel/code builds, parallel software cutovers, cold loop checks, and witness-signed FAT/SAT protocols.',
      },
      {
        phaseId: '04',
        phaseName: 'Support',
        detail:
          'Hand over as-built drawings and source repositories, train plant staff, and transition into Automation or OT/IT AMC.',
      },
    ],
  },
  {
    id: 'pharma-csv' as const,
    tabLabel: 'Track B — Regulated Pharmaceutical & CSV (GAMP 5)',
    badge: 'TRACK B · PHARMA & CSV (GAMP 5)',
    title: 'Regulated Pharmaceutical & CSV (GAMP 5)',
    summary:
      'Focused on V-Model lifecycle documentation (URS, FS, DQ, IQ/OQ/PQ, RTM), 21 CFR Part 11 audit trails, and QA-ready handover dossiers aligned with your Quality Management System.',
    focusAreas: [
      'GAMP 5 V-Model lifecycle (URS, FS, DQ, IQ/OQ/PQ, RTM)',
      '21 CFR Part 11 audit trail & access controls',
      'QA-ready handover dossiers',
      'Ongoing CSV AMC & periodic reviews',
    ],
    phaseExecution: [
      {
        phaseId: '01',
        phaseName: 'Understand',
        detail:
          'Establish intended use, GAMP 5 software/system category, URS baselines, and Quality Assurance approval boundaries.',
      },
      {
        phaseId: '02',
        phaseName: 'Design',
        detail:
          'Author Functional & Design Specifications (FS/DS), risk assessments (FMEA), and bidirectional Requirements Traceability Matrix (RTM).',
      },
      {
        phaseId: '03',
        phaseName: 'Implement',
        detail:
          'Author and execute IQ, OQ, and PQ qualification protocols with GDP-compliant evidence, deviation logs, and Part 11 reviews.',
      },
      {
        phaseId: '04',
        phaseName: 'Support',
        detail:
          'Deliver Validation Summary Reports (VSR) for QA release and sustain validated state through periodic CSV AMC reviews.',
      },
    ],
  },
];

export const SUCCESS_CRITERIA_CARDS = [
  {
    id: '01',
    title: 'On-Time Milestone Delivery',
    description: 'Completion of agreed deliverables within defined timelines.',
  },
  {
    id: '02',
    title: 'Specification Conformance',
    description: 'Conformance with defined functional and technical requirements.',
  },
  {
    id: '03',
    title: 'Auditable Documentation',
    description: 'Clear, auditable project documentation and as-built records.',
  },
  {
    id: '04',
    title: 'Verified Acceptance Testing',
    description: 'Successful review or acceptance testing (FAT/SAT sign-offs).',
  },
  {
    id: '05',
    title: 'Operational Alignment',
    description: 'Direct alignment with your operational and business objectives.',
  },
];

export const DELIVERY_PRINCIPLES_CARDS = [
  {
    id: '01',
    title: 'Risk-Based Planning',
    description: 'Risk-based planning and clear acceptance criteria established up front.',
  },
  {
    id: '02',
    title: 'End-to-End Traceability',
    description: 'Traceable requirements, testing and documentation across every project phase.',
  },
  {
    id: '03',
    title: 'Security & Data Integrity',
    description: 'Security, access control and data integrity considered from day one.',
  },
  {
    id: '04',
    title: 'Practical Plant Integration',
    description: 'Practical integration with existing plant systems and operating procedures.',
  },
  {
    id: '05',
    title: 'Transparent Change Control',
    description: 'Transparent communication, structured change control and defined handover.',
  },
];

export const SUCCESS_CRITERIA: string[] = [
  'Completion of agreed deliverables within defined timelines',
  'Conformance with defined functional and technical requirements',
  'Clear, auditable project documentation and as-built records',
  'Successful review or acceptance testing (FAT/SAT sign-offs)',
  'Direct alignment with your operational and business objectives',
];

export const DELIVERY_PRINCIPLES: string[] = [
  'Risk-based planning and clear acceptance criteria established up front',
  'Traceable requirements, testing and documentation across every project phase',
  'Security, access control and data integrity considered from day one',
  'Practical integration with existing plant systems and operating procedures',
  'Transparent communication, structured change control and defined handover',
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    bestFor: 'BEST FOR: EARLY DISCOVERY & AUDITS',
    title: 'Assessment or Consultation',
    description:
      'Structured technical review of requirements, system feasibility, and architectural options.',
    typicalOutput: 'Feasibility Report, Architecture Options & Fixed-Scope Proposal',
  },
  {
    bestFor: 'BEST FOR: TURNKEY DELIVERY',
    title: 'Project-Based Engagement',
    description:
      'Defined scope, deliverables, and milestones. Covers turnkey implementations, validation work packages, integration engagements, or commissioning support.',
    typicalOutput: 'Turnkey System Build, FAT/SAT Sign-Offs & As-Built Dossier',
  },
  {
    bestFor: 'BEST FOR: SINGLE-LINE VALIDATION',
    title: 'Pilot, Then Scale',
    description:
      'A small, measurable start on a single line or process, expanded according to verified evidence, budget, and business priorities.',
    typicalOutput: 'Live Single-Line Pilot, Measured KPIs & Rollout Roadmap',
  },
  {
    bestFor: 'BEST FOR: POST-GO-LIVE RELIABILITY & CSV',
    title: 'Ongoing Support & Annual Maintenance Contracts (AMC)',
    description:
      'Annual Maintenance Contracts (AMC) for Automation, OT/IT, and CSV—covering preventive health checks, SLA-backed troubleshooting, change control documentation, and periodic validation reviews.',
    typicalOutput: 'Preventive Health Reports, SLA Logs & Periodic CSV Reviews',
  },
];

export const APPROACH_PAGE_CONTENT = {
  hero: {
    eyebrow: 'OUR APPROACH',
    title: 'A Clear Process. A Defined Scope. A Practical ',
    titleAccent: 'Outcome.',
    subtitle:
      'Every project begins with a requirement. Our approach aligns expectations, establishes technical clarity and gives you a structured path from first conversation to agreed delivery.',
    governanceTitle: 'Project Governance & Quality Gates',
    governanceBadge: '4-GATE FRAMEWORK',
    qualityGates: APPROACH_QUALITY_GATES,
  },
  phasesSection: {
    overline: 'EXECUTION LIFECYCLE',
    title: 'Four Phases. Six Structured Stages.',
    subtitle:
      'Each phase concludes with an explicit review gate and documented artefacts before moving forward.',
    deliverablesHeading: 'Phase Deliverables & Gate Outputs',
  },
  phases: APPROACH_PHASES,
  tracksSection: {
    overline: 'DELIVERY TRACKS',
    title: 'Tailored to Your Regulatory Environment',
    subtitle:
      'Compare how SAPHELON executes the four phases across standard industrial manufacturing versus GxP-regulated pharmaceutical environments.',
    tracks: APPROACH_DELIVERY_TRACKS,
  },
  successOverline: 'PROJECT GOVERNANCE',
  successTitle: 'How We Define Project Success',
  successCriteria: SUCCESS_CRITERIA,
  successCriteriaCards: SUCCESS_CRITERIA_CARDS,
  principlesOverline: 'ENGINEERING STANDARDS',
  principlesTitle: 'Delivery Principles',
  deliveryPrinciples: DELIVERY_PRINCIPLES,
  deliveryPrinciplesCards: DELIVERY_PRINCIPLES_CARDS,
  engagementOverline: 'FLEXIBLE STRUCTURES',
  engagementTitle: 'Engagement Models',
  engagementSubtitle:
    'Select the engagement structure that fits your stage—from initial discovery and single-line pilots to turnkey delivery and ongoing AMC.',
  engagementModels: ENGAGEMENT_MODELS,
  cta: {
    heading: 'Ready to Define Your Project?',
    subtitle: 'Let us discuss your technical requirements and outline a practical way forward.',
    buttonText: 'Start a Conversation',
    buttonHref: ROUTES.contact,
  },
};

// ============================================================================
// 7. CAREERS (/careers)
// ============================================================================

export const CAREERS_CONTENT: CareersContent = {
  hero: {
    eyebrow: 'CAREERS AT SAPHELON',
    title: 'Build Practical Engineering & ',
    titleAccent: 'Digital Solutions.',
    subtitle:
      'Join an engineering-first team in Pune solving real-world problems across plant-floor PLC/SCADA automation, electrical panel design, connected IIoT architectures, operational web software, and pharmaceutical validation.',
    primaryCtaLabel: 'Explore Open Tracks',
    secondaryCtaLabel: 'Our Culture & Environment',
    cultureCard: {
      title: 'PUNE ENGINEERING LAB & CULTURE',
      rows: [
        {
          stickerVariant: 'location',
          title: 'Pune, Maharashtra, India',
          meta: 'Engineering & Digital Delivery Hub',
        },
        {
          stickerVariant: 'domains',
          title: '4 Core Engineering Tracks',
          meta: 'Automation, IIoT, Software & CSV',
        },
        {
          stickerVariant: 'engineering-lab',
          title: 'Hands-On Plant & Cloud Exposure',
          meta: 'From PLC/SCADA panels to modern web & AI',
        },
        {
          stickerVariant: 'careers',
          title: 'Direct Mentorship · Zero Red Tape',
          meta: 'Work directly with practising engineers & founders',
        },
      ],
    },
  },
  whyWorkWithUs: {
    eyebrow: 'WHY SAPHELON',
    title: 'An Environment Built for Real Technical Craft',
    subtitle:
      'We value technical clarity, sound engineering practice, and practical problem-solving over hype. Here is what defines working at SAPHELON:',
    pillars: [
      {
        id: '01',
        title: 'Real Engineering Problems',
        stickerVariant: 'domain-control',
        description:
          'Work on physical equipment, automation skids, plant-floor telemetry, and operational software. We build systems that run real facilities, not speculative slide decks.',
      },
      {
        id: '02',
        title: 'Build Under One Roof',
        stickerVariant: 'domains',
        description:
          'Bridge the gap between plant OT and modern IT. Collaborate daily across PLC/SCADA logic, panel schematics, edge telemetry, cloud software, practical AI, and pharmaceutical CSV.',
      },
      {
        id: '03',
        title: 'Clear Ownership',
        stickerVariant: 'value-accountability',
        description:
          'Take genuine responsibility for end-to-end deliverables—from requirements discovery and architecture design to site commissioning and validation sign-off—not just isolated tickets.',
      },
      {
        id: '04',
        title: 'A Growing Engineering-Led Company',
        stickerVariant: 'value-improvement',
        description:
          'Based in Pune, Maharashtra, we are building a high-integrity engineering culture from the ground up, where technical depth, craftsmanship, and rigorous standards are respected.',
      },
    ],
  },
  howWeWork: {
    eyebrow: 'OUR CULTURE',
    title: 'How We Work',
    subtitle: 'Core operational principles guiding our day-to-day engineering practice:',
    stickerVariant: 'checklist',
    values: [
      {
        title: 'Problem First',
        description: 'We understand operational constraints thoroughly before proposing a technical solution.',
      },
      {
        title: 'Rigorous Documentation',
        description: 'Clear schematics, clean code, traceable test scripts, and honest engineering records.',
      },
      {
        title: 'Design Architecture',
        description: 'Structured hardware, OT/IT, and software architectures aligned with GAMP 5 and ISA-88 best practices.',
      },
      {
        title: 'Collaborative Craft',
        description: 'Open technical discussions, active peer reviews, and mutual engineering support.',
      },
    ],
  },
  whatWeLookFor: {
    eyebrow: 'QUALITIES WE VALUE',
    title: 'What We Look For',
    stickerVariant: 'careers',
    points: [
      'Solid technical fundamentals in your core engineering or software discipline',
      'Curiosity and eagerness to understand how physical machines and industrial processes operate',
      'Commitment to transparent documentation and objective testing evidence',
      'A practical mindset focused on reliable, maintainable outcomes rather than buzzwords',
    ],
  },
  howWeHire: {
    eyebrow: 'OUR PROCESS',
    title: 'How We Hire',
    subtitle:
      'A straightforward, transparent four-stage technical evaluation designed to respect your time.',
    steps: [
      {
        stepNumber: '01',
        title: 'Profile Review',
        stickerVariant: 'review',
        description:
          'Our engineering leads personally review your background, plant or software projects, and technical portfolio.',
      },
      {
        stepNumber: '02',
        title: 'Technical Discussion',
        stickerVariant: 'call',
        description:
          'A direct conversation with practising engineers exploring past projects, architecture trade-offs, and fundamentals.',
      },
      {
        stepNumber: '03',
        title: 'Practical Exercise',
        stickerVariant: 'engineering-lab',
        description:
          'A concise, realistic exercise aligned with your track—such as a schematic review, PLC logic problem, or code walkthrough.',
      },
      {
        stepNumber: '04',
        title: 'Offer & Welcome',
        stickerVariant: 'propose',
        description:
          'Clear role expectations, mutually agreed terms, and structured onboarding into active Pune engineering projects.',
      },
    ],
  },
  talentPool: {
    eyebrow: 'OPEN ENGINEERING TRACKS',
    title: 'General Engineering Talent Pool',
    subtitle: 'Select a discipline track below to pre-select it in the application form.',
    description:
      'We actively review profiles from engineers and developers committed to technical precision, hands-on industrial automation, modern web craftsmanship, and GAMP 5 validation compliance.',
    disciplines: [
      'Industrial Automation Engineer',
      'Electrical & Control Panel Designer',
      'IIoT & Edge Connectivity Engineer',
      'Full-Stack Web Developer',
      'Industrial AI & Data Analytics Engineer',
      'Computer System Validation (CSV) Engineer',
      'Field Commissioning & FAT/SAT Engineer',
      'Technical Support & AMC Engineer',
    ],
    tracks: [
      {
        id: '01',
        title: 'Industrial Automation Engineer',
        summary: 'PLC, SCADA, HMI, Batch Control (ISA-88)',
        stickerVariant: 'domain-control',
      },
      {
        id: '02',
        title: 'Electrical & Control Panel Designer',
        summary: 'EPLAN, AutoCAD Electrical, GA Layouts, BOM',
        stickerVariant: 'engineering-lab',
      },
      {
        id: '03',
        title: 'IIoT & Edge Connectivity Engineer',
        summary: 'MQTT, OPC UA, Edge Gateways, Telemetry',
        stickerVariant: 'domain-connect',
      },
      {
        id: '04',
        title: 'Full-Stack Web Developer',
        summary: 'React, Angular, .NET, Python, SQL / Supabase',
        stickerVariant: 'domain-build',
      },
      {
        id: '05',
        title: 'Industrial AI & Data Analytics Engineer',
        summary: 'Equipment Anomaly Detection, RAG, Python ML',
        stickerVariant: 'consultation',
      },
      {
        id: '06',
        title: 'Computer System Validation (CSV) Engineer',
        summary: 'GAMP 5, 21 CFR Part 11, IQ / OQ / PQ, RTM',
        stickerVariant: 'compliance',
      },
      {
        id: '07',
        title: 'Field Commissioning & FAT/SAT Engineer',
        summary: 'On-site Plant Startup, Loop Checks & I/O Testing',
        stickerVariant: 'location',
      },
      {
        id: '08',
        title: 'Technical Support & AMC Engineer',
        summary: 'Preventive Health Checks, SLA Support & Maintenance',
        stickerVariant: 'amc',
      },
    ],
    ctaNote:
      'Submit your profile below or send your CV directly to info@saphelon.com. Our engineering leads review every submission personally.',
  },
  openRoles: [], // Empty by default: triggers the interactive 8-Track Talent Pool
  careersEmail: 'info@saphelon.com',
  secondaryEmail: 'careers@saphelon.com',
  applicationTips: {
    eyebrow: 'BEFORE YOU APPLY',
    title: 'Application Tips & What to Expect',
    stickerVariant: 'email',
    tips: [
      'Highlight concrete hands-on plant commissioning, PLC/SCADA, or full-stack software projects you personally built or maintained.',
      'Include direct links to your GitHub repositories, live web applications, CAD schematic portfolios, or validation samples.',
      'Select your primary discipline track from the 8 areas above so the right engineering lead reviews your profile first.',
      'Our technical team reviews every submission personally within 3–5 working days and contacts shortlisted engineers directly.',
    ],
    directNote: 'Prefer email? Send your CV to careers@saphelon.com or info@saphelon.com with your discipline track in the subject line.',
  },
  form: {
    title: 'Submit Your Engineering Profile',
    subtitle:
      'Share your technical background and project highlights. Our engineering leads review every application personally.',
    expertiseOptions: [
      'Industrial Automation Engineer',
      'Electrical & Control Panel Designer',
      'IIoT & Edge Connectivity Engineer',
      'Full-Stack Web Developer',
      'Industrial AI & Data Analytics Engineer',
      'Computer System Validation (CSV) Engineer',
      'Field Commissioning & FAT/SAT Engineer',
      'Technical Support & AMC Engineer',
      'Other Engineering Discipline',
    ],
    submitButtonText: 'Submit Engineering Profile',
    consentText: 'I agree to SAPHELON using my details to evaluate my application. See our Privacy Policy.',
    successTitle: 'Profile Received',
    successMessage:
      'Thank you for submitting your engineering profile to SAPHELON. Our technical leads will review your background within 3–5 working days and get in touch if there is an aligned opportunity.',
    errorMessage:
      'Something went wrong while submitting your profile. Please try again or email your CV directly to info@saphelon.com.',
  },
};

// ============================================================================
// 8. CONTACT US (/contact)
// ============================================================================

export const CONTACT_CONTENT = {
  hero: {
    eyebrow: 'GET IN TOUCH',
    title: "Let's Talk About Your Next ",
    titleAccent: 'Project.',
    subtitle:
      'Whether you are exploring an industrial automation requirement, planning an IIoT rollout, modernising legacy software, arranging an Annual Maintenance Contract (AMC), or requiring pharmaceutical CSV validation support, we welcome your business enquiry.',
    stickerVariant: 'consultation' as const,
    stickerAlt: 'Interactive engineering consultation illustration',
    trustPills: ['24–48H Response', 'Technical Review', 'Zero-Obligation Consult'],
  },
  details: {
    title: 'Company Information',
    stickerVariant: 'office' as const,
    stickerAlt: 'Pune engineering office location marker',
    company: BRAND.legalName,
    location: BRAND.location,
    cin: BRAND.cin,
    registeredOffice: BRAND.address,
    email: BRAND.email,
    phone: BRAND.phone,
    phones: BRAND.phones || [{ display: BRAND.phone, href: EXTERNAL_LINKS.phone }],
    emailLink: EXTERNAL_LINKS.email,
    phoneLink: EXTERNAL_LINKS.phone,
  },
  download: {
    label: 'Download Company Profile (PDF)',
    href: BRAND.companyProfilePdf, // Rendered only when value is not null
  },
  expect: {
    title: 'What Happens Next',
    steps: [
      {
        id: '01',
        title: 'We Review',
        stickerVariant: 'review' as const,
        description:
          'Our engineering team reviews your technical and regulatory requirements within 24 hours.',
      },
      {
        id: '02',
        title: 'We Reach Out',
        stickerVariant: 'call' as const,
        description:
          'We connect to clarify operational context, expected outcomes, and technical parameters.',
      },
      {
        id: '03',
        title: 'We Propose',
        stickerVariant: 'propose' as const,
        description:
          'We present a practical scope, whether an assessment, pilot, turnkey project, or AMC.',
      },
    ],
  },
  tips: {
    title: 'Helpful to Include in Your Enquiry',
    stickerVariant: 'checklist' as const,
    stickerAlt: 'Project enquiry checklist',
    items: [
      'Your industry or operational domain',
      'The specific equipment, system, or process involved',
      'What you want to improve, measure, maintain (AMC), or validate (CSV)',
      'Any known timeline, milestone, or technical constraint',
    ],
  },
  form: {
    title: 'Send a Business Enquiry',
    subtitle: 'Fill in your details below and our engineering team will get back to you shortly.',
    serviceOptions: [
      'Industrial & Process Automation',
      'IIoT & Industrial Intelligence',
      'AI, Vision & Immersive Analytics',
      'Software Solutions, WMS & Modernisation',
      'PLC Control Panel Engineering',
      'Plant, Electrical & Mechanical Engineering',
      'Field Service, AMC & Verification',
      'Pharmaceutical & CSV Solutions',
      'Multiple / Not Sure Yet',
    ],
    industryOptions: [
      'Pharmaceuticals & Life Sciences',
      'Chemicals & Process Industries',
      'Food & Beverage Manufacturing',
      'Oil, Gas & Petrochemicals',
      'Automobile & Discrete Manufacturing',
      'Textile & Spinning/Weaving Mills',
      'OEM Machine Builders & Industrial Equipment',
      'Heavy Engineering & Capital Equipment',
      'Pulp & Paper Processing',
      'Energy & Power Utilities',
      'Water & Wastewater Utilities (WTP / ETP / RO)',
      'Civil Construction & Infrastructure Projects',
      'Digitally Transforming Enterprises',
      'Other',
    ],
    preferredContactMethods: [
      { value: 'email' as const, label: 'Email' },
      { value: 'phone' as const, label: 'Phone' },
      { value: 'video' as const, label: 'Video Call' },
    ],
    submitButtonText: 'Submit Business Enquiry',
    confidentialityNote: 'Secure data handling. All enquiries are held in strict confidentiality.',
    consentText:
      'I agree to be contacted about this enquiry. See our Privacy Policy.',
    successTitle: 'Enquiry Received',
    successMessage:
      'Thank you for contacting SAPHELON. Your enquiry has been received. Our team will review the information and respond using the contact details provided.',
    errorMessage:
      'Something went wrong and your enquiry was not sent. Please try again or email info@saphelon.com directly.',
  },
  directChannels: {
    eyebrow: 'DIRECT CHANNELS & SUPPORT',
    title: 'Connect With the Right Engineering Desk',
    items: [
      {
        id: 'enquiries',
        title: 'General & Project Enquiries',
        sticker: 'email' as const,
        description: 'Share technical RFPs, URS briefs, automation scopes, or software modernisation requirements directly with our team.',
        actionLabel: 'info@saphelon.com',
        href: 'mailto:info@saphelon.com',
        isInternal: false,
        meta: 'Typical 24-hour engineering response',
      },
      {
        id: 'careers',
        title: 'Careers & Engineering Roles',
        sticker: 'careers' as const,
        description: 'Join our multidisciplinary automation, OT/IT, full-stack, and pharmaceutical CSV engineering team in Pune.',
        actionLabel: 'Explore open positions at our Pune lab →',
        href: '/careers',
        isInternal: true,
        meta: 'Control systems, IIoT, software & CSV',
      },
      {
        id: 'amc',
        title: 'AMC & SLA Client Support',
        sticker: 'amc' as const,
        description: 'Direct telephone desk for scheduled preventive visits, break-fix SLA tickets, and active plant maintenance support.',
        actionLabel: '+91 99889 97808',
        href: 'tel:+919988997808',
        isInternal: false,
        meta: 'Priority support for active Automation, OT/IT & CSV AMC clients',
      },
    ],
  },
};

// ============================================================================
// 9. LEGAL PAGES & 404 (/privacy-policy, /terms-of-use, *)
// ============================================================================

export const PRIVACY_POLICY_CONTENT = {
  eyebrow: 'LEGAL INFORMATION',
  title: 'Privacy ',
  titleAccent: 'Policy',
  lastUpdated: 'October 2026',
  intro:
    'Saphelon Labs Private Limited ("SAPHELON", "we", "us", or "our") respects your privacy and is committed to protecting your personal data in accordance with applicable laws, including the Digital Personal Data Protection Act, 2023 (India).\n\nSaphelon Labs Private Limited, Pune, Maharashtra, India.',
  sections: [
    {
      heading: '1. Information We Collect',
      body: 'When you submit a business enquiry through our website, we collect personal and business information including your full name, company name, business email address, telephone number, industry, and details regarding your technical requirements.',
    },
    {
      heading: '2. Job Applicants',
      body: 'If you apply through our Careers page, we collect your name, email address, phone number, area of expertise, years of experience and any profile links you provide. We use this only to evaluate your application and contact you about suitable opportunities. We keep applicant data for 12 months unless you ask us to delete it sooner.',
    },
    {
      heading: '3. Purpose of Collection',
      body: 'We collect this information strictly for legitimate business purposes: to review your project enquiry, communicate with you regarding our services, provide technical consultations, and manage our business relationship.',
    },
    {
      heading: '4. Data Retention and Security',
      body: 'We retain your personal data only as long as necessary to fulfill the purposes for which it was collected, or as required by statutory regulations. We maintain technical, administrative, and physical security safeguards to prevent unauthorised access, loss, or disclosure.',
    },
    {
      heading: '5. Third-Party Disclosures',
      body: 'We do not sell, rent, or trade your personal data. We disclose information only to vetted service providers assisting our business operations under strict confidentiality obligations, or when required by law.',
    },
    {
      heading: '6. Your Rights and Contact',
      body: 'You have the right to request access to, correction of, or erasure of your personal data. To exercise these rights or for any privacy queries, contact our Data Grievance Officer at info@saphelon.com.',
    },
  ],
};

export const TERMS_OF_USE_CONTENT = {
  eyebrow: 'LEGAL INFORMATION',
  title: 'Terms of ',
  titleAccent: 'Use',
  lastUpdated: 'October 2026',
  intro:
    'These Terms of Use govern your access to and use of the website operated by Saphelon Labs Private Limited ("SAPHELON"). By accessing our website, you agree to these terms.\n\nSaphelon Labs Private Limited, Pune, Maharashtra, India.',
  sections: [
    {
      heading: '1. Intellectual Property',
      body: 'All content, logos, vector marks, design elements, texts, graphics, and software code on this website are the intellectual property of Saphelon Labs Private Limited and protected by applicable copyright, trademark, and intellectual property laws.',
    },
    {
      heading: '2. Use of Site Information',
      body: 'The information on this website is provided for general informational purposes regarding our engineering, automation, IIoT, and software capabilities. It does not constitute a binding contractual commitment or warranty until formal agreements are signed.',
    },
    {
      heading: '3. Limitation of Liability',
      body: 'SAPHELON makes reasonable efforts to ensure the accuracy of website content. However, we disclaim all warranties, express or implied, regarding completeness or suitability for any particular purpose.',
    },
    {
      heading: '4. Governing Law and Jurisdiction',
      body: 'These Terms of Use shall be governed by and construed in accordance with the laws of India. Any disputes arising out of the use of this website shall be subject to the exclusive jurisdiction of the competent courts in Pune, Maharashtra, India.',
    },
  ],
};

export const NOT_FOUND_CONTENT = {
  eyebrow: 'ERROR 404',
  title: 'This Page Could Not Be ',
  titleAccent: 'Found.',
  description:
    'The page you are looking for may have moved, been renamed, or is temporarily unavailable. Try navigating via the links below or contact our team directly.',
  links: [
    { label: 'Return to Home', href: ROUTES.home },
    { label: 'Explore Our Services', href: ROUTES.services },
    { label: 'Contact Us', href: ROUTES.contact },
  ],
};

// ============================================================================
// 10. BRAND & LOGO GUIDELINES (/guidelines)
// ============================================================================

export const GUIDELINES_CONTENT = {
  cover: {
    badgeLeft: 'SAPHELON',
    badgeRight: 'BRAND IDENTITY',
    title: 'SAPHELON',
    tagline: 'TRUSTED ENGINEERING PARTNER',
    subtitle: 'Logo Explanation & Guidelines',
    company: 'Saphelon Technologies Private Limited',
    version: 'Version 1.0 · October 2026',
  },
  theMark: {
    sectionNum: '01 — THE MARK',
    headline: 'Engineering Confidence, in one form',
    description:
      'The Saphelon mark is a geometric S built from two identical ribbons. It turns our brand essence into a shape: precise construction softened by human curves, with a clear path running through the middle.',
    points: [
      {
        letter: 'A',
        title: 'The letter S',
        description:
          'The initial of Saphelon and of sapere: to know, understand and apply wisdom. The mark reads as a letter first, so it stays recognisable at any size.',
      },
      {
        letter: 'B',
        title: 'Two halves, one form',
        description:
          'The upper and lower ribbons are the same shape, rotated 180°. They stand for the two sides of every partnership, human understanding and engineering precision: equal in weight and made to fit together.',
      },
      {
        letter: 'C',
        title: 'The clear path',
        description:
          'The channel between the ribbons is the space we create by removing complexity. It keeps a constant width, because clarity is engineered, not accidental.',
      },
      {
        letter: 'D',
        title: 'Rounded geometry',
        description:
          'Every outer corner is generously radiused. Sophisticated structure underneath, an approachable experience on the surface: Human First and Simplicity.',
      },
      {
        letter: 'E',
        title: 'The forward incline',
        description:
          'A consistent 25.9° incline gives the mark momentum: steady, purposeful progress rather than speed for its own sake.',
      },
      {
        letter: 'F',
        title: 'The gradient',
        description:
          'Cyan to Saphelon Blue to Violet: clarity, trust and purposeful innovation. It moves through the mark the way a client moves from complexity to confidence.',
      },
    ],
    wordmarkNote: {
      title: 'THE WORDMARK',
      description:
        "Set in Manrope Bold, all caps, with 8% tracking. Its geometric skeleton carries precision; its humanist details and rounded terminals echo the mark's corners, so mark and name read as one confident, approachable voice.",
    },
  },
  construction: {
    sectionNum: '02 — CONSTRUCTION',
    headline: 'Built on one module',
    description:
      'All proportions derive from x, the width of the channel between the ribbons. The lower ribbon is the upper one rotated 180° about the centre point.',
    specs: [
      { label: 'Symmetry', value: '180° rotational' },
      { label: 'Incline', value: '25.9°' },
      { label: 'Module', value: 'x = channel width' },
      { label: 'Ribbon thickness', value: '3.3x' },
      { label: 'Proportion (w : h)', value: '7 : 9' },
      { label: 'Outer radius, acute', value: '1.3x' },
      { label: 'Outer radius, obtuse', value: '1.15x' },
      { label: 'Inner radius', value: '1.1x' },
      { label: 'Tail curve', value: '1.6x' },
    ],
    warning:
      'Never redraw or approximate the mark. Always reproduce it from the master artwork files.',
  },
  lockups: {
    sectionNum: '03 — LOGO LOCKUPS',
    headline: 'Mark and name, fixed together',
    description:
      'Use the primary horizontal lockup wherever possible. The spacing and scale between mark and wordmark never change.',
  },
  clearSpace: {
    sectionNum: '04 — CLEAR SPACE & MINIMUM SIZE',
    headline: 'Room to be understood',
    description:
      "Keep a minimum clear space of 4x on every side, about 37% of the mark's height. No text, image or edge may enter it.",
  },
  colour: {
    sectionNum: '05 — COLOUR',
    headline: 'From clarity to confidence',
    description:
      'The gradient belongs to the mark only. The wordmark is always solid: Ink on light backgrounds, White on dark ones.',
  },
  typography: {
    sectionNum: '06 — TYPOGRAPHY',
    headline: 'One family, every touchpoint',
    description:
      'Manrope is used for the wordmark and for all brand communication. It is open source (SIL Open Font License) and free on Google Fonts.',
  },
  misuse: {
    sectionNum: '07 — MISUSE',
    headline: 'Protect the precision',
    description:
      'Precision creates trust. Any change to the artwork, however small, weakens recognition. Never do the following.',
    filter:
      'Does this use increase confidence, reduce complexity, and meet the precision we want SAPHELON to represent? If not, do not use it.',
  },
} as const;

// ============================================================================
// 11. SEO METADATA (ALL ROUTES)
// ============================================================================

export const SEO_DATA: Record<string, SeoMeta> = {
  home: {
    title: 'SAPHELON | Industrial Automation, IIoT, AI & CSV Solutions, Pune',
    description:
      'Pune-based engineering company delivering PLC/SCADA automation, IIoT, AI, custom software, AMC and pharmaceutical CSV validation support. Discuss your project.',
  },
  about: {
    title: 'About SAPHELON | Company Overview, Capabilities & Leadership',
    description:
      'Learn about Saphelon Labs Private Limited in Pune: our engineering domains, mission, values, delivery methodology, and leadership team.',
  },
  services: {
    title: 'Engineering & Industrial Intelligence Services | SAPHELON',
    description:
      'Process automation, PLC panel engineering, plant/electrical/mechanical engineering, IIoT & energy intelligence, AI/Vision/AR-VR, WMS software, field commissioning, and pharma CSV.',
  },
  industrialAutomation: {
    title: 'Industrial & Process Automation: PLC, DCS, SCADA, P&IDs | SAPHELON',
    description:
      'Custom automation flows, PLC/DCS programming, HMI/SCADA deployment, and field instrumentation with Hook-Up diagrams and P&IDs.',
  },
  iiotIndustry40: {
    title: 'IIoT & Industrial Intelligence: OEE, Energy & Edge | SAPHELON',
    description:
      '5-layer OT-to-edge connectivity, real-time OEE/MEE, downtime CAPA, and energy intelligence deployed on-premise, cloud, or air-gapped.',
  },
  artificialIntelligence: {
    title: 'AI, Vision IQ & Immersive Digital Twins | SAPHELON',
    description:
      'Predictive asset health & RUL, CCTV PPE/safety/ANPR Vision analytics, AR/VR training digital twins, and private RAG knowledge search.',
  },
  softwareSolutions: {
    title: 'Software Solutions, WMS & Modernisation | SAPHELON',
    description:
      'Customised control modules, OEE & downtime portals, Asset Traceability & WMS, OT/IT APIs, and phased legacy modernisation.',
  },
  controlPanelDesign: {
    title: 'PLC Control Panel Engineering, Schematics & FAT | SAPHELON',
    description:
      'PLC-related control panel engineering, electrical schematics, GA layouts, BOM selection, and panel testing & FAT documentation.',
  },
  plantEngineering: {
    title: 'Plant, Electrical & Mechanical Engineering | SAPHELON',
    description:
      'Plant simulation, HV/LV & MCC design, arc flash & grounding studies, 3D CAD (AutoCAD/SolidWorks), HVAC, and piping/thermal stress analysis.',
  },
  applicationModernisation: {
    title: 'Application Modernisation & Migration | SAPHELON',
    description:
      'Modernise legacy internal tools, databases, and enterprise software to secure web platforms with zero unplanned downtime.',
  },
  technicalSupportValidation: {
    title: 'Field Service Engineering, AMC & Verification | SAPHELON',
    description:
      'On-site commissioning start-up, instrumentation calibration, remote diagnostics, supply chain support, SLA AMC, and FAT/SAT verification.',
  },
  pharmaceuticalCsv: {
    title: 'Pharmaceutical CSV & CSV AMC Support | SAPHELON',
    description:
      'GAMP 5-aligned CSV and CSV AMC support in India: URS/FS, IQ/OQ/PQ, 21 CFR Part 11 reviews, periodic reviews and re-qualification. We support; your QA approves.',
  },
  industries: {
    title: '13 Industries We Support | SAPHELON',
    description:
      'Automation, plant engineering, IIoT, and software across pharma, oil & gas, food & beverage, textiles, automotive, heavy engineering, energy, and utilities.',
  },
  approach: {
    title: 'Our Project Delivery Approach | SAPHELON',
    description:
      'See how SAPHELON handles requirements, planning, implementation, verification, handover, and AMC on every project.',
  },
  careers: {
    title: 'Careers at SAPHELON | Engineering & Tech Jobs in Pune',
    description:
      'Explore engineering careers at SAPHELON in Pune. Join our team in industrial automation, IIoT, software engineering, AI, and CSV validation.',
  },
  contact: {
    title: 'Contact SAPHELON | Business Enquiries',
    description:
      'Contact SAPHELON in Pune, India, to discuss automation, IIoT, AI, software modernisation, AMC, or CSV requirements.',
  },
  privacyPolicy: {
    title: 'Privacy Policy | SAPHELON',
    description:
      'Privacy Policy for Saphelon Labs Private Limited, outlining personal data processing under the DPDP Act 2023.',
  },
  termsOfUse: {
    title: 'Terms of Use | SAPHELON',
    description:
      'Terms of Use governing access to the website of Saphelon Lab Private Limited.',
  },
  guidelines: {
    title: 'Brand Guidelines | SAPHELON',
    description:
      'Brand identity, typography, color palette, and official logo guidelines for SAPHELON LABS PRIVATE LIMITED.',
  },
  notFound: {
    title: 'Page Not Found | SAPHELON',
    description: 'The requested page could not be found. Navigate back to SAPHELON home or services.',
  },
};

// ============================================================================
// SECTION ADAPTERS (Derived from the sections above for shared components)
// ============================================================================

export const SERVICES_CONTENT = {
  overline: HOME_CONTENT.services.eyebrow,
  title: HOME_CONTENT.services.title,
  subtitle: HOME_CONTENT.services.subtitle,
  exploreText: 'Explore All Services →',
  exploreHref: ROUTES.services,
  supportingOverline: HOME_CONTENT.services.supportingOverline,
  supportingTitle: HOME_CONTENT.services.supportingTitle,
  items: SERVICES_REGISTRY.slice(0, 4).map((s) => ({
    id: s.id,
    title: s.name,
    description: s.cardText,
    linkText: 'Learn More →',
    href: s.href,
    secondaryLinkText: s.secondaryLinkText,
    secondaryHref: s.secondaryHref,
    slug: s.slug,
    animatedIconUrl: s.animatedIconUrl || null,
    imageUrl: s.imageUrl,
  })),
  supportingItems: SERVICES_REGISTRY.slice(4, 8).map((s) => ({
    id: s.id,
    title: s.name,
    description: s.cardText,
    linkText: 'Learn More →',
    href: s.href,
    slug: s.slug,
    animatedIconUrl: s.animatedIconUrl || null,
    imageUrl: s.imageUrl,
  })),
};

export const CSV_CONTENT = {
  overline: HOME_CONTENT.csv.eyebrow,
  title: HOME_CONTENT.csv.title,
  tagline: HOME_CONTENT.csv.tagline,
  description: HOME_CONTENT.csv.description,
  imageUrl: HOME_CONTENT.csv.imageUrl,
  imageAlt: HOME_CONTENT.csv.imageAlt,
  imageBadge: HOME_CONTENT.csv.imageBadge,
  ctaText: HOME_CONTENT.csv.ctaText,
  ctaHref: HOME_CONTENT.csv.ctaHref,
  chips: HOME_CONTENT.csv.chips,
  steps: [
    { id: '01', title: 'Validation Planning' },
    { id: '02', title: 'Requirements & Traceability' },
    { id: '03', title: 'Risk-Based Testing & Re-Qualification' },
    { id: '04', title: 'CSV AMC: Periodic & Audit Trail Review' },
  ],
};

export const APPROACH_CONTENT = {
  overline: HOME_CONTENT.approach.eyebrow,
  sectionOverline: HOME_CONTENT.approach.sectionOverline,
  title: HOME_CONTENT.approach.title,
  description: HOME_CONTENT.approach.subtitle,
  ctaText: HOME_CONTENT.approach.ctaText,
  ctaHref: HOME_CONTENT.approach.ctaHref,
  steps: APPROACH_STRIP_STEPS,
  stepMetadata: HOME_CONTENT.approach.stepMetadata,
};

// ============================================================================
// UNIFIED WEBSITE CONTENT TREE (View all website content in one object)
// ============================================================================

export const WEBSITE_CONTENT = {
  global: {
    brand: BRAND,
    navigation: {
      links: NAV_LINKS,
      aboutDropdown: ABOUT_DROPDOWN_ITEMS,
      servicesDropdown: SERVICES_DROPDOWN_ITEMS,
      cta: NAV_CTA,
    },
    footer: FOOTER_CONTENT,
    glossary: GLOSSARY,
  },
  home: HOME_CONTENT,
  about: ABOUT_CONTENT,
  services: {
    registry: SERVICES_REGISTRY,
    hub: SERVICES_HUB_CONTENT,
    detailShared: SERVICE_DETAIL_SHARED,
    pages: SERVICE_PAGES_MAP,
  },
  industries: INDUSTRIES_CONTENT,
  approach: {
    stripSteps: APPROACH_STRIP_STEPS,
    page: APPROACH_PAGE_CONTENT,
  },
  careers: CAREERS_CONTENT,
  contact: CONTACT_CONTENT,
  legal: {
    privacyPolicy: PRIVACY_POLICY_CONTENT,
    termsOfUse: TERMS_OF_USE_CONTENT,
    notFound: NOT_FOUND_CONTENT,
  },
  guidelines: GUIDELINES_CONTENT,
  seo: SEO_DATA,
} as const;
