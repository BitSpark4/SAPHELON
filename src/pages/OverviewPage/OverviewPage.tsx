/**
 * OverviewPage route component providing an executive overview of SAPHELON:
 * - Executive snapshot card
 * - 4 Capability Groups (01 Control, 02 Connect & Analyse, 03 Build, 04 Support & Assure)
 * - Industries overview block
 * - 4-Phase Delivery Approach framework
 * - Why SAPHELON (3 core pillars)
 * - Closing CTA banner
 * Source: SAPHELON-Content-Master.md Section 0 and v1.2 Addendum.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import styles from './OverviewPage.module.css';
import {
  Header,
  PageHero,
  Button,
  Footer,
  ThemeSwitcher,
  ApproachSection,
} from '../../components';
import { OVERVIEW_CONTENT, ROUTES } from '../../constants';
import type { ThemeMode } from '../../types';

export interface OverviewPageProps {
  theme?: ThemeMode;
  setTheme?: (theme: ThemeMode) => void;
}

export const OverviewPage: React.FC<OverviewPageProps> = ({
  theme = 'contour',
  setTheme = () => {},
}) => {
  const {
    hero,
    snapshot,
    capabilityGroups,
    industriesIntro,
    whySaphelon,
    cta,
  } = OVERVIEW_CONTENT;

  const breadcrumbs = [
    { label: 'Home', href: ROUTES.home },
    { label: 'Company Overview' },
  ];

  return (
    <div className={styles.page}>
      <Header theme={theme} />

      <main>
        {/* 1. Page Hero */}
        <PageHero
          breadcrumbs={breadcrumbs}
          eyebrow={hero.eyebrow}
          title={hero.title}
          titleAccent={hero.titleAccent}
          subtitle={hero.subtitle}
        />

        {/* 2. Executive Snapshot */}
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionOverline}>AT A GLANCE</div>
              <h2 className={styles.sectionTitle}>Company Snapshot</h2>
              <p className={styles.sectionSubtitle}>
                Key corporate and operational foundations of Saphelon Labs Private Limited.
              </p>
            </div>

            <div className={styles.snapshotGrid}>
              <div className={styles.snapshotCard}>
                <span className={styles.snapshotLabel}>Legal Entity</span>
                <p className={styles.snapshotValue}>{snapshot.legalName}</p>
                <p className={styles.snapshotSubtext}>Private Limited Company</p>
              </div>

              <div className={styles.snapshotCard}>
                <span className={styles.snapshotLabel}>Location & Engineering Hub</span>
                <p className={styles.snapshotValue}>{snapshot.location}</p>
                <p className={styles.snapshotSubtext}>Pune, Maharashtra, India</p>
              </div>

              <div className={styles.snapshotCard}>
                <span className={styles.snapshotLabel}>Operational Focus</span>
                <p className={styles.snapshotValue}>{snapshot.focus}</p>
                <p className={styles.snapshotSubtext}>Bridging plant OT and modern IT</p>
              </div>

              <div className={styles.snapshotCard}>
                <span className={styles.snapshotLabel}>Capability Scope</span>
                <p className={styles.snapshotValue}>{snapshot.servicesCount}</p>
                <p className={styles.snapshotSubtext}>Organised across 4 technical domains</p>
              </div>

              {snapshot.registeredOffice && (
                <div className={styles.snapshotCard}>
                  <span className={styles.snapshotLabel}>Registered Office</span>
                  <p className={styles.snapshotValue}>{snapshot.registeredOffice}</p>
                </div>
              )}

              {snapshot.cin && (
                <div className={styles.snapshotCard}>
                  <span className={styles.snapshotLabel}>Corporate Identification (CIN)</span>
                  <p className={styles.snapshotValue}>{snapshot.cin}</p>
                </div>
              )}

              {snapshot.gstin && (
                <div className={styles.snapshotCard}>
                  <span className={styles.snapshotLabel}>GSTIN</span>
                  <p className={styles.snapshotValue}>{snapshot.gstin}</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 3. The 4 Capability Groups */}
        <section className={styles.altSection}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionOverline}>INTEGRATED CAPABILITIES</div>
              <h2 className={styles.sectionTitle}>Four Engineering Domains</h2>
              <p className={styles.sectionSubtitle}>
                Our eight services are grouped into four cohesive disciplines that take industrial operations from physical machine control to enterprise data intelligence.
              </p>
            </div>

            <div className={styles.capabilityGroupsGrid}>
              {capabilityGroups.map((group) => (
                <div key={group.id} className={styles.groupCard}>
                  <div className={styles.groupHeader}>
                    <span className={styles.groupIdBadge}>{group.id}</span>
                    <h3 className={styles.groupTitle}>{group.name}</h3>
                    <p className={styles.groupDesc}>{group.description}</p>
                  </div>

                  <div className={styles.groupServicesList}>
                    {group.services.map((srv, sIdx) => (
                      <div key={sIdx} className={styles.groupServiceItem}>
                        <Link to={srv.href} className={styles.serviceLink}>
                          <span>{srv.name}</span>
                          <span aria-hidden="true">→</span>
                        </Link>
                        <p className={styles.serviceDesc}>{srv.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Industries Supported Block */}
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.infoSplitBlock}>
              <div className={styles.infoContent}>
                <div className={styles.sectionOverline}>TARGET SECTORS</div>
                <h3 className={styles.infoTitle}>Industries We Support</h3>
                <p className={styles.infoText}>{industriesIntro}</p>
              </div>

              <div className={styles.infoSideAction}>
                <span style={{ fontSize: '14.5px', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                  Explore Sector-Specific Scope
                </span>
                <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--color-text-secondary)' }}>
                  Review capabilities, deliverable scope, and technical badges across all six target industries.
                </p>
                <Button href={ROUTES.industries} variant="primary" size="md" hasArrow>
                  View Industries
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* 5. 4-Phase Delivery Approach */}
        <ApproachSection />

        {/* 6. Why SAPHELON (3 Pillars) */}
        <section className={styles.altSection}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionOverline}>OUR PRINCIPLES</div>
              <h2 className={styles.sectionTitle}>Why Choose SAPHELON</h2>
              <p className={styles.sectionSubtitle}>
                Core operating principles that guide how we engineer solutions, manage risk, and deliver outcomes.
              </p>
            </div>

            <div className={styles.whyGrid}>
              {whySaphelon.map((pillar) => (
                <div key={pillar.id} className={styles.whyCard}>
                  <span className={styles.whyNumber}>{pillar.id}</span>
                  <h3 className={styles.whyTitle}>{pillar.title}</h3>
                  <p className={styles.whyDesc}>{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Closing CTA */}
        <section className={styles.ctaSection}>
          <div className={styles.ctaContainer}>
            <h2 className={styles.ctaTitle}>{cta.heading}</h2>
            <p className={styles.sectionSubtitle}>{cta.subtitle}</p>
            <Button href={cta.buttonHref} size="lg" variant="primary" hasArrow>
              {cta.buttonText}
            </Button>
          </div>
        </section>
      </main>

      <Footer />
      <ThemeSwitcher currentTheme={theme} onThemeChange={setTheme} />
    </div>
  );
};
