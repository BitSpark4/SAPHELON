/**
 * Company Overview Page Content Constants.
 * Source: SAPHELON-Content-Master.md Section 0 and v1.2 Addendum.
 * British/Indian English spelling, Pune engineering hub focus.
 */

import { ROUTES } from '../routes';
import { BRAND } from './brand';
import type { CompanyOverviewContent } from '../../types';

export const OVERVIEW_CONTENT: CompanyOverviewContent = {
  hero: {
    eyebrow: 'COMPANY OVERVIEW',
    title: 'SAPHELON at a ',
    titleAccent: 'Glance',
    subtitle:
      'An engineering and technology company based in Pune, India. We deliver practical solutions spanning industrial automation, electrical design, connected IIoT, operational software, practical AI, and pharmaceutical computer system validation.',
  },
  snapshot: {
    legalName: BRAND.legalName,
    location: BRAND.location,
    focus: BRAND.descriptor,
    servicesCount: '8 Integrated Capabilities',
    registeredOffice: BRAND.address, // [TBD: null, hidden until supplied]
    cin: BRAND.cin, // [TBD: null, hidden until supplied]
    gstin: BRAND.gstin, // [TBD: null, hidden until supplied]
    companyProfilePdf: BRAND.companyProfilePdf, // [TBD: null, hidden until supplied]
  },
  capabilityGroups: [
    {
      id: '01',
      name: '01 Control',
      description: 'Control system engineering, electrical schematics, and field device integration that run physical processes safely and consistently.',
      services: [
        {
          name: 'Industrial Automation',
          href: ROUTES.industrialAutomation,
          description: 'PLC, SCADA, and HMI engineering, batch automation (ISA-88, CIP/SIP), and FAT/SAT commissioning.',
        },
        {
          name: 'Control Panel Design',
          href: ROUTES.controlPanelDesign,
          description: 'Electrical schematics, panel GA layouts, BOM component selection, and wiring documentation.',
        },
      ],
    },
    {
      id: '02',
      name: '02 Connect & Analyse',
      description: 'Getting useful operational data out of plant equipment and using practical analytics and AI to support better decisions.',
      services: [
        {
          name: 'IIoT & Industry 4.0',
          href: ROUTES.iiotIndustry40,
          description: 'Edge gateways, real-time OEE dashboards, e-Logbooks, weighing scale integration, and MES connectivity.',
        },
        {
          name: 'Artificial Intelligence',
          href: ROUTES.artificialIntelligence,
          description: 'Industrial use-case discovery, equipment anomaly analytics, vision screening concepts, and RAG knowledge search.',
        },
      ],
    },
    {
      id: '03',
      name: '03 Build',
      description: 'Custom web software and modernisation that replace spreadsheet bottlenecks with structured, maintainable tools.',
      services: [
        {
          name: 'Software Solutions',
          href: ROUTES.softwareSolutions,
          description: 'Custom operational web applications, reporting dashboards, digital checklists, and OT/IT API bridges.',
        },
        {
          name: 'Application Modernisation',
          href: ROUTES.applicationModernisation,
          description: 'Phased refactoring of legacy desktop software, Access databases, and spreadsheets into secure web platforms.',
        },
      ],
    },
    {
      id: '04',
      name: '04 Support & Assure',
      description: 'Keeping systems running through routine health checks and providing structured verification and regulatory validation.',
      services: [
        {
          name: 'Technical Support & Validation',
          href: ROUTES.technicalSupportValidation,
          description: 'Preventive health checks, troubleshooting, FAT/SAT execution support, and functional verification records.',
        },
        {
          name: 'Pharmaceutical & CSV Solutions',
          href: ROUTES.pharmaceuticalCsv,
          description: 'Structured GAMP 5 V-Model validation support (URS, FS, IQ/OQ/PQ, RTM) and 21 CFR Part 11 audit reviews.',
        },
      ],
    },
  ],
  industriesIntro:
    'Our engineering work supports organisations across Pharmaceuticals & Life Sciences, Discrete Manufacturing & Automotive Operations, Chemicals & Process Industries, Water & Wastewater Utilities (WTP / ETP / RO), OEM Machine Builders, and Digitally Transforming Businesses.',
  approachSummary:
    'Every project follows our 4-phase delivery framework: Understand (discovery & defined scope) → Design (technical planning & architecture) → Implement (engineering, verification & testing) → Support (handover & long-term maintainability).',
  whySaphelon: [
    {
      id: '01',
      title: 'Problem First',
      description: 'We understand your operational constraints and objectives thoroughly before recommending any technology stack.',
    },
    {
      id: '02',
      title: 'Engineering and Digital, Together',
      description: 'We unite physical plant automation, electrical design, edge connectivity, software engineering, and AI under one roof.',
    },
    {
      id: '03',
      title: 'Scope-Driven Delivery',
      description: 'Defined deliverables, transparent milestones, traceable documentation, and agreed acceptance criteria on every engagement.',
    },
  ],
  cta: {
    heading: 'Discuss Your Next Engineering or Digital Initiative.',
    subtitle: 'Connect with our engineering team in Pune to explore how we can support your project.',
    buttonText: 'Discuss Your Project',
    buttonHref: ROUTES.contact,
  },
};
