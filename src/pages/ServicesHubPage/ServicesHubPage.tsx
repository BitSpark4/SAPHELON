/**
 * ServicesHubPage route component (/services) delivering a structured corporate B2B showcase:
 * 1. Split-Screen Hero with interactive "8 Capabilities · 4 Technical Domains" Matrix
 * 2. Sticky Service Jump Bar
 * 3. "The Four Core Pillars" (#core-pillars — 2x2 photo card grid with AnimatedStickers)
 * 4. "Supporting Services" (#supporting-services — 3-column grid 05–07)
 * 5. Specialised Practice Band (#pharma-csv — Service 08 + QA Sign-Off Boundary)
 * 6. "Not Sure Where to Start?" (#solution-finder — 4x2 scenario grid)
 * 7. "How We Can Work Together" (#engagement-models — 4-column matrix) & Closing CTA
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './ServicesHubPage.module.css';
import {
  Header,
  Button,
  Footer,
  AnimatedSticker,
  type StickerVariant,
} from '../../components';
import {
  SERVICES_HUB_CONTENT,
  SERVICES_REGISTRY,
  ROUTES,
} from '../../constants';

export const ServicesHubPage: React.FC = () => {
  const {
    hero,
    jumpLinks,
    coreSection,
    supportingSection,
    specialisedBand,
    whereToStart,
    engagement,
    cta,
  } = SERVICES_HUB_CONTENT;

  const [activeJumpId, setActiveJumpId] = useState<string>('core-pillars');

  const coreServices = SERVICES_REGISTRY.filter((s) => s.category === 'core');
  const supportingServices = SERVICES_REGISTRY.filter((s) => s.category === 'supporting');
  const specialisedService = SERVICES_REGISTRY.find(
    (s) => s.category === 'specialised' || s.isSpecialised
  );

  const handleJump = (targetId: string) => {
    setActiveJumpId(targetId);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className={styles.page}>
      <Header />

      <main>
        {/* 1. Split-Screen Hero with "8 Capabilities · 4 Technical Domains" Matrix */}
        <section className={styles.heroSection}>
          <div className={styles.heroGridPattern} aria-hidden="true" />
          <div className={styles.heroAmbientGlow} aria-hidden="true" />

          <div className={styles.container}>
            <div className={styles.heroSplitGrid}>
              {/* Left 7 Columns */}
              <div className={styles.heroLeft}>
                <nav className={styles.breadcrumb} aria-label="Breadcrumb">
                  <Link to={ROUTES.home} className={styles.breadcrumbLink}>
                    Home
                  </Link>
                  <span className={styles.breadcrumbSep} aria-hidden="true">
                    /
                  </span>
                  <span className={styles.breadcrumbCurrent}>Services</span>
                </nav>

                <p className={styles.eyebrow}>{hero.eyebrow}</p>

                <h1 className={styles.heroTitle}>
                  {hero.title}
                  <span className={styles.heroAccent}>{hero.titleAccent}</span>
                </h1>

                <p className={styles.heroSubtitle}>{hero.subtitle}</p>

                <div className={styles.heroActions}>
                  <button
                    type="button"
                    className={styles.heroPrimaryBtn}
                    onClick={() => handleJump('core-pillars')}
                  >
                    <span>{hero.primaryCtaLabel}</span>
                    <span aria-hidden="true">↓</span>
                  </button>
                  <button
                    type="button"
                    className={styles.heroSecondaryBtn}
                    onClick={() => handleJump('solution-finder')}
                  >
                    {hero.secondaryCtaLabel}
                  </button>
                </div>
              </div>

              {/* Right 5 Columns: "8 Capabilities · 4 Technical Domains" Matrix Card */}
              <div className={styles.heroRight}>
                <div className={styles.matrixSummaryCard}>
                  <div className={styles.matrixCardHeader}>
                    <span className={styles.matrixCardTitle}>{hero.matrixTitle}</span>
                  </div>

                  <div className={styles.matrixRows}>
                    {hero.domainRows.map((row) => (
                      <button
                        key={row.id}
                        type="button"
                        onClick={() => handleJump(row.targetId)}
                        className={styles.matrixRowBtn}
                      >
                        <AnimatedSticker
                          variant={row.stickerVariant as StickerVariant}
                          size={40}
                        />
                        <div className={styles.matrixRowText}>
                          <div className={styles.matrixRowTitle}>
                            <span className={styles.matrixRowNum}>{row.id}</span>
                            <span>{row.name}</span>
                          </div>
                          <div className={styles.matrixRowSub}>{row.services}</div>
                        </div>
                        <span className={styles.matrixRowArrow} aria-hidden="true">
                          ↓
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Sticky Service Jump Bar */}
        <div className={styles.stickyJumpBar}>
          <div className={styles.container}>
            <div className={styles.jumpRow}>
              {jumpLinks.map((item) => (
                <button
                  key={item.targetId}
                  type="button"
                  onClick={() => handleJump(item.targetId)}
                  className={`${styles.jumpPill} ${
                    activeJumpId === item.targetId ? styles.jumpPillActive : ''
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 3. The Four Core Pillars (#core-pillars — 2x2 Enterprise Card Grid) */}
        <section id="core-pillars" className={styles.section}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionOverline}>{coreSection.overline}</span>
              <h2 className={styles.sectionTitle}>{coreSection.title}</h2>
              <p className={styles.sectionSubtitle}>{coreSection.subtitle}</p>
            </div>

            <div className={styles.coreGrid}>
              {coreServices.map((service) => {
                const badgeText = coreSection.badges[service.slug] || `Service ${service.id}`;
                const sticker = (coreSection.stickers[service.slug] || 'automation') as StickerVariant;

                return (
                  <article key={service.slug} className={styles.coreCard}>
                    <div>
                      {/* Top Real-World Photo Header */}
                      <div className={styles.coreImageWrap}>
                        {service.imageUrl && (
                          <img
                            src={service.imageUrl}
                            alt={service.name}
                            className={styles.coreImg}
                            loading="lazy"
                          />
                        )}
                        <div className={styles.coreImageScrim} aria-hidden="true" />
                        <span className={styles.corePhotoBadge}>{badgeText}</span>
                        <div className={styles.coreFloatingSticker}>
                          <AnimatedSticker variant={sticker} size={48} />
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className={styles.coreBody}>
                        <span className={styles.coreEyebrow}>PILLAR {service.id}</span>
                        <h3 className={styles.coreTitle}>{service.name}</h3>
                        <p className={styles.coreText}>{service.cardText}</p>

                        {service.keyAreas && (
                          <ul className={styles.checkList}>
                            {service.keyAreas.map((area) => (
                              <li key={area} className={styles.checkItem}>
                                <span className={styles.cyanCheck} aria-hidden="true">
                                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="20 6 9 17 4 12" />
                                  </svg>
                                </span>
                                <span>{area}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className={styles.coreFooter}>
                      <Link to={service.href} className={styles.coreLearnLink}>
                        <span>Learn More</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                      {service.secondaryHref && service.secondaryLinkText && (
                        <Link to={service.secondaryHref} className={styles.coreSecondaryLink}>
                          {service.secondaryLinkText}
                        </Link>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Supporting Services (#supporting-services — 3-Column Grid) */}
        <section id="supporting-services" className={styles.altSection}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionOverline}>
                {supportingSection.overline}
              </span>
              <h2 className={styles.sectionTitle}>{supportingSection.title}</h2>
              <p className={styles.sectionSubtitle}>
                {supportingSection.subtitle}
              </p>
            </div>

            <div className={styles.supportingGrid}>
              {supportingServices.map((service) => {
                const sticker = (supportingSection.stickers[service.slug] || 'panel') as StickerVariant;
                return (
                  <article key={service.slug} className={styles.supportingCard}>
                    <div>
                      <div className={styles.supportingHeaderRow}>
                        <span className={styles.supportingNumBadge}>{service.id}</span>
                        <AnimatedSticker variant={sticker} size={44} />
                      </div>

                      <h3 className={styles.supportingTitle}>{service.name}</h3>
                      <p className={styles.supportingText}>{service.cardText}</p>

                      {service.keyAreas && (
                        <ul className={styles.checkList}>
                          {service.keyAreas.map((area) => (
                            <li key={area} className={styles.checkItem}>
                              <span className={styles.cyanCheck} aria-hidden="true">
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                  <polyline points="20 6 9 17 4 12" />
                                </svg>
                              </span>
                              <span>{area}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className={styles.supportingFooter}>
                      <Link to={service.href} className={styles.supportingExploreLink}>
                        <span>Explore Service</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Specialised Practice Band (#pharma-csv — Service 08) */}
        {specialisedService && (
          <section id="pharma-csv" className={styles.section}>
            <div className={styles.container}>
              <div className={styles.specialisedBand}>
                {/* Left 7 Columns */}
                <div className={styles.specialisedLeftCol}>
                  <div>
                    <span className={styles.specialisedBadge}>
                      {specialisedBand.badgeLabel}
                    </span>

                    <h2 className={styles.specialisedTitle}>
                      {specialisedService.name}
                    </h2>

                    <p className={styles.specialisedText}>
                      {specialisedService.cardText}
                    </p>

                    {specialisedService.keyAreas && (
                      <ul className={styles.checkList} style={{ marginBottom: '28px' }}>
                        {specialisedService.keyAreas.map((area) => (
                          <li key={area} className={styles.checkItem}>
                            <span className={styles.cyanCheck} aria-hidden="true">
                              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12" />
                              </svg>
                            </span>
                            <span style={{ color: '#F8FAFC', fontWeight: 500 }}>{area}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div>
                    <Button href={specialisedService.href} variant="primary" size="md" hasArrow>
                      {specialisedBand.ctaText}
                    </Button>
                  </div>
                </div>

                {/* Right 5 Columns: Facility Photo + Floating Sticker + QA Sign-Off Boundary */}
                <div className={styles.specialisedRightCol}>
                  <img
                    src={specialisedBand.imageUrl}
                    alt={specialisedBand.imageAlt}
                    className={styles.specialisedImg}
                    loading="lazy"
                  />
                  <div className={styles.specialisedScrim} aria-hidden="true" />

                  <span className={styles.specialisedPhotoTag}>
                    {specialisedBand.imageBadge}
                  </span>

                  <div className={styles.specialisedSticker}>
                    <AnimatedSticker
                      variant={specialisedBand.stickerVariant as StickerVariant}
                      size={48}
                    />
                  </div>

                  <div className={styles.qaBoundaryCallout}>
                    <p className={styles.qaBoundaryText}>
                      {specialisedBand.scopeNotice}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 6. Not Sure Where to Start? (#solution-finder — 4x2 Scenario Grid) */}
        <section id="solution-finder" className={styles.altSection}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionOverline}>{whereToStart.overline}</span>
              <h2 className={styles.sectionTitle}>{whereToStart.heading}</h2>
              <p className={styles.sectionSubtitle}>{whereToStart.subtitle}</p>
            </div>

            <div className={styles.finderGrid}>
              {whereToStart.scenarios.map((sc) => (
                <Link key={sc.serviceName} to={sc.href} className={styles.finderCard}>
                  <div>
                    <div className={styles.finderTopRow}>
                      <AnimatedSticker
                        variant={sc.stickerVariant as StickerVariant}
                        size={40}
                      />
                    </div>
                    <p className={styles.finderTrigger}>{sc.trigger}</p>
                  </div>

                  <div className={styles.finderLinkRow}>
                    <span>{sc.serviceName}</span>
                    <span aria-hidden="true">→</span>
                  </div>
                </Link>
              ))}
            </div>

            <p className={styles.finderNote}>{whereToStart.note}</p>
          </div>
        </section>

        {/* 7. How We Can Work Together (#engagement-models — 4-Column Matrix) */}
        <section id="engagement-models" className={styles.section}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionOverline}>{engagement.overline}</span>
              <h2 className={styles.sectionTitle}>{engagement.heading}</h2>
              <p className={styles.sectionSubtitle}>{engagement.subtitle}</p>
            </div>

            <div className={styles.engagementGrid}>
              {engagement.models.map((mod) => (
                <div key={mod.title} className={styles.engagementCard}>
                  <div>
                    <div className={styles.engagementHeaderRow}>
                      <AnimatedSticker
                        variant={mod.stickerVariant as StickerVariant}
                        size={40}
                      />
                    </div>
                    <h3 className={styles.engagementTitle}>{mod.title}</h3>
                    <p className={styles.engagementDesc}>{mod.description}</p>
                  </div>

                  <div className={styles.engagementFooter}>
                    <span className={styles.bestForBadge}>{mod.bestFor}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Closing CTA Band */}
        <section className={styles.ctaSection}>
          <div className={styles.container}>
            <div className={styles.ctaCenteredBox}>
              <h2 className={styles.ctaTitle}>{cta.heading}</h2>
              <p className={styles.ctaSubtitle}>{cta.subtitle}</p>
              <Button href={cta.buttonHref} size="lg" variant="primary" hasArrow>
                {cta.buttonText}
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
