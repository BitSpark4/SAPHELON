/**
 * ApproachPage route component (/our-approach) presenting:
 * 1. Split-screen Hero with Project Governance & Quality Gates card
 * 2. Connected vertical timeline across Phases 01-04 with stage sub-cards & deliverable chips
 * 3. Interactive Delivery Tracks comparison strip (Industrial OT/IT vs. Regulated Pharma CSV)
 * 4. Structured 2-column sub-card grids for Project Success Criteria & Delivery Principles
 * 5. Upgraded Engagement Models with "BEST FOR" tags & Typical Outputs
 * 6. Closing CTA
 */

import React, { useState } from 'react';
import styles from './ApproachPage.module.css';
import {
  Header,
  Breadcrumb,
  Button,
  Footer,
} from '../../components';
import { APPROACH_PAGE_CONTENT, ROUTES } from '../../constants';
import { cn } from '../../utils';

export const ApproachPage: React.FC = () => {
  const {
    hero,
    phasesSection,
    phases,
    tracksSection,
    successOverline,
    successTitle,
    successCriteriaCards,
    principlesOverline,
    principlesTitle,
    deliveryPrinciplesCards,
    engagementOverline,
    engagementTitle,
    engagementSubtitle,
    engagementModels,
    cta,
  } = APPROACH_PAGE_CONTENT;

  const [activeTrackId, setActiveTrackId] = useState<'industrial' | 'pharma-csv'>('industrial');

  const breadcrumbs = [
    { label: 'Home', href: ROUTES.home },
    { label: 'Our Approach' },
  ];

  const activeTrack =
    tracksSection.tracks.find((track) => track.id === activeTrackId) || tracksSection.tracks[0];

  return (
    <div className={styles.page}>
      <Header />

      <main>
        {/* 1. Split-Screen Hero with Engineering Governance Card */}
        <section className={styles.heroSection} data-part="page-hero">
          <div className={styles.container}>
            <div className={styles.heroGrid}>
              {/* Left (7 cols) */}
              <div className={styles.heroLeft}>
                <Breadcrumb items={breadcrumbs} />
                <div className={styles.heroEyebrow}>{hero.eyebrow}</div>
                <h1 className={styles.heroTitle}>
                  {hero.title}
                  <span className={styles.heroAccent}>{hero.titleAccent}</span>
                </h1>
                <p className={styles.heroSubtitle}>{hero.subtitle}</p>
              </div>

              {/* Right (5 cols): Project Governance & Quality Gates */}
              <aside className={styles.governanceCard} aria-label={hero.governanceTitle}>
                <div className={styles.governanceHeader}>
                  <span className={styles.governanceTitle}>{hero.governanceTitle}</span>
                  <span className={styles.governanceBadge}>{hero.governanceBadge}</span>
                </div>

                <div className={styles.gatesList}>
                  {hero.qualityGates.map((item) => (
                    <div key={item.gate} className={styles.gateRow}>
                      <span className={styles.gateBadge}>{item.gate}</span>
                      <div className={styles.gateText}>
                        <div className={styles.gateTitle}>{item.title}</div>
                        <div className={styles.gateDesc}>{item.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* 2. Connected Vertical Timeline: Phases 01–04 & Stage Sub-Cards */}
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionOverline}>{phasesSection.overline}</div>
              <h2 className={styles.sectionTitle}>{phasesSection.title}</h2>
              <p className={styles.sectionSubtitle}>{phasesSection.subtitle}</p>
            </div>

            <div className={styles.timelineWrap}>
              {phases.map((phase, index) => (
                <div key={phase.phaseId} className={styles.timelineRow}>
                  {/* Left Timeline Rail (hidden on mobile) */}
                  <div className={styles.timelineRail} aria-hidden="true">
                    <div className={styles.timelineNode}>{phase.phaseId}</div>
                    {index < phases.length - 1 && <div className={styles.timelineLine} />}
                  </div>

                  {/* Phase Card */}
                  <article className={styles.phaseCard}>
                    <div className={styles.phaseHeader}>
                      <div className={styles.phaseTitleGroup}>
                        <span className={styles.phaseNumberMobile}>{phase.phaseId}</span>
                        <h3 className={styles.phaseName}>{phase.name}</h3>
                      </div>
                      <span className={styles.phaseSummary}>{phase.summary}</span>
                    </div>

                    <div className={styles.stagesGrid}>
                      {phase.stages.map((stage) => (
                        <div key={stage.stageNumber} className={styles.stageCard}>
                          <span className={styles.stageLabel}>
                            Stage {String(stage.stageNumber).padStart(2, '0')}
                          </span>
                          <h4 className={styles.stageTitle}>{stage.title}</h4>
                          <p className={styles.stageDesc}>{stage.description}</p>
                        </div>
                      ))}
                    </div>

                    {phase.deliverables && phase.deliverables.length > 0 && (
                      <div className={styles.deliverablesStrip}>
                        <span className={styles.deliverablesLabel}>
                          {phasesSection.deliverablesHeading}
                        </span>
                        <div className={styles.deliverablesChips}>
                          {phase.deliverables.map((artifact) => (
                            <span key={artifact} className={styles.artifactChip}>
                              {artifact}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Delivery Tracks Comparison Strip (Industrial OT/IT vs. Regulated Pharma CSV) */}
        <section className={styles.altSection}>
          <div className={styles.container}>
            <div className={styles.tracksHeaderRow}>
              <div className={styles.tracksHeaderText}>
                <div className={styles.sectionOverline}>{tracksSection.overline}</div>
                <h2 className={styles.sectionTitle}>{tracksSection.title}</h2>
                <p className={styles.sectionSubtitle}>{tracksSection.subtitle}</p>
              </div>

              <div className={styles.trackTabs} role="tablist" aria-label="Delivery Tracks">
                {tracksSection.tracks.map((track) => {
                  const isActive = track.id === activeTrackId;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTrackId(track.id)}
                      className={cn(styles.trackTab, isActive && styles.trackTabActive)}
                    >
                      {track.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={styles.trackPanel} role="tabpanel">
              <div className={styles.trackSummaryBand}>
                <div className={styles.trackMeta}>
                  <span className={styles.trackBadge}>{activeTrack.badge}</span>
                  <h3 className={styles.trackTitle}>{activeTrack.title}</h3>
                  <p className={styles.trackSummary}>{activeTrack.summary}</p>
                </div>

                <div className={styles.trackFocusList}>
                  {activeTrack.focusAreas.map((focus) => (
                    <div key={focus} className={styles.trackFocusPill}>
                      <span className={styles.trackFocusCheck} aria-hidden="true">✓</span>
                      <span>{focus}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.trackPhasesGrid}>
                {activeTrack.phaseExecution.map((step) => (
                  <div key={step.phaseId} className={styles.trackPhaseCard}>
                    <div className={styles.trackPhaseTop}>
                      <span className={styles.trackPhaseId}>{step.phaseId}</span>
                      <span className={styles.trackPhaseName}>{step.phaseName}</span>
                    </div>
                    <p className={styles.trackPhaseDetail}>{step.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Project Success Criteria & Delivery Principles (Structured Cards) */}
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.splitGrid}>
              {/* Column 1: How We Define Project Success */}
              <div className={styles.governanceColumn}>
                <div className={styles.columnHeader}>
                  <div className={styles.sectionOverline}>{successOverline}</div>
                  <h2 className={styles.columnHeading}>{successTitle}</h2>
                </div>
                <div className={styles.subCardsStack}>
                  {successCriteriaCards.map((item) => (
                    <div key={item.id} className={styles.subCard}>
                      <span className={styles.subCardBadgeCheck} aria-hidden="true">
                        ✓
                      </span>
                      <div className={styles.subCardContent}>
                        <h3 className={styles.subCardTitle}>{item.title}</h3>
                        <p className={styles.subCardDesc}>{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Column 2: Delivery Principles */}
              <div className={styles.governanceColumn}>
                <div className={styles.columnHeader}>
                  <div className={styles.sectionOverline}>{principlesOverline}</div>
                  <h2 className={styles.columnHeading}>{principlesTitle}</h2>
                </div>
                <div className={styles.subCardsStack}>
                  {deliveryPrinciplesCards.map((item) => (
                    <div key={item.id} className={styles.subCard}>
                      <span className={styles.subCardBadgeNum}>{item.id}</span>
                      <div className={styles.subCardContent}>
                        <h3 className={styles.subCardTitle}>{item.title}</h3>
                        <p className={styles.subCardDesc}>{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Engagement Models (with BEST FOR Tags & Typical Outputs) */}
        <section className={styles.altSection}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionOverline}>{engagementOverline}</div>
              <h2 className={styles.sectionTitle}>{engagementTitle}</h2>
              <p className={styles.sectionSubtitle}>{engagementSubtitle}</p>
            </div>

            <div className={styles.modelsGrid}>
              {engagementModels.map((mod) => (
                <article key={mod.title} className={styles.modelCard}>
                  {mod.bestFor && (
                    <span className={styles.bestForBadge}>{mod.bestFor}</span>
                  )}
                  <h3 className={styles.modelTitle}>{mod.title}</h3>
                  <p className={styles.modelDesc}>{mod.description}</p>

                  {mod.typicalOutput && (
                    <div className={styles.typicalOutputRow}>
                      <span className={styles.typicalOutputLabel}>Typical Output</span>
                      <span className={styles.typicalOutputValue}>{mod.typicalOutput}</span>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Closing CTA */}
        <section className={styles.ctaSection}>
          <div className={styles.ctaContainer}>
            <h2 className={styles.ctaTitle}>{cta.heading}</h2>
            <p className={styles.ctaSubtitle}>{cta.subtitle}</p>
            <Button href={cta.buttonHref} size="lg" variant="primary" hasArrow>
              {cta.buttonText}
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
