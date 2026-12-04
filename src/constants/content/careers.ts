/**
 * Careers Content Constants for SAPHELON.
 * Source: SAPHELON-Content-Master.md and v1.2 Requirements.
 * British/Indian English spelling, Pune engineering hub focus.
 */

import type { CareersContent } from '../../types';

export const CAREERS_CONTENT: CareersContent = {
  hero: {
    eyebrow: 'CAREERS AT SAPHELON',
    title: 'Build Practical Engineering & ',
    titleAccent: 'Digital Solutions.',
    subtitle:
      'Join an engineering-first team solving real-world challenges across plant floor automation, electrical design, connected IIoT architectures, operational software, and practical AI in Pune.',
  },
  whyWorkWithUs: {
    eyebrow: 'WHY WORK WITH US',
    title: 'An Environment Built for Real Technical Craft',
    subtitle:
      'We value technical clarity, sound engineering practice, and practical problem-solving over hype. Here is what defines working at SAPHELON:',
    pillars: [
      {
        id: '01',
        title: 'Real Engineering Problems',
        description:
          'Work on physical equipment, automation skids, plant-floor telemetry, and operational software. We build systems that run real facilities, not speculative slide decks.',
      },
      {
        id: '02',
        title: 'Breadth Under One Roof',
        description:
          'Bridge the gap between plant OT and modern IT. Collaborate daily across PLC/SCADA logic, panel schematics, edge telemetry, cloud software, practical AI, and pharmaceutical CSV.',
      },
      {
        id: '03',
        title: 'Clear Ownership',
        description:
          'Take genuine responsibility for end-to-end deliverables—from requirements discovery and architecture design to site commissioning and validation sign-off—not just isolated tickets.',
      },
      {
        id: '04',
        title: 'Shape an Engineering-Led Company',
        description:
          'Based in Pune, Maharashtra, we are building a high-integrity engineering culture from the ground up, where technical depth, sound craftsmanship, and rigorous standards are respected.',
      },
    ],
  },
  howWeWork: {
    eyebrow: 'OUR CULTURE',
    title: 'How We Work',
    subtitle: 'Core operational values guiding our day-to-day engineering practice:',
    values: [
      {
        title: 'Problem First',
        description: 'We understand operational constraints thoroughly before proposing a technical solution.',
      },
      {
        title: 'Rigorous Documentation',
        description: 'Clear schematics, clean code, traceable test scripts, and honest engineering records.',
      },
      {
        title: 'Disciplined Standards',
        description: 'Adherence to GAMP 5, ISA-88, and engineering best practices across all disciplines.',
      },
      {
        title: 'Collaborative Craft',
        description: 'Open technical discussions, active peer reviews, and mutual engineering support.',
      },
    ],
  },
  whatWeLookFor: {
    eyebrow: 'QUALITIES WE VALUE',
    title: 'What We Look For',
    points: [
      'Solid technical fundamentals in your engineering discipline',
      'Curiosity and eagerness to understand how physical machines and industrial systems operate',
      'Commitment to transparent documentation and objective testing evidence',
      'A practical mindset focused on deliverable outcomes rather than buzzwords',
    ],
  },
  howWeHire: {
    eyebrow: 'OUR PROCESS',
    title: 'How We Hire',
    steps: [
      {
        stepNumber: '01',
        title: 'Profile Review',
        description:
          'Our engineering leads personally review your background, project experience, and technical portfolio.',
      },
      {
        stepNumber: '02',
        title: 'Technical Discussion',
        description:
          'A conversation with our engineers exploring past projects, engineering principles, and technical challenges.',
      },
      {
        stepNumber: '03',
        title: 'Practical Exercise',
        description:
          'A hands-on, realistic exercise aligned with your domain (e.g., schematic review, logic problem, or code sample).',
      },
      {
        stepNumber: '04',
        title: 'Offer & Welcome',
        description:
          'Clear role definition, mutually agreed terms, and structured onboarding to set you up for success.',
      },
    ],
  },
  talentPool: {
    title: 'General Engineering Talent Pool',
    subtitle: 'We are always looking for passionate engineers across our core disciplines:',
    description:
      'Even if you do not see an immediate opening matching your exact tenure, we actively review profiles from engineers committed to technical precision, hands-on automation, software craftsmanship, and regulatory compliance.',
    disciplines: [
      'Industrial Automation (PLC, SCADA, HMI, Control Panels)',
      'Electrical & Control Panel Design (CAD Schematics, GA, BOM)',
      'IIoT & Edge Connectivity (Gateways, Sensors, MQTT, OPC UA)',
      'Full-Stack Web Development (React, TypeScript, Node.js, APIs)',
      'Industrial Data Analytics & Applied AI (Telemetry, Vision, RAG)',
      'Computer System Validation (CSV, GAMP 5, 21 CFR Part 11)',
      'Instrumentation & Field Commissioning (Loop Checks, FAT/SAT)',
      'Technical Testing & Systems Verification (ATP, Deviations, Summary Dossiers)',
    ],
    ctaNote:
      'Submit your credentials below or send your CV directly to info@saphelon.com. Our engineering leads review every submission and connect directly when relevant project opportunities arise.',
  },
  openRoles: [], // Empty by default: triggers the General Engineering Talent Pool view
  careersEmail: 'info@saphelon.com',
  form: {
    title: 'Submit Your Engineering Profile',
    subtitle:
      'Share your background and technical interests. We look forward to learning about your work.',
    expertiseOptions: [
      'Industrial Automation (PLC / SCADA / HMI)',
      'Electrical & Control Panel Design',
      'IIoT & Edge Connectivity (IoT / Gateways / Telemetry)',
      'Software Solutions (Full-Stack / Web Apps / APIs)',
      'Artificial Intelligence (Industrial Data / Anomaly Detection / RAG)',
      'Computer System Validation (CSV / GAMP 5 / QA)',
      'Instrumentation & Commissioning (FAT / SAT)',
      'Other Engineering Discipline',
    ],
    submitButtonText: 'Submit Engineering Profile',
    consentText: 'I agree to SAPHELON using my details to evaluate my application. See our Privacy Policy.',
    successTitle: 'Profile Received',
    successMessage:
      'Thank you for submitting your engineering profile to SAPHELON. Our technical team will review your background and get in touch if there is an aligned opportunity.',
    errorMessage:
      'Something went wrong while submitting your profile. Please try again or email your CV directly to info@saphelon.com.',
  },
};
