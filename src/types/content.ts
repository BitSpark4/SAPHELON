/**
 * Content data types for Saphelon website components, sections, and pages.
 * Aligned with SAPHELON-Content-Master.md and SAPHELON-Content-Plan.md specifications.
 */

export interface NavServiceDropdownItem {
  name: string;
  slug?: string;
  href: string;
  category?: 'core' | 'supporting';
}

export interface NavLinkItem {
  label: string;
  href: string;
  dropdown?: NavServiceDropdownItem[];
}

export interface BrandConstants {
  brandName: string;
  legalName: string;
  tagline: string;
  descriptor: string;
  eyebrow: string;
  location: string;
  email: string;
  phone: string;
  phones?: Array<{
    display: string;
    href: string;
  }>;
  website: string | null;
  address: string | null;
  cin: string | null;
  gstin: string | null;
  companyProfilePdf: string | null;
  linkedin: string | null;
  youtube: string | null;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  linkText: string;
  href: string;
  secondaryLinkText?: string;
  secondaryHref?: string;
  slug?: string;
  animatedIconUrl?: string | null;
  imageUrl?: string;
}

export interface ServiceRegistryItem {
  id: string;
  name: string;
  slug: string;
  href: string;
  secondaryLinkText?: string;
  secondaryHref?: string;
  cardText: string;
  category?: 'core' | 'supporting';
  keyAreas?: string[];
  animatedIconUrl?: string | null;
  imageUrl?: string;
}

export interface ServiceAreaItem {
  title: string;
  description: string;
}

export interface ServiceSolutionCard {
  title: string;
  description?: string;
  bullets: string[];
  visualType?: 'plc' | 'scada' | 'batch' | 'migration' | 'panel' | 'testing' | 'edge' | 'oee' | 'logbook' | 'scale' | 'mes' | 'alerts' | 'discovery' | 'anomaly' | 'vision' | 'extraction' | 'rag' | 'workflow' | 'web-app' | 'dashboard' | 'checklist' | 'api' | 'internal-tools' | 'modernisation' | 'modernization' | 'gamp-v' | 'qualification' | 'cfr11' | 'bms-ems' | 'gap-audit' | 'dossier' | string;
}

export interface ServiceOverviewContent {
  title: string;
  subtitle?: string;
  narrative: string[];
  diagramType?: 'automation' | 'iiot' | 'ai' | 'software' | 'csv' | string;
  highlights?: Array<{
    label: string;
    value: string;
  }>;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceDetailContent {
  slug: string;
  serviceNumber: string;
  eyebrow: string;
  title: string;
  titleAccent: string;
  imageUrl?: string;
  promise: string;
  intro: string;
  overview?: ServiceOverviewContent;
  keySolutions?: ServiceSolutionCard[];
  areasHeading: string;
  areas: ServiceAreaItem[];
  subSections?: Array<{
    heading: string;
    subheading?: string;
    items: ServiceAreaItem[];
  }>;
  principles?: string[];
  deliverablesHeading: string;
  deliverablesNote?: string;
  deliverables: string[];
  outcomesHeading: string;
  outcomes: string[];
  standardsNote?: string;
  scopeNotes?: string[];
  faqHeading: string;
  faq: FaqItem[];
  ctaHeading: string;
  ctaText: string;
  ctaButtonText: string;
}

export interface IndustryItem {
  title: string;
  description: string;
}

export interface IndustryCapability {
  boldTitle: string;
  description: string;
}

export interface IndustrySector {
  id: string;
  number?: string;
  categoryId?: 'process' | 'manufacturing' | 'utilities';
  categoryLabel?: string;
  featuredOnHome?: boolean;
  filterLabel?: string;
  title: string;
  intro: string;
  challengeSummary?: string;
  deliverableHighlights?: string[];
  serviceTags?: string[];
  capabilities: IndustryCapability[];
  pills: string[];
  imageUrl: string;
  imageAlt: string;
  badge: string;
  statusBadge?: string;
  challenges?: string[];
  howWeHelp?: string[];
  services?: string[];
}

export interface CrossIndustryStandard {
  title: string;
  description: string;
}

export interface JobRole {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  description: string;
  keyResponsibilities: string[];
  requirements: string[];
}

export interface CareersPillar {
  id: string;
  title: string;
  description: string;
  icon?: string;
  stickerVariant?: string;
}

export interface CareersContent {
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    primaryCtaLabel?: string;
    secondaryCtaLabel?: string;
    cultureCard?: {
      title: string;
      rows: Array<{
        stickerVariant: string;
        title: string;
        meta: string;
      }>;
    };
  };
  whyWorkWithUs: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pillars: CareersPillar[];
  };
  howWeWork?: {
    eyebrow: string;
    title: string;
    subtitle: string;
    stickerVariant?: string;
    values: Array<{
      title: string;
      description: string;
    }>;
  };
  areasWeHire?: {
    eyebrow: string;
    title: string;
    subtitle: string;
    disciplines: Array<{
      id: string;
      title: string;
      description: string;
    }>;
  };
  whatWeLookFor?: {
    eyebrow: string;
    title: string;
    stickerVariant?: string;
    points: string[];
  };
  howWeHire?: {
    eyebrow: string;
    title: string;
    subtitle?: string;
    steps: Array<{
      stepNumber: string;
      title: string;
      description: string;
      stickerVariant?: string;
    }>;
  };
  talentPool: {
    eyebrow?: string;
    title: string;
    subtitle: string;
    description: string;
    disciplines: string[];
    tracks?: Array<{
      id: string;
      title: string;
      summary: string;
      stickerVariant: string;
    }>;
    ctaNote: string;
  };
  openRoles: JobRole[];
  careersEmail?: string;
  secondaryEmail?: string;
  applicationTips?: {
    title: string;
    eyebrow: string;
    stickerVariant: string;
    tips: string[];
    directNote: string;
  };
  form: {
    title: string;
    subtitle: string;
    expertiseOptions: string[];
    submitButtonText: string;
    consentText?: string;
    successTitle: string;
    successMessage: string;
    errorMessage: string;
  };
}

export interface CompanyOverviewContent {
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
  };
  snapshot: {
    legalName: string;
    location: string;
    focus: string;
    servicesCount: string;
    registeredOffice: string | null;
    cin: string | null;
    gstin: string | null;
    companyProfilePdf: string | null;
  };
  capabilityGroups: Array<{
    id: string;
    name: string;
    description: string;
    services: Array<{
      name: string;
      href: string;
      description: string;
    }>;
  }>;
  industriesIntro: string;
  approachSummary: string;
  whySaphelon: Array<{
    id: string;
    title: string;
    description: string;
  }>;
  cta: {
    heading: string;
    subtitle: string;
    buttonText: string;
    buttonHref: string;
  };
}

export interface CareersFormData {
  fullName: string;
  email: string;
  phone: string;
  areaOfExpertise: string;
  experienceYears: string;
  portfolioUrl: string;
  resumeFile?: File | null;
  resumeNote?: string;
  briefNote: string;
  consent: boolean;
  botField?: string;
}

export interface CsvStepItem {
  id: string;
  title: string;
}

export interface ApproachStepItem {
  id: string;
  title: string;
  description: string;
}

export interface ApproachStage {
  stageNumber: number;
  title: string;
  description: string;
}

export interface ApproachPhase {
  phaseId: string;
  name: string;
  summary: string;
  stages: ApproachStage[];
  deliverables?: string[];
}

export interface ApproachQualityGate {
  gate: string;
  title: string;
  description: string;
}

export interface ApproachDeliveryTrack {
  id: 'industrial' | 'pharma-csv';
  tabLabel: string;
  badge: string;
  title: string;
  summary: string;
  focusAreas: string[];
  phaseExecution: Array<{
    phaseId: string;
    phaseName: string;
    detail: string;
  }>;
}

export interface ApproachPrincipleCard {
  id: string;
  title: string;
  description: string;
}

export interface EngagementModel {
  bestFor?: string;
  title: string;
  description: string;
  typicalOutput?: string;
}

export interface GlossaryItem {
  term: string;
  expansion: string;
}

export interface FounderProfile {
  name: string;
  title: string;
  role: string;
  qualification?: string;
  experience?: string;
  bio?: string;
  imageUrl?: string;
  tags?: string[];
  linkedin?: string;
}

export interface SeoMeta {
  title: string;
  description: string;
}

export interface ContactDirectChannel {
  id: string;
  title: string;
  sticker: string;
  description: string;
  actionLabel: string;
  href: string;
  isInternal?: boolean;
  meta: string;
}

export interface ContactFormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  industry: string;
  service: string;
  preferredContactMethod: 'email' | 'phone' | 'video';
  message: string;
  consent: boolean;
  botField?: string;
  // Legacy aliases for backward compatibility
  fullName?: string;
  companyName?: string;
  businessEmail?: string;
  serviceOfInterest?: string;
  requirementDescription?: string;
}
