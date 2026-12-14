/**
 * ServiceDiagrams component.
 * Delivers theme-aware, precision vector architecture diagrams for each service overview:
 * - Industrial Automation: Multi-tier control loop (Field -> I/O -> PLC -> SCADA)
 * - IIoT & Industry 4.0: Edge-to-Enterprise pipeline (Machines -> Gateway -> OEE -> Dashboards/MES)
 * - Artificial Intelligence: Telemetry & document RAG pipeline (Data -> Vector/ML -> Insights)
 * - Software Solutions: Modern OT/IT web stack (OT -> Secure APIs -> React App -> Reports)
 * - Pharmaceutical & CSV: GAMP 5 V-Model lifecycle (URS/FS -> Build -> IQ/OQ/PQ -> Handover)
 */

import React from 'react';

export interface ServiceDiagramProps {
  type?: string;
  className?: string;
}

export const ServiceDiagram: React.FC<ServiceDiagramProps> = ({ type = 'automation', className }) => {
  const commonProps = {
    viewBox: '0 0 540 320',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    className,
    'aria-hidden': true,
    style: { width: '100%', height: 'auto', display: 'block' },
  };

  switch (type) {
    case 'automation':
      return (
        <svg {...commonProps}>
          <defs>
            <linearGradient id="auto-bus-grad" x1="60" y1="160" x2="480" y2="160" gradientUnits="userSpaceOnUse">
              <stop stopColor="var(--brand-saphelon-blue)" />
              <stop offset="0.5" stopColor="var(--color-text-highlight)" />
              <stop offset="1" stopColor="var(--brand-innovation-violet)" />
            </linearGradient>
          </defs>

          {/* Background Grid Accent */}
          <rect x="10" y="10" width="520" height="300" rx="12" fill="var(--color-section-alt-bg)" stroke="var(--color-card-border)" strokeWidth="1" />
          <path d="M 10 70 L 530 70 M 10 250 L 530 250" stroke="var(--color-card-border)" strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />

          {/* Data Bus Highway */}
          <line x1="60" y1="160" x2="480" y2="160" stroke="url(#auto-bus-grad)" strokeWidth="3" strokeDasharray="8 6" />

          {/* Node 1: Field Devices */}
          <g transform="translate(30, 110)">
            <rect x="0" y="0" width="100" height="100" rx="8" fill="var(--color-card-bg)" stroke="var(--color-card-border)" strokeWidth="1.8" />
            <circle cx="50" cy="36" r="14" stroke="var(--color-text-highlight)" strokeWidth="2" fill="var(--color-section-alt-bg)" />
            <path d="M 44 36 L 56 36 M 50 30 L 50 42" stroke="var(--color-text-highlight)" strokeWidth="1.8" strokeLinecap="round" />
            <text x="50" y="68" fill="var(--color-text-primary)" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">Field Devices</text>
            <text x="50" y="82" fill="var(--color-text-secondary)" fontSize="9.5" textAnchor="middle" fontFamily="sans-serif">Sensors & Valves</text>
          </g>

          {/* Signal Indicator 1 -> 2 */}
          <circle cx="155" cy="160" r="4" fill="var(--color-text-highlight)" />

          {/* Node 2: Remote I/O & VFDs */}
          <g transform="translate(160, 110)">
            <rect x="0" y="0" width="100" height="100" rx="8" fill="var(--color-card-bg)" stroke="var(--color-card-border)" strokeWidth="1.8" />
            <rect x="25" y="24" width="50" height="24" rx="4" stroke="var(--brand-saphelon-blue)" strokeWidth="1.8" fill="var(--color-section-alt-bg)" />
            <circle cx="35" cy="36" r="2" fill="var(--color-text-highlight)" />
            <circle cx="50" cy="36" r="2" fill="var(--color-text-highlight)" />
            <circle cx="65" cy="36" r="2" fill="var(--color-text-highlight)" />
            <text x="50" y="68" fill="var(--color-text-primary)" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">I/O & Drives</text>
            <text x="50" y="82" fill="var(--color-text-secondary)" fontSize="9.5" textAnchor="middle" fontFamily="sans-serif">VFDs & Modules</text>
          </g>

          {/* Signal Indicator 2 -> 3 */}
          <circle cx="285" cy="160" r="4" fill="var(--color-text-highlight)" />

          {/* Node 3: PLC Rack & Logic Engine */}
          <g transform="translate(290, 95)">
            <rect x="0" y="0" width="105" height="130" rx="10" fill="var(--color-card-bg)" stroke="var(--brand-saphelon-blue)" strokeWidth="2.2" />
            <rect x="16" y="20" width="73" height="34" rx="4" fill="var(--color-section-alt-bg)" stroke="var(--color-text-highlight)" strokeWidth="1.5" />
            <line x1="26" y1="32" x2="36" y2="32" stroke="var(--color-text-highlight)" strokeWidth="2" strokeLinecap="round" />
            <circle cx="70" cy="32" r="3" fill="#27C93F" />
            <text x="52" y="78" fill="var(--color-text-primary)" fontSize="11.5" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">PLC Controller</text>
            <text x="52" y="94" fill="var(--color-text-highlight)" fontSize="9" fontWeight="600" textAnchor="middle" fontFamily="monospace">RUN: 100% OK</text>
            <text x="52" y="112" fill="var(--color-text-secondary)" fontSize="9" textAnchor="middle" fontFamily="sans-serif">Ladder / FBD</text>
          </g>

          {/* Signal Indicator 3 -> 4 */}
          <circle cx="420" cy="160" r="4" fill="var(--brand-innovation-violet)" />

          {/* Node 4: SCADA & Operator HMI */}
          <g transform="translate(425, 110)">
            <rect x="0" y="0" width="95" height="100" rx="8" fill="var(--color-card-bg)" stroke="var(--color-card-border)" strokeWidth="1.8" />
            <rect x="18" y="22" width="58" height="28" rx="3" stroke="var(--color-text-highlight)" strokeWidth="1.8" fill="var(--color-section-alt-bg)" />
            <path d="M 26 38 L 36 30 L 46 34 L 62 26" stroke="var(--color-text-highlight)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <text x="47" y="68" fill="var(--color-text-primary)" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">SCADA & HMI</text>
            <text x="47" y="82" fill="var(--color-text-secondary)" fontSize="9.5" textAnchor="middle" fontFamily="sans-serif">Live Mimics</text>
          </g>

          {/* Title Caption */}
          <text x="30" y="44" fill="var(--color-text-highlight)" fontSize="11" fontWeight="700" letterSpacing="0.1em" fontFamily="sans-serif">CLOSED-LOOP AUTOMATION TOPOLOGY</text>
          <text x="510" y="44" fill="var(--color-text-muted)" fontSize="10" textAnchor="end" fontFamily="monospace">Deterministic 10ms Cycle</text>
        </svg>
      );

    case 'iiot':
      return (
        <svg {...commonProps}>
          <rect x="10" y="10" width="520" height="300" rx="12" fill="var(--color-section-alt-bg)" stroke="var(--color-card-border)" strokeWidth="1" />

          {/* Telemetry Stream Track */}
          <path d="M 120 160 L 220 160 L 320 160 L 420 160" stroke="var(--brand-saphelon-blue)" strokeWidth="3" strokeDasharray="6 4" />

          {/* 1. Shop-Floor Machine Assets */}
          <g transform="translate(30, 95)">
            <rect x="0" y="0" width="100" height="130" rx="8" fill="var(--color-card-bg)" stroke="var(--color-card-border)" strokeWidth="1.8" />
            <circle cx="50" cy="40" r="16" stroke="var(--color-text-highlight)" strokeWidth="2" fill="var(--color-section-alt-bg)" />
            <path d="M 42 40 L 58 40 M 50 32 L 50 48" stroke="var(--brand-saphelon-blue)" strokeWidth="2" strokeLinecap="round" />
            <text x="50" y="80" fill="var(--color-text-primary)" fontSize="11.5" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">Machine Assets</text>
            <text x="50" y="96" fill="var(--color-text-secondary)" fontSize="9.5" textAnchor="middle" fontFamily="sans-serif">Vibration & Power</text>
            <text x="50" y="112" fill="var(--color-text-highlight)" fontSize="8.5" fontWeight="600" textAnchor="middle" fontFamily="monospace">4-20mA / Modbus</text>
          </g>

          {/* 2. Industrial Edge Gateway */}
          <g transform="translate(165, 80)">
            <rect x="0" y="0" width="115" height="160" rx="10" fill="var(--color-card-bg)" stroke="var(--color-text-highlight)" strokeWidth="2.2" />
            <line x1="57" y1="20" x2="57" y2="8" stroke="var(--color-text-highlight)" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="57" cy="6" r="3" fill="var(--brand-saphelon-blue)" />
            <rect x="20" y="28" width="75" height="40" rx="4" fill="var(--color-section-alt-bg)" stroke="var(--color-card-border)" strokeWidth="1" />
            <circle cx="35" cy="48" r="2.5" fill="#27C93F" />
            <circle cx="57" cy="48" r="2.5" fill="var(--brand-innovation-violet)" />
            <circle cx="79" cy="48" r="2.5" fill="var(--color-text-highlight)" />
            <text x="57" y="92" fill="var(--color-text-primary)" fontSize="12" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">Edge Gateway</text>
            <text x="57" y="108" fill="var(--color-text-highlight)" fontSize="9" fontWeight="600" textAnchor="middle" fontFamily="monospace">Store & Forward</text>
            <text x="57" y="124" fill="var(--color-text-secondary)" fontSize="9.5" textAnchor="middle" fontFamily="sans-serif">MQTT / Sparkplug B</text>
            <text x="57" y="140" fill="var(--color-text-muted)" fontSize="8.5" textAnchor="middle" fontFamily="sans-serif">TLS Ingress Filter</text>
          </g>

          {/* 3. Real-Time OEE Analytics Engine */}
          <g transform="translate(315, 95)">
            <rect x="0" y="0" width="100" height="130" rx="8" fill="var(--color-card-bg)" stroke="var(--color-card-border)" strokeWidth="1.8" />
            <circle cx="50" cy="40" r="16" stroke="var(--brand-saphelon-blue)" strokeWidth="2.5" />
            <path d="M 50 40 L 59 32" stroke="var(--color-text-highlight)" strokeWidth="2" strokeLinecap="round" />
            <text x="50" y="78" fill="var(--color-text-primary)" fontSize="11.5" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">OEE Engine</text>
            <text x="50" y="94" fill="var(--color-text-highlight)" fontSize="9" fontWeight="600" textAnchor="middle" fontFamily="monospace">A: 92% | P: 88%</text>
            <text x="50" y="110" fill="var(--color-text-secondary)" fontSize="9.5" textAnchor="middle" fontFamily="sans-serif">Shift Calculations</text>
          </g>

          {/* 4. Dashboards & Enterprise MES */}
          <g transform="translate(445, 95)">
            <rect x="0" y="0" width="75" height="130" rx="8" fill="var(--color-card-bg)" stroke="var(--color-card-border)" strokeWidth="1.8" />
            <rect x="12" y="24" width="50" height="34" rx="3" fill="var(--color-section-alt-bg)" stroke="var(--color-text-highlight)" strokeWidth="1.5" />
            <line x1="18" y1="36" x2="38" y2="36" stroke="var(--brand-saphelon-blue)" strokeWidth="2" strokeLinecap="round" />
            <line x1="18" y1="44" x2="32" y2="44" stroke="var(--color-text-highlight)" strokeWidth="2" strokeLinecap="round" />
            <text x="37" y="80" fill="var(--color-text-primary)" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">Dashboards</text>
            <text x="37" y="96" fill="var(--color-text-secondary)" fontSize="9" textAnchor="middle" fontFamily="sans-serif">& MES Bridge</text>
          </g>

          <text x="30" y="44" fill="var(--color-text-highlight)" fontSize="11" fontWeight="700" letterSpacing="0.1em" fontFamily="sans-serif">EDGE-TO-ENTERPRISE TELEMETRY PIPELINE</text>
          <text x="510" y="44" fill="var(--color-text-muted)" fontSize="10" textAnchor="end" fontFamily="monospace">MQTT / Sparkplug B QoS-1</text>
        </svg>
      );

    case 'ai':
      return (
        <svg {...commonProps}>
          <rect x="10" y="10" width="520" height="300" rx="12" fill="var(--color-section-alt-bg)" stroke="var(--color-card-border)" strokeWidth="1" />

          {/* Neural Connection Vectors */}
          <line x1="130" y1="160" x2="230" y2="160" stroke="var(--brand-saphelon-blue)" strokeWidth="2" strokeDasharray="4 4" />
          <line x1="330" y1="160" x2="430" y2="160" stroke="var(--brand-innovation-violet)" strokeWidth="2" strokeDasharray="4 4" />

          {/* 1. Operational Ingestion: Telemetry & Docs */}
          <g transform="translate(30, 95)">
            <rect x="0" y="0" width="105" height="130" rx="8" fill="var(--color-card-bg)" stroke="var(--color-card-border)" strokeWidth="1.8" />
            <path d="M 28 26 L 48 26 L 56 34 L 56 58 L 28 58 Z" stroke="var(--color-text-highlight)" strokeWidth="1.8" fill="var(--color-section-alt-bg)" />
            <line x1="34" y1="40" x2="50" y2="40" stroke="var(--color-text-secondary)" strokeWidth="1.5" />
            <text x="52" y="80" fill="var(--color-text-primary)" fontSize="11.5" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">Industrial Inputs</text>
            <text x="52" y="96" fill="var(--color-text-secondary)" fontSize="9.5" textAnchor="middle" fontFamily="sans-serif">Sensor Streams &</text>
            <text x="52" y="112" fill="var(--color-text-secondary)" fontSize="9.5" textAnchor="middle" fontFamily="sans-serif">Technical PDFs</text>
          </g>

          {/* 2. Feature Cleansing & Vector Database */}
          <g transform="translate(170, 95)">
            <rect x="0" y="0" width="105" height="130" rx="8" fill="var(--color-card-bg)" stroke="var(--color-card-border)" strokeWidth="1.8" />
            <ellipse cx="52" cy="34" rx="24" ry="7" stroke="var(--color-text-highlight)" strokeWidth="1.8" fill="var(--color-section-alt-bg)" />
            <path d="M 28 34 L 28 52 C 28 58 76 58 76 52 L 76 34" stroke="var(--color-text-highlight)" strokeWidth="1.8" fill="none" />
            <text x="52" y="80" fill="var(--color-text-primary)" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">Vector Index</text>
            <text x="52" y="96" fill="var(--color-text-highlight)" fontSize="9" fontWeight="600" textAnchor="middle" fontFamily="monospace">RAG Embeddings</text>
            <text x="52" y="112" fill="var(--color-text-secondary)" fontSize="9.5" textAnchor="middle" fontFamily="sans-serif">Cleaned Datasets</text>
          </g>

          {/* 3. ML Inference Core */}
          <g transform="translate(310, 80)">
            <rect x="0" y="0" width="115" height="160" rx="10" fill="var(--color-card-bg)" stroke="var(--brand-innovation-violet)" strokeWidth="2.2" />
            <polygon points="57,26 82,41 82,71 57,86 32,71 32,41" stroke="var(--color-text-highlight)" strokeWidth="2" fill="var(--color-section-alt-bg)" />
            <circle cx="57" cy="56" r="6" fill="var(--brand-saphelon-blue)" />
            <text x="57" y="106" fill="var(--color-text-primary)" fontSize="12" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">AI Inference</text>
            <text x="57" y="122" fill="var(--color-text-highlight)" fontSize="9" fontWeight="600" textAnchor="middle" fontFamily="monospace">Anomaly + RAG</text>
            <text x="57" y="140" fill="var(--color-text-secondary)" fontSize="9.5" textAnchor="middle" fontFamily="sans-serif">Private / On-Prem</text>
          </g>

          {/* 4. Actionable Insights & Operator Feedback */}
          <g transform="translate(450, 95)">
            <rect x="0" y="0" width="70" height="130" rx="8" fill="var(--color-card-bg)" stroke="var(--color-card-border)" strokeWidth="1.8" />
            <circle cx="35" cy="40" r="14" stroke="#27C93F" strokeWidth="2" fill="var(--color-section-alt-bg)" />
            <path d="M 29 40 L 33 44 L 42 34" stroke="#27C93F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <text x="35" y="80" fill="var(--color-text-primary)" fontSize="10.5" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">Decisions</text>
            <text x="35" y="96" fill="var(--color-text-secondary)" fontSize="9" textAnchor="middle" fontFamily="sans-serif">& Alerts</text>
          </g>

          <text x="30" y="44" fill="var(--color-text-highlight)" fontSize="11" fontWeight="700" letterSpacing="0.1em" fontFamily="sans-serif">PRACTICAL INDUSTRIAL AI PIPELINE</text>
          <text x="510" y="44" fill="var(--color-text-muted)" fontSize="10" textAnchor="end" fontFamily="monospace">Deterministic Verification</text>
        </svg>
      );

    case 'software':
      return (
        <svg {...commonProps}>
          <rect x="10" y="10" width="520" height="300" rx="12" fill="var(--color-section-alt-bg)" stroke="var(--color-card-border)" strokeWidth="1" />

          {/* API Pipeline Link */}
          <line x1="120" y1="160" x2="420" y2="160" stroke="var(--color-text-highlight)" strokeWidth="2.5" strokeDasharray="6 4" />

          {/* 1. OT / Plant Layer */}
          <g transform="translate(30, 95)">
            <rect x="0" y="0" width="100" height="130" rx="8" fill="var(--color-card-bg)" stroke="var(--color-card-border)" strokeWidth="1.8" />
            <rect x="25" y="24" width="50" height="32" rx="3" stroke="var(--color-text-highlight)" strokeWidth="1.8" fill="var(--color-section-alt-bg)" />
            <circle cx="38" cy="40" r="2.5" fill="var(--brand-saphelon-blue)" />
            <circle cx="62" cy="40" r="2.5" fill="var(--color-text-highlight)" />
            <text x="50" y="80" fill="var(--color-text-primary)" fontSize="11.5" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">Plant OT Data</text>
            <text x="50" y="96" fill="var(--color-text-secondary)" fontSize="9.5" textAnchor="middle" fontFamily="sans-serif">PLCs & Gateways</text>
            <text x="50" y="112" fill="var(--color-text-muted)" fontSize="8.5" textAnchor="middle" fontFamily="monospace">OPC / REST / DB</text>
          </g>

          {/* 2. Secure Middleware & API Bridge */}
          <g transform="translate(165, 80)">
            <rect x="0" y="0" width="115" height="160" rx="10" fill="var(--color-card-bg)" stroke="var(--brand-saphelon-blue)" strokeWidth="2.2" />
            <circle cx="57" cy="45" r="18" stroke="var(--color-text-highlight)" strokeWidth="2" fill="var(--color-section-alt-bg)" />
            <path d="M 47 45 L 67 45 M 57 35 L 57 55" stroke="var(--brand-saphelon-blue)" strokeWidth="2" strokeLinecap="round" />
            <text x="57" y="88" fill="var(--color-text-primary)" fontSize="12" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">API Bridge</text>
            <text x="57" y="104" fill="var(--color-text-highlight)" fontSize="9" fontWeight="600" textAnchor="middle" fontFamily="monospace">REST / WebSocket</text>
            <text x="57" y="122" fill="var(--color-text-secondary)" fontSize="9.5" textAnchor="middle" fontFamily="sans-serif">RBAC Security</text>
            <text x="57" y="140" fill="var(--color-text-muted)" fontSize="8.5" textAnchor="middle" fontFamily="sans-serif">PostgreSQL / Redis</text>
          </g>

          {/* 3. React Web Platform & Tools */}
          <g transform="translate(315, 95)">
            <rect x="0" y="0" width="110" height="130" rx="8" fill="var(--color-card-bg)" stroke="var(--color-card-border)" strokeWidth="1.8" />
            <rect x="18" y="24" width="74" height="36" rx="4" fill="var(--color-section-alt-bg)" stroke="var(--color-text-highlight)" strokeWidth="1.5" />
            <circle cx="28" cy="34" r="1.5" fill="#FF5F56" />
            <circle cx="34" cy="34" r="1.5" fill="#FFBD2E" />
            <circle cx="40" cy="34" r="1.5" fill="#27C93F" />
            <line x1="28" y1="46" x2="68" y2="46" stroke="var(--brand-saphelon-blue)" strokeWidth="1.8" strokeLinecap="round" />
            <text x="55" y="80" fill="var(--color-text-primary)" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">React Web Apps</text>
            <text x="55" y="96" fill="var(--color-text-secondary)" fontSize="9.5" textAnchor="middle" fontFamily="sans-serif">Internal Tools &</text>
            <text x="55" y="112" fill="var(--color-text-highlight)" fontSize="9" fontWeight="600" textAnchor="middle" fontFamily="sans-serif">e-Checklists</text>
          </g>

          {/* 4. Dashboards & Reports */}
          <g transform="translate(450, 95)">
            <rect x="0" y="0" width="70" height="130" rx="8" fill="var(--color-card-bg)" stroke="var(--color-card-border)" strokeWidth="1.8" />
            <path d="M 22 50 L 32 38 L 42 44 L 54 32" stroke="var(--color-text-highlight)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <text x="35" y="80" fill="var(--color-text-primary)" fontSize="10.5" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">Reports</text>
            <text x="35" y="96" fill="var(--color-text-secondary)" fontSize="9" textAnchor="middle" fontFamily="sans-serif">& Exports</text>
          </g>

          <text x="30" y="44" fill="var(--color-text-highlight)" fontSize="11" fontWeight="700" letterSpacing="0.1em" fontFamily="sans-serif">MODERN OPERATIONAL SOFTWARE STACK</text>
          <text x="510" y="44" fill="var(--color-text-muted)" fontSize="10" textAnchor="end" fontFamily="monospace">Sub-Second WebSocket Telemetry</text>
        </svg>
      );

    case 'csv':
      return (
        <svg {...commonProps}>
          <rect x="10" y="10" width="520" height="300" rx="12" fill="var(--color-section-alt-bg)" stroke="var(--color-card-border)" strokeWidth="1" />

          {/* GAMP 5 V-Model Path */}
          <path d="M 60 70 L 270 230 L 480 70" stroke="var(--color-text-highlight)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />

          {/* Traceability Cross-Bridges */}
          <line x1="95" y1="110" x2="445" y2="110" stroke="var(--color-card-border)" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="145" y1="150" x2="395" y2="150" stroke="var(--color-card-border)" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="200" y1="190" x2="340" y2="190" stroke="var(--color-card-border)" strokeWidth="1.5" strokeDasharray="4 4" />

          {/* Top Left: URS & Risk Plan */}
          <g transform="translate(20, 50)">
            <rect x="0" y="0" width="105" height="50" rx="6" fill="var(--color-card-bg)" stroke="var(--brand-saphelon-blue)" strokeWidth="2" />
            <text x="52" y="22" fill="var(--color-text-primary)" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">URS & Plan</text>
            <text x="52" y="38" fill="var(--color-text-secondary)" fontSize="9" textAnchor="middle" fontFamily="sans-serif">User Requirements</text>
          </g>

          {/* Mid Left: FS & DS */}
          <g transform="translate(80, 125)">
            <rect x="0" y="0" width="105" height="50" rx="6" fill="var(--color-card-bg)" stroke="var(--color-card-border)" strokeWidth="1.8" />
            <text x="52" y="22" fill="var(--color-text-primary)" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">FS / DS Specs</text>
            <text x="52" y="38" fill="var(--color-text-secondary)" fontSize="9" textAnchor="middle" fontFamily="sans-serif">Functional Design</text>
          </g>

          {/* Bottom Vertex: Build & Configuration */}
          <g transform="translate(210, 215)">
            <rect x="0" y="0" width="120" height="54" rx="8" fill="var(--color-card-bg)" stroke="var(--brand-innovation-violet)" strokeWidth="2.2" />
            <text x="60" y="22" fill="var(--color-text-primary)" fontSize="11.5" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">Build & Config</text>
            <text x="60" y="38" fill="var(--color-text-highlight)" fontSize="9" fontWeight="600" textAnchor="middle" fontFamily="monospace">System Code & Panels</text>
          </g>

          {/* Mid Right: IQ & OQ Qualification */}
          <g transform="translate(355, 125)">
            <rect x="0" y="0" width="105" height="50" rx="6" fill="var(--color-card-bg)" stroke="var(--color-card-border)" strokeWidth="1.8" />
            <text x="52" y="22" fill="var(--color-text-primary)" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">IQ & OQ Tests</text>
            <text x="52" y="38" fill="var(--color-text-secondary)" fontSize="9" textAnchor="middle" fontFamily="sans-serif">Installation & Oper.</text>
          </g>

          {/* Top Right: PQ & Validation Summary */}
          <g transform="translate(415, 50)">
            <rect x="0" y="0" width="105" height="50" rx="6" fill="var(--color-card-bg)" stroke="var(--brand-saphelon-blue)" strokeWidth="2" />
            <text x="52" y="22" fill="var(--color-text-primary)" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">PQ & Dossier</text>
            <text x="52" y="38" fill="var(--color-text-secondary)" fontSize="9" textAnchor="middle" fontFamily="sans-serif">Performance Qual</text>
          </g>

          {/* Traceability Banner */}
          <rect x="180" y="280" width="180" height="26" rx="13" fill="var(--color-card-bg)" stroke="var(--color-card-border)" strokeWidth="1" />
          <text x="270" y="297" fill="var(--color-text-highlight)" fontSize="9.5" fontWeight="600" textAnchor="middle" fontFamily="sans-serif">Bidirectional Traceability (RTM)</text>

          <text x="30" y="36" fill="var(--color-text-highlight)" fontSize="11" fontWeight="700" letterSpacing="0.1em" fontFamily="sans-serif">GAMP 5 V-MODEL VALIDATION LIFECYCLE</text>
          <text x="510" y="36" fill="var(--color-text-muted)" fontSize="10" textAnchor="end" fontFamily="monospace">21 CFR Part 11 Aligned</text>
        </svg>
      );

    case 'panel-design':
    case 'control-panel-design':
      return (
        <svg {...commonProps}>
          <rect x="10" y="10" width="520" height="300" rx="12" fill="var(--color-section-alt-bg)" stroke="var(--color-card-border)" strokeWidth="1" />

          {/* Bus lines */}
          <line x1="50" y1="160" x2="490" y2="160" stroke="var(--color-card-border)" strokeWidth="2" strokeDasharray="4 4" />

          {/* Node 1: Incoming Power & Switchgear */}
          <g transform="translate(25, 95)">
            <rect x="0" y="0" width="105" height="130" rx="8" fill="var(--color-card-bg)" stroke="var(--color-card-border)" strokeWidth="1.8" />
            <rect x="22" y="22" width="60" height="28" rx="4" fill="var(--color-section-alt-bg)" stroke="var(--color-text-highlight)" strokeWidth="1.6" />
            <line x1="32" y1="36" x2="44" y2="36" stroke="var(--color-text-highlight)" strokeWidth="2" />
            <line x1="52" y1="36" x2="72" y2="36" stroke="var(--brand-saphelon-blue)" strokeWidth="2" />
            <text x="52" y="76" fill="var(--color-text-primary)" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">Power & MCCB</text>
            <text x="52" y="92" fill="var(--color-text-secondary)" fontSize="9" textAnchor="middle" fontFamily="sans-serif">415V AC / Incomer</text>
            <text x="52" y="108" fill="var(--color-text-highlight)" fontSize="8.5" textAnchor="middle" fontFamily="monospace">SPD & Surge</text>
          </g>

          {/* Node 2: Safety & 24V DC Supply */}
          <g transform="translate(150, 95)">
            <rect x="0" y="0" width="105" height="130" rx="8" fill="var(--color-card-bg)" stroke="var(--color-card-border)" strokeWidth="1.8" />
            <rect x="22" y="22" width="60" height="28" rx="4" fill="var(--color-section-alt-bg)" stroke="var(--brand-saphelon-blue)" strokeWidth="1.6" />
            <circle cx="52" cy="36" r="8" stroke="var(--brand-innovation-violet)" strokeWidth="1.8" fill="none" />
            <line x1="48" y1="36" x2="56" y2="36" stroke="var(--brand-innovation-violet)" strokeWidth="1.8" />
            <text x="52" y="76" fill="var(--color-text-primary)" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">Safety & SMPS</text>
            <text x="52" y="92" fill="var(--color-text-secondary)" fontSize="9" textAnchor="middle" fontFamily="sans-serif">24V DC / E-Stop Loop</text>
            <text x="52" y="108" fill="var(--color-text-highlight)" fontSize="8.5" textAnchor="middle" fontFamily="monospace">Dual Relay Channel</text>
          </g>

          {/* Node 3: PLC Control & Drive Rack */}
          <g transform="translate(275, 80)">
            <rect x="0" y="0" width="115" height="160" rx="10" fill="var(--color-card-bg)" stroke="var(--brand-saphelon-blue)" strokeWidth="2.2" />
            <rect x="18" y="18" width="78" height="40" rx="4" fill="var(--color-section-alt-bg)" stroke="var(--color-text-highlight)" strokeWidth="1.5" />
            <line x1="28" y1="30" x2="48" y2="30" stroke="var(--color-text-highlight)" strokeWidth="2" strokeLinecap="round" />
            <line x1="28" y1="42" x2="68" y2="42" stroke="var(--brand-saphelon-blue)" strokeWidth="2" strokeLinecap="round" />
            <circle cx="82" cy="30" r="3" fill="#27C93F" />
            <text x="57" y="86" fill="var(--color-text-primary)" fontSize="11.5" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">PLC & I/O Rack</text>
            <text x="57" y="102" fill="var(--color-text-highlight)" fontSize="9" fontWeight="600" textAnchor="middle" fontFamily="monospace">DIN Rail Layout</text>
            <text x="57" y="120" fill="var(--color-text-secondary)" fontSize="9" textAnchor="middle" fontFamily="sans-serif">Wire Duct Routing</text>
            <text x="57" y="138" fill="var(--color-text-muted)" fontSize="8.5" textAnchor="middle" fontFamily="sans-serif">AC / DC Segregated</text>
          </g>

          {/* Node 4: Terminal Blocks & Door Interface */}
          <g transform="translate(410, 95)">
            <rect x="0" y="0" width="105" height="130" rx="8" fill="var(--color-card-bg)" stroke="var(--color-card-border)" strokeWidth="1.8" />
            <rect x="22" y="22" width="60" height="28" rx="4" fill="var(--color-section-alt-bg)" stroke="var(--color-text-highlight)" strokeWidth="1.6" />
            <line x1="32" y1="28" x2="32" y2="44" stroke="var(--color-text-highlight)" strokeWidth="1.5" />
            <line x1="42" y1="28" x2="42" y2="44" stroke="var(--color-text-highlight)" strokeWidth="1.5" />
            <line x1="52" y1="28" x2="52" y2="44" stroke="var(--color-text-highlight)" strokeWidth="1.5" />
            <line x1="62" y1="28" x2="62" y2="44" stroke="var(--color-text-highlight)" strokeWidth="1.5" />
            <text x="52" y="76" fill="var(--color-text-primary)" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">Terminals & Door</text>
            <text x="52" y="92" fill="var(--color-text-secondary)" fontSize="9" textAnchor="middle" fontFamily="sans-serif">HMI / Pushbuttons</text>
            <text x="52" y="108" fill="var(--color-text-highlight)" fontSize="8.5" textAnchor="middle" fontFamily="monospace">Field Cable Intercon.</text>
          </g>

          <text x="30" y="44" fill="var(--color-text-highlight)" fontSize="11" fontWeight="700" letterSpacing="0.1em" fontFamily="sans-serif">CONTROL PANEL SCHEMATIC & GA ARCHITECTURE</text>
          <text x="510" y="44" fill="var(--color-text-muted)" fontSize="10" textAnchor="end" fontFamily="monospace">Full BOM & Redline Specs</text>
        </svg>
      );

    case 'modernisation':
    case 'application-modernisation':
      return (
        <svg {...commonProps}>
          <rect x="10" y="10" width="520" height="300" rx="12" fill="var(--color-section-alt-bg)" stroke="var(--color-card-border)" strokeWidth="1" />

          {/* Phased Transition Flow */}
          <line x1="60" y1="160" x2="480" y2="160" stroke="var(--color-text-highlight)" strokeWidth="2.5" strokeDasharray="6 4" />

          {/* Stage 1: Legacy Audit */}
          <g transform="translate(25, 95)">
            <rect x="0" y="0" width="100" height="130" rx="8" fill="var(--color-card-bg)" stroke="var(--color-card-border)" strokeWidth="1.8" strokeDasharray="3 2" />
            <rect x="20" y="24" width="60" height="28" rx="3" stroke="var(--color-text-secondary)" strokeWidth="1.6" fill="none" />
            <text x="50" y="76" fill="var(--color-text-primary)" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">1. Legacy Audit</text>
            <text x="50" y="92" fill="var(--color-text-secondary)" fontSize="9" textAnchor="middle" fontFamily="sans-serif">VBA / Access / VB6</text>
            <text x="50" y="108" fill="var(--color-text-muted)" fontSize="8.5" textAnchor="middle" fontFamily="monospace">Extract Logic</text>
          </g>

          {/* Stage 2: Database Re-Architecture */}
          <g transform="translate(145, 95)">
            <rect x="0" y="0" width="105" height="130" rx="8" fill="var(--color-card-bg)" stroke="var(--color-card-border)" strokeWidth="1.8" />
            <ellipse cx="52" cy="28" rx="22" ry="7" stroke="var(--brand-saphelon-blue)" strokeWidth="1.8" fill="var(--color-section-alt-bg)" />
            <path d="M 30 28 L 30 46 C 30 50 74 50 74 46 L 74 28" stroke="var(--brand-saphelon-blue)" strokeWidth="1.8" fill="none" />
            <text x="52" y="76" fill="var(--color-text-primary)" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">2. Relational DB</text>
            <text x="52" y="92" fill="var(--color-text-secondary)" fontSize="9" textAnchor="middle" fontFamily="sans-serif">PostgreSQL Engine</text>
            <text x="52" y="108" fill="var(--color-text-highlight)" fontSize="8.5" textAnchor="middle" fontFamily="monospace">Zero Data Loss</text>
          </g>

          {/* Stage 3: Modern Web & APIs */}
          <g transform="translate(270, 80)">
            <rect x="0" y="0" width="115" height="160" rx="10" fill="var(--color-card-bg)" stroke="var(--brand-saphelon-blue)" strokeWidth="2.2" />
            <rect x="18" y="20" width="78" height="38" rx="4" fill="var(--color-section-alt-bg)" stroke="var(--color-text-highlight)" strokeWidth="1.6" />
            <circle cx="28" cy="30" r="1.5" fill="#FF5F56" />
            <circle cx="34" cy="30" r="1.5" fill="#FFBD2E" />
            <circle cx="40" cy="30" r="1.5" fill="#27C93F" />
            <line x1="28" y1="42" x2="68" y2="42" stroke="var(--brand-saphelon-blue)" strokeWidth="1.8" strokeLinecap="round" />
            <text x="57" y="86" fill="var(--color-text-primary)" fontSize="11.5" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">3. React Web</text>
            <text x="57" y="102" fill="var(--color-text-highlight)" fontSize="9" fontWeight="600" textAnchor="middle" fontFamily="monospace">REST & WebSocket</text>
            <text x="57" y="120" fill="var(--color-text-secondary)" fontSize="9" textAnchor="middle" fontFamily="sans-serif">Role-Based RBAC</text>
            <text x="57" y="138" fill="var(--color-text-muted)" fontSize="8.5" textAnchor="middle" fontFamily="sans-serif">Zero Client Install</text>
          </g>

          {/* Stage 4: Verified Cutover */}
          <g transform="translate(405, 95)">
            <rect x="0" y="0" width="105" height="130" rx="8" fill="var(--color-card-bg)" stroke="var(--color-card-border)" strokeWidth="1.8" />
            <circle cx="52" cy="36" r="14" stroke="#27C93F" strokeWidth="2" fill="var(--color-section-alt-bg)" />
            <path d="M 46 36 L 50 40 L 59 31" stroke="#27C93F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <text x="52" y="76" fill="var(--color-text-primary)" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">4. Phased Cutover</text>
            <text x="52" y="92" fill="var(--color-text-secondary)" fontSize="9" textAnchor="middle" fontFamily="sans-serif">Parallel User Tests</text>
            <text x="52" y="108" fill="var(--color-text-highlight)" fontSize="8.5" textAnchor="middle" fontFamily="monospace">CSV Ready</text>
          </g>

          <text x="30" y="44" fill="var(--color-text-highlight)" fontSize="11" fontWeight="700" letterSpacing="0.1em" fontFamily="sans-serif">PHASED APPLICATION MODERNISATION PIPELINE</text>
          <text x="510" y="44" fill="var(--color-text-muted)" fontSize="10" textAnchor="end" fontFamily="monospace">Assess → Migrate → Verify</text>
        </svg>
      );

    case 'tech-support':
    case 'technical-support-validation':
      return (
        <svg {...commonProps}>
          <rect x="10" y="10" width="520" height="300" rx="12" fill="var(--color-section-alt-bg)" stroke="var(--color-card-border)" strokeWidth="1" />

          {/* Dual Loop Path */}
          <path d="M 60 160 L 260 160 M 280 160 L 480 160" stroke="var(--color-card-border)" strokeWidth="2" strokeDasharray="4 4" />

          {/* Part 1 Group Box */}
          <rect x="25" y="65" width="230" height="195" rx="8" fill="var(--color-card-bg)" stroke="var(--brand-saphelon-blue)" strokeWidth="1.6" />
          <text x="40" y="88" fill="var(--color-text-highlight)" fontSize="10.5" fontWeight="700" letterSpacing="0.08em" fontFamily="sans-serif">PART 1: CONTINUOUS SUPPORT</text>

          {/* Part 1 Cards */}
          <g transform="translate(38, 102)">
            <rect x="0" y="0" width="96" height="66" rx="6" fill="var(--color-section-alt-bg)" stroke="var(--color-card-border)" strokeWidth="1.2" />
            <text x="48" y="26" fill="var(--color-text-primary)" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">Remote / On-Site</text>
            <text x="48" y="42" fill="var(--color-text-secondary)" fontSize="8.5" textAnchor="middle" fontFamily="sans-serif">VPN Diagnostics &</text>
            <text x="48" y="54" fill="var(--color-text-muted)" fontSize="8" textAnchor="middle" fontFamily="sans-serif">Hardware Visits</text>
          </g>

          <g transform="translate(144, 102)">
            <rect x="0" y="0" width="96" height="66" rx="6" fill="var(--color-section-alt-bg)" stroke="var(--color-card-border)" strokeWidth="1.2" />
            <text x="48" y="26" fill="var(--color-text-primary)" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">Health Checks</text>
            <text x="48" y="42" fill="var(--color-text-secondary)" fontSize="8.5" textAnchor="middle" fontFamily="sans-serif">Scan Times &</text>
            <text x="48" y="54" fill="var(--color-text-muted)" fontSize="8" textAnchor="middle" fontFamily="sans-serif">Backup Restores</text>
          </g>

          <g transform="translate(38, 178)">
            <rect x="0" y="0" width="202" height="68" rx="6" fill="var(--color-section-alt-bg)" stroke="var(--color-card-border)" strokeWidth="1.2" />
            <text x="101" y="26" fill="var(--color-text-primary)" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">Root-Cause Fixes & Change Notes</text>
            <text x="101" y="44" fill="var(--color-text-secondary)" fontSize="8.5" textAnchor="middle" fontFamily="sans-serif">Controlled logic patches with pre-planned rollback procedures</text>
          </g>

          {/* Part 2 Group Box */}
          <rect x="275" y="65" width="230" height="195" rx="8" fill="var(--color-card-bg)" stroke="var(--brand-innovation-violet)" strokeWidth="1.6" />
          <text x="290" y="88" fill="var(--brand-innovation-violet)" fontSize="10.5" fontWeight="700" letterSpacing="0.08em" fontFamily="sans-serif">PART 2: STRUCTURED VALIDATE</text>

          {/* Part 2 Cards */}
          <g transform="translate(288, 102)">
            <rect x="0" y="0" width="96" height="66" rx="6" fill="var(--color-section-alt-bg)" stroke="var(--color-card-border)" strokeWidth="1.2" />
            <text x="48" y="26" fill="var(--color-text-primary)" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">Test Planning</text>
            <text x="48" y="42" fill="var(--color-text-secondary)" fontSize="8.5" textAnchor="middle" fontFamily="sans-serif">Objective Scripts &</text>
            <text x="48" y="54" fill="var(--color-text-muted)" fontSize="8" textAnchor="middle" fontFamily="sans-serif">Fault Injection</text>
          </g>

          <g transform="translate(394, 102)">
            <rect x="0" y="0" width="96" height="66" rx="6" fill="var(--color-section-alt-bg)" stroke="var(--color-card-border)" strokeWidth="1.2" />
            <text x="48" y="26" fill="var(--color-text-primary)" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">FAT & SAT</text>
            <text x="48" y="42" fill="var(--color-text-secondary)" fontSize="8.5" textAnchor="middle" fontFamily="sans-serif">Cold Loop Checks &</text>
            <text x="48" y="54" fill="var(--color-text-muted)" fontSize="8" textAnchor="middle" fontFamily="sans-serif">Hot Commissioning</text>
          </g>

          <g transform="translate(288, 178)">
            <rect x="0" y="0" width="202" height="68" rx="6" fill="var(--color-section-alt-bg)" stroke="var(--color-card-border)" strokeWidth="1.2" />
            <text x="101" y="26" fill="var(--color-text-primary)" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">Defensible Verification Dossier</text>
            <text x="101" y="44" fill="var(--color-text-secondary)" fontSize="8.5" textAnchor="middle" fontFamily="sans-serif">Signed witness protocols, deviation closures & summary reports</text>
          </g>

          <text x="30" y="40" fill="var(--color-text-highlight)" fontSize="11" fontWeight="700" letterSpacing="0.1em" fontFamily="sans-serif">OPERATIONAL CONTINUITY & OBJECTIVE TESTING</text>
          <text x="510" y="40" fill="var(--color-text-muted)" fontSize="10" textAnchor="end" fontFamily="monospace">Technical Verification ≠ Formal CSV</text>
        </svg>
      );

    case 'plant-engineering':
      return (
        <svg {...commonProps}>
          <rect x="10" y="10" width="520" height="300" rx="12" fill="var(--color-section-alt-bg)" stroke="var(--color-card-border)" strokeWidth="1" />
          <line x1="60" y1="160" x2="480" y2="160" stroke="var(--brand-saphelon-blue)" strokeWidth="2.5" strokeDasharray="6 4" />

          <g transform="translate(25, 95)">
            <rect x="0" y="0" width="105" height="130" rx="8" fill="var(--color-card-bg)" stroke="var(--color-card-border)" strokeWidth="1.8" />
            <rect x="24" y="22" width="56" height="32" rx="4" stroke="var(--color-text-highlight)" strokeWidth="1.8" fill="var(--color-section-alt-bg)" />
            <path d="M 32 38 L 44 38 L 50 30 L 68 30" stroke="var(--brand-saphelon-blue)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <text x="52" y="76" fill="var(--color-text-primary)" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">Process & P&ID</text>
            <text x="52" y="92" fill="var(--color-text-secondary)" fontSize="9" textAnchor="middle" fontFamily="sans-serif">Plant Simulation</text>
            <text x="52" y="108" fill="var(--color-text-highlight)" fontSize="8.5" textAnchor="middle" fontFamily="monospace">PFD & Utilities</text>
          </g>

          <g transform="translate(148, 95)">
            <rect x="0" y="0" width="105" height="130" rx="8" fill="var(--color-card-bg)" stroke="var(--color-card-border)" strokeWidth="1.8" />
            <path d="M 54 20 L 42 38 L 52 38 L 48 54 L 64 34 L 54 34 Z" stroke="var(--color-text-highlight)" strokeWidth="1.8" fill="var(--color-section-alt-bg)" strokeLinejoin="round" />
            <text x="52" y="76" fill="var(--color-text-primary)" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">Electrical Eng.</text>
            <text x="52" y="92" fill="var(--color-text-secondary)" fontSize="9" textAnchor="middle" fontFamily="sans-serif">HV/LV, MCC & Loads</text>
            <text x="52" y="108" fill="var(--color-text-highlight)" fontSize="8.5" textAnchor="middle" fontFamily="monospace">Arc Flash & Earth</text>
          </g>

          <g transform="translate(272, 85)">
            <rect x="0" y="0" width="112" height="150" rx="10" fill="var(--color-card-bg)" stroke="var(--brand-saphelon-blue)" strokeWidth="2.2" />
            <polygon points="56,20 78,32 78,52 56,64 34,52 34,32" stroke="var(--color-text-highlight)" strokeWidth="1.8" fill="var(--color-section-alt-bg)" />
            <line x1="56" y1="20" x2="56" y2="42" stroke="var(--brand-saphelon-blue)" strokeWidth="1.5" />
            <line x1="56" y1="42" x2="78" y2="32" stroke="var(--brand-saphelon-blue)" strokeWidth="1.5" />
            <line x1="56" y1="42" x2="34" y2="32" stroke="var(--brand-saphelon-blue)" strokeWidth="1.5" />
            <text x="56" y="88" fill="var(--color-text-primary)" fontSize="11.5" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">3D CAD & Sim</text>
            <text x="56" y="104" fill="var(--color-text-highlight)" fontSize="9" fontWeight="600" textAnchor="middle" fontFamily="monospace">AutoCAD / SolidWorks</text>
            <text x="56" y="122" fill="var(--color-text-secondary)" fontSize="9" textAnchor="middle" fontFamily="sans-serif">HVAC & Thermal</text>
          </g>

          <g transform="translate(402, 95)">
            <rect x="0" y="0" width="110" height="130" rx="8" fill="var(--color-card-bg)" stroke="var(--color-card-border)" strokeWidth="1.8" />
            <circle cx="55" cy="36" r="14" stroke="#27C93F" strokeWidth="2" fill="var(--color-section-alt-bg)" />
            <path d="M 49 36 L 53 40 L 62 31" stroke="#27C93F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <text x="55" y="76" fill="var(--color-text-primary)" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">Energy & Safety</text>
            <text x="55" y="92" fill="var(--color-text-secondary)" fontSize="9" textAnchor="middle" fontFamily="sans-serif">Audits & Retrofit</text>
            <text x="55" y="108" fill="var(--color-text-highlight)" fontSize="8.5" textAnchor="middle" fontFamily="monospace">Commissioning Ready</text>
          </g>

          <text x="30" y="44" fill="var(--color-text-highlight)" fontSize="11" fontWeight="700" letterSpacing="0.1em" fontFamily="sans-serif">PLANT, ELECTRICAL & MECHANICAL ENGINEERING</text>
          <text x="510" y="44" fill="var(--color-text-muted)" fontSize="10" textAnchor="end" fontFamily="monospace">Concept → CAD → Commissioning</text>
        </svg>
      );

    default:
      return null;
  }
};
