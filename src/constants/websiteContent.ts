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
    name: 'Industrial Automation',
    slug: 'industrial-automation',
    href: ROUTES.industrialAutomation,
    category: 'core',
  },
  {
    name: 'IIoT & Industry 4.0',
    slug: 'iiot-industry-4-0',
    href: ROUTES.iiotIndustry40,
    category: 'core',
  },
  {
    name: 'Artificial Intelligence',
    slug: 'artificial-intelligence',
    href: ROUTES.artificialIntelligence,
    category: 'core',
  },
  {
    name: 'Software Solutions & Application Modernisation',
    slug: 'software-solutions',
    href: ROUTES.softwareSolutions,
    category: 'core',
  },

  // Supporting Services
  {
    name: 'Control Panel Design',
    slug: 'control-panel-design',
    href: ROUTES.controlPanelDesign,
    category: 'supporting',
  },
  {
    name: 'Application Modernisation',
    slug: 'application-modernisation',
    href: ROUTES.applicationModernisation,
    category: 'supporting',
  },
  {
    name: 'Technical Support, AMC & Validation',
    slug: 'technical-support-validation',
    href: ROUTES.technicalSupportValidation,
    category: 'supporting',
  },

  // Specialised Services
  {
    name: 'Pharmaceutical & CSV Solutions',
    slug: 'pharmaceutical-csv',
    href: ROUTES.pharmaceuticalCsv,
    category: 'specialised',
    isSpecialised: true,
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
    { label: 'Industrial Automation', href: ROUTES.industrialAutomation },
    { label: 'IIoT & Industry 4.0', href: ROUTES.iiotIndustry40 },
    { label: 'Artificial Intelligence', href: ROUTES.artificialIntelligence },
    { label: 'Software Solutions & Application Modernisation', href: ROUTES.softwareSolutions },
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
      'Industrial automation, connected operations, AI and software, engineered for manufacturing and regulated pharmaceutical environments.',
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
    title: 'Integrated Engineering and Digital Solutions',
    subtitle:
      'Four service pillars to help you operate efficiently, make better use of data and prepare for what comes next.',
    exploreText: 'Explore All Services',
    exploreHref: ROUTES.services,
    supportingOverline: 'TARGETED ENGINEERING DISCIPLINES',
    supportingTitle: 'Supporting Services',
  },
  pipeline: {
    eyebrow: 'FROM PLANT FLOOR TO DECISION',
    title: 'From Machine Signal to Business Decision',
    subtitle:
      'Automation, connectivity, software and AI work best as one connected path. We can help at any step, or across all of them.',
    imageUrl: '/images/iiot-smart-factory.jpg',
    imageAlt: 'Connected IIoT smart factory infrastructure and robotic automation cell',
    imageBadge: 'Plant Floor Telemetry Active',
    steps: [
      {
        id: '01',
        name: 'Control',
        description:
          'Controllers, supervisory systems and operator screens that run your process reliably.',
      },
      {
        id: '02',
        name: 'Connect',
        description:
          'Sensors, gateways and edge data collection that bring machine data out of the plant.',
      },
      {
        id: '03',
        name: 'Visualise',
        description:
          'Dashboards, alerts and performance views that make operations visible.',
      },
      {
        id: '04',
        name: 'Analyse',
        description:
          'AI-assisted analysis that helps teams spot patterns and anomalies earlier.',
      },
    ],
    note: 'Start with a single step. Grow as your priorities and budget allow.',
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
      'From pharmaceuticals and automotive manufacturing to process industries, our solutions start from the challenges of your sector.',
    linkText: 'View All Industries',
    linkHref: ROUTES.industries,
  },
  why: {
    eyebrow: 'WHY SAPHELON',
    title: 'A Practical Partner for Technical Work',
    points: [
      {
        id: '01',
        title: 'Problem first',
        description: 'We understand the requirement before proposing a solution.',
      },
      {
        id: '02',
        title: 'Engineering and digital, together',
        description:
          'Control systems, connectivity, software and AI coordinated around your operating goals.',
      },
      {
        id: '03',
        title: 'Scope-driven delivery',
        description:
          'Deliverables, responsibilities and acceptance criteria agreed up front.',
      },
      {
        id: '04',
        title: 'Documentation you can trace',
        description:
          'Requirements, tests, decisions and handover records kept clear.',
      },
      {
        id: '05',
        title: 'Start small, scale with evidence',
        description:
          'Begin with an assessment or pilot, then grow by priority and budget.',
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
        name: 'Control',
        stickerVariant: 'domain-control' as const,
        description:
          'Control system engineering, electrical schematics, and field device integration that run physical processes safely and consistently.',
        services: [
          {
            name: 'Industrial Automation',
            href: ROUTES.industrialAutomation,
            description:
              'PLC, SCADA, and HMI engineering, batch automation (ISA-88, CIP/SIP), and FAT/SAT commissioning.',
          },
          {
            name: 'Control Panel Design',
            href: ROUTES.controlPanelDesign,
            description:
              'Electrical schematics, panel GA layouts, BOM component selection, and wiring documentation.',
          },
        ],
      },
      {
        id: '02',
        name: 'Connect & Analyse',
        stickerVariant: 'domain-connect' as const,
        description:
          'Getting useful operational data out of plant equipment and using practical analytics and AI to support better decisions.',
        services: [
          {
            name: 'IIoT & Industry 4.0',
            href: ROUTES.iiotIndustry40,
            description:
              'Edge gateways, real-time OEE dashboards, e-Logbooks, weighing scale integration, and MES connectivity.',
          },
          {
            name: 'Artificial Intelligence',
            href: ROUTES.artificialIntelligence,
            description:
              'Industrial use-case discovery, equipment anomaly analytics, vision screening concepts, and RAG knowledge search.',
          },
        ],
      },
      {
        id: '03',
        name: 'Build',
        stickerVariant: 'domain-build' as const,
        description:
          'Custom web software and phased application modernisation that replace spreadsheet bottlenecks with structured, maintainable tools.',
        services: [
          {
            name: 'Software Solutions & Application Modernisation',
            href: ROUTES.softwareSolutions,
            description:
              'Custom operational web applications, reporting dashboards, digital checklists, and OT/IT API bridges.',
          },
          {
            name: 'Application Modernisation',
            href: ROUTES.applicationModernisation,
            description:
              'Phased refactoring of legacy desktop software, Access databases, and spreadsheets into secure web platforms.',
          },
        ],
      },
      {
        id: '04',
        name: 'Support & Assure',
        stickerVariant: 'domain-assure' as const,
        description:
          'Keeping systems running through Annual Maintenance Contracts (AMC), routine health checks, structured verification, and regulatory validation.',
        services: [
          {
            name: 'Technical Support, AMC & Validation',
            href: ROUTES.technicalSupportValidation,
            description:
              'Annual Maintenance Contracts (AMC) for Automation, OT/IT & CSV, preventive health checks, and FAT/SAT verification.',
          },
          {
            name: 'Pharmaceutical & CSV Solutions',
            href: ROUTES.pharmaceuticalCsv,
            description:
              'Structured GAMP 5 V-Model validation support (URS, FS, IQ/OQ/PQ, RTM), 21 CFR Part 11 reviews, and ongoing CSV AMC.',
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
    p: "SAPHELON's leadership combines hands-on industrial automation, OT/IT systems architecture, pharmaceutical validation, and disciplined project delivery to build long-term customer partnerships.",
    showFounderCards: true,
    founders: [
      {
        name: 'Rakesh Jaiswal',
        title: 'Founder & CEO · Director, Business & Client Relations',
        role: 'Business Strategy, Client Partnerships & Automation Architecture',
        qualification:
          'B.Tech in Electrical Engineering · 10+ Years in Industrial Automation, Industry 4.0 & Pharma IT',
        bio: 'Rakesh Jaiswal leads business strategy, client partnerships, and automation architecture at Saphelon Labs Private Limited. With over ten years of hands-on experience bridging plant-floor PLC/SCADA systems with enterprise MES, LIMS, and cloud-native Industry 4.0 platforms, he has delivered compliant, audit-ready solutions across regulated pharmaceutical and industrial manufacturing facilities—including Emcure Pharmaceuticals, Mylan Laboratories, Mondelēz International, and Cipla.',
        imageUrl: '/images/rakesh-jaiswal.jpeg',
        tags: [
          'Industry 4.0 & OT/IT',
          'PLC / SCADA / MES / LIMS',
          '21 CFR Part 11 & GMP',
          'IQ / OQ / PQ & CSV',
        ],
        experience: '10+ Years',
        linkedin: '',
      },
      {
        name: 'Vishal Bhurke',
        title: 'Co-Founder & COO · Director, Operations & Delivery',
        role: 'Software Engineering & Full-Stack Architecture · Operations & Digital Delivery',
        qualification: 'Software Engineering & Full-Stack Architecture · Operations & Digital Delivery',
        bio: 'Vishal Bhurke leads operational execution, software engineering, and digital solution delivery at Saphelon Labs Private Limited. Specialising in modern web platforms, real-time IIoT dashboards, cloud-to-plant integrations, and legacy application modernisation, he ensures engineering projects move cleanly from defined requirements to reliable, maintainable production systems.',
        imageUrl: '/images/vishal-bhurke.jpg',
        tags: [
          'Full-Stack Architecture',
          'IIoT Platforms',
          'Application Modernisation',
          'Operational Delivery',
        ],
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
    imageUrl: '/images/iiot-smart-factory.jpg',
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
    name: 'Software Solutions & Application Modernisation',
    slug: 'software-solutions',
    href: ROUTES.softwareSolutions,
    secondaryLinkText: 'Explore Application Modernisation →',
    secondaryHref: ROUTES.applicationModernisation,
    category: 'core',
    imageUrl: '/images/service-software-solutions.jpg',
    cardText:
      'Custom web applications, operational dashboards, workflow tools, and phased modernisation of legacy desktop tools, databases, and spreadsheets into secure, maintainable web platforms.',
    keyAreas: [
      'Custom web applications, dashboards & internal tools',
      'Digital checklists & OT/IT API integrations',
      'Phased modernisation of legacy tools & databases',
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
    name: 'Technical Support, AMC & Validation',
    slug: 'technical-support-validation',
    href: ROUTES.technicalSupportValidation,
    category: 'supporting',
    imageUrl: '/images/service-industrial-automation.jpg',
    cardText:
      'Annual Maintenance Contracts (AMC) for Automation, OT/IT Infrastructure, and Computer System Validation (CSV), alongside preventive health checks, troubleshooting, and structured FAT/SAT verification.',
    keyAreas: [
      'AMC for Automation, OT/IT Infrastructure & CSV',
      'Preventive health checks, remote & on-site troubleshooting',
      'FAT/SAT execution support & verification handover dossiers',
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
    titleAccent: 'Digital Solutions',
    subtitle:
      'From the plant floor to executive dashboards, our services address technical challenges across industrial operations and business workflows. Four core pillars are reinforced by three targeted supporting services—including Annual Maintenance Contracts (AMC)—and our specialised pharmaceutical computer system validation practice.',
    primaryCtaLabel: 'Explore Core Pillars',
    secondaryCtaLabel: 'Not Sure Where to Start?',
    matrixTitle: '8 CAPABILITIES · 4 TECHNICAL DOMAINS',
    domainRows: [
      {
        id: '01',
        name: 'Control',
        services: 'Industrial Automation & Control Panel Design',
        targetId: 'core-pillars',
        stickerVariant: 'automation' as const,
      },
      {
        id: '02',
        name: 'Connect & Analyse',
        services: 'IIoT & Industry 4.0 · Artificial Intelligence',
        targetId: 'core-pillars',
        stickerVariant: 'iiot' as const,
      },
      {
        id: '03',
        name: 'Build',
        services: 'Software Solutions & Application Modernisation',
        targetId: 'core-pillars',
        stickerVariant: 'software' as const,
      },
      {
        id: '04',
        name: 'Assure & Maintain',
        services: 'Pharmaceutical CSV & Annual Maintenance Contracts (AMC)',
        targetId: 'pharma-csv',
        stickerVariant: 'pharma-csv' as const,
      },
    ],
  },
  jumpLinks: [
    { label: 'Core Pillars (01–04)', targetId: 'core-pillars' },
    { label: 'Supporting Disciplines (05–07)', targetId: 'supporting-services' },
    { label: 'Pharma & CSV (08)', targetId: 'pharma-csv' },
    { label: 'Solution Finder', targetId: 'solution-finder' },
    { label: 'Engagement Models', targetId: 'engagement-models' },
  ],
  coreSection: {
    overline: 'CORE CAPABILITIES',
    title: 'The Four Core Pillars',
    subtitle:
      'Our foundational engineering and digital capabilities deployed across industrial facilities and operations.',
    badges: {
      'industrial-automation': 'PLC / SCADA / ISA-88',
      'iiot-industry-4-0': 'Edge Gateways & OEE',
      'artificial-intelligence': 'Applied Analytics & RAG',
      'software-solutions': 'Web Platforms & Modernisation',
    } as Record<string, string>,
    stickers: {
      'industrial-automation': 'automation',
      'iiot-industry-4-0': 'iiot',
      'artificial-intelligence': 'ai',
      'software-solutions': 'software',
    } as Record<string, string>,
  },
  supportingSection: {
    overline: 'SUPPORTING DISCIPLINES',
    title: 'Supporting Services',
    subtitle:
      'Specialised engineering capabilities that ensure control panels are designed right before build, legacy software is revitalised, and automation, OT/IT, and CSV systems remain supported through structured testing and AMC.',
    stickers: {
      'control-panel-design': 'panel',
      'application-modernisation': 'modernisation',
      'technical-support-validation': 'amc',
    } as Record<string, string>,
  },
  specialisedBand: {
    badgeLabel: 'SPECIALISED PRACTICE · SERVICE 08',
    imageUrl: '/images/pharma-csv-facility.jpg',
    imageAlt: 'Pharmaceutical computer system validation and compliant manufacturing cleanroom',
    imageBadge: 'GAMP 5 & 21 CFR Part 11 Aligned',
    stickerVariant: 'pharma-csv' as const,
    scopeNotice:
      'Explicit QA Sign-Off Boundary: SAPHELON provides structured technical, validation, and ongoing CSV AMC support aligned with GAMP 5 and 21 CFR Part 11. Final release, qualification sign-offs, and compliance endorsement remain the responsibility of your Quality Assurance unit.',
    ctaText: 'Explore CSV Solutions',
  },
  whereToStart: {
    overline: 'SOLUTION FINDER',
    heading: 'Not Sure Where to Start?',
    subtitle: 'Find the right service entry point based on your immediate operational challenge:',
    scenarios: [
      {
        trigger: 'Your equipment needs better control or integration',
        serviceName: 'View Industrial Automation',
        href: ROUTES.industrialAutomation,
        stickerVariant: 'automation' as const,
      },
      {
        trigger: 'You want to see what your machines and plant are doing',
        serviceName: 'View IIoT & Industry 4.0',
        href: ROUTES.iiotIndustry40,
        stickerVariant: 'iiot' as const,
      },
      {
        trigger: 'You have data or documents that people spend too long searching',
        serviceName: 'View Artificial Intelligence',
        href: ROUTES.artificialIntelligence,
        stickerVariant: 'ai' as const,
      },
      {
        trigger: 'You need a tool built around your own workflow or legacy software modernised',
        serviceName: 'View Software & Modernisation',
        href: ROUTES.softwareSolutions,
        stickerVariant: 'software' as const,
      },
      {
        trigger: 'You need clean electrical schematics or panel engineering',
        serviceName: 'View Control Panel Design',
        href: ROUTES.controlPanelDesign,
        stickerVariant: 'panel' as const,
      },
      {
        trigger: 'Your existing desktop software or spreadsheet macro is slow or hard to maintain',
        serviceName: 'View Application Modernisation',
        href: ROUTES.applicationModernisation,
        stickerVariant: 'modernisation' as const,
      },
      {
        trigger: 'You need an Annual Maintenance Contract (AMC), troubleshooting, or FAT/SAT verification',
        serviceName: 'View Support, AMC & Validation',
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
        'Structured factory and site acceptance testing (FAT, SAT) and start-up support with clear engineering records. For ongoing post-commissioning AMC and verification, explore our Technical Support, AMC & Validation service.',
    },
    {
      title: 'Upgrades, migrations and optimisation',
      description:
        'Migrating obsolete PLCs, investigating intermittent faults, retrofitting controls, and improving line performance. For routine system health audits and continuous AMC support, see Technical Support, AMC & Validation.',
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
  title: 'Software Solutions & ',
  titleAccent: 'Application Modernisation',
  promise: 'Software Designed Around Real Workflows.',
  intro:
    'Every business has processes that depend on accurate information, clear coordination and accessible systems. We turn defined requirements into practical digital applications—including operational dashboards, OT/IT tools, and phased modernisation of legacy desktop software, databases, and spreadsheets.',
  overview: {
    title: 'Custom Operational Software & Legacy Modernisation for Engineers and Plant Teams',
    subtitle:
      'Bespoke web applications, operational reporting dashboards, OT/IT integration pipelines, and structured legacy application modernisation.',
    narrative: [
      'Off-the-shelf software rarely fits the unique operational rhythms, handoffs, and equipment constraints of industrial and technical organisations. Teams often compensate with fragile spreadsheets, outdated desktop tools, manual message threads, and duplicated data entry.',
      'SAPHELON designs and engineers custom web applications, production dashboards, and mobile-friendly digital checklists tailored to your exact workflows—and modernises legacy desktop applications into secure, maintainable web platforms in phased cutovers. For dedicated legacy system re-platforming programmes, also explore our Application Modernisation track (/services/application-modernisation).',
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
      title: 'Application Modernisation & Refactoring',
      visualType: 'modernisation',
      bullets: [
        'Auditing, refactoring, and upgrading legacy internal web tools, desktop software, and macro-heavy spreadsheets',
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
      title: 'Application modernisation and enhancement',
      description:
        'Refactoring, updating, and extending legacy internal software tools that your business depends upon. Explore our dedicated Application Modernisation workflow at /services/application-modernisation.',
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
  standardsNote:
    'Looking for a dedicated legacy desktop, MS Access, or spreadsheet re-platforming programme? Visit our Application Modernisation service (/services/application-modernisation) for full phased cutover and CSV-ready migration details.',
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
  ctaHeading: 'Need Software Built or Modernised for Your Engineers?',
  ctaText: 'Let us build or modernise a web tool or dashboard tailored to your exact process requirements.',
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
  title: 'Technical Support, AMC & ',
  titleAccent: 'Validation',
  promise: 'Keep Systems Running. Maintain Compliance. Confirm They Work as Specified.',
  intro:
    'Reliable industrial operations require proactive Annual Maintenance Contracts (AMC), responsive technical support for Automation and OT/IT Infrastructure, and structured validation for Computer System Validation (CSV) and engineering verification. SAPHELON provides disciplined lifecycle support and objective testing across plant, OT/IT, and regulated environments.',
  overview: {
    title: 'Annual Maintenance Contracts (AMC), Operational Continuity & Objective Verification',
    subtitle:
      'Structured AMC coverage for Automation, OT/IT Infrastructure, and CSV alongside proactive support and FAT/SAT functional verification.',
    narrative: [
      'Plant managers and engineering leads face ongoing operational demands: keeping PLC/SCADA automation and OT/IT networks stable, maintaining audit readiness across validated computerised systems, and verifying that new or modified equipment functions according to specifications before sign-off.',
      'SAPHELON delivers structured support through Annual Maintenance Contracts (AMC) and project testing engagements. Part 1 covers Automation, OT/IT Infrastructure, and CSV AMC—preventive health checks, SLA-backed troubleshooting within agreed windows, controlled change management, and periodic validation reviews. Part 2 covers rigorous technical validation—authoring detailed test cases, executing FAT and SAT protocols, and producing defensible test evidence.',
    ],
    diagramType: 'tech-support',
    highlights: [
      { label: 'AMC Coverage', value: 'Automation, OT/IT & CSV' },
      { label: 'Part 1: Support', value: 'Preventive & SLA' },
      { label: 'Part 2: Validate', value: 'FAT / SAT & Loop' },
      { label: 'Integrity', value: 'Traceable Evidence' },
    ],
  },
  keySolutions: [
    {
      title: 'Annual Maintenance Contracts (AMC) — Automation, OT/IT & CSV',
      visualType: 'checklist',
      bullets: [
        'Scheduled preventive health checks for PLC/SCADA controllers, industrial networks, edge gateways, and plant servers',
        'OT/IT infrastructure support covering OPC UA/MQTT brokers, historians, backup restores, and security patching coordination',
        'Ongoing CSV AMC support: periodic system reviews, change control documentation, 21 CFR Part 11 audit trail checks, and re-qualification assistance',
        'SLA-backed remote and on-site engineering response windows tailored to your plant operating schedule',
      ],
    },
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
      visualType: 'discovery',
      bullets: [
        'Periodic inspection of control panel wiring, power supply voltages, and backup battery health',
        'Controller scan-time analysis, memory utilisation audits, and communication network traffic reviews',
        'Verification of software, PLC program, and database backup archives with test-restore procedures',
        'Actionable maintenance recommendations prioritising critical operational risks',
      ],
    },
    {
      title: 'Controlled Changes & Engineering Updates',
      visualType: 'migration',
      bullets: [
        'Formally planned minor logic adjustments, setpoint limit expansions, and recipe additions',
        'Pre-change backup archiving, impact assessments, and structured rollback plans for every modification',
        'Redline schematic updates and GxP change control documentation reflecting field modifications',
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
      title: 'AMC for Automation, OT/IT Infrastructure & CSV',
      description:
        'Scheduled preventive maintenance, SLA-backed troubleshooting, backup verification, and ongoing CSV periodic reviews, change control documentation, and audit trail checks.',
    },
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
    'AMC preventive health check & system audit reports with prioritised actions',
    'CSV AMC periodic review, audit trail check & change control records',
    'Root-cause failure analysis (RCFA) reports & logic patch notes',
    'As-built schematic redlines & updated I/O schedules',
    'Factory Acceptance Test (FAT) & Site Acceptance Test (SAT) protocols',
    'Executed test records with signed witness verification sheets',
    'Technical Verification Summary Report & system handover binder',
  ],
  standardsNote:
    'Testing and Validation: What Is the Difference? In technical support and acceptance testing, validation confirms that a technical system operates according to engineering specifications and functional descriptions. In contrast, formal Computer System Validation (CSV) in regulated industries (such as pharmaceuticals) produces legally defensible qualification evidence aligned with GAMP 5 and 21 CFR Part 11 requirements. SAPHELON provides technical testing and Automation/OT/IT AMC across industrial sectors, and delivers formal CSV and CSV AMC documentation in alignment with your Quality Assurance unit.',
  scopeNotes: [
    'Annual Maintenance Contracts (AMC) and technical support are delivered under agreed response windows, scheduled preventive maintenance visits, and clearly defined scope.',
    'SAPHELON provides technical testing, AMC maintenance, and validation documentation support; formal system release, GxP change approval, and operational authorisation remain the responsibility of the client engineering lead or Quality Assurance unit.',
  ],
  outcomesHeading: 'Outcomes We Aim For',
  outcomes: [
    'Minimised unplanned plant downtime through proactive AMC health checks and disciplined troubleshooting',
    'Sustained audit readiness across validated automation and OT/IT systems',
    'Verified operational reliability before newly integrated equipment enters production',
    'Traceable, auditable testing evidence proving conformance to engineering specifications',
  ],
  faqHeading: 'Frequently Asked Questions',
  faq: [
    {
      question: 'What does an Annual Maintenance Contract (AMC) with SAPHELON cover?',
      answer:
        'Our AMC packages can cover Industrial Automation (PLCs, SCADA, HMIs, control panels), OT/IT Infrastructure (edge gateways, historians, operational software, data bridges), and Pharmaceutical CSV maintenance (periodic reviews, change control documentation, 21 CFR Part 11 audit trail checks, and re-qualification support) under agreed SLA response windows.',
    },
    {
      question: 'How is Technical Validation different from Pharmaceutical CSV?',
      answer:
        'Technical validation verifies that an automation system or software tool works correctly according to its engineering design. Pharmaceutical Computer System Validation (CSV) is a formal regulatory process following GAMP 5 lifecycle models to produce legally mandated compliance records for audit authorities. We provide technical verification for all industries, and formal CSV and CSV AMC through our specialised pharmaceutical practice.',
    },
    {
      question: 'Can you support FAT at our equipment vendor’s facility?',
      answer:
        'Yes. We can support pre-shipment FAT at OEM machine builder or fabrication shop facilities by agreement, to execute protocols, verify I/O wiring, test interlocks, and ensure equipment is ready for site delivery.',
    },
  ],
  ctaHeading: 'Need an AMC, Ongoing Support, or Acceptance Testing?',
  ctaText: 'Speak with our engineering team about Annual Maintenance Contracts (AMC), preventive health checks, or upcoming FAT/SAT testing.',
  ctaButtonText: 'Discuss Support, AMC & Testing',
};

export const CSV_SERVICE_PAGE: ServiceDetailContent = {
  slug: 'pharmaceutical-csv',
  serviceNumber: '08',
  eyebrow: 'SPECIALISED SERVICE 08',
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
      'SAPHELON provides specialised CSV engineering support throughout the GAMP 5 V-Model lifecycle as well as ongoing CSV Annual Maintenance Contracts (AMC). We author specifications, execute qualification protocols (IQ, OQ, PQ), conduct periodic system and 21 CFR Part 11 audit trail reviews, prepare change control documentation, and support re-qualification—maintaining the strict professional boundary that SAPHELON provides technical and validation support while regulatory compliance release remains the authority of your Quality Assurance unit.',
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
      'Industrial Automation',
      'IIoT & Industry 4.0',
      'Software Solutions & Application Modernisation',
    ],
  },
  {
    id: 'manufacturing',
    number: '02',
    filterLabel: 'Automobile & Manufacturing',
    title: 'Automobile & Discrete Manufacturing',
    intro:
      'Assembly line automation, robotic cell integration, press/weld/paint shop telemetry, poka-yoke and part traceability systems, and real-time OEE monitoring for automotive OEMs and Tier-1/Tier-2 suppliers alongside discrete manufacturing operations.',
    challengeSummary:
      'Automotive OEMs and Tier-1/Tier-2 suppliers face cycle-time bottlenecks, manual shift reporting, and strict zero-defect poka-yoke and part genealogy requirements.',
    deliverableHighlights: [
      'Assembly line PLC/HMI engineering & robotic cell safety integration',
      'Press, weld & paint shop telemetry with real-time OEE dashboards',
      'Poka-yoke interlocks, barcode/RFID traceability & MES/ERP bridges',
    ],
    serviceTags: ['Automation', 'IIoT', 'Software', 'AI'],
    capabilities: [
      {
        boldTitle: 'Assembly Line & Robotic Cell Integration',
        description:
          'Robust programmable logic controller (PLC) engineering, safety interlocks, and station synchronisation for automotive assembly lines, robotic cells, and discrete manufacturing stations.',
      },
      {
        boldTitle: 'Press, Weld & Paint Shop Telemetry & OEE',
        description:
          'Non-invasive sensor integration and live Overall Equipment Effectiveness (OEE) dashboards tracking press/weld/paint shop cycle times, availability, and downtime causes.',
      },
      {
        boldTitle: 'Poka-Yoke & Part Traceability Systems',
        description:
          'Error-proofing interlocks, barcode/RFID part genealogy, torque and vision verification, and end-of-line quality traceability built for automotive OEMs and Tier-1/Tier-2 suppliers.',
      },
      {
        boldTitle: 'Shop Floor MES/ERP & Digital e-Logbooks',
        description:
          'Bidirectional data exchange bridging machine-level controllers to Manufacturing Execution Systems (MES), ERP planning, and tamper-evident digital shift logbooks.',
      },
    ],
    pills: [
      'Automotive OEM & Tier-1/2',
      'Robotic Cell & Assembly PLC',
      'Poka-Yoke & Traceability',
      'Press/Weld/Paint OEE',
    ],
    imageUrl: '/images/iiot-smart-factory.jpg',
    imageAlt: 'Automotive robotic assembly cell and smart factory production telemetry',
    badge: 'Automobile & Discrete Manufacturing Cell',
    statusBadge: 'Robotic Cell & Line OEE',
    challenges: [
      'Maintaining part-level traceability and poka-yoke compliance across Tier-1/Tier-2 automotive supply chains',
      'Limited real-time visibility across press, weld, and paint shops and robotic assembly cells',
      'Manual, delayed end-of-shift production reporting and breakdown logging',
      'Older shop-floor machinery with limited connectivity siloed from MES/ERP systems',
    ],
    howWeHelp: [
      'Assembly line automation, PLC retrofits, and robotic cell integration',
      'Press, weld, and paint shop telemetry with real-time OEE dashboards',
      'Poka-yoke interlocks and barcode/RFID part traceability software',
      'MES/ERP data bridges and digital shift e-Logbooks',
    ],
    services: [
      'Industrial Automation',
      'IIoT & Industry 4.0',
      'Software Solutions & Application Modernisation',
      'Artificial Intelligence',
    ],
  },
  {
    id: 'chemicals',
    number: '03',
    filterLabel: 'Chemicals & Process',
    title: 'Chemicals & Process Industries',
    intro:
      'Reliable batch and continuous control architectures designed for demanding chemical synthesis, blending, and utility operations.',
    challengeSummary:
      'Multi-product reactor recipes, strict safety interlocks, and legacy control panels create operational risk when batch records and supervisory views remain fragmented.',
    deliverableHighlights: [
      'ISA-88 modular batch recipe control & dosing sequence logic',
      'Centralised SCADA mimics, dynamic alarms & safety interlocks',
      'Fieldbus instrumentation integration & digital batch trend logs',
    ],
    serviceTags: ['Automation', 'IIoT', 'Software', 'AMC'],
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
    statusBadge: 'Batch & Continuous Control',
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
      'Software Solutions & Application Modernisation',
    ],
  },
  {
    id: 'water-utilities',
    number: '04',
    filterLabel: 'Water & Wastewater',
    title: 'Water & Wastewater Utilities (WTP / ETP / RO)',
    intro:
      'Automated supervisory control and remote telemetry for Water Treatment Plants (WTP), Effluent Treatment Plants (ETP), and Reverse Osmosis (RO) systems.',
    challengeSummary:
      'Utility plants run 24/7 with remote pump stations and strict effluent compliance thresholds where manual backwashing leads to membrane fouling and downtime.',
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
    statusBadge: 'SCADA & Remote Telemetry',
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
      'Software Solutions & Application Modernisation',
    ],
  },
  {
    id: 'oem-machinery',
    number: '05',
    filterLabel: 'OEM Machine Builders',
    title: 'OEM Machine Builders & Industrial Equipment',
    intro:
      'Custom control system engineering, standardised electrical schematics, and digital interface software for Original Equipment Manufacturers (OEMs).',
    challengeSummary:
      'Machine builders lose delivery margin rewriting custom PLC logic per order, managing inconsistent panel drawings, and spending weeks commissioning on customer sites.',
    deliverableHighlights: [
      'Modular, reusable machine PLC/HMI libraries & touch interfaces',
      'CAD electrical schematics, GA panel layouts & complete BOMs',
      'Plug-and-play IIoT remote diagnostics & structured FAT protocols',
    ],
    serviceTags: ['Automation', 'Panel Design', 'IIoT', 'FAT/SAT'],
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
    statusBadge: 'Custom OEM Control Panels',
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
      'Software Solutions & Application Modernisation',
    ],
  },
  {
    id: 'digital-transformation',
    number: '06',
    filterLabel: 'Digital Transformation',
    title: 'Digitally Transforming Businesses',
    intro:
      'Pragmatic software development, application modernisation, operational dashboards, and practical AI discovery to modernise legacy workflows and data flow.',
    challengeSummary:
      'Operations teams outgrow macro-heavy spreadsheets, legacy desktop databases, and disconnected tools without a low-risk path to modern web workflows or practical AI.',
    deliverableHighlights: [
      'Phased legacy desktop & spreadsheet modernisation to React web apps',
      'Custom workflow portals, shift checklists & OT/IT REST APIs',
      'Use-case-driven AI feasibility, OCR extraction & RAG search',
    ],
    serviceTags: ['Software', 'Modernisation', 'AI', 'IIoT'],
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
    statusBadge: 'Legacy-to-Cloud Modernisation',
    challenges: [
      'Heavy reliance on spreadsheet-based tracking and manual coordination',
      'Information fragmented across disjointed departmental tools',
      'No clear, practical starting point for evaluating AI opportunities',
      'Difficulty judging which digital investments will provide actual returns',
    ],
    howWeHelp: [
      'Workflow digitisation, internal tools, and legacy application modernisation',
      'Modern web applications and real-time operational dashboards',
      'API integrations connecting legacy systems to modern databases',
      'AI-assisted information extraction and document processing',
      'Use-case discovery and feasibility assessments',
    ],
    services: [
      'Software Solutions & Application Modernisation',
      'Artificial Intelligence',
      'IIoT & Industry 4.0',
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
    title: 'OPC UA / MQTT / Profinet',
    description: 'Vendor-neutral plant-floor connectivity',
  },
  {
    title: 'FAT / SAT & AMC Support',
    description: 'Verified commissioning & SLA lifecycle care',
  },
];

export const INDUSTRIES_CONTENT = {
  hero: {
    eyebrow: 'INDUSTRIES WE SUPPORT',
    title: 'Technology for Industry-Specific ',
    titleAccent: 'Challenges',
    subtitle:
      'Different industries face distinct operational, technical and compliance demands. From automotive OEMs and Tier-1/Tier-2 suppliers to regulated pharmaceutical facilities, we tailor our engineering, connectivity, validation, and software capabilities around the concrete requirements of your sector.',
    matrixTitle: 'Sector Coverage Matrix',
    matrixBadge: '6 TARGET SECTORS',
  },
  allFilterLabel: 'All Sectors',
  cardCtaText: 'Discuss Sector Solution →',
  standardsOverline: 'SHARED FOUNDATIONS',
  standardsTitle: 'Cross-Industry Compliance & Engineering Standards',
  standards: INDUSTRIES_STANDARDS,
  sectors: INDUSTRIES_LIST,
  cta: {
    heading: 'Tell Us About Your Industry and Your Challenge.',
    subtitle:
      'We will review your requirements and discuss which services may be relevant.',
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
      'Industrial Automation',
      'IIoT & Industry 4.0',
      'Artificial Intelligence',
      'Software Solutions & Application Modernisation',
      'Control Panel Design',
      'Technical Support, AMC & Validation',
      'Pharmaceutical & CSV Solutions',
      'Multiple / Not Sure Yet',
    ],
    industryOptions: [
      'Pharmaceuticals & Life Sciences',
      'Automobile & Discrete Manufacturing',
      'Chemicals & Process Industries',
      'Water & Wastewater Utilities (WTP / ETP / RO)',
      'OEM Machine Builders & Industrial Equipment',
      'Digitally Transforming Businesses',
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
    title: 'Engineering & Digital Services | SAPHELON',
    description:
      'Industrial automation, IIoT, AI, software & application modernisation, control panel design, AMC and CSV services from Pune, India. Explore all 8 services.',
  },
  industrialAutomation: {
    title: 'Industrial Automation: PLC, SCADA, HMI | SAPHELON',
    description:
      'PLC, SCADA and HMI engineering, control integration, FAT/SAT and commissioning support for industrial environments in India.',
  },
  iiotIndustry40: {
    title: 'IIoT & Industry 4.0 Solutions | SAPHELON',
    description:
      'Machine connectivity, real-time dashboards, OEE and MES integration support for smarter, more visible manufacturing operations.',
  },
  artificialIntelligence: {
    title: 'Industrial & Business AI Solutions | SAPHELON',
    description:
      'Use-case-driven AI for equipment data, documents and workflows: discovery, feasibility, solution design and integration.',
  },
  softwareSolutions: {
    title: 'Software Solutions & Application Modernisation | SAPHELON',
    description:
      'Custom web applications, dashboards, workflow tools, OT/IT integrations, and phased legacy application modernisation built for your teams.',
  },
  controlPanelDesign: {
    title: 'Control Panel Design & Schematics | SAPHELON',
    description:
      'Electrical schematics, panel layouts, BOM component selection, and wiring documentation engineered in Pune, India.',
  },
  applicationModernisation: {
    title: 'Application Modernisation & Migration | SAPHELON',
    description:
      'Modernise legacy internal tools, databases, and enterprise software to secure web platforms with zero unplanned downtime.',
  },
  technicalSupportValidation: {
    title: 'Technical Support, AMC & Validation | SAPHELON',
    description:
      'Annual Maintenance Contracts (AMC) for Automation, OT/IT & CSV, preventive system health checks, troubleshooting, and FAT/SAT verification records.',
  },
  pharmaceuticalCsv: {
    title: 'Pharmaceutical CSV & CSV AMC Support | SAPHELON',
    description:
      'GAMP 5-aligned CSV and CSV AMC support in India: URS/FS, IQ/OQ/PQ, 21 CFR Part 11 reviews, periodic reviews and re-qualification. We support; your QA approves.',
  },
  industries: {
    title: 'Industries We Support | SAPHELON',
    description:
      'Technology and engineering services for pharmaceutical, automobile & discrete manufacturing, chemical, water utilities, and OEM businesses.',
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
  supportingItems: SERVICES_REGISTRY.slice(4, 7).map((s) => ({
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
