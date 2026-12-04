/**
 * IndustriesPage route component rendering alternating 2-column split blocks
 * across 6 target industrial sectors.
 * Source: SAPHELON-Content-Master.md Section 9 and Phase 1 Scope-Locked Upgrades.
 */

import React from 'react';
import styles from './IndustriesPage.module.css';
import {
  Header,
  PageHero,
  Button,
  Footer,
  ThemeSwitcher,
} from '../../components';
import { INDUSTRIES_CONTENT, ROUTES } from '../../constants';
import { cn } from '../../utils';
import type { ThemeMode } from '../../types';

export interface IndustriesPageProps {
  theme?: ThemeMode;
  setTheme?: (theme: ThemeMode) => void;
}

export const IndustriesPage: React.FC<IndustriesPageProps> = ({
  theme = 'contour',
  setTheme = () => {},
}) => {
  const { hero, sectors, cta } = INDUSTRIES_CONTENT;

  const breadcrumbs = [
    { label: 'Home', href: ROUTES.home },
    { label: 'Industries' },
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

        {/* 2. Alternating Sector Deep Dives (6 Sectors) */}
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.sectorList}>
              {sectors.map((sector, index) => {
                // Alternating layout: even index = Image Left / Content Right; odd index = Content Left / Image Right
                const isReversed = index % 2 !== 0;

                return (
                  <article
                    key={sector.id}
                    className={cn(
                      styles.sectorBlock,
                      isReversed && styles.sectorBlockReversed
                    )}
                  >
                    {/* Visual Column */}
                    <div className={styles.visualCol}>
                      <img
                        src={sector.imageUrl}
                        alt={sector.imageAlt}
                        className={styles.sectorImg}
                        loading="lazy"
                      />
                      <div className={styles.imageScrim} />
                      <div className={styles.sectorBadge}>
                        <span className={styles.badgeDot} />
                        <span>{sector.badge}</span>
                      </div>
                    </div>

                    {/* Content Column */}
                    <div className={styles.textCol}>
                      <div className={styles.sectorHeader}>
                        <div className={styles.sectorIndex}>
                          SECTOR {String(index + 1).padStart(2, '0')}
                        </div>
                        <h2 className={styles.sectorTitle}>{sector.title}</h2>
                        <p className={styles.sectorIntro}>{sector.intro}</p>
                      </div>

                      {/* 4 Capabilities with Bold Lead-ins */}
                      <ul className={styles.capabilitiesList}>
                        {sector.capabilities.map((cap, cIdx) => (
                          <li key={cIdx} className={styles.capabilityItem}>
                            <span className={styles.capabilityIcon} aria-hidden="true">
                              ✓
                            </span>
                            <span>
                              <strong className={styles.capabilityBold}>
                                {cap.boldTitle}:
                              </strong>
                              {cap.description}
                            </span>
                          </li>
                        ))}
                      </ul>

                      {/* 3-4 Rounded Capability Pill Badges */}
                      <div className={styles.pillsRow}>
                        {sector.pills.map((pill, pIdx) => (
                          <span key={pIdx} className={styles.pillBadge}>
                            {pill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Closing CTA */}
        <section className={styles.ctaSection}>
          <div className={styles.ctaContainer}>
            <h2 className={styles.ctaTitle}>{cta.heading}</h2>
            <p className={styles.ctaText}>{cta.subtitle}</p>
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
