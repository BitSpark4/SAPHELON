/**
 * CareersPage component (/careers) matching the unified corporate dark-slate design system:
 * 1. Split-Screen Hero with "Pune Engineering Lab & Culture" summary card
 * 2. "An Environment Built for Real Technical Craft" (#culture — 4 pillars)
 * 3. "How We Work" & "What We Look For" (2-column architectural cards)
 * 4. "How We Hire" (Connected 4-stage horizontal timeline)
 * 5. "General Engineering Talent Pool" (#talent-pool — interactive 8-track selector)
 * 6. Split Application Section (#apply-form — Tips card + Netlify-integrated profile form)
 */

import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './CareersPage.module.css';
import {
  Header,
  Button,
  Footer,
  AnimatedSticker,
  type StickerVariant,
} from '../../components';
import { CAREERS_CONTENT, ROUTES } from '../../constants';
import type { CareersFormData } from '../../types';

const ALLOWED_RESUME_EXTENSIONS = ['.pdf', '.doc', '.docx'];
const MAX_RESUME_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export const CareersPage: React.FC = () => {
  const {
    hero,
    whyWorkWithUs,
    howWeWork,
    whatWeLookFor,
    howWeHire,
    talentPool,
    careersEmail = 'info@saphelon.com',
    secondaryEmail = 'careers@saphelon.com',
    applicationTips,
    form,
  } = CAREERS_CONTENT;

  const initialFormData: CareersFormData = {
    fullName: '',
    email: '',
    phone: '',
    areaOfExpertise: form.expertiseOptions[0],
    experienceYears: '',
    portfolioUrl: '',
    resumeNote: '',
    briefNote: '',
    consent: false,
    botField: '',
  };

  const [formData, setFormData] = useState<CareersFormData>(initialFormData);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [isDraggingFile, setIsDraggingFile] = useState<boolean>(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectTrack = (trackTitle: string) => {
    setFormData((prev) => ({
      ...prev,
      areaOfExpertise: trackTitle,
    }));
    if (status === 'success') {
      setStatus('idle');
    }
    scrollToSection('apply-form');
  };

  const validateAndSetResumeFile = (file: File | null) => {
    if (!file) {
      setResumeFile(null);
      return;
    }

    const lowerName = file.name.toLowerCase();
    const hasAllowedExt = ALLOWED_RESUME_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    if (!hasAllowedExt) {
      setStatus('error');
      setErrorMessage('Please upload a PDF (.pdf) or Word (.doc, .docx) resume file.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    if (file.size > MAX_RESUME_SIZE_BYTES) {
      setStatus('error');
      setErrorMessage('Resume file size must be 10 MB or smaller.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    if (status === 'error') {
      setStatus('idle');
      setErrorMessage('');
    }
    setResumeFile(file);
  };

  const handleResumeInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    validateAndSetResumeFile(file);
  };

  const handleClearResume = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setResumeFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleFileDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDraggingFile(true);
  };

  const handleFileDragLeave = () => {
    setIsDraggingFile(false);
  };

  const handleFileDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDraggingFile(false);
    const droppedFile = e.dataTransfer.files?.[0] || null;
    if (droppedFile) {
      validateAndSetResumeFile(droppedFile);
    }
  };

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

    if (formData.botField) {
      setStatus('success');
      return;
    }

    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.briefNote.trim() ||
      !formData.consent
    ) {
      setStatus('error');
      setErrorMessage(
        'Please complete all required fields (*) and confirm your privacy consent.'
      );
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setStatus('error');
      setErrorMessage('Please provide a valid email address.');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const body = new FormData();
      body.append('form-name', 'careers');
      body.append('fullName', formData.fullName.trim());
      body.append('email', formData.email.trim());
      body.append('phone', formData.phone.trim());
      body.append('areaOfExpertise', formData.areaOfExpertise);
      body.append('experienceYears', formData.experienceYears.trim());
      body.append('portfolioUrl', formData.portfolioUrl.trim());
      if (resumeFile) {
        body.append('resume', resumeFile, resumeFile.name);
      }
      body.append('resumeNote', (formData.resumeNote || '').trim());
      body.append('briefNote', formData.briefNote.trim());
      body.append('consent', formData.consent ? 'yes' : 'no');

      const response = await fetch('/', {
        method: 'POST',
        body,
      });

      if (response.ok) {
        setStatus('success');
        setFormData(initialFormData);
        setResumeFile(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
      } else if (
        typeof window !== 'undefined' &&
        (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
      ) {
        setStatus('success');
        setFormData(initialFormData);
        setResumeFile(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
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
      <Header />

      <main>
        {/* 1. Split-Screen Hero with Pune Engineering Lab & Culture Card */}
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
                  <span className={styles.breadcrumbCurrent}>Careers</span>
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
                    onClick={() => scrollToSection('talent-pool')}
                  >
                    <span>{hero.primaryCtaLabel || 'Explore Open Tracks'}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                  <button
                    type="button"
                    className={styles.heroSecondaryBtn}
                    onClick={() => scrollToSection('culture')}
                  >
                    {hero.secondaryCtaLabel || 'Our Culture & Environment'}
                  </button>
                </div>
              </div>

              {/* Right 5 Columns: Pune Engineering Lab & Culture Card */}
              {hero.cultureCard && (
                <div className={styles.heroRight}>
                  <div className={styles.cultureSummaryCard}>
                    <div className={styles.summaryHeader}>
                      <span className={styles.summaryTitle}>
                        {hero.cultureCard.title}
                      </span>
                    </div>

                    <div className={styles.summaryRows}>
                      {hero.cultureCard.rows.map((row) => (
                        <div key={row.title} className={styles.summaryRow}>
                          <AnimatedSticker
                            variant={row.stickerVariant as StickerVariant}
                            size={40}
                          />
                          <div className={styles.summaryRowContent}>
                            <div className={styles.summaryRowTitle}>{row.title}</div>
                            <div className={styles.summaryRowMeta}>{row.meta}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 2. An Environment Built for Real Technical Craft (#culture) */}
        <section id="culture" className={styles.section}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionOverline}>
                {whyWorkWithUs.eyebrow}
              </span>
              <h2 className={styles.sectionTitle}>{whyWorkWithUs.title}</h2>
              <p className={styles.sectionSubtitle}>{whyWorkWithUs.subtitle}</p>
            </div>

            <div className={styles.pillarsGrid}>
              {whyWorkWithUs.pillars.map((pillar) => (
                <article key={pillar.id} className={styles.pillarCard}>
                  <div className={styles.pillarTopRow}>
                    <span className={styles.pillarNumber}>{pillar.id}</span>
                    <AnimatedSticker
                      variant={(pillar.stickerVariant as StickerVariant) || 'domains'}
                      size={40}
                    />
                  </div>
                  <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                  <p className={styles.pillarDesc}>{pillar.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. How We Work & What We Look For (2-Column Architectural Cards) */}
        {(howWeWork || whatWeLookFor) && (
          <section className={styles.altSection}>
            <div className={styles.container}>
              <div className={styles.cultureSplitGrid}>
                {howWeWork && (
                  <div className={styles.archCard}>
                    <div className={styles.archHeaderRow}>
                      <div>
                        <span className={styles.sectionOverline}>
                          {howWeWork.eyebrow}
                        </span>
                        <h2 className={styles.archCardTitle}>
                          {howWeWork.title}
                        </h2>
                      </div>
                      <AnimatedSticker
                        variant={(howWeWork.stickerVariant as StickerVariant) || 'checklist'}
                        size={44}
                      />
                    </div>

                    <p className={styles.archSubtitle}>{howWeWork.subtitle}</p>

                    <ul className={styles.checkPointsList}>
                      {howWeWork.values.map((val) => (
                        <li key={val.title} className={styles.checkPointRow}>
                          <span className={styles.cyanCheck} aria-hidden="true">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          </span>
                          <div>
                            <h3 className={styles.pointTitle}>{val.title}</h3>
                            <p className={styles.pointDesc}>{val.description}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {whatWeLookFor && (
                  <div className={styles.archCard}>
                    <div className={styles.archHeaderRow}>
                      <div>
                        <span className={styles.sectionOverline}>
                          {whatWeLookFor.eyebrow}
                        </span>
                        <h2 className={styles.archCardTitle}>
                          {whatWeLookFor.title}
                        </h2>
                      </div>
                      <AnimatedSticker
                        variant={(whatWeLookFor.stickerVariant as StickerVariant) || 'careers'}
                        size={44}
                      />
                    </div>

                    <p className={styles.archSubtitle}>
                      Technical rigour, curiosity about real systems, and ownership of end results:
                    </p>

                    <ul className={styles.checkPointsList}>
                      {whatWeLookFor.points.map((pt) => (
                        <li key={pt} className={styles.checkPointRow}>
                          <span className={styles.cyanCheck} aria-hidden="true">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          </span>
                          <span className={styles.pointText}>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* 4. How We Hire (Connected 4-Stage Horizontal Timeline) */}
        {howWeHire && (
          <section className={styles.section}>
            <div className={styles.container}>
              <div className={styles.sectionHeader}>
                <span className={styles.sectionOverline}>{howWeHire.eyebrow}</span>
                <h2 className={styles.sectionTitle}>{howWeHire.title}</h2>
                <p className={styles.sectionSubtitle}>
                  {howWeHire.subtitle ||
                    'A straightforward, transparent technical interview process designed to respect your time.'}
                </p>
              </div>

              <div className={styles.hireTimelineGrid}>
                {howWeHire.steps.map((st) => (
                  <div key={st.stepNumber} className={styles.hireStageItem}>
                    <div className={styles.hireNodeWrap}>
                      <AnimatedSticker
                        variant={(st.stickerVariant as StickerVariant) || 'review'}
                        size={56}
                        className={styles.hireSticker}
                      />
                    </div>

                    <div className={styles.hireStageCard}>
                      <span className={styles.stageBadge}>
                        Stage {st.stepNumber}
                      </span>
                      <h3 className={styles.stageTitle}>{st.title}</h3>
                      <p className={styles.stageDesc}>{st.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 5. General Engineering Talent Pool (#talent-pool — Interactive 8-Track Grid) */}
        <section id="talent-pool" className={styles.altSection}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionOverline}>
                {talentPool.eyebrow || 'OPEN ENGINEERING TRACKS'}
              </span>
              <h2 className={styles.sectionTitle}>{talentPool.title}</h2>
              <p className={styles.sectionSubtitle}>{talentPool.subtitle}</p>
            </div>

            {talentPool.tracks && (
              <div className={styles.tracksGrid}>
                {talentPool.tracks.map((track) => {
                  const isSelected = formData.areaOfExpertise === track.title;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => handleSelectTrack(track.title)}
                      className={`${styles.trackCard} ${
                        isSelected ? styles.trackCardSelected : ''
                      }`}
                    >
                      <AnimatedSticker
                        variant={track.stickerVariant as StickerVariant}
                        size={44}
                      />
                      <div className={styles.trackContent}>
                        <div className={styles.trackTitleRow}>
                          <span className={styles.trackTitle}>{track.title}</span>
                          <span className={styles.trackArrow} aria-hidden="true">
                            Apply →
                          </span>
                        </div>
                        <p className={styles.trackSummary}>{track.summary}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* 6. Split Application Section (#apply-form — Balanced 2-Column Layout) */}
        <section id="apply-form" className={styles.section}>
          <div className={styles.container}>
            <div className={styles.applySplitGrid}>
              {/* Left 5 Columns: Application Tips & What to Expect Card */}
              <div className={styles.tipsCol}>
                {applicationTips && (
                  <div className={styles.tipsCard}>
                    <div className={styles.tipsHeaderRow}>
                      <div>
                        <span className={styles.sectionOverline}>
                          {applicationTips.eyebrow}
                        </span>
                        <h2 className={styles.tipsCardTitle}>
                          {applicationTips.title}
                        </h2>
                      </div>
                      <AnimatedSticker
                        variant={applicationTips.stickerVariant as StickerVariant}
                        size={48}
                      />
                    </div>

                    <ul className={styles.checkPointsList}>
                      {applicationTips.tips.map((tip) => (
                        <li key={tip} className={styles.checkPointRow}>
                          <span className={styles.cyanCheck} aria-hidden="true">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          </span>
                          <span className={styles.pointText}>{tip}</span>
                        </li>
                      ))}
                    </ul>

                    <div className={styles.directEmailBox}>
                      <span className={styles.directEmailLabel}>
                        DIRECT CAREERS DESK
                      </span>
                      <p className={styles.directEmailText}>
                        {applicationTips.directNote}
                      </p>
                      <div className={styles.directEmailLinks}>
                        <a
                          href={`mailto:${secondaryEmail}`}
                          className={styles.directEmailLink}
                        >
                          {secondaryEmail}
                        </a>
                        <span className={styles.emailSep}>/</span>
                        <a
                          href={`mailto:${careersEmail}`}
                          className={styles.directEmailLink}
                        >
                          {careersEmail}
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Right 7 Columns: Submit Your Engineering Profile Form */}
              <div className={styles.formCol}>
                <div className={styles.formCard}>
                  <div className={styles.formHeader}>
                    <span className={styles.sectionOverline}>APPLY NOW</span>
                    <h2 className={styles.formTitle}>{form.title}</h2>
                    <p className={styles.formSubtitle}>{form.subtitle}</p>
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
                      encType="multipart/form-data"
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

                        {/* Email Address */}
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

                        {/* Phone Number */}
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

                        {/* Primary Area of Interest */}
                        <div className={styles.formGroup}>
                          <label htmlFor="areaOfExpertise" className={styles.label}>
                            Primary Area of Interest<span className={styles.required}>*</span>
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

                        {/* Experience Level */}
                        <div className={styles.formGroup}>
                          <label htmlFor="experienceYears" className={styles.label}>
                            Experience Level
                          </label>
                          <input
                            type="text"
                            id="experienceYears"
                            name="experienceYears"
                            className={styles.input}
                            value={formData.experienceYears}
                            onChange={handleChange}
                            placeholder="e.g. 2–5 years or Fresher"
                          />
                        </div>

                        {/* LinkedIn / GitHub / Portfolio URL */}
                        <div className={styles.formGroup}>
                          <label htmlFor="portfolioUrl" className={styles.label}>
                            LinkedIn / GitHub / Portfolio URL
                          </label>
                          <input
                            type="url"
                            id="portfolioUrl"
                            name="portfolioUrl"
                            className={styles.input}
                            value={formData.portfolioUrl}
                            onChange={handleChange}
                            placeholder="https://github.com/username"
                          />
                        </div>

                        {/* Upload CV / Resume (PDF or Word) */}
                        <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                          <label htmlFor="resume" className={styles.label}>
                            Upload CV / Resume (PDF or Word)
                          </label>
                          <label
                            htmlFor="resume"
                            className={`${styles.fileDropZone} ${
                              isDraggingFile ? styles.fileDropZoneActive : ''
                            }`}
                            onDragOver={handleFileDragOver}
                            onDragLeave={handleFileDragLeave}
                            onDrop={handleFileDrop}
                          >
                            <input
                              ref={fileInputRef}
                              type="file"
                              id="resume"
                              name="resume"
                              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                              className={styles.fileHiddenInput}
                              onChange={handleResumeInputChange}
                            />
                            <div className={styles.fileUploadContent}>
                              <span className={styles.fileUploadIcon} aria-hidden="true">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                  <polyline points="14 2 14 8 20 8" />
                                  <path d="M12 18v-6" />
                                  <path d="m9 15 3-3 3 3" />
                                </svg>
                              </span>
                              <div className={styles.fileUploadTextWrap}>
                                <span className={styles.fileUploadTitle}>
                                  {resumeFile
                                    ? resumeFile.name
                                    : 'Click to upload or drag & drop your CV / Resume'}
                                </span>
                                <span className={styles.fileUploadHint}>
                                  {resumeFile
                                    ? `${formatFileSize(resumeFile.size)} · Ready to submit`
                                    : 'Accepted formats: PDF, DOC, DOCX (Max 10 MB)'}
                                </span>
                              </div>
                            </div>
                            {resumeFile ? (
                              <button
                                type="button"
                                className={styles.fileRemoveBtn}
                                onClick={handleClearResume}
                              >
                                Remove
                              </button>
                            ) : (
                              <span className={styles.fileBrowseBadge}>Choose File</span>
                            )}
                          </label>
                        </div>

                        {/* CV / Resume Drive Link or Note (Optional) */}
                        <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                          <label htmlFor="resumeNote" className={styles.label}>
                            CV / Resume Drive Link or Note (Optional)
                          </label>
                          <input
                            type="text"
                            id="resumeNote"
                            name="resumeNote"
                            className={styles.input}
                            value={formData.resumeNote || ''}
                            onChange={handleChange}
                            placeholder="Optional: Google Drive / Dropbox link or note if emailing careers@saphelon.com"
                          />
                        </div>

                        {/* Brief Note & Project Highlights */}
                        <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                          <label htmlFor="briefNote" className={styles.label}>
                            Brief Note & Project Highlights<span className={styles.required}>*</span>
                          </label>
                          <textarea
                            id="briefNote"
                            name="briefNote"
                            rows={4}
                            required
                            className={styles.textarea}
                            value={formData.briefNote}
                            onChange={handleChange}
                            placeholder="Describe your PLC/SCADA platforms, electrical panels, IIoT gateways, web stacks, or CSV validation projects..."
                          />
                        </div>

                        {/* Consent Checkbox */}
                        <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                          <label className={styles.checkboxGroup}>
                            <input
                              type="checkbox"
                              id="careers-consent"
                              name="consent"
                              required
                              checked={formData.consent}
                              onChange={handleChange}
                              className={styles.checkbox}
                            />
                            <span className={styles.checkboxText}>
                              I agree to SAPHELON using my details to evaluate my application. See our{' '}
                              <Link to={ROUTES.privacyPolicy} className={styles.checkboxLink}>
                                Privacy Policy
                              </Link>
                              .<span className={styles.required}>*</span>
                            </span>
                          </label>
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
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
