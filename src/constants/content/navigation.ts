/**
 * Navigation Constants for Header, Navbar, and Mobile Menu.
 * Source: SAPHELON-Content-Master.md Section 0.2 and v1.2 Addendum.
 */

import { ROUTES } from '../routes';
import type { NavLinkItem, NavServiceDropdownItem } from '../../types';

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
    name: 'Software Solutions',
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
    name: 'Technical Support & Validation',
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
    name: 'Company Overview',
    href: ROUTES.overview,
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
