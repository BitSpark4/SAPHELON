/**
 * Route paths, page destinations, and navigation targets used across the website.
 * Aligned with SAPHELON-Content-Master.md and SAPHELON-Content-Plan.md.
 */

export const ROUTES = {
  home: '/',
  about: '/about',
  overview: '/overview',
  services: '/services',
  industrialAutomation: '/services/industrial-automation',
  iiotIndustry40: '/services/iiot-industry-4-0',
  artificialIntelligence: '/services/artificial-intelligence',
  softwareSolutions: '/services/software-solutions',
  controlPanelDesign: '/services/control-panel-design',
  plantEngineering: '/services/plant-engineering',
  applicationModernisation: '/services/application-modernisation',
  technicalSupportValidation: '/services/technical-support-validation',
  pharmaceuticalCsv: '/services/pharmaceutical-csv',
  csv: '/services/pharmaceutical-csv', // Backward-compatible alias
  industries: '/industries',
  approach: '/our-approach',
  careers: '/careers',
  contact: '/contact',
  privacyPolicy: '/privacy-policy',
  termsOfUse: '/terms-of-use',
  guidelines: '/guidelines',
} as const;

export const APP_ROUTES = {
  home: ROUTES.home,
  about: ROUTES.about,
  overview: ROUTES.overview,
  services: ROUTES.services,
  industrialAutomation: ROUTES.industrialAutomation,
  iiotIndustry40: ROUTES.iiotIndustry40,
  artificialIntelligence: ROUTES.artificialIntelligence,
  softwareSolutions: ROUTES.softwareSolutions,
  controlPanelDesign: ROUTES.controlPanelDesign,
  plantEngineering: ROUTES.plantEngineering,
  applicationModernisation: ROUTES.applicationModernisation,
  technicalSupportValidation: ROUTES.technicalSupportValidation,
  pharmaceuticalCsv: ROUTES.pharmaceuticalCsv,
  csv: ROUTES.csv,
  industries: ROUTES.industries,
  approach: ROUTES.approach,
  careers: ROUTES.careers,
  contact: ROUTES.contact,
  privacyPolicy: ROUTES.privacyPolicy,
  termsOfUse: ROUTES.termsOfUse,
  guidelines: ROUTES.guidelines,
} as const;

export const EXTERNAL_LINKS = {
  email: 'mailto:info@saphelon.com',
  phone: 'tel:+919988997808',
  displayPhone: '+91 99889 97808',
  secondaryPhone: 'tel:+917028242253',
  secondaryDisplayPhone: '+91 7028242253',
  displayEmail: 'info@saphelon.com',
  location: 'Pune, Maharashtra, India',
  companyName: 'Saphelon Labs Private Limited',
  // Social link placeholders - hidden in upgraded Footer
  linkedin: '#',
  youtube: '#',
} as const;
