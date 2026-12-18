/**
 * AboutPage route component rendering the unified About Us & Company Overview page (/about):
 * 1. Split-Screen Hero with "Company Snapshot & Domain Hub" card
 * 2. Who We Are + Mission & Vision with AnimatedStickers & Pune Lab image
 * 3. Capabilities Across the Full Operational Stack (2x2 Engineering Domains Grid)
 * 4. Core Values (What We Stand For) & Why SAPHELON (The Name & The Mark)
 * 5. Methodology Strip (How We Work: Understand -> Design -> Implement -> Support)
 * 6. Leadership Section (2-Column Executive Cards: Rakesh Jaiswal & Vishal Bhurke)
 * 7. Closing CTA Band
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './AboutPage.module.css';
import {
  Header,
  BrandMark,
  Button,
  Footer,
  AnimatedSticker,
} from '../../components';
import { ABOUT_CONTENT, ROUTES } from '../../constants';
import type { FounderProfile } from '../../types';

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

const FounderAvatar: React.FC<{ founder: FounderProfile }> = ({ founder }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (founder.imageUrl && !imgFailed) {
    return (
      <div className={styles.founderAvatarWrap}>
        <img
          src={founder.imageUrl}
          alt={`${founder.name} — ${founder.title}`}
          className={styles.founderAvatarImg}
          onError={() => setImgFailed(true)}
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div className={styles.founderAvatarFallback} aria-hidden="true">
      <BrandMark variant="color" width={36} height={44} />
      <span className={styles.founderInitialsTag}>{getInitials(founder.name)}</span>
    </div>
  );
};

export const AboutPage: React.FC = () => {
  const {
    hero,
    overview,
    missionVision,
    atAGlance,
    values,
    nameAndMark,
    principles,
    leadership,
    cta,
  } = ABOUT_CONTENT;

  return (
    <div className={styles.page}>
      <Header />

      <main>
        {/* 1. Split-Screen Hero with Company Snapshot & Domain Hub */}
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
                  <span className={styles.breadcrumbCurrent}>About Us</span>
                </nav>

                <p className={styles.eyebrow}>{hero.eyebrow}</p>

                <h1 className={styles.heroTitle}>
                  {hero.title}
                  <span className={styles.heroAccent}>{hero.titleAccent}</span>
                </h1>

                <p className={styles.heroSubtitle}>{hero.subtitle}</p>
              </div>

              {/* Right 5 Columns: Company Snapshot & Domain Hub Card */}
              <div className={styles.heroRight}>
                <div className={styles.hubCard}>
                  <div className={styles.hubHeader}>
                    <span className={styles.hubTitle}>{hero.hubTitle}</span>
                  </div>

                  <div className={styles.hubRows}>
                    {hero.hubRows.map((row) => (
                      <div key={row.title} className={styles.hubRow}>
                        <AnimatedSticker
                          variant={row.stickerVariant}
                          size={40}
                          className={styles.hubSticker}
                        />
                        <div className={styles.hubRowContent}>
                          <div className={styles.hubRowTitle}>{row.title}</div>
                          <div className={styles.hubRowMeta}>{row.meta}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Who We Are + Mission & Vision */}
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.overviewSplitGrid}>
              {/* Left 5 Columns: Photo + Top-Right Sticker + 3 Equal Stat Pills */}
              <div className={styles.visualColumn}>
                <div className={styles.overviewImageWrap}>
                  <img
                    src={overview.imageUrl}
                    alt={overview.imageAlt}
                    className={styles.overviewImg}
                    loading="lazy"
                  />
                  <div className={styles.imageScrim} />

                  <div className={styles.visualTopSticker}>
                    <AnimatedSticker
                      variant={overview.stickerVariant}
                      size={48}
                    />
                  </div>

                  <div className={styles.visualBadge}>
                    <span className={styles.badgeDot} />
                    <span>{overview.imageBadge}</span>
                  </div>
                </div>

                <div className={styles.highlightsRow}>
                  {overview.highlights.map((item) => (
                    <div key={item.num} className={styles.highlightPill}>
                      <span className={styles.highlightNum}>{item.num}</span>
                      <span className={styles.highlightLabel}>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 7 Columns: Narrative + Side-by-Side Mission & Vision */}
              <div className={styles.contentColumn}>
                <div className={styles.sectionHeader}>
                  <span className={styles.sectionOverline}>{overview.overline}</span>
                  <h2 className={styles.sectionTitle}>{overview.title}</h2>
                </div>

                <p className={styles.bodyText}>{overview.p1}</p>
                <p className={styles.bodyText}>{overview.p2}</p>

                <div className={styles.missionVisionGrid}>
                  <div className={styles.mvCard}>
                    <div className={styles.mvHeader}>
                      <AnimatedSticker
                        variant={missionVision.mission.stickerVariant}
                        size={40}
                      />
                      <span className={styles.cardLabel}>
                        {missionVision.mission.label}
                      </span>
                    </div>
                    <p className={styles.cardText}>{missionVision.mission.text}</p>
                  </div>

                  <div className={styles.mvCard}>
                    <div className={styles.mvHeader}>
                      <AnimatedSticker
                        variant={missionVision.vision.stickerVariant}
                        size={40}
                      />
                      <span className={styles.cardLabel}>
                        {missionVision.vision.label}
                      </span>
                    </div>
                    <p className={styles.cardText}>{missionVision.vision.text}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Capabilities Across the Full Operational Stack (2x2 Engineering Domains Grid) */}
        <section className={styles.altSection}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionOverline}>
                {atAGlance.domainsOverline}
              </span>
              <h2 className={styles.sectionTitle}>{atAGlance.domainsTitle}</h2>
              <p className={styles.sectionSubtitle}>
                {atAGlance.domainsSubtitle}
              </p>
            </div>

            <div className={styles.domainsGrid}>
              {atAGlance.capabilityGroups.map((group) => (
                <div key={group.id} className={styles.domainCard}>
                  <div className={styles.domainHeaderRow}>
                    <div className={styles.domainTitleGroup}>
                      <span className={styles.domainNumBadge}>{group.id}</span>
                      <h3 className={styles.domainTitle}>{group.name}</h3>
                    </div>
                    <AnimatedSticker
                      variant={group.stickerVariant}
                      size={44}
                    />
                  </div>

                  <p className={styles.domainDesc}>{group.description}</p>

                  <div className={styles.domainServicesList}>
                    {group.services.map((srv) => (
                      <Link
                        key={srv.name}
                        to={srv.href}
                        className={styles.domainServiceLinkCard}
                      >
                        <div className={styles.domainServiceTop}>
                          <span className={styles.domainServiceName}>
                            {srv.name}
                          </span>
                          <span className={styles.domainServiceArrow} aria-hidden="true">
                            →
                          </span>
                        </div>
                        <p className={styles.domainServiceDesc}>
                          {srv.description}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Core Values (What We Stand For) & Why SAPHELON — The Name and The Mark */}
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionOverline}>{values.overline}</span>
              <h2 className={styles.sectionTitle}>{values.title}</h2>
            </div>

            <div className={styles.valuesGrid}>
              {values.items.map((val) => (
                <div key={val.id} className={styles.valueCard}>
                  <div className={styles.valueHeaderRow}>
                    <span className={styles.valueNumber}>{val.id}</span>
                    <AnimatedSticker variant={val.stickerVariant} size={40} />
                  </div>
                  <h3 className={styles.valueTitle}>{val.title}</h3>
                  <p className={styles.valueDesc}>{val.description}</p>
                </div>
              ))}
            </div>

            {/* Why SAPHELON — The Name and The Mark */}
            <div className={styles.markCard}>
              <div className={styles.markContentCol}>
                <span className={styles.sectionOverline}>
                  {nameAndMark.eyebrow}
                </span>
                <h2 className={styles.sectionTitle}>{nameAndMark.title}</h2>
                <p className={styles.bodyText}>{nameAndMark.p1}</p>
                <p className={styles.bodyText} style={{ marginBottom: 0 }}>
                  {nameAndMark.p2}
                </p>
              </div>

              <div className={styles.markShowcaseCol}>
                <div className={styles.markFrame}>
                  <BrandMark variant="color" width={100} height={124} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Methodology Strip (How We Work) */}
        <section className={styles.altSectionCompact}>
          <div className={styles.container}>
            <div className={styles.methodologyBanner}>
              <div className={styles.methodologyLeft}>
                <div className={styles.methodologyTopRow}>
                  <span className={styles.sectionOverline}>
                    {principles.overline}
                  </span>
                  <div className={styles.flowPills} aria-label="4-Phase Delivery Framework">
                    {principles.flowSteps.map((step, idx) => (
                      <React.Fragment key={step}>
                        {idx > 0 && (
                          <span className={styles.flowArrow} aria-hidden="true">
                            →
                          </span>
                        )}
                        <span className={styles.flowPill}>{step}</span>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
                <h2 className={styles.methodologyTitle}>{principles.title}</h2>
                <p className={styles.methodologyText}>{principles.p}</p>
              </div>

              <div className={styles.methodologyAction}>
                <Button href={principles.linkHref} variant="secondary" size="md" hasArrow>
                  {principles.linkText}
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Leadership Section (Balanced 2-Column Executive Cards) */}
        {leadership.showSection && (
          <section className={styles.section}>
            <div className={styles.container}>
              <div className={styles.sectionHeader}>
                <span className={styles.sectionOverline}>
                  {leadership.overline}
                </span>
                <h2 className={styles.sectionTitle}>{leadership.title}</h2>
                <p className={styles.sectionSubtitle}>{leadership.p}</p>
              </div>

              {leadership.showFounderCards && leadership.founders && (
                <div className={styles.foundersGrid}>
                  {leadership.founders.map((founder, idx) => (
                    <article key={founder.name} className={styles.founderCard}>
                      <div className={styles.founderTopBar}>
                        <span className={styles.founderRolePill}>
                          {founder.role || (idx === 0 ? 'Founder & CEO' : 'Co-Founder & COO')}
                        </span>
                        <span className={styles.founderEntityLabel}>Saphelon Labs</span>
                      </div>

                      <div className={styles.founderHeader}>
                        <FounderAvatar founder={founder} />
                        <div className={styles.founderIdentity}>
                          <h3 className={styles.founderName}>{founder.name}</h3>
                          <p className={styles.founderTitle}>{founder.title}</p>
                          {founder.qualification && (
                            <p className={styles.founderQualification}>
                              {founder.qualification}
                            </p>
                          )}
                        </div>
                      </div>

                      {founder.bio && (
                        <div className={styles.founderBioWrap}>
                          <p className={styles.founderBio}>{founder.bio}</p>
                        </div>
                      )}

                      {founder.tags && founder.tags.length > 0 && (
                        <div className={styles.founderTags}>
                          {founder.tags.map((tag) => (
                            <span key={tag} className={styles.founderTag}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* 7. Closing CTA Band */}
        <section className={styles.ctaSection}>
          <div className={styles.container}>
            <div className={styles.ctaBanner}>
              <div>
                <h2 className={styles.ctaTitle}>{cta.heading}</h2>
                <p className={styles.ctaSubtitle}>{cta.subtitle}</p>
              </div>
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
