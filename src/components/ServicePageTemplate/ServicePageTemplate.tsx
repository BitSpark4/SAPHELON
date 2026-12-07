/**
 * ServicePageTemplate component providing the upgraded 8-part standardised layout
 * for all five SAPHELON service detail pages.
 * Features:
 * - 2-Column Split Top Overview Block (Technical Architecture Diagram / Media + Narrative)
 * - 3-Column Structured Key Solutions Card Grid with Visual Header Slots & Concrete Technical Scope
 * - Deliverables & Outcomes Split Section with Explicit CSV Boundary Notice
 * - Shared 4-Phase Engagement Strip
 * - Accessible FAQ Accordion
 * - Contextual Closing CTA Banner
 * Source: SAPHELON-Content-Master.md and Phase 1 Scope-Locked Upgrades.
 */

import React, { useState } from 'react';
import styles from './ServicePageTemplate.module.css';
import { PageHero } from '../PageHero';
import { Button } from '../Button';
import { ApproachSection } from '../ApproachSection';
import { AnimatedServiceIcon } from '../AnimatedServiceIcon';
import { ServiceDiagram } from './ServiceDiagrams';
import { ServiceSolutionIcon } from './ServiceSolutionIcon';
import { ROUTES, SERVICES_REGISTRY, SERVICE_DETAIL_SHARED } from '../../constants';
import { cn } from '../../utils';
import type { ServiceDetailContent } from '../../types';

export interface ServicePageTemplateProps {
  service: ServiceDetailContent;
}

export const ServicePageTemplate: React.FC<ServicePageTemplateProps> = ({ service }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [visualMode, setVisualMode] = useState<'diagram' | 'photo'>('diagram');

  const matchedRegistry = SERVICES_REGISTRY.find((s) => s.slug === service.slug);
  const serviceImageUrl = service.imageUrl || matchedRegistry?.imageUrl;

  const breadcrumbs = [
    { label: 'Home', href: ROUTES.home },
    { label: 'Services', href: ROUTES.services },
    { label: `${service.title}${service.titleAccent}` },
  ];

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const diagramType = service.overview?.diagramType || service.slug;

  return (
    <article className={styles.wrapper}>
      {/* 1. Page Hero */}
      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow={service.eyebrow}
        title={service.title}
        titleAccent={service.titleAccent}
      />

      {/* 2. Top Overview Block (2-Column Split Section) */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.overviewBlock}>
            {/* Left Column: Overview Narrative */}
            <div className={styles.overviewNarrativeCol}>
              <div className={styles.overviewPromiseRow}>
                <AnimatedServiceIcon slug={service.slug} size={52} />
                <div className={styles.overviewPromiseHeading}>{service.promise}</div>
              </div>

              <div className={styles.sectionOverline}>{SERVICE_DETAIL_SHARED.overviewOverline}</div>

              <h2 className={styles.overviewTitle}>
                {service.overview?.title || service.promise}
              </h2>

              {service.overview?.narrative ? (
                service.overview.narrative.map((p, idx) => (
                  <p key={idx} className={styles.overviewParagraph}>
                    {p}
                  </p>
                ))
              ) : (
                <p className={styles.overviewParagraph}>{service.intro}</p>
              )}

              {/* Technical Highlights Row */}
              {service.overview?.highlights && service.overview.highlights.length > 0 && (
                <div className={styles.overviewHighlightsGrid}>
                  {service.overview.highlights.map((h, hIdx) => (
                    <div key={hIdx} className={styles.highlightItem}>
                      <span className={styles.highlightValue}>{h.value}</span>
                      <span className={styles.highlightLabel}>{h.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Visual / Architecture Diagram Container */}
            <div className={styles.overviewVisualCol}>
              {serviceImageUrl && (
                <div className={styles.diagramTabs} role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={visualMode === 'diagram'}
                    className={cn(
                      styles.diagramTab,
                      visualMode === 'diagram' && styles.diagramTabActive
                    )}
                    onClick={() => setVisualMode('diagram')}
                  >
                    {SERVICE_DETAIL_SHARED.diagramTabLabel}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={visualMode === 'photo'}
                    className={cn(
                      styles.diagramTab,
                      visualMode === 'photo' && styles.diagramTabActive
                    )}
                    onClick={() => setVisualMode('photo')}
                  >
                    {SERVICE_DETAIL_SHARED.photoTabLabel}
                  </button>
                </div>
              )}

              {visualMode === 'diagram' ? (
                <div className={styles.diagramContainer}>
                  <ServiceDiagram type={diagramType} />
                </div>
              ) : (
                serviceImageUrl && (
                  <div className={styles.serviceHeroMedia}>
                    <img
                      src={serviceImageUrl}
                      alt={`${service.title}${service.titleAccent} engineering environment`}
                      className={styles.serviceHeroImg}
                      loading="lazy"
                    />
                    <div className={styles.serviceHeroScrim} />
                    <div className={styles.mediaBadge}>
                      <span className={styles.badgeDot} />
                      <span>{service.title}{service.titleAccent} Lab</span>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Key Solutions (3-Column Card Grid) */}
      <section className={styles.altSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div className={styles.sectionOverline}>{SERVICE_DETAIL_SHARED.keySolutionsOverline}</div>
            <h2 className={styles.sectionTitle}>{SERVICE_DETAIL_SHARED.keySolutionsTitle}</h2>
            <p className={styles.sectionSubtitle}>
              {SERVICE_DETAIL_SHARED.keySolutionsSubtitle}
            </p>
          </div>

          {service.keySolutions && service.keySolutions.length > 0 ? (
            <div className={styles.solutionsGrid}>
              {service.keySolutions.map((solution, sIdx) => (
                <div key={sIdx} className={styles.solutionCard}>
                  <div className={styles.solutionHeaderSlot}>
                    <div className={styles.iconSlot}>
                      <ServiceSolutionIcon type={solution.visualType} size={36} />
                    </div>
                    <span className={styles.cardIndex}>
                      SOL {String(sIdx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className={styles.solutionTitle}>{solution.title}</h3>

                  <ul className={styles.solutionBulletsList}>
                    {solution.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className={styles.solutionBulletItem}>
                        <span className={styles.solutionBulletIcon} aria-hidden="true">
                          ✓
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            /* Fallback to legacy areas grid if keySolutions is not provided */
            <div className={styles.solutionsGrid}>
              {service.areas.map((item, idx) => (
                <div key={idx} className={styles.solutionCard}>
                  <div className={styles.solutionHeaderSlot}>
                    <div className={styles.iconSlot}>
                      <ServiceSolutionIcon size={36} />
                    </div>
                    <span className={styles.cardIndex}>
                      AREA {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className={styles.solutionTitle}>{item.title}</h3>
                  <p className={styles.overviewParagraph}>{item.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Deliverables & Outcomes Split Section */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.splitGrid}>
            {/* Typical Deliverables */}
            <div className={styles.deliverablesBox}>
              <h3 className={styles.boxTitle}>{service.deliverablesHeading}</h3>
              {service.deliverablesNote && (
                <p className={styles.boxNote}>{service.deliverablesNote}</p>
              )}
              <ul className={styles.checkList}>
                {service.deliverables.map((d, dIdx) => (
                  <li key={dIdx} className={styles.checkItem}>
                    <span className={styles.checkIcon} aria-hidden="true">✓</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Outcomes We Aim For */}
            <div className={styles.outcomesBox}>
              <h3 className={styles.boxTitle}>{service.outcomesHeading}</h3>
              <p className={styles.boxNote}>{SERVICE_DETAIL_SHARED.outcomesNote}</p>
              <ul className={styles.checkList}>
                {service.outcomes.map((o, oIdx) => (
                  <li key={oIdx} className={styles.checkItem}>
                    <span className={styles.checkIcon} aria-hidden="true">→</span>
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Standards & Scope Notices (Preserving explicit CSV boundary: SAPHELON supports validation; does not certify systems) */}
          {(service.standardsNote || (service.scopeNotes && service.scopeNotes.length > 0)) && (
            <div className={styles.standardsNotice}>
              {service.standardsNote && (
                <p style={{ margin: '0 0 12px 0' }}>
                  <strong>{SERVICE_DETAIL_SHARED.frameworkPrefix}</strong>
                  {service.standardsNote}
                </p>
              )}
              {service.scopeNotes &&
                service.scopeNotes.map((sn, sIdx) => (
                  <p key={sIdx} style={{ margin: sIdx === 0 ? '0' : '8px 0 0 0' }}>
                    {sn}
                  </p>
                ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. Shared 4-Phase Engagement Strip */}
      <ApproachSection />

      {/* 6. Frequently Asked Questions Accordion */}
      <section className={styles.altSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div className={styles.sectionOverline}>{SERVICE_DETAIL_SHARED.faqOverline}</div>
            <h2 className={styles.sectionTitle}>{service.faqHeading}</h2>
          </div>

          <div className={styles.faqList}>
            {service.faq.map((item, fIdx) => {
              const isExpanded = openFaqIndex === fIdx;

              return (
                <div key={fIdx} className={styles.faqItem}>
                  <button
                    type="button"
                    className={cn(
                      styles.faqQuestion,
                      isExpanded && styles.faqQuestionExpanded
                    )}
                    onClick={() => toggleFaq(fIdx)}
                    aria-expanded={isExpanded}
                  >
                    <span>{item.question}</span>
                    <span className={styles.faqToggle} aria-hidden="true">
                      {isExpanded ? '−' : '+'}
                    </span>
                  </button>

                  {isExpanded && (
                    <div className={styles.faqAnswer}>
                      <p style={{ margin: 0 }}>{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Contextual Closing CTA Banner */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaContainer}>
          <h2 className={styles.ctaTitle}>{service.ctaHeading}</h2>
          <p className={styles.ctaText}>{service.ctaText}</p>
          <Button href={ROUTES.contact} size="lg" variant="primary" hasArrow>
            {service.ctaButtonText}
          </Button>
        </div>
      </section>
    </article>
  );
};
