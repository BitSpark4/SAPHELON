/**
 * IndustriesPage route component (/industries) presenting:
 * 1. Split-screen Hero with clickable Sector Coverage Matrix card
 * 2. Sticky quick-jump / interactive sector filter bar
 * 3. 2-column enterprise card grid with real-world photography, challenge overview,
 *    3 tight deliverables, service tags, and sector CTA
 * 4. 4-column Cross-Industry Compliance & Engineering Standards strip
 * 5. Closing CTA
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './IndustriesPage.module.css';
import {
  Header,
  Breadcrumb,
  Button,
  Footer,
} from '../../components';
import { INDUSTRIES_CONTENT, ROUTES } from '../../constants';
import { cn } from '../../utils';

export const IndustriesPage: React.FC = () => {
  const {
    hero,
    allFilterLabel,
    cardCtaText,
    standardsOverline,
    standardsTitle,
    standards,
    sectors,
    cta,
  } = INDUSTRIES_CONTENT;

  const [selectedSectorId, setSelectedSectorId] = useState<string>('all');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');

  const breadcrumbs = [
    { label: 'Home', href: ROUTES.home },
    { label: 'Industries' },
  ];

  const categoryGroups = [
    { id: 'process', label: 'Process & Regulated' },
    { id: 'manufacturing', label: 'Manufacturing, Textile & OEM' },
    { id: 'utilities', label: 'Utilities & Infrastructure' },
  ];

  const visibleSectors =
    selectedSectorId !== 'all'
      ? sectors.filter((sector) => sector.id === selectedSectorId)
      : selectedCategoryId !== 'all'
      ? sectors.filter((sector) => sector.categoryId === selectedCategoryId)
      : sectors;

  const handleMatrixJump = (sectorId: string) => {
    setSelectedCategoryId('all');
    setSelectedSectorId('all');
    requestAnimationFrame(() => {
      const target = document.getElementById(`sector-${sectorId}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  return (
    <div className={styles.page}>
      <Header />

      <main>
        {/* 1. Split-Screen Hero + Sector Coverage Matrix */}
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

              {/* Right (5 cols): Sector Coverage Matrix */}
              <aside className={styles.matrixCard} aria-label={hero.matrixTitle}>
                <div className={styles.matrixHeader}>
                  <span className={styles.matrixTitle}>{hero.matrixTitle}</span>
                  <span className={styles.matrixBadge}>{hero.matrixBadge}</span>
                </div>

                <div className={styles.matrixList}>
                  {sectors.map((sector, idx) => {
                    const num = sector.number || String(idx + 1).padStart(2, '0');
                    return (
                      <a
                        key={sector.id}
                        href={`#sector-${sector.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleMatrixJump(sector.id);
                        }}
                        className={styles.matrixLink}
                      >
                        <span className={styles.matrixNum}>{num}</span>
                        <span className={styles.matrixName}>{sector.title}</span>
                        <span className={styles.matrixArrow} aria-hidden="true">→</span>
                      </a>
                    );
                  })}
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* 2. Sticky Quick-Jump / Filter Bar */}
        <div className={styles.stickyFilterBar} role="region" aria-label="Sector filter">
          <div className={styles.container}>
            <div className={styles.filterScrollRow}>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategoryId('all');
                  setSelectedSectorId('all');
                }}
                aria-pressed={selectedCategoryId === 'all' && selectedSectorId === 'all'}
                className={cn(
                  styles.filterPill,
                  selectedCategoryId === 'all' && selectedSectorId === 'all' && styles.filterPillActive
                )}
              >
                {allFilterLabel} ({sectors.length})
              </button>

              {categoryGroups.map((group) => {
                const isCatActive = selectedSectorId === 'all' && selectedCategoryId === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategoryId(group.id);
                      setSelectedSectorId('all');
                    }}
                    aria-pressed={isCatActive}
                    className={cn(styles.filterPill, isCatActive && styles.filterPillActive)}
                  >
                    {group.label}
                  </button>
                );
              })}

              {sectors.map((sector) => {
                const isActive = selectedSectorId === sector.id;
                return (
                  <button
                    key={sector.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategoryId('all');
                      setSelectedSectorId(sector.id);
                    }}
                    aria-pressed={isActive}
                    className={cn(styles.filterPill, isActive && styles.filterPillActive)}
                  >
                    {sector.filterLabel || sector.title}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3. 2-Column Enterprise Industry Card Grid */}
        <section className={styles.section}>
          <div className={styles.container}>
            <div
              className={cn(
                styles.cardsGrid,
                visibleSectors.length === 1 && styles.cardsGridSingle
              )}
            >
              {visibleSectors.map((sector, index) => {
                const num = sector.number || String(index + 1).padStart(2, '0');
                const highlights =
                  sector.deliverableHighlights ||
                  sector.capabilities.slice(0, 3).map((c) => c.boldTitle);
                const tags = sector.serviceTags || sector.services || [];

                return (
                  <article
                    key={sector.id}
                    id={`sector-${sector.id}`}
                    className={styles.industryCard}
                  >
                    <div>
                      {/* Top Real-World Photo Header (h-52 = 208px) */}
                      <div className={styles.cardMediaHeader}>
                        <img
                          src={sector.imageUrl}
                          alt={sector.imageAlt}
                          className={styles.cardImg}
                          loading="lazy"
                        />
                        <div className={styles.cardMediaScrim} />
                        <div className={styles.statusPill}>
                          <span className={styles.statusDot} />
                          <span>{sector.statusBadge || sector.badge}</span>
                        </div>
                      </div>

                      {/* Body Content */}
                      <div className={styles.cardBody}>
                        <div className={styles.cardEyebrow}>
                          SECTOR {num} · {(sector.filterLabel || sector.title).toUpperCase()}
                        </div>
                        <h2 className={styles.cardTitle}>{sector.title}</h2>
                        <p className={styles.cardSummary}>
                          {sector.challengeSummary || sector.intro}
                        </p>

                        <ul className={styles.deliverablesList}>
                          {highlights.slice(0, 3).map((item, hIdx) => (
                            <li key={hIdx} className={styles.deliverableItem}>
                              <span className={styles.deliverableCheck} aria-hidden="true">
                                ✓
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className={styles.cardFooter}>
                      <div className={styles.serviceTagsRow}>
                        {tags.map((tag) => (
                          <span key={tag} className={styles.serviceTag}>
                            {tag}
                          </span>
                        ))}
                      </div>

                      <Link to={ROUTES.contact} className={styles.cardCtaLink}>
                        {cardCtaText}
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Cross-Industry Compliance & Engineering Standards Strip */}
        <section className={styles.standardsSection}>
          <div className={styles.container}>
            <div className={styles.standardsHeader}>
              <div className={styles.standardsOverline}>{standardsOverline}</div>
              <h2 className={styles.standardsTitle}>{standardsTitle}</h2>
            </div>

            <div className={styles.standardsGrid}>
              {standards.map((std, sIdx) => (
                <div key={std.title} className={styles.standardCard}>
                  <span className={styles.standardIndex}>
                    {String(sIdx + 1).padStart(2, '0')}
                  </span>
                  <h3 className={styles.standardTitle}>{std.title}</h3>
                  <p className={styles.standardDesc}>{std.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Closing CTA */}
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
    </div>
  );
};
