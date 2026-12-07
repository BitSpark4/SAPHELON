/**
 * Contact Us page (/contact) featuring a vertically centered split-screen hero with a
 * self-contained animated engineering consultation sticker, aligned left/right columns,
 * compact card header stickers, connected response timeline, and a 3-column
 * Direct Channels & Support strip above the footer.
 * Source: src/constants/websiteContent.ts (CONTACT_CONTENT)
 */

import React from 'react';
import { Link } from 'react-router-dom';
import styles from './ContactPage.module.css';
import { Header, Footer, ContactForm, AnimatedSticker } from '../../components';
import { CONTACT_CONTENT, ROUTES } from '../../constants';

export const ContactPage: React.FC = () => {
  const { hero, details, download, expect, tips, directChannels } = CONTACT_CONTENT;

  return (
    <div className={styles.pageWrapper}>
      <Header />

      {/* Split-Screen Hero */}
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
                <span className={styles.breadcrumbCurrent}>Contact Us</span>
              </nav>

              <p className={styles.eyebrow}>{hero.eyebrow}</p>

              <h1 className={styles.heroTitle}>
                {hero.title}
                <span className={styles.heroAccent}>{hero.titleAccent}</span>
              </h1>

              <p className={styles.heroSubtitle}>{hero.subtitle}</p>
            </div>

            {/* Right 5 Columns: 256x256 Animated Consultation Sticker + 3 Non-Overlapping Trust Pills */}
            <div className={styles.heroRight}>
              <div className={styles.heroShowcase}>
                <AnimatedSticker
                  variant={hero.stickerVariant}
                  alt={hero.stickerAlt}
                  isHero
                  size={256}
                />

                {hero.trustPills.map((pill, idx) => (
                  <span
                    key={pill}
                    className={`${styles.trustPill} ${styles[`trustPill${idx + 1}`]}`}
                  >
                    <span className={styles.trustDot} aria-hidden="true" />
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Two-Column Content Grid (Equal Top & Bottom Edge Alignment) */}
      <section className={styles.mainSection}>
        <div className={styles.container}>
          <div className={styles.layoutGrid}>
            {/* Left 5 Columns: 3 Aligned Cards */}
            <div className={styles.infoColumn}>
              {/* Card 1: Company Information */}
              <div className={styles.infoCard}>
                <div className={styles.cardHeaderRow}>
                  <div>
                    <span className={styles.cardEyebrow}>CORPORATE DESK</span>
                    <h2 className={styles.cardTitle}>{details.title}</h2>
                  </div>
                  <AnimatedSticker
                    variant={details.stickerVariant}
                    alt={details.stickerAlt}
                    size={56}
                  />
                </div>

                <div className={styles.detailList}>
                  <div className={styles.detailRow}>
                    <span className={styles.detailIcon} aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="4" y="2" width="16" height="20" rx="2" />
                        <path d="M9 22v-4h6v4" />
                        <path d="M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01" />
                      </svg>
                    </span>
                    <div className={styles.detailContent}>
                      <span className={styles.detailLabel}>Company</span>
                      <span className={styles.detailValue}>{details.company}</span>
                    </div>
                  </div>

                  <div className={styles.detailRow}>
                    <span className={styles.detailIcon} aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </span>
                    <div className={styles.detailContent}>
                      <span className={styles.detailLabel}>Location</span>
                      <span className={styles.detailValue}>{details.location}</span>
                    </div>
                  </div>

                  {details.cin && (
                    <div className={styles.detailRow}>
                      <span className={styles.detailIcon} aria-hidden="true">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                          <polyline points="14 2 14 8 20 8" />
                          <line x1="16" y1="13" x2="8" y2="13" />
                        </svg>
                      </span>
                      <div className={styles.detailContent}>
                        <span className={styles.detailLabel}>CIN</span>
                        <span className={styles.detailValue}>{details.cin}</span>
                      </div>
                    </div>
                  )}

                  {details.registeredOffice && (
                    <div className={styles.detailRow}>
                      <span className={styles.detailIcon} aria-hidden="true">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                          <polyline points="9 22 9 12 15 12 15 22" />
                        </svg>
                      </span>
                      <div className={styles.detailContent}>
                        <span className={styles.detailLabel}>Registered Office</span>
                        <span className={styles.detailValue}>{details.registeredOffice}</span>
                      </div>
                    </div>
                  )}

                  <div className={styles.detailRow}>
                    <span className={styles.detailIcon} aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                      </svg>
                    </span>
                    <div className={styles.detailContent}>
                      <span className={styles.detailLabel}>Email</span>
                      <a href={details.emailLink} className={styles.detailLink}>
                        {details.email}
                      </a>
                    </div>
                  </div>

                  {details.phones && details.phones.length > 0 && (
                    <div className={styles.detailRow}>
                      <span className={styles.detailIcon} aria-hidden="true">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                        </svg>
                      </span>
                      <div className={styles.detailContent}>
                        <span className={styles.detailLabel}>Phone</span>
                        <span className={styles.phoneList}>
                          {details.phones.map((p, index) => (
                            <React.Fragment key={p.href}>
                              {index > 0 && <span className={styles.phoneSep}> / </span>}
                              <a href={p.href} className={styles.detailLink}>
                                {p.display}
                              </a>
                            </React.Fragment>
                          ))}
                        </span>
                      </div>
                    </div>
                  )}

                  {download.href && (
                    <a
                      href={download.href}
                      className={styles.downloadLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {download.label}
                    </a>
                  )}
                </div>
              </div>

              {/* Card 2: What Happens Next (Connected Vertical Timeline) */}
              <div className={styles.infoCard}>
                <div className={styles.cardHeaderCompact}>
                  <span className={styles.cardEyebrow}>RESPONSE TIMELINE</span>
                  <h2 className={styles.cardTitle}>{expect.title}</h2>
                </div>

                <div className={styles.timelineList}>
                  {expect.steps.map((step) => (
                    <div key={step.id} className={styles.timelineItem}>
                      <div className={styles.timelineBadgeWrap}>
                        <AnimatedSticker
                          variant={step.stickerVariant}
                          alt={step.title}
                          size={36}
                          className={styles.timelineSticker}
                        />
                      </div>
                      <div className={styles.timelineBody}>
                        <div className={styles.timelineHeader}>
                          <span className={styles.timelineBadge}>{step.id}</span>
                          <h3 className={styles.timelineTitle}>{step.title}</h3>
                        </div>
                        <p className={styles.timelineDesc}>{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card 3: Helpful to Include in Your Enquiry */}
              <div className={styles.infoCard}>
                <div className={styles.cardHeaderRow}>
                  <div>
                    <span className={styles.cardEyebrow}>PREPARATION GUIDE</span>
                    <h2 className={styles.cardTitle}>{tips.title}</h2>
                  </div>
                  <AnimatedSticker
                    variant={tips.stickerVariant}
                    alt={tips.stickerAlt}
                    size={56}
                  />
                </div>

                <ul className={styles.tipList}>
                  {tips.items.map((tip) => (
                    <li key={tip} className={styles.tipItem}>
                      <span className={styles.tipCheck} aria-hidden="true">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right 7 Columns: Business Enquiry Form (Matches Left Height) */}
            <div className={styles.formColumn}>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom 3-Column Direct Channels & Support Strip */}
      <section className={styles.channelsSection} aria-labelledby="direct-channels-heading">
        <div className={styles.container}>
          <div className={styles.channelsHeader}>
            <span className={styles.eyebrow}>{directChannels.eyebrow}</span>
            <h2 id="direct-channels-heading" className={styles.channelsTitle}>
              {directChannels.title}
            </h2>
          </div>

          <div className={styles.channelsGrid}>
            {directChannels.items.map((channel) => (
              <div key={channel.id} className={styles.channelCard}>
                <div>
                  <div className={styles.channelCardTop}>
                    <AnimatedSticker
                      variant={channel.sticker}
                      alt={channel.title}
                      size={48}
                    />
                    <h3 className={styles.channelTitle}>{channel.title}</h3>
                  </div>

                  <p className={styles.channelDesc}>{channel.description}</p>
                </div>

                <div className={styles.channelFooter}>
                  {channel.isInternal ? (
                    <Link to={channel.href} className={styles.channelActionLink}>
                      {channel.actionLabel}
                    </Link>
                  ) : (
                    <a href={channel.href} className={styles.channelActionLink}>
                      {channel.actionLabel}
                    </a>
                  )}
                  <span className={styles.channelMeta}>{channel.meta}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
