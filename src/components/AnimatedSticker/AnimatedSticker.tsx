/**
 * AnimatedSticker component.
 * Self-contained multi-layered SVG vector illustrations with CSS keyframe animations
 * tailored to Saphelon's engineering palette (#1D63ED, #06B6D4, #10B981, #F8FAFC).
 * Never fetches external files by default, guaranteeing immediate rendering with zero
 * blank states. Optionally supports raw Lottie JSON via `animationData` if passed.
 */

import React from 'react';
import styles from './AnimatedSticker.module.css';
import { cn } from '../../utils';

export type StickerVariant =
  | 'consultation'
  | 'office'
  | 'review'
  | 'call'
  | 'propose'
  | 'checklist'
  | 'email'
  | 'careers'
  | 'amc'
  | 'location'
  | 'domains'
  | 'compliance'
  | 'engineering-lab'
  | 'mission'
  | 'vision'
  | 'domain-control'
  | 'domain-connect'
  | 'domain-build'
  | 'domain-assure'
  | 'value-integrity'
  | 'value-innovation'
  | 'value-accountability'
  | 'value-improvement'
  | 'automation'
  | 'iiot'
  | 'ai'
  | 'software'
  | 'panel'
  | 'plant'
  | 'modernisation'
  | 'pharma-csv';

export interface AnimatedStickerProps {
  /** Built-in animated vector illustration variant */
  variant?: StickerVariant;
  /** Circular badge diameter in pixels */
  size?: number;
  /** Accessible label; leave empty when decorative */
  alt?: string;
  /** Hero presentation style with stronger radial depth & border */
  isHero?: boolean;
  /** Optional inline Lottie JSON data reserved for future custom payloads */
  animationData?: Record<string, unknown> | null;
  /** Additional CSS class names */
  className?: string;
}

const renderIllustration = (variant: StickerVariant): React.ReactNode => {
  switch (variant) {
    case 'consultation':
      return (
        <svg viewBox="0 0 120 120" className={styles.stickerSvg} fill="none" aria-hidden="true">
          {/* Outer Rotating Engineering Telemetry Ring */}
          <circle
            cx="60"
            cy="60"
            r="50"
            stroke="#06B6D4"
            strokeOpacity="0.35"
            strokeWidth="1.75"
            strokeDasharray="6 6"
            className={styles.spinSlow}
          />
          <circle
            cx="60"
            cy="60"
            r="39"
            stroke="#1D63ED"
            strokeOpacity="0.55"
            strokeWidth="1.5"
            strokeDasharray="24 14"
            className={styles.spinReverse}
          />

          {/* Orbiting Signal Nodes */}
          <circle cx="60" cy="10" r="4" fill="#06B6D4" className={styles.pulseNode} />
          <circle cx="103" cy="84" r="3.5" fill="#10B981" className={styles.pulseDelay} />
          <circle cx="17" cy="84" r="3.5" fill="#1D63ED" className={styles.pulseNode} />

          {/* Central Engineering Terminal / Blueprint Card */}
          <g className={styles.floatSoft}>
            <rect
              x="31"
              y="34"
              width="58"
              height="48"
              rx="8"
              fill="#0F172A"
              stroke="#06B6D4"
              strokeWidth="2"
            />
            {/* Top Bar Dots */}
            <circle cx="40" cy="42" r="2.2" fill="#10B981" />
            <circle cx="47" cy="42" r="2.2" fill="#06B6D4" />
            <circle cx="54" cy="42" r="2.2" fill="#1D63ED" />
            <line x1="32" y1="48" x2="88" y2="48" stroke="#1E293B" strokeWidth="1.5" />

            {/* Live Signal Waveform */}
            <path
              d="M38 64 H45 L49 54 L54 73 L59 58 L64 64 H82"
              stroke="#06B6D4"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={styles.signalTrace}
            />

            {/* Status Metrics Bars */}
            <rect x="38" y="72" width="18" height="3.5" rx="1.75" fill="#1D63ED" />
            <rect x="60" y="72" width="14" height="3.5" rx="1.75" fill="#10B981" />
          </g>

          {/* Verified Engineering Badge */}
          <circle cx="85" cy="36" r="10" fill="#131C31" stroke="#10B981" strokeWidth="2" />
          <path
            d="M80.5 36.2 L83.8 39.4 L89.5 33"
            stroke="#10B981"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'office':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          {/* Base Pulse Rings */}
          <ellipse
            cx="40"
            cy="58"
            rx="22"
            ry="7"
            stroke="#06B6D4"
            strokeOpacity="0.45"
            strokeWidth="1.8"
            className={styles.pulseWave}
          />
          <ellipse
            cx="40"
            cy="58"
            rx="13"
            ry="4"
            stroke="#10B981"
            strokeWidth="1.8"
          />
          {/* Floating Location Pin */}
          <g className={styles.floatSoft}>
            <path
              d="M40 16C30.6 16 23 23.6 23 33C23 44.4 40 58 40 58C40 58 57 44.4 57 33C57 23.6 49.4 16 40 16Z"
              fill="#1D63ED"
              fillOpacity="0.32"
              stroke="#06B6D4"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <circle cx="40" cy="32" r="6.5" fill="#131C31" stroke="#F8FAFC" strokeWidth="2.2" />
            <circle cx="40" cy="32" r="2.5" fill="#10B981" className={styles.pulseNode} />
          </g>
        </svg>
      );

    case 'review':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          <rect
            x="20"
            y="14"
            width="40"
            height="52"
            rx="6"
            fill="#1D63ED"
            fillOpacity="0.24"
            stroke="#06B6D4"
            strokeWidth="2.2"
          />
          {/* Spec Lines */}
          <line x1="28" y1="27" x2="52" y2="27" stroke="#F8FAFC" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="28" y1="36" x2="49" y2="36" stroke="#94A3B8" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="28" y1="45" x2="43" y2="45" stroke="#94A3B8" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="28" y1="54" x2="38" y2="54" stroke="#10B981" strokeWidth="2.4" strokeLinecap="round" />
          {/* Animated Scan Line */}
          <line
            x1="16"
            y1="40"
            x2="64"
            y2="40"
            stroke="#06B6D4"
            strokeWidth="2.4"
            strokeLinecap="round"
            className={styles.scanBeam}
          />
          <circle cx="53" cy="54" r="5" fill="#10B981" className={styles.pulseNode} />
        </svg>
      );

    case 'call':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          {/* Concentric Acoustic Waves */}
          <path
            d="M46 20C54 22 58 26 60 34"
            stroke="#06B6D4"
            strokeWidth="2.4"
            strokeLinecap="round"
            className={styles.pulseWave}
          />
          <path
            d="M45 27C50 28.5 52.5 31 54 36"
            stroke="#10B981"
            strokeWidth="2.4"
            strokeLinecap="round"
            className={styles.pulseWaveDelay}
          />
          {/* Phone Handset */}
          <g className={styles.floatSoft}>
            <path
              d="M25 24C25 22.3 26.3 21 28 21H33.5C34.9 21 36.1 21.9 36.4 23.3L38 29.8C38.3 31 37.8 32.3 36.8 33.1L33.2 35.8C35.2 40.3 38.7 43.8 43.2 45.8L45.9 42.2C46.7 41.2 48 40.7 49.2 41L55.7 42.6C57.1 42.9 58 44.1 58 45.5V51C58 52.7 56.7 54 55 54C38.4 54 25 40.6 25 24Z"
              fill="#1D63ED"
              fillOpacity="0.32"
              stroke="#F8FAFC"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      );

    case 'propose':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          <circle
            cx="40"
            cy="40"
            r="28"
            stroke="#1D63ED"
            strokeOpacity="0.55"
            strokeWidth="2"
            strokeDasharray="10 6"
            className={styles.spinSlow}
          />
          <rect
            x="20"
            y="20"
            width="40"
            height="40"
            rx="10"
            fill="#1D63ED"
            fillOpacity="0.26"
            stroke="#06B6D4"
            strokeWidth="2.2"
          />
          <path
            d="M30 41L37 48L51 32"
            stroke="#10B981"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={styles.drawPulse}
          />
        </svg>
      );

    case 'checklist':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          <rect
            x="19"
            y="16"
            width="42"
            height="50"
            rx="6"
            fill="#1D63ED"
            fillOpacity="0.24"
            stroke="#06B6D4"
            strokeWidth="2.2"
          />
          <rect x="31" y="12" width="18" height="7" rx="3.5" fill="#06B6D4" />
          {/* Item 1 */}
          <path d="M27 30L30 33L35 27.5" stroke="#10B981" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="39" y1="30.5" x2="53" y2="30.5" stroke="#F8FAFC" strokeWidth="2.3" strokeLinecap="round" />
          {/* Item 2 */}
          <path d="M27 42L30 45L35 39.5" stroke="#06B6D4" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" className={styles.pulseNode} />
          <line x1="39" y1="42.5" x2="53" y2="42.5" stroke="#F8FAFC" strokeWidth="2.3" strokeLinecap="round" />
          {/* Item 3 */}
          <path d="M27 54L30 57L35 51.5" stroke="#10B981" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" className={styles.pulseDelay} />
          <line x1="39" y1="54.5" x2="50" y2="54.5" stroke="#94A3B8" strokeWidth="2.3" strokeLinecap="round" />
        </svg>
      );

    case 'email':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          <g className={styles.floatSoft}>
            <rect
              x="14"
              y="24"
              width="52"
              height="34"
              rx="6"
              fill="#1D63ED"
              fillOpacity="0.28"
              stroke="#06B6D4"
              strokeWidth="2.2"
            />
            <path
              d="M17 27L40 44L63 27"
              stroke="#F8FAFC"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <circle cx="62" cy="23" r="6" fill="#10B981" stroke="#131C31" strokeWidth="2" className={styles.pulseNode} />
        </svg>
      );

    case 'careers':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          <circle
            cx="40"
            cy="40"
            r="28"
            stroke="#1D63ED"
            strokeOpacity="0.55"
            strokeWidth="2"
            strokeDasharray="16 8"
            className={styles.spinSlow}
          />
          {/* Central Engineer Node */}
          <circle cx="40" cy="31" r="6.5" fill="#06B6D4" />
          <path
            d="M27 52C28.8 45.2 33.8 42 40 42C46.2 42 51.2 45.2 53 52"
            stroke="#F8FAFC"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {/* Peer Engineering Nodes */}
          <circle cx="20" cy="35" r="4" fill="#1D63ED" className={styles.pulseNode} />
          <circle cx="60" cy="35" r="4" fill="#10B981" className={styles.pulseDelay} />
        </svg>
      );

    case 'amc':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          <circle
            cx="40"
            cy="40"
            r="29"
            stroke="#06B6D4"
            strokeOpacity="0.4"
            strokeWidth="1.8"
            strokeDasharray="8 6"
            className={styles.spinSlow}
          />
          {/* SLA Shield */}
          <path
            d="M40 17L58 24.5V39.5C58 50.8 50.2 58.6 40 63C29.8 58.6 22 50.8 22 39.5V24.5L40 17Z"
            fill="#1D63ED"
            fillOpacity="0.28"
            stroke="#F8FAFC"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Live Health Pulse */}
          <path
            d="M28 40H33.5L37 32.5L41 47.5L44.5 40H52"
            stroke="#10B981"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={styles.signalTrace}
          />
        </svg>
      );

    case 'location':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="24" stroke="#1D63ED" strokeOpacity="0.45" strokeWidth="1.8" />
          <ellipse cx="40" cy="40" rx="11" ry="24" stroke="#06B6D4" strokeOpacity="0.7" strokeWidth="1.7" />
          <line x1="16" y1="40" x2="64" y2="40" stroke="#06B6D4" strokeOpacity="0.55" strokeWidth="1.6" />
          <circle cx="48" cy="34" r="4.5" fill="#10B981" className={styles.pulseNode} />
          <circle cx="40" cy="40" r="30" stroke="#06B6D4" strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="6 6" className={styles.spinSlow} />
        </svg>
      );

    case 'domains':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          <rect x="17" y="17" width="19" height="19" rx="4" fill="#1D63ED" fillOpacity="0.4" stroke="#06B6D4" strokeWidth="2" />
          <rect x="44" y="17" width="19" height="19" rx="4" fill="#06B6D4" fillOpacity="0.24" stroke="#F8FAFC" strokeWidth="2" />
          <rect x="17" y="44" width="19" height="19" rx="4" fill="#06B6D4" fillOpacity="0.24" stroke="#F8FAFC" strokeWidth="2" />
          <rect x="44" y="44" width="19" height="19" rx="4" fill="#10B981" fillOpacity="0.3" stroke="#10B981" strokeWidth="2" className={styles.pulseNode} />
          <line x1="36" y1="26.5" x2="44" y2="26.5" stroke="#06B6D4" strokeWidth="2" />
          <line x1="26.5" y1="36" x2="26.5" y2="44" stroke="#06B6D4" strokeWidth="2" />
          <line x1="53.5" y1="36" x2="53.5" y2="44" stroke="#10B981" strokeWidth="2" />
        </svg>
      );

    case 'compliance':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          <path
            d="M40 15L58 22V39C58 51 50 59.5 40 64C30 59.5 22 51 22 39V22L40 15Z"
            fill="#1D63ED"
            fillOpacity="0.28"
            stroke="#06B6D4"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M31 40L37 46L50 32"
            stroke="#10B981"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={styles.drawPulse}
          />
        </svg>
      );

    case 'engineering-lab':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          <rect x="20" y="20" width="40" height="40" rx="8" fill="#1D63ED" fillOpacity="0.28" stroke="#06B6D4" strokeWidth="2.2" />
          <rect x="30" y="30" width="20" height="20" rx="4" fill="#0F172A" stroke="#10B981" strokeWidth="2" />
          <circle cx="40" cy="40" r="4" fill="#06B6D4" className={styles.pulseNode} />
          <line x1="29" y1="14" x2="29" y2="20" stroke="#F8FAFC" strokeWidth="2" strokeLinecap="round" />
          <line x1="40" y1="14" x2="40" y2="20" stroke="#F8FAFC" strokeWidth="2" strokeLinecap="round" />
          <line x1="51" y1="14" x2="51" y2="20" stroke="#F8FAFC" strokeWidth="2" strokeLinecap="round" />
          <line x1="29" y1="60" x2="29" y2="66" stroke="#F8FAFC" strokeWidth="2" strokeLinecap="round" />
          <line x1="40" y1="60" x2="40" y2="66" stroke="#F8FAFC" strokeWidth="2" strokeLinecap="round" />
          <line x1="51" y1="60" x2="51" y2="66" stroke="#F8FAFC" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'mission':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="24" stroke="#1D63ED" strokeOpacity="0.6" strokeWidth="2" />
          <circle cx="40" cy="40" r="15" stroke="#06B6D4" strokeWidth="2" strokeDasharray="6 4" className={styles.spinSlow} />
          <circle cx="40" cy="40" r="5" fill="#10B981" className={styles.pulseNode} />
          <path d="M40 12V20M40 60V68M12 40H20M60 40H68" stroke="#F8FAFC" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'vision':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          <path
            d="M15 40C21.5 28 30 22 40 22C50 22 58.5 28 65 40C58.5 52 50 58 40 58C30 58 21.5 52 15 40Z"
            fill="#1D63ED"
            fillOpacity="0.25"
            stroke="#06B6D4"
            strokeWidth="2.2"
          />
          <circle cx="40" cy="40" r="9" stroke="#F8FAFC" strokeWidth="2.2" />
          <circle cx="40" cy="40" r="4" fill="#10B981" className={styles.pulseNode} />
        </svg>
      );

    case 'domain-control':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          <circle cx="34" cy="44" r="14" stroke="#06B6D4" strokeWidth="2.2" strokeDasharray="5 4" className={styles.spinSlow} />
          <circle cx="34" cy="44" r="5" fill="#1D63ED" stroke="#F8FAFC" strokeWidth="1.8" />
          <circle cx="52" cy="27" r="9" stroke="#10B981" strokeWidth="2" strokeDasharray="4 3" className={styles.spinReverse} />
          <circle cx="52" cy="27" r="3" fill="#10B981" />
        </svg>
      );

    case 'domain-connect':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          <line x1="22" y1="50" x2="36" y2="34" stroke="#06B6D4" strokeWidth="2" />
          <line x1="36" y1="34" x2="54" y2="44" stroke="#1D63ED" strokeWidth="2" />
          <line x1="36" y1="34" x2="52" y2="20" stroke="#10B981" strokeWidth="2" />
          <circle cx="22" cy="50" r="5" fill="#06B6D4" className={styles.pulseNode} />
          <circle cx="36" cy="34" r="6.5" fill="#1D63ED" stroke="#F8FAFC" strokeWidth="2" />
          <circle cx="54" cy="44" r="5" fill="#06B6D4" className={styles.pulseDelay} />
          <circle cx="52" cy="20" r="5" fill="#10B981" className={styles.pulseNode} />
        </svg>
      );

    case 'domain-build':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          <rect x="16" y="20" width="48" height="40" rx="6" fill="#1D63ED" fillOpacity="0.25" stroke="#06B6D4" strokeWidth="2.2" />
          <line x1="17" y1="30" x2="63" y2="30" stroke="#06B6D4" strokeOpacity="0.5" strokeWidth="1.6" />
          <path d="M31 39L24 45L31 51" stroke="#F8FAFC" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M49 39L56 45L49 51" stroke="#F8FAFC" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="43" y1="37" x2="37" y2="53" stroke="#10B981" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'domain-assure':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          <path
            d="M40 16L58 23V40C58 51.5 50 59.5 40 64C30 59.5 22 51.5 22 40V23L40 16Z"
            fill="#1D63ED"
            fillOpacity="0.26"
            stroke="#F8FAFC"
            strokeWidth="2.2"
          />
          <path d="M30 40L37 47L51 32" stroke="#10B981" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" className={styles.drawPulse} />
        </svg>
      );

    case 'value-integrity':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          <path d="M40 17L58 32L40 63L22 32L40 17Z" fill="#1D63ED" fillOpacity="0.28" stroke="#06B6D4" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M22 32H58M40 17V63" stroke="#F8FAFC" strokeOpacity="0.7" strokeWidth="1.6" />
        </svg>
      );

    case 'value-innovation':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          <circle cx="40" cy="35" r="14" fill="#1D63ED" fillOpacity="0.28" stroke="#06B6D4" strokeWidth="2.2" />
          <path d="M34 54H46M36 60H44" stroke="#F8FAFC" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M40 27L36 36H42L39 44" stroke="#10B981" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={styles.pulseNode} />
        </svg>
      );

    case 'value-accountability':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="22" fill="#1D63ED" fillOpacity="0.24" stroke="#06B6D4" strokeWidth="2.2" />
          <path d="M30 41L37 48L51 33" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={styles.drawPulse} />
        </svg>
      );

    case 'value-improvement':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          <g className={styles.spinSlow}>
            <path d="M56 32A18 18 0 0 0 24 30" stroke="#06B6D4" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M24 48A18 18 0 0 0 56 50" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          <path d="M33 44L40 35L47 44" stroke="#F8FAFC" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'automation':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          <circle cx="33" cy="44" r="14" stroke="#06B6D4" strokeWidth="2.2" strokeDasharray="5 4" className={styles.spinSlow} />
          <circle cx="33" cy="44" r="5" fill="#1D63ED" stroke="#F8FAFC" strokeWidth="2" />
          <circle cx="53" cy="27" r="9.5" stroke="#10B981" strokeWidth="2" strokeDasharray="4 3" className={styles.spinReverse} />
          <circle cx="53" cy="27" r="3" fill="#10B981" className={styles.pulseNode} />
          <path d="M18 62H62" stroke="#1D63ED" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'iiot':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          <path d="M25 28A22 22 0 0 1 55 28" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" className={styles.pulseWave} />
          <path d="M31 35A13 13 0 0 1 49 35" stroke="#10B981" strokeWidth="2" strokeLinecap="round" className={styles.pulseWaveDelay} />
          <rect x="24" y="42" width="32" height="18" rx="4" fill="#1D63ED" fillOpacity="0.3" stroke="#F8FAFC" strokeWidth="2" />
          <circle cx="33" cy="51" r="2.5" fill="#10B981" className={styles.pulseNode} />
          <circle cx="41" cy="51" r="2.5" fill="#06B6D4" />
          <line x1="47" y1="51" x2="51" y2="51" stroke="#F8FAFC" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'ai':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="26" stroke="#1D63ED" strokeOpacity="0.45" strokeWidth="1.8" strokeDasharray="6 6" className={styles.spinSlow} />
          <line x1="25" y1="30" x2="40" y2="40" stroke="#06B6D4" strokeWidth="2" />
          <line x1="55" y1="30" x2="40" y2="40" stroke="#10B981" strokeWidth="2" />
          <line x1="27" y1="52" x2="40" y2="40" stroke="#1D63ED" strokeWidth="2" />
          <line x1="53" y1="52" x2="40" y2="40" stroke="#06B6D4" strokeWidth="2" />
          <circle cx="40" cy="40" r="7" fill="#1D63ED" stroke="#F8FAFC" strokeWidth="2" />
          <circle cx="25" cy="30" r="4.5" fill="#06B6D4" className={styles.pulseNode} />
          <circle cx="55" cy="30" r="4.5" fill="#10B981" className={styles.pulseDelay} />
          <circle cx="27" cy="52" r="4.5" fill="#06B6D4" className={styles.pulseDelay} />
          <circle cx="53" cy="52" r="4.5" fill="#F8FAFC" className={styles.pulseNode} />
        </svg>
      );

    case 'software':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          <rect x="15" y="19" width="50" height="42" rx="6" fill="#1D63ED" fillOpacity="0.24" stroke="#06B6D4" strokeWidth="2.2" />
          <line x1="16" y1="29" x2="64" y2="29" stroke="#06B6D4" strokeOpacity="0.5" strokeWidth="1.6" />
          <circle cx="23" cy="24" r="1.8" fill="#10B981" />
          <circle cx="29" cy="24" r="1.8" fill="#06B6D4" />
          <path d="M31 38L24 44L31 50" stroke="#F8FAFC" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M49 38L56 44L49 50" stroke="#F8FAFC" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="43" y1="36" x2="37" y2="52" stroke="#10B981" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'panel':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          <rect x="20" y="16" width="40" height="48" rx="5" fill="#1D63ED" fillOpacity="0.24" stroke="#06B6D4" strokeWidth="2.2" />
          <rect x="27" y="23" width="11" height="10" rx="2" fill="#0F172A" stroke="#10B981" strokeWidth="1.8" />
          <rect x="42" y="23" width="11" height="10" rx="2" fill="#0F172A" stroke="#F8FAFC" strokeWidth="1.8" />
          <line x1="27" y1="42" x2="53" y2="42" stroke="#06B6D4" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="27" y1="49" x2="45" y2="49" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          <circle cx="51" cy="54" r="3" fill="#10B981" className={styles.pulseNode} />
        </svg>
      );

    case 'plant':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          <rect x="16" y="42" width="48" height="20" rx="4" fill="#1D63ED" fillOpacity="0.24" stroke="#06B6D4" strokeWidth="2.2" />
          <path d="M22 42V26L34 33V23L46 30V18H56V42" stroke="#F8FAFC" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="28" cy="52" r="3" fill="#10B981" className={styles.pulseNode} />
          <circle cx="40" cy="52" r="3" fill="#06B6D4" />
          <circle cx="52" cy="52" r="3" fill="#10B981" className={styles.pulseDelay} />
        </svg>
      );

    case 'modernisation':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          <rect x="16" y="26" width="22" height="28" rx="4" stroke="#94A3B8" strokeWidth="2" strokeDasharray="3 3" />
          <rect x="42" y="22" width="24" height="36" rx="5" fill="#1D63ED" fillOpacity="0.3" stroke="#06B6D4" strokeWidth="2.2" />
          <path d="M31 40H49M45 35L50 40L45 45" stroke="#10B981" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={styles.floatSoft} />
        </svg>
      );

    case 'pharma-csv':
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          <path
            d="M40 15L58 22.5V39.5C58 51 50 59.5 40 64C30 59.5 22 51 22 39.5V22.5L40 15Z"
            fill="#1D63ED"
            fillOpacity="0.28"
            stroke="#06B6D4"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M29 39.5L36 46.5L51 31" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={styles.drawPulse} />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 80 80" className={styles.stickerSvg} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="24" stroke="#06B6D4" strokeWidth="2.2" className={styles.spinSlow} />
          <circle cx="40" cy="40" r="8" fill="#1D63ED" className={styles.pulseNode} />
        </svg>
      );
  }
};

export const AnimatedSticker: React.FC<AnimatedStickerProps> = ({
  variant = 'consultation',
  size = 56,
  alt = '',
  isHero = false,
  className,
}) => {
  return (
    <div
      className={cn(styles.stickerCircle, isHero && styles.stickerHero, className)}
      style={{ width: size, height: size }}
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
    >
      {renderIllustration(variant)}
    </div>
  );
};
