/**
 * ServicesHubPage route component rendering the comprehensive services portfolio:
 * - 4 Core Pillars (01-04)
 * - 3 Supporting Services (05-07)
 * - Specialised Pharmaceutical & CSV Solutions Band (08)
 * - "Where to Start" decision matrix (8 paths)
 * - Engagement Models
 * - Closing CTA
 * Source: SAPHELON-Content-Master.md Section 3 and v1.2 Scope.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import styles from './ServicesHubPage.module.css';
import {
  Header,
  PageHero,
  Button,
  Footer,
  ThemeSwitcher,
  AnimatedServiceIcon,
} from '../../components';
import {
  SERVICES_HUB_CONTENT,
  SERVICES_REGISTRY,
  ROUTES,
} from '../../constants';
import type { ThemeMode } from '../../types';

export interface ServicesHubPageProps {
  theme?: ThemeMode;
  setTheme?: (theme: ThemeMode) => void;
}

export const ServicesHubPage: React.FC<ServicesHubPageProps> = ({
  theme = 'contour',
  setTheme = () => {},
}) => {
  const { hero, whereToStart, engagement, cta } = SERVICES_HUB_CONTENT;

  const coreServices = SERVICES_REGISTRY.filter((s) => s.category === 'core');
  const supportingServices = SERVICES_REGISTRY.filter((s) => s.category === 'supporting');
  const specialisedService = SERVICES_REGISTRY.find(
    (s) => s.category === 'specialised' || s.isSpecialised
  );

  const breadcrumbs = [
    { label: 'Home', href: ROUTES.home },
    { label: 'Services' },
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

        {/* 2. Core Pillars (01-04) */}
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionOverline}>CORE CAPABILITIES</div>
              <h2 className={styles.sectionTitle}>The Four Core Pillars</h2>
              <p className={styles.sectionSubtitle}>
                Our foundational engineering and digital capabilities deployed across industrial facilities and operations.
              </p>
            </div>

            <div className={styles.servicesStack}>
              {coreServices.map((service, sIdx) => (
                <div
                  key={service.slug}
                  className={`${styles.serviceCard} service-card`}
                >
                  <div className={styles.cardImageCol}>
                    {service.imageUrl && (
                      <img
                        src={service.imageUrl}
                        alt={service.name}
                        className={styles.registryImg}
                        loading="lazy"
                      />
                    )}
                    <div className={styles.imageOverlayBar}>
                      <AnimatedServiceIcon
                        slug={service.slug}
                        customIconUrl={service.animatedIconUrl}
                        size={46}
                        index={sIdx}
                      />
                      <span className={styles.cardNumber}>{service.id}</span>
                    </div>
                  </div>

                  <div className={styles.cardMain}>
                    <h2 className={styles.cardTitle}>{service.name}</h2>
                    <p className={styles.cardText}>{service.cardText}</p>
                  </div>

                  {service.keyAreas && (
                    <ul className={styles.cardFeatures}>
                      {service.keyAreas.map((area, aIdx) => (
                        <li key={aIdx} className={styles.featureItem}>
                          <span className={styles.featureBullet} aria-hidden="true">◆</span>
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div>
                    <Button href={service.href} variant="primary" size="md" hasArrow>
                      Learn More
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Supporting Services (05-07) */}
        <section className={styles.altSection}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionOverline}>SUPPORTING DISCIPLINES</div>
              <h2 className={styles.sectionTitle}>Supporting Services</h2>
              <p className={styles.sectionSubtitle}>
                Specialised engineering capabilities that ensure control panels are designed right before build, legacy software is revitalised, and systems are verified through structured testing.
              </p>
            </div>

            <div className={styles.supportingGrid}>
              {supportingServices.map((service, sIdx) => (
                <div key={service.slug} className={styles.supportingCard}>
                  <div>
                    <div className={styles.supportingCardHeader}>
                      <AnimatedServiceIcon
                        slug={service.slug}
                        size={40}
                        index={sIdx + 4}
                      />
                      <span className={styles.supportingCardNumber}>{service.id}</span>
                    </div>
                    <h3 className={styles.supportingCardTitle} style={{ marginTop: '16px' }}>
                      {service.name}
                    </h3>
                    <p className={styles.supportingCardText} style={{ marginTop: '8px' }}>
                      {service.cardText}
                    </p>
                  </div>

                  <div>
                    {service.keyAreas && (
                      <ul className={styles.cardFeatures} style={{ marginBottom: '20px' }}>
                        {service.keyAreas.map((area, aIdx) => (
                          <li key={aIdx} className={styles.featureItem}>
                            <span className={styles.featureBullet} aria-hidden="true">✓</span>
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <Button href={service.href} variant="secondary" size="sm" hasArrow>
                      Explore Service
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Specialised CSV Solutions Band */}
        {specialisedService && (
          <section className={styles.section}>
            <div className={styles.container}>
              <div className={styles.specialisedBand}>
                <div>
                  <div className={styles.specialisedBadge}>
                    <span>Specialised Practice</span>
                    <span>•</span>
                    <span>Service {specialisedService.id}</span>
                  </div>
                  <h2 className={styles.specialisedTitle}>{specialisedService.name}</h2>
                  <p className={styles.specialisedText}>{specialisedService.cardText}</p>
                  <p className={styles.specialisedScopeNotice}>
                    Explicit Boundary: SAPHELON provides structured technical and validation support aligned with GAMP 5 and 21 CFR Part 11. Final release, qualification sign-offs, and compliance endorsement remain the responsibility of your Quality Assurance unit.
                  </p>
                </div>

                <div className={styles.specialisedRightCol}>
                  {specialisedService.keyAreas && (
                    <ul className={styles.cardFeatures}>
                      {specialisedService.keyAreas.map((area, aIdx) => (
                        <li key={aIdx} className={styles.featureItem}>
                          <span className={styles.featureBullet} aria-hidden="true">◆</span>
                          <span style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{area}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <Button href={specialisedService.href} variant="primary" size="md" hasArrow>
                    Explore CSV Solutions
                  </Button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 5. Not Sure Where to Start? Decision Matrix (8 Paths) */}
        <section className={styles.altSection}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionOverline}>RECOMMENDED PATHS</div>
              <h2 className={styles.sectionTitle}>{whereToStart.heading}</h2>
              <p className={styles.sectionSubtitle}>{whereToStart.subtitle}</p>
            </div>

            <div className={styles.matrixGrid}>
              {whereToStart.scenarios.map((sc, sIdx) => (
                <div key={sIdx} className={styles.matrixCard}>
                  <p className={styles.matrixTrigger}>{sc.trigger}</p>
                  <Link to={sc.href} className={styles.matrixLink}>
                    <span>{sc.serviceName}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              ))}
            </div>

            <p
              style={{
                marginTop: '36px',
                fontSize: '14.5px',
                color: 'var(--color-text-muted)',
              }}
            >
              {whereToStart.note}
            </p>
          </div>
        </section>

        {/* 6. How We Can Work Together (Engagement Models) */}
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionOverline}>COLLABORATION</div>
              <h2 className={styles.sectionTitle}>{engagement.heading}</h2>
              <p className={styles.sectionSubtitle}>{engagement.subtitle}</p>
            </div>

            <div className={styles.engagementGrid}>
              {engagement.models.map((mod, mIdx) => (
                <div key={mIdx} className={styles.engagementCard}>
                  <h3 className={styles.engagementTitle}>{mod.title}</h3>
                  <p className={styles.engagementDesc}>{mod.description}</p>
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
