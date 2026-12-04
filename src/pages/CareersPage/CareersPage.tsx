/**
 * CareersPage component rendering the SAPHELON careers experience:
 * - Engineering culture pillars (4 pillars)
 * - How We Work & What We Look For
 * - How We Hire (4-step transparent process)
 * - Open roles / General Engineering Talent Pool (8 disciplines)
 * - Netlify-integrated technical talent profile submission form with email fallback
 * Adheres to British/Indian English, theme variables, and strict deliverable scope.
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './CareersPage.module.css';
import {
  Header,
  PageHero,
  Button,
  Footer,
  ThemeSwitcher,
} from '../../components';
import { CAREERS_CONTENT, ROUTES } from '../../constants';
import type { ThemeMode, CareersFormData } from '../../types';

export interface CareersPageProps {
  theme?: ThemeMode;
  setTheme?: (theme: ThemeMode) => void;
}

export const CareersPage: React.FC<CareersPageProps> = ({
  theme = 'contour',
  setTheme = () => {},
}) => {
  const {
    hero,
    whyWorkWithUs,
    howWeWork,
    whatWeLookFor,
    howWeHire,
    talentPool,
    openRoles,
    careersEmail = 'info@saphelon.com',
    form,
  } = CAREERS_CONTENT;

  const breadcrumbs = [
    { label: 'Home', href: ROUTES.home },
    { label: 'Careers' },
  ];

  const initialFormData: CareersFormData = {
    fullName: '',
    email: '',
    phone: '',
    areaOfExpertise: form.expertiseOptions[0],
    experienceYears: '',
    portfolioUrl: '',
    briefNote: '',
    consent: false,
    botField: '',
  };

  const [formData, setFormData] = useState<CareersFormData>(initialFormData);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot spam check
    if (formData.botField) {
      setStatus('success');
      return;
    }

    // Required fields validation
    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.experienceYears.trim() ||
      !formData.consent
    ) {
      setStatus('error');
      setErrorMessage('Please fill in all required fields and accept the privacy consent.');
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setStatus('error');
      setErrorMessage('Please provide a valid email address.');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const body = new URLSearchParams();
      body.append('form-name', 'careers');
      body.append('fullName', formData.fullName.trim());
      body.append('email', formData.email.trim());
      body.append('phone', formData.phone.trim());
      body.append('areaOfExpertise', formData.areaOfExpertise);
      body.append('experienceYears', formData.experienceYears.trim());
      body.append('portfolioUrl', formData.portfolioUrl.trim());
      body.append('briefNote', formData.briefNote.trim());
      body.append('consent', formData.consent ? 'yes' : 'no');

      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });

      if (response.ok) {
        setStatus('success');
        setFormData(initialFormData);
      } else if (
        typeof window !== 'undefined' &&
        (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
      ) {
        // Fallback simulation for local dev without Netlify CLI
        setStatus('success');
        setFormData(initialFormData);
      } else {
        throw new Error(`Netlify form submission failed with HTTP status ${response.status}`);
      }
    } catch (_err) {
      setStatus('error');
      setErrorMessage(form.errorMessage);
    }
  };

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

        {/* 2. Why Work With Us (4 Pillars) */}
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionOverline}>{whyWorkWithUs.eyebrow}</div>
              <h2 className={styles.sectionTitle}>{whyWorkWithUs.title}</h2>
              <p className={styles.sectionSubtitle}>{whyWorkWithUs.subtitle}</p>
            </div>

            <div className={styles.pillarsGrid}>
              {whyWorkWithUs.pillars.map((pillar) => (
                <article key={pillar.id} className={styles.pillarCard}>
                  <div className={styles.pillarNumber}>{pillar.id}</div>
                  <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                  <p className={styles.pillarDesc}>{pillar.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Culture & Qualities We Value */}
        {(howWeWork || whatWeLookFor) && (
          <section className={styles.altSection}>
            <div className={styles.container}>
              <div className={styles.cultureSplitGrid}>
                {howWeWork && (
                  <div className={styles.cultureCard}>
                    <div>
                      <div className={styles.sectionOverline}>{howWeWork.eyebrow}</div>
                      <h3 className={styles.cultureCardTitle}>{howWeWork.title}</h3>
                      <p className={styles.cultureSubtitle}>{howWeWork.subtitle}</p>
                    </div>
                    <div className={styles.cultureValuesList}>
                      {howWeWork.values.map((val, vIdx) => (
                        <div key={vIdx} className={styles.cultureValueItem}>
                          <h4 className={styles.cultureValueTitle}>{val.title}</h4>
                          <p className={styles.cultureValueDesc}>{val.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {whatWeLookFor && (
                  <div className={styles.cultureCard}>
                    <div>
                      <div className={styles.sectionOverline}>{whatWeLookFor.eyebrow}</div>
                      <h3 className={styles.cultureCardTitle}>{whatWeLookFor.title}</h3>
                    </div>
                    <ul className={styles.cultureList}>
                      {whatWeLookFor.points.map((pt, pIdx) => (
                        <li key={pIdx} className={styles.cultureItem}>
                          <span className={styles.cultureBullet} aria-hidden="true">✓</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* 4. How We Hire Process */}
        {howWeHire && (
          <section className={styles.section}>
            <div className={styles.container}>
              <div className={styles.sectionHeader}>
                <div className={styles.sectionOverline}>{howWeHire.eyebrow}</div>
                <h2 className={styles.sectionTitle}>{howWeHire.title}</h2>
                <p className={styles.sectionSubtitle}>
                  A straightforward, transparent technical interview process designed to respect your time.
                </p>
              </div>

              <div className={styles.stepsGrid}>
                {howWeHire.steps.map((st) => (
                  <div key={st.stepNumber} className={styles.stepCard}>
                    <span className={styles.stepNumber}>Step {st.stepNumber}</span>
                    <h3 className={styles.stepTitle}>{st.title}</h3>
                    <p className={styles.stepDesc}>{st.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 5. Open Roles / General Engineering Talent Pool */}
        <section className={styles.altSection}>
          <div className={styles.container}>
            {openRoles && openRoles.length > 0 ? (
              <div>
                <div className={styles.sectionHeader}>
                  <div className={styles.sectionOverline}>OPPORTUNITIES</div>
                  <h2 className={styles.sectionTitle}>Open Engineering Positions</h2>
                  <p className={styles.sectionSubtitle}>
                    Explore current technical roles across our Pune engineering teams:
                  </p>
                </div>
                <div className={styles.rolesGrid}>
                  {openRoles.map((role) => (
                    <div key={role.id} className={styles.roleCard}>
                      <div className={styles.roleHeader}>
                        <h3 className={styles.roleTitle}>{role.title}</h3>
                        <div className={styles.roleMeta}>
                          <span className={styles.metaBadge}>{role.department}</span>
                          <span className={styles.metaBadge}>{role.location}</span>
                          <span className={styles.metaBadge}>{role.experience}</span>
                          <span className={styles.metaBadge}>{role.type}</span>
                        </div>
                      </div>
                      <p className={styles.talentPoolBody}>{role.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              /* Seamless General Engineering Talent Pool Card */
              <div className={styles.talentPoolCard}>
                <div className={styles.talentPoolHeader}>
                  <div className={styles.talentPoolBadge}>
                    <span className={styles.badgePulseDot} />
                    <span>Active Engineering Recruitment</span>
                  </div>
                  <h2 className={styles.talentPoolTitle}>{talentPool.title}</h2>
                  <p className={styles.talentPoolSubtitle}>{talentPool.subtitle}</p>
                </div>

                <p className={styles.talentPoolBody}>{talentPool.description}</p>

                <div className={styles.disciplinesList}>
                  {talentPool.disciplines.map((item, idx) => (
                    <div key={idx} className={styles.disciplineChip}>
                      <span className={styles.disciplineCheck}>✓</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <p className={styles.talentPoolNote}>{talentPool.ctaNote}</p>
              </div>
            )}
          </div>
        </section>

        {/* 6. Application Form */}
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.formWrapper}>
              <div className={styles.formCard}>
                <div className={styles.formHeader}>
                  <div className={styles.sectionOverline}>GET IN TOUCH</div>
                  <h2 className={styles.formTitle}>{form.title}</h2>
                  <p className={styles.formSubtitle}>{form.subtitle}</p>
                  <div className={styles.directEmailPill}>
                    <span>Direct submission:</span>
                    <a href={`mailto:${careersEmail}`} className={styles.directEmailLink}>
                      {careersEmail}
                    </a>
                  </div>
                </div>

                {status === 'success' ? (
                  <div className={`${styles.feedbackBox} ${styles.successBox}`}>
                    <h3 className={styles.successTitle}>{form.successTitle}</h3>
                    <p className={styles.successText}>{form.successMessage}</p>
                    <button
                      type="button"
                      className={styles.resetBtn}
                      onClick={() => setStatus('idle')}
                    >
                      Submit Another Profile
                    </button>
                  </div>
                ) : (
                  <form
                    name="careers"
                    method="POST"
                    action="/"
                    data-netlify="true"
                    data-netlify-honeypot="bot-field"
                    onSubmit={handleSubmit}
                    noValidate
                  >
                    <input type="hidden" name="form-name" value="careers" />
                    <p className={styles.hiddenHoneypot}>
                      <label>
                        Don’t fill this out if you're human:{' '}
                        <input
                          name="bot-field"
                          value={formData.botField || ''}
                          onChange={handleChange}
                          tabIndex={-1}
                          autoComplete="off"
                        />
                      </label>
                    </p>

                    <div className={styles.formGrid}>
                      {/* Full Name */}
                      <div className={styles.formGroup}>
                        <label htmlFor="fullName" className={styles.label}>
                          Full Name<span className={styles.required}>*</span>
                        </label>
                        <input
                          type="text"
                          id="fullName"
                          name="fullName"
                          required
                          className={styles.input}
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="e.g. Vikram Kulkarni"
                        />
                      </div>

                      {/* Email */}
                      <div className={styles.formGroup}>
                        <label htmlFor="email" className={styles.label}>
                          Email Address<span className={styles.required}>*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          className={styles.input}
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="vikram@example.com"
                        />
                      </div>

                      {/* Phone */}
                      <div className={styles.formGroup}>
                        <label htmlFor="phone" className={styles.label}>
                          Phone Number<span className={styles.required}>*</span>
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          required
                          className={styles.input}
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                        />
                      </div>

                      {/* Area of Expertise */}
                      <div className={styles.formGroup}>
                        <label htmlFor="areaOfExpertise" className={styles.label}>
                          Primary Area of Expertise<span className={styles.required}>*</span>
                        </label>
                        <select
                          id="areaOfExpertise"
                          name="areaOfExpertise"
                          className={styles.select}
                          value={formData.areaOfExpertise}
                          onChange={handleChange}
                        >
                          {form.expertiseOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Experience (Years) */}
                      <div className={styles.formGroup}>
                        <label htmlFor="experienceYears" className={styles.label}>
                          Relevant Experience (Years)<span className={styles.required}>*</span>
                        </label>
                        <input
                          type="text"
                          id="experienceYears"
                          name="experienceYears"
                          required
                          className={styles.input}
                          value={formData.experienceYears}
                          onChange={handleChange}
                          placeholder="e.g. 3-5 years or Fresher"
                        />
                      </div>

                      {/* LinkedIn / Portfolio URL */}
                      <div className={styles.formGroup}>
                        <label htmlFor="portfolioUrl" className={styles.label}>
                          LinkedIn Profile or GitHub URL
                        </label>
                        <input
                          type="url"
                          id="portfolioUrl"
                          name="portfolioUrl"
                          className={styles.input}
                          value={formData.portfolioUrl}
                          onChange={handleChange}
                          placeholder="https://linkedin.com/in/username"
                        />
                      </div>

                      {/* Brief Note */}
                      <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                        <label htmlFor="briefNote" className={styles.label}>
                          Brief Technical Background or Note
                        </label>
                        <textarea
                          id="briefNote"
                          name="briefNote"
                          className={styles.textarea}
                          value={formData.briefNote}
                          onChange={handleChange}
                          placeholder="Tell us about your automation platforms, programming stacks, industrial projects, or CSV experience..."
                        />
                      </div>

                      {/* Consent Checkbox */}
                      <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                        <div className={styles.checkboxGroup}>
                          <input
                            type="checkbox"
                            id="careers-consent"
                            name="consent"
                            required
                            checked={formData.consent}
                            onChange={handleChange}
                            className={styles.checkbox}
                          />
                          <label htmlFor="careers-consent" className={styles.checkboxLabel}>
                            I agree to SAPHELON using my details to evaluate my application. See our{' '}
                            <Link to={ROUTES.privacyPolicy} className={styles.checkboxLink}>
                              Privacy Policy
                            </Link>
                            .<span className={styles.required}>*</span>
                          </label>
                        </div>
                      </div>

                      {/* Submit Button */}
                      <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                        <Button
                          type="submit"
                          variant="primary"
                          size="lg"
                          hasArrow
                          disabled={status === 'submitting'}
                          className={styles.submitBtn}
                        >
                          {status === 'submitting'
                            ? 'Submitting Profile...'
                            : form.submitButtonText}
                        </Button>
                      </div>
                    </div>

                    {status === 'error' && (
                      <div className={`${styles.feedbackBox} ${styles.errorBox}`}>
                        <p className={styles.errorText}>
                          {errorMessage || form.errorMessage}
                        </p>
                      </div>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ThemeSwitcher currentTheme={theme} onThemeChange={setTheme} />
    </div>
  );
};
