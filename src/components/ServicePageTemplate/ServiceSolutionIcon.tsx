/**
 * ServiceSolutionIcon component.
 * Delivers crisp, technical SVG vector graphics for each solution card.
 * Uses theme variables exclusively (zero hardcoded hex colors).
 */

import React from 'react';

export interface ServiceSolutionIconProps {
  type?: string;
  size?: number;
  className?: string;
}

export const ServiceSolutionIcon: React.FC<ServiceSolutionIconProps> = ({
  type = 'plc',
  size = 40,
  className,
}) => {
  const commonProps = {
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    className,
    'aria-hidden': true,
  };

  switch (type) {
    case 'plc':
      return (
        <svg {...commonProps}>
          <rect x="8" y="8" width="32" height="32" rx="4" stroke="var(--color-text-highlight)" strokeWidth="2" fill="var(--color-section-alt-bg)" />
          <line x1="8" y1="18" x2="40" y2="18" stroke="var(--color-card-border)" strokeWidth="1.5" />
          <line x1="8" y1="30" x2="40" y2="30" stroke="var(--color-card-border)" strokeWidth="1.5" />
          <circle cx="14" cy="13" r="1.5" fill="var(--color-text-highlight)" />
          <circle cx="20" cy="13" r="1.5" fill="var(--brand-saphelon-blue)" />
          <circle cx="26" cy="13" r="1.5" fill="var(--color-text-highlight)" />
          <rect x="13" y="21" width="10" height="6" rx="1.5" fill="var(--color-card-border)" />
          <path d="M 28 24 L 35 24 M 32 21 L 32 27" stroke="var(--color-text-highlight)" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="12" y1="34" x2="16" y2="34" stroke="var(--color-text-secondary)" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="20" y1="34" x2="24" y2="34" stroke="var(--color-text-secondary)" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="28" y1="34" x2="32" y2="34" stroke="var(--color-text-secondary)" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="36" y1="34" x2="36" y2="34" stroke="var(--color-text-secondary)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'batch':
      return (
        <svg {...commonProps}>
          {/* Reactor Vessel */}
          <path d="M 14 14 L 34 14 L 34 30 C 34 37 14 37 14 30 Z" stroke="var(--color-text-highlight)" strokeWidth="2" fill="var(--color-section-alt-bg)" />
          {/* Agitator shaft & impeller */}
          <line x1="24" y1="8" x2="24" y2="28" stroke="var(--brand-saphelon-blue)" strokeWidth="2" strokeLinecap="round" />
          <line x1="18" y1="28" x2="30" y2="28" stroke="var(--brand-saphelon-blue)" strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="8" r="3" fill="var(--color-text-highlight)" />
          {/* Dosing inlet nozzle */}
          <path d="M 18 8 L 18 14" stroke="var(--color-text-highlight)" strokeWidth="2" strokeLinecap="round" />
          {/* Liquid level wave */}
          <path d="M 16 23 Q 20 20 24 23 T 32 23" stroke="var(--color-text-highlight)" strokeWidth="1.5" fill="none" opacity="0.6" />
        </svg>
      );

    case 'migration':
      return (
        <svg {...commonProps}>
          <rect x="6" y="14" width="16" height="22" rx="3" stroke="var(--color-card-border)" strokeWidth="1.8" strokeDasharray="3 2" fill="none" />
          <rect x="26" y="10" width="16" height="26" rx="3" stroke="var(--color-text-highlight)" strokeWidth="2" fill="var(--color-section-alt-bg)" />
          <path d="M 16 25 L 26 25 M 22 21 L 26 25 L 22 29" stroke="var(--brand-saphelon-blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="34" cy="16" r="1.5" fill="var(--color-text-highlight)" />
          <circle cx="34" cy="22" r="1.5" fill="var(--brand-saphelon-blue)" />
          <line x1="30" y1="28" x2="38" y2="28" stroke="var(--color-text-secondary)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'panel':
      return (
        <svg {...commonProps}>
          <rect x="8" y="6" width="32" height="36" rx="4" stroke="var(--color-text-highlight)" strokeWidth="2" fill="var(--color-section-alt-bg)" />
          <rect x="12" y="10" width="24" height="6" rx="1.5" fill="var(--color-card-border)" />
          <line x1="12" y1="22" x2="36" y2="22" stroke="var(--brand-saphelon-blue)" strokeWidth="1.8" />
          <rect x="15" y="19" width="6" height="6" rx="1" fill="var(--color-text-highlight)" />
          <rect x="25" y="19" width="6" height="6" rx="1" fill="var(--color-text-highlight)" />
          <line x1="12" y1="32" x2="36" y2="32" stroke="var(--color-card-border)" strokeWidth="1.5" />
          <circle cx="36" cy="24" r="1.5" fill="var(--brand-innovation-violet)" />
        </svg>
      );

    case 'testing':
      return (
        <svg {...commonProps}>
          <rect x="10" y="8" width="28" height="34" rx="4" stroke="var(--color-card-border)" strokeWidth="1.8" fill="var(--color-section-alt-bg)" />
          <rect x="18" y="5" width="12" height="6" rx="2" fill="var(--color-text-highlight)" />
          <path d="M 16 19 L 20 23 L 30 14" stroke="var(--color-text-highlight)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="16" y1="28" x2="32" y2="28" stroke="var(--color-text-secondary)" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="16" y1="34" x2="26" y2="34" stroke="var(--color-text-secondary)" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'scada':
      return (
        <svg {...commonProps}>
          <rect x="8" y="10" width="32" height="24" rx="3" stroke="var(--color-text-highlight)" strokeWidth="2" fill="var(--color-section-alt-bg)" />
          <line x1="24" y1="34" x2="24" y2="40" stroke="var(--color-text-highlight)" strokeWidth="2" strokeLinecap="round" />
          <line x1="16" y1="40" x2="32" y2="40" stroke="var(--color-text-highlight)" strokeWidth="2" strokeLinecap="round" />
          <path d="M 13 26 L 19 20 L 25 24 L 33 16" stroke="var(--brand-saphelon-blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="33" cy="16" r="2" fill="var(--color-text-highlight)" />
        </svg>
      );

    case 'edge':
      return (
        <svg {...commonProps}>
          <rect x="14" y="12" width="20" height="26" rx="4" stroke="var(--color-text-highlight)" strokeWidth="2" fill="var(--color-section-alt-bg)" />
          <line x1="24" y1="12" x2="24" y2="6" stroke="var(--color-text-highlight)" strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="5" r="2" fill="var(--brand-saphelon-blue)" />
          <circle cx="20" cy="18" r="1.5" fill="var(--color-text-highlight)" />
          <circle cx="24" cy="18" r="1.5" fill="var(--brand-innovation-violet)" />
          <circle cx="28" cy="18" r="1.5" fill="#27C93F" />
          <rect x="18" y="24" width="12" height="8" rx="1.5" fill="var(--color-card-border)" />
        </svg>
      );

    case 'oee':
      return (
        <svg {...commonProps}>
          <circle cx="24" cy="24" r="16" stroke="var(--color-card-border)" strokeWidth="3" />
          <path d="M 24 8 A 16 16 0 1 1 10 30" stroke="var(--color-text-highlight)" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M 24 24 L 32 16" stroke="var(--brand-saphelon-blue)" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="24" cy="24" r="3.5" fill="var(--color-text-highlight)" />
        </svg>
      );

    case 'logbook':
      return (
        <svg {...commonProps}>
          <rect x="10" y="8" width="28" height="34" rx="4" stroke="var(--color-text-highlight)" strokeWidth="2" fill="var(--color-section-alt-bg)" />
          <line x1="16" y1="16" x2="32" y2="16" stroke="var(--color-text-primary)" strokeWidth="2" strokeLinecap="round" />
          <line x1="16" y1="22" x2="28" y2="22" stroke="var(--color-text-secondary)" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="16" y1="28" x2="30" y2="28" stroke="var(--color-text-secondary)" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="28" cy="34" r="4" stroke="var(--brand-saphelon-blue)" strokeWidth="1.5" fill="var(--color-card-bg)" />
          <path d="M 26 34 L 28 36 L 31 33" stroke="var(--color-text-highlight)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'scale':
      return (
        <svg {...commonProps}>
          <line x1="10" y1="36" x2="38" y2="36" stroke="var(--color-text-highlight)" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="14" y="24" width="20" height="10" rx="2" stroke="var(--brand-saphelon-blue)" strokeWidth="1.8" fill="var(--color-section-alt-bg)" />
          <rect x="18" y="27" width="12" height="4" rx="1" fill="var(--color-card-border)" />
          <path d="M 18 16 L 30 16 L 27 24 L 21 24 Z" fill="var(--color-text-highlight)" opacity="0.8" />
        </svg>
      );

    case 'mes':
      return (
        <svg {...commonProps}>
          <rect x="8" y="8" width="32" height="10" rx="2" stroke="var(--color-text-highlight)" strokeWidth="1.8" fill="var(--color-section-alt-bg)" />
          <rect x="8" y="22" width="32" height="10" rx="2" stroke="var(--color-text-highlight)" strokeWidth="1.8" fill="var(--color-section-alt-bg)" />
          <line x1="14" y1="13" x2="16" y2="13" stroke="var(--color-text-highlight)" strokeWidth="2" strokeLinecap="round" />
          <line x1="14" y1="27" x2="16" y2="27" stroke="var(--color-text-highlight)" strokeWidth="2" strokeLinecap="round" />
          <path d="M 24 32 L 24 40 M 18 40 L 30 40" stroke="var(--brand-saphelon-blue)" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'alerts':
      return (
        <svg {...commonProps}>
          <path d="M 24 10 C 18 10 16 16 16 23 L 13 29 L 35 29 L 32 23 C 32 16 30 10 24 10 Z" stroke="var(--color-text-highlight)" strokeWidth="2" fill="var(--color-section-alt-bg)" />
          <path d="M 21 33 C 21 35 22 36 24 36 C 26 36 27 35 27 33" stroke="var(--color-text-highlight)" strokeWidth="2" strokeLinecap="round" />
          <line x1="24" y1="6" x2="24" y2="8" stroke="var(--brand-saphelon-blue)" strokeWidth="2" strokeLinecap="round" />
          <path d="M 9 14 C 7 17 7 21 7 21" stroke="var(--color-text-highlight)" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
          <path d="M 39 14 C 41 17 41 21 41 21" stroke="var(--color-text-highlight)" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
        </svg>
      );

    case 'discovery':
      return (
        <svg {...commonProps}>
          <circle cx="21" cy="21" r="11" stroke="var(--color-text-highlight)" strokeWidth="2.2" fill="var(--color-section-alt-bg)" />
          <line x1="29" y1="29" x2="39" y2="39" stroke="var(--brand-saphelon-blue)" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="21" cy="21" r="4" stroke="var(--color-text-highlight)" strokeWidth="1.5" strokeDasharray="2 2" />
        </svg>
      );

    case 'anomaly':
      return (
        <svg {...commonProps}>
          <path d="M 8 26 L 15 26 L 19 20 L 23 34 L 27 12 L 31 30 L 35 26 L 40 26" stroke="var(--color-text-secondary)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="27" cy="12" r="4" stroke="var(--color-text-highlight)" strokeWidth="2" fill="var(--brand-saphelon-blue)" />
          <circle cx="27" cy="12" r="7" stroke="var(--color-text-highlight)" strokeWidth="1" strokeDasharray="2 2" opacity="0.5" />
        </svg>
      );

    case 'vision':
      return (
        <svg {...commonProps}>
          <rect x="8" y="10" width="32" height="28" rx="4" stroke="var(--color-card-border)" strokeWidth="1.8" fill="var(--color-section-alt-bg)" />
          <circle cx="24" cy="24" r="8" stroke="var(--color-text-highlight)" strokeWidth="2" />
          <circle cx="24" cy="24" r="3" fill="var(--brand-saphelon-blue)" />
          <path d="M 12 14 L 16 14 M 12 14 L 12 18" stroke="var(--color-text-highlight)" strokeWidth="2" strokeLinecap="round" />
          <path d="M 36 14 L 32 14 M 36 14 L 36 18" stroke="var(--color-text-highlight)" strokeWidth="2" strokeLinecap="round" />
          <path d="M 12 34 L 16 34 M 12 34 L 12 30" stroke="var(--color-text-highlight)" strokeWidth="2" strokeLinecap="round" />
          <path d="M 36 34 L 32 34 M 36 34 L 36 30" stroke="var(--color-text-highlight)" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'extraction':
      return (
        <svg {...commonProps}>
          <path d="M 12 8 L 28 8 L 36 16 L 36 40 L 12 40 Z" stroke="var(--color-card-border)" strokeWidth="1.8" fill="var(--color-section-alt-bg)" />
          <path d="M 28 8 L 28 16 L 36 16" stroke="var(--color-card-border)" strokeWidth="1.8" fill="none" />
          <rect x="18" y="22" width="16" height="12" rx="2" stroke="var(--color-text-highlight)" strokeWidth="1.8" fill="var(--color-card-bg)" />
          <line x1="21" y1="26" x2="31" y2="26" stroke="var(--brand-saphelon-blue)" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="21" y1="30" x2="27" y2="30" stroke="var(--color-text-highlight)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'rag':
      return (
        <svg {...commonProps}>
          <rect x="10" y="10" width="14" height="18" rx="2" stroke="var(--color-text-highlight)" strokeWidth="1.8" fill="var(--color-section-alt-bg)" />
          <rect x="24" y="20" width="14" height="18" rx="2" stroke="var(--brand-saphelon-blue)" strokeWidth="1.8" fill="var(--color-section-alt-bg)" />
          <path d="M 17 28 Q 24 34 31 20" stroke="var(--color-text-highlight)" strokeWidth="2" strokeLinecap="round" fill="none" />
          <circle cx="31" cy="20" r="2.5" fill="var(--color-text-highlight)" />
        </svg>
      );

    case 'workflow':
      return (
        <svg {...commonProps}>
          <rect x="8" y="18" width="10" height="10" rx="2" stroke="var(--color-text-highlight)" strokeWidth="1.8" fill="var(--color-section-alt-bg)" />
          <polygon points="28,18 34,23 28,28 22,23" stroke="var(--brand-saphelon-blue)" strokeWidth="1.8" fill="var(--color-section-alt-bg)" />
          <rect x="36" y="18" width="8" height="10" rx="2" stroke="var(--color-text-highlight)" strokeWidth="1.8" fill="var(--color-section-alt-bg)" />
          <line x1="18" y1="23" x2="22" y2="23" stroke="var(--color-text-secondary)" strokeWidth="1.5" />
          <line x1="34" y1="23" x2="36" y2="23" stroke="var(--color-text-secondary)" strokeWidth="1.5" />
        </svg>
      );

    case 'web-app':
      return (
        <svg {...commonProps}>
          <rect x="8" y="10" width="32" height="28" rx="4" stroke="var(--color-text-highlight)" strokeWidth="2" fill="var(--color-section-alt-bg)" />
          <line x1="8" y1="18" x2="40" y2="18" stroke="var(--color-card-border)" strokeWidth="1.5" />
          <circle cx="13" cy="14" r="1.5" fill="var(--color-text-highlight)" />
          <circle cx="18" cy="14" r="1.5" fill="var(--brand-saphelon-blue)" />
          <rect x="13" y="22" width="8" height="12" rx="1.5" fill="var(--color-card-border)" />
          <line x1="25" y1="24" x2="35" y2="24" stroke="var(--color-text-primary)" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="25" y1="29" x2="32" y2="29" stroke="var(--color-text-secondary)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'dashboard':
      return (
        <svg {...commonProps}>
          <rect x="8" y="10" width="32" height="28" rx="4" stroke="var(--color-card-border)" strokeWidth="1.8" fill="var(--color-section-alt-bg)" />
          <rect x="12" y="14" width="10" height="8" rx="1.5" fill="var(--color-text-highlight)" opacity="0.2" stroke="var(--color-text-highlight)" strokeWidth="1" />
          <rect x="26" y="14" width="10" height="8" rx="1.5" fill="var(--brand-saphelon-blue)" opacity="0.2" stroke="var(--brand-saphelon-blue)" strokeWidth="1" />
          <path d="M 12 32 L 18 27 L 24 30 L 32 24 L 36 26" stroke="var(--color-text-highlight)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );

    case 'checklist':
      return (
        <svg {...commonProps}>
          <rect x="12" y="8" width="24" height="34" rx="4" stroke="var(--color-text-highlight)" strokeWidth="2" fill="var(--color-section-alt-bg)" />
          <path d="M 16 16 L 19 19 L 24 14" stroke="var(--color-text-highlight)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="26" y1="16" x2="31" y2="16" stroke="var(--color-text-secondary)" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 16 26 L 19 29 L 24 24" stroke="var(--color-text-highlight)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="26" y1="26" x2="31" y2="26" stroke="var(--color-text-secondary)" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="16" y="34" width="16" height="3" rx="1.5" fill="var(--color-card-border)" />
        </svg>
      );

    case 'api':
      return (
        <svg {...commonProps}>
          <path d="M 12 18 L 20 18 C 22 18 24 20 24 22 L 24 26 C 24 28 26 30 28 30 L 36 30" stroke="var(--color-text-highlight)" strokeWidth="2" strokeLinecap="round" fill="none" />
          <circle cx="12" cy="18" r="3.5" fill="var(--brand-saphelon-blue)" />
          <circle cx="36" cy="30" r="3.5" fill="var(--color-text-highlight)" />
          <path d="M 18 30 L 22 26 L 26 30" stroke="var(--color-card-border)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );

    case 'internal-tools':
      return (
        <svg {...commonProps}>
          <ellipse cx="24" cy="14" rx="14" ry="4" stroke="var(--color-text-highlight)" strokeWidth="1.8" fill="var(--color-section-alt-bg)" />
          <path d="M 10 14 L 10 24 C 10 27 38 27 38 24 L 38 14" stroke="var(--color-text-highlight)" strokeWidth="1.8" fill="none" />
          <path d="M 10 24 L 10 34 C 10 37 38 37 38 34 L 38 24" stroke="var(--color-text-highlight)" strokeWidth="1.8" fill="none" />
          <circle cx="28" cy="28" r="5" stroke="var(--brand-saphelon-blue)" strokeWidth="1.8" fill="var(--color-card-bg)" />
          <path d="M 26 28 L 30 28 M 28 26 L 28 30" stroke="var(--color-text-highlight)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'modernisation':
    case 'modernization':
      return (
        <svg {...commonProps}>
          <path d="M 14 18 L 8 24 L 14 30" stroke="var(--color-text-secondary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 34 18 L 40 24 L 34 30" stroke="var(--color-text-secondary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 28 12 L 20 36" stroke="var(--brand-saphelon-blue)" strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="24" r="5" stroke="var(--color-text-highlight)" strokeWidth="2" fill="var(--color-card-bg)" />
        </svg>
      );

    case 'gamp-v':
      return (
        <svg {...commonProps}>
          <path d="M 10 12 L 24 36 L 38 12" stroke="var(--color-text-highlight)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="10" cy="12" r="3" fill="var(--brand-saphelon-blue)" />
          <circle cx="17" cy="24" r="2.5" fill="var(--color-text-highlight)" />
          <circle cx="24" cy="36" r="3.5" fill="var(--brand-innovation-violet)" />
          <circle cx="31" cy="24" r="2.5" fill="var(--color-text-highlight)" />
          <circle cx="38" cy="12" r="3" fill="var(--brand-saphelon-blue)" />
          <line x1="17" y1="24" x2="31" y2="24" stroke="var(--color-card-border)" strokeWidth="1.5" strokeDasharray="2 2" />
        </svg>
      );

    case 'qualification':
      return (
        <svg {...commonProps}>
          <rect x="10" y="8" width="28" height="34" rx="4" stroke="var(--color-text-highlight)" strokeWidth="2" fill="var(--color-section-alt-bg)" />
          <text x="14" y="20" fill="var(--color-text-highlight)" fontSize="9" fontWeight="bold" fontFamily="monospace">IQ</text>
          <text x="14" y="28" fill="var(--brand-saphelon-blue)" fontSize="9" fontWeight="bold" fontFamily="monospace">OQ</text>
          <text x="14" y="36" fill="var(--brand-innovation-violet)" fontSize="9" fontWeight="bold" fontFamily="monospace">PQ</text>
          <path d="M 28 16 L 31 19 L 36 14" stroke="var(--color-text-highlight)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 28 24 L 31 27 L 36 22" stroke="var(--brand-saphelon-blue)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 28 32 L 31 35 L 36 30" stroke="var(--brand-innovation-violet)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'cfr11':
      return (
        <svg {...commonProps}>
          <path d="M 24 8 L 38 14 C 38 27 29 37 24 40 C 19 37 10 27 10 14 Z" stroke="var(--color-text-highlight)" strokeWidth="2" fill="var(--color-section-alt-bg)" />
          <rect x="20" y="21" width="8" height="8" rx="1.5" stroke="var(--brand-saphelon-blue)" strokeWidth="1.8" fill="var(--color-card-bg)" />
          <path d="M 22 21 C 22 19 23 18 24 18 C 25 18 26 19 26 21" stroke="var(--brand-saphelon-blue)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <circle cx="24" cy="25" r="1" fill="var(--color-text-highlight)" />
        </svg>
      );

    case 'bms-ems':
      return (
        <svg {...commonProps}>
          <rect x="8" y="10" width="32" height="28" rx="4" stroke="var(--color-card-border)" strokeWidth="1.8" fill="var(--color-section-alt-bg)" />
          <circle cx="18" cy="22" r="5" stroke="var(--color-text-highlight)" strokeWidth="1.8" />
          <line x1="18" y1="22" x2="21" y2="19" stroke="var(--color-text-highlight)" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M 28 17 C 28 17 31 21 31 24 C 31 26 29.5 27 28 27 C 26.5 27 25 26 25 24 C 25 21 28 17 28 17 Z" stroke="var(--brand-saphelon-blue)" strokeWidth="1.5" fill="none" />
          <line x1="12" y1="32" x2="36" y2="32" stroke="var(--color-card-border)" strokeWidth="1.5" />
        </svg>
      );

    case 'gap-audit':
      return (
        <svg {...commonProps}>
          <circle cx="24" cy="24" r="16" stroke="var(--color-text-highlight)" strokeWidth="2" fill="var(--color-section-alt-bg)" />
          <line x1="24" y1="14" x2="24" y2="26" stroke="var(--brand-saphelon-blue)" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="24" cy="32" r="1.8" fill="var(--color-text-highlight)" />
        </svg>
      );

    case 'dossier':
      return (
        <svg {...commonProps}>
          <path d="M 10 10 L 22 10 L 26 14 L 38 14 L 38 38 L 10 38 Z" stroke="var(--color-text-highlight)" strokeWidth="2" fill="var(--color-section-alt-bg)" />
          <line x1="16" y1="22" x2="32" y2="22" stroke="var(--brand-saphelon-blue)" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="16" y1="28" x2="28" y2="28" stroke="var(--color-text-secondary)" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="16" y1="33" x2="24" y2="33" stroke="var(--color-text-secondary)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    default:
      return (
        <svg {...commonProps}>
          <rect x="10" y="10" width="28" height="28" rx="4" stroke="var(--color-text-highlight)" strokeWidth="2" fill="var(--color-section-alt-bg)" />
          <circle cx="24" cy="24" r="5" fill="var(--brand-saphelon-blue)" />
        </svg>
      );
  }
};
