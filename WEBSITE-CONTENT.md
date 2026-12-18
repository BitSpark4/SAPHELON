# SAPHELON Website — Complete Content Master

> **Source of Truth (Code):** `src/constants/websiteContent.ts`  
> **Legal Entity:** Saphelon Labs Private Limited  
> **Location:** Pune, Maharashtra, India  
> **Contact:** `info@saphelon.com` · `+91 99889 97808 / +91 7028242253`  
> **Spelling Standard:** British / Indian English (`Organisations`, `Specialised`, `Modernisation`, `Visualise`, `Analyse`)

---

## Table of Contents

- [0. Global — Brand, Navigation, Footer & Glossary](#0-global--brand-navigation-footer--glossary)
- [1. Home Page (`/`)](#1-home-page-)
- [2. About Us — Unified with Company Overview (`/about`)](#2-about-us--unified-with-company-overview-about)
- [3. Services Hub (`/services`)](#3-services-hub-services)
- [4. Individual Service Detail Pages (`/services/:slug`)](#4-individual-service-detail-pages-servicesslug)
  - [Service 01 — Industrial & Process Automation](#service-01--industrial--process-automation-servicesindustrial-automation)
  - [Service 02 — IIoT & Industrial Intelligence](#service-02--iiot--industrial-intelligence-servicesiiot-industry-4-0)
  - [Service 03 — AI, Vision & Immersive Analytics](#service-03--ai-vision--immersive-analytics-servicesartificial-intelligence)
  - [Service 04 — Software Solutions, WMS & Modernisation](#service-04--software-solutions-wms--modernisation-servicessoftware-solutions)
  - [Service 05 — PLC Control Panel Engineering](#service-05--plc-control-panel-engineering-servicescontrol-panel-design)
  - [Service 06 — Plant, Electrical & Mechanical Engineering](#service-06--plant-electrical--mechanical-engineering-servicesplant-engineering)
  - [Service 07 — Field Service, AMC & Verification](#service-07--field-service-amc--verification-servicestechnical-support-validation)
  - [Service 08 — Pharmaceutical & CSV Solutions](#service-08--pharmaceutical--csv-solutions-servicespharmaceutical-csv)
  - [Dedicated Track — Application Modernisation (`/services/application-modernisation`)](#dedicated-track--application-modernisation-servicesapplication-modernisation)
- [5. Industries (`/industries`)](#5-industries-industries)
- [6. Our Approach (`/our-approach`)](#6-our-approach-our-approach)
- [7. Careers (`/careers`)](#7-careers-careers)
- [8. Contact Us (`/contact`)](#8-contact-us-contact)
- [9. Legal Pages & 404 (`/privacy-policy`, `/terms-of-use`, `*`)](#9-legal-pages--404)
- [10. Brand & Logo Guidelines (`/guidelines`)](#10-brand--logo-guidelines-guidelines)
- [11. SEO Metadata (All 19 Routes)](#11-seo-metadata-all-19-routes)

---

## 0. Global — Brand, Navigation, Footer & Glossary

### 0.1 Brand Constants
| Key | Value |
| --- | --- |
| Brand Name | `SAPHELON` |
| Legal Name | `Saphelon Labs Private Limited` |
| Tagline | `Engineering Confidence.` |
| Descriptor | `Industrial Technology, Software & AI Solutions` |
| Eyebrow | `INDUSTRIAL TECHNOLOGY. DIGITAL SOLUTIONS.` |
| Location | `Pune, Maharashtra, India` |
| Email | `info@saphelon.com` |
| Phone | `+91 99889 97808 / +91 7028242253` |
| Website | `null` *(pending / hidden)* |
| Address | `null` *(hidden until supplied)* |
| CIN | `null` *(hidden until supplied)* |
| GSTIN | `null` *(registration in process; hidden until supplied)* |
| Company Profile PDF | `null` *(hidden until supplied)* |
| LinkedIn | `null` *(hidden until real URL exists)* |
| YouTube | `null` *(hidden until real URL exists)* |

### 0.2 Header Navigation
- **Top-Level Links:** `Home` (`/`) · `About Us` (`/about`) · `Services` (`/services`) · `Industries` (`/industries`) · `Our Approach` (`/our-approach`) · `Contact Us` (`/contact`)
- **Primary Header CTA:** `Discuss Your Project` → `/contact`
- **About Us Dropdown:**
  1. `About Us` (`/about`)
  2. `Careers` (`/careers`)
  *(Note: Legacy `/overview` route redirects cleanly to `/about`)*
- **Services Dropdown:**
  - *Core Services:*
    1. `Industrial & Process Automation` (`/services/industrial-automation`)
    2. `IIoT & Industrial Intelligence` (`/services/iiot-industry-4-0`)
    3. `AI, Vision & Immersive Analytics` (`/services/artificial-intelligence`)
    4. `Software Solutions, WMS & Modernisation` (`/services/software-solutions`)
  - *Engineering & Lifecycle Services:*
    5. `PLC Control Panel Engineering` (`/services/control-panel-design`)
    6. `Plant, Electrical & Mechanical Engineering` (`/services/plant-engineering`)
    7. `Field Service, AMC & Verification` (`/services/technical-support-validation`)
    8. `Pharmaceutical & CSV Solutions` (`/services/pharmaceutical-csv`)
  - *Footer Link in Dropdown:* `Explore All Services →` (`/services`)

### 0.3 Footer
- **Brand Column:** `SAPHELON` · `Industrial Technology, Software & AI Solutions` · `Saphelon Labs Private Limited` · `Pune, Maharashtra, India` *(GSTIN hidden until supplied)*
- **Quick Links:** `Home` (`/`) · `About Us` (`/about`) · `Services` (`/services`) · `Industries` (`/industries`) · `Our Approach` (`/our-approach`) · `Careers` (`/careers`) · `Contact Us` (`/contact`)
- **Our Services (4 shown + More button):** `Industrial Automation` · `IIoT & Industry 4.0` · `Artificial Intelligence` · `Software Solutions & Application Modernisation` · **[`More Services →`](/services)**
- **Get in Touch:** `Pune, Maharashtra, India` · `info@saphelon.com` · `+91 99889 97808 / +91 7028242253` *(LinkedIn & YouTube hidden until real URLs exist)*
- **Bottom Bar:** `© 2026 SAPHELON Labs Private Limited. All rights reserved.` · `Privacy Policy` (`/privacy-policy`) · `Terms of Use` (`/terms-of-use`)

### 0.4 Technical Glossary (`<Abbr>` Tooltips)
| Term | Expansion |
| --- | --- |
| `PLC` | Programmable logic controller |
| `SCADA` | Supervisory control and data acquisition |
| `HMI` | Human-machine interface |
| `IIoT` | Industrial Internet of Things |
| `OEE` | Overall equipment effectiveness |
| `MES` | Manufacturing execution system |
| `LIMS` | Laboratory information management system |
| `CSV` | Computer System Validation |
| `AMC` | Annual Maintenance Contract |
| `FAT / SAT` | Factory acceptance testing / Site acceptance testing |
| `GAMP 5` | Risk-based guidance for computerised systems in regulated industries |
| `21 CFR Part 11` | US rules on electronic records and electronic signatures |
| `BOM` | Bill of materials |
| `I/O` | Input/output |
| `API` | Application programming interface |
| `P&ID` | Piping and instrumentation diagram |
| `PFD` | Process flow diagram |
| `MCC` | Motor control centre |
| `WMS` | Warehouse management system |
| `RUL` | Remaining useful life |
| `CAPA` | Corrective and preventive action |

---

## 1. Home Page (`/`)

### 1.1 Hero (`home.hero`)
- **Eyebrow:** `INDUSTRIAL TECHNOLOGY. DIGITAL SOLUTIONS.`
- **Title:** `Engineering Confidence.` *(accent: `Confidence.`)*
- **Subtitle:** `Industrial automation, connected operations, AI and software, engineered for manufacturing and regulated pharmaceutical environments.`
- **Primary CTA:** `Discuss Your Project` → `/contact`
- **Secondary CTA:** `Explore Our Services` → `/services`

### 1.2 Who We Are (`home.about`)
- **Eyebrow:** `WHO WE ARE`
- **Title:** `Technology that works where it matters.`
- **Paragraph 1:** `SAPHELON is an engineering and technology company in Pune. We help organisations address industrial, operational and digital challenges with practical, thoughtfully designed solutions.`
- **Paragraph 2:** `Our work brings together industrial automation, connectivity, software engineering and AI. For pharmaceutical organisations, we also offer computerised system validation and ongoing CSV AMC support.`
- **Paragraph 3:** `We understand your environment before we recommend a solution, because technology creates value only when it solves a real business need.`
- **Link:** `Learn More About Us →` (`/about`)
- **Image:** `/images/about-team-collaboration.jpg` · Badge: `Multi-Disciplinary Engineering Lab`

### 1.3 Core & Supporting Services (`home.services`)
- **Eyebrow:** `OUR CORE SERVICES`
- **Title:** `Integrated Engineering and Industrial Intelligence`
- **Subtitle:** `Four core automation and digital pillars backed by PLC panel engineering, multidisciplinary plant engineering, field commissioning, and pharma CSV.`
- **Explore Link:** `Explore All Services →` (`/services`)
- **Core Cards (`01`–`04`, each with `Learn More →`):**
  - `01` **Industrial & Process Automation:** `Custom automation flows, PLC/DCS programming (Siemens, Allen-Bradley, Mitsubishi), HMI/SCADA deployment, and field instrumentation with P&ID documentation.`
  - `02` **IIoT & Industrial Intelligence:** `5-layer OT-to-edge connectivity turning existing machines and meters into live OEE/MEE, downtime CAPA, and machine-level energy intelligence.`
  - `03` **AI, Vision & Immersive Analytics:** `AI/ML predictive maintenance, CCTV safety and operational Vision analytics, AR/VR digital twins, and technical RAG knowledge search.`
  - `04` **Software Solutions, WMS & Modernisation:** `Custom control modules, OEE/downtime portals, real-time Asset Traceability & WMS, OT/IT APIs, and phased modernisation of legacy tools.` *(cross-link: `Explore Legacy Modernisation →` `/services/application-modernisation`)*
- **Supporting Section:**
  - **Overline:** `ENGINEERING, FIELD & VALIDATION SERVICES`
  - **Title:** `Engineering, Field & Validation Services`
  - **Supporting Cards (`05`–`08`, each with `Learn More →`):**
    - `05` **PLC Control Panel Engineering:** `PLC-related control panel engineering, electrical schematics, GA layouts, I/O schedules, BOMs, and panel testing & FAT documentation.` *(no standalone panel manufacturing)*
    - `06` **Plant, Electrical & Mechanical Engineering:** `Plant layout simulation, HV/LV & MCC electrical design, arc flash studies, 3D CAD (AutoCAD/SolidWorks), HVAC, and thermal/stress analysis.`
    - `07` **Field Service, AMC & Verification:** `On-site commissioning and start-up, field instrumentation calibration, remote diagnostics, supply chain coordination, and SLA-backed AMC.`
    - `08` **Pharmaceutical & CSV Solutions:** `Structured Computer System Validation (CSV) and ongoing CSV AMC support—including periodic reviews, change control documentation, audit trail reviews, and re-qualification.`

### 1.4 Industrial Intelligence Pipeline (`home.pipeline`)
- **Eyebrow:** `INDUSTRIAL INTELLIGENCE FOR PLANTS`
- **Title:** `From Machine Signal to Shift-Level Decision`
- **Subtitle:** `Your plant already has sensors, PLCs, and energy meters running. Connect existing assets—without rip-and-replace—and turn live telemetry into action while the shift is still running.`
- **Image:** `/images/iiot-smart-factory.jpg` · Badge: `5-Layer Edge & OT Telemetry`
- **Steps:**
  - `01` **Control & Field:** `PLCs, DCS, instrumentation, meters and safety interlocks running processes reliably on the plant floor.`
  - `02` **Connect & Buffer:** `Industrial gateways speaking Modbus, OPC-UA, MQTT, PROFINET and EtherNet/IP—with edge data validation.`
  - `03` **Visualise & Energy:** `Live OEE/MEE, downtime CAPA, WMS traceability and machine-level energy intelligence across utilities.`
  - `04` **Predict & Train:** `AI/ML asset health scoring, Vision PPE/safety alerts, RAG knowledge search and AR/VR digital twins.`
- **Footer Note:** `Deploy one module or the full stack—on-premise, cloud, or air-gapped inside your OT network.`

### 1.5 Industries We Support (`home.industries`)
- **Eyebrow:** `INDUSTRIES WE SUPPORT`
- **Title:** `Built Around Your Industry’s Challenges`
- **Subtitle:** `From pharmaceuticals, oil & gas, and food & beverage to automotive, heavy engineering, and utilities, our engineering starts with the demands of your sector.`
- **Featured Cards (`featuredOnHome: true`, 4×2 Grid):**
  1. `Pharmaceuticals & Life Sciences` — `Controlled automation, digital record keeping, and structured computer system validation (CSV) and CSV AMC support engineered for regulated life-sciences facilities.`
  2. `Chemicals & Process Industries` — `Reliable batch and continuous control architectures, P&ID instrumentation, and safety interlocks designed for chemical synthesis, blending, and utility operations.`
  3. `Food & Beverage Manufacturing` — `High-speed bottling, packaging, CIP/SIP automation, live OEE/MEE tracking, and cold-chain energy intelligence engineered for food and beverage plants.`
  4. `Oil, Gas & Petrochemicals` — `Rugged field instrumentation, P&ID/Hook-Up engineering, PLC/DCS process control, HV/LV electrical studies, and remote telemetry for oil and gas assets.`
  5. `Automobile & Discrete Manufacturing` — `Assembly line automation, robotic cell integration, press/weld/paint shop telemetry, poka-yoke traceability, and real-time OEE monitoring for automotive OEMs and Tier-1/Tier-2 suppliers.`
  6. `Textile & Spinning/Weaving Mills` — `Precision drive and tension control, loom and spinning telemetry, humidification/HVAC automation, machine-level energy intelligence, and fabric lot traceability for textile mills.`
  7. `Energy & Power Utilities` — `HV/LV electrical engineering, substation design, MCC coordination, arc flash and grounding studies, and real-time power quality and solar-vs-grid telemetry.`
  8. `Water & Wastewater Utilities (WTP / ETP / RO)` — `Automated supervisory control and remote telemetry for Water Treatment Plants (WTP), Effluent Treatment Plants (ETP), and Reverse Osmosis (RO) systems.`
- **Link:** `View All 12 Industries →` (`/industries`)

### 1.7 Why SAPHELON (`home.why`)
- **Eyebrow:** `WHY SAPHELON`
- **Title:** `Engineered for Operational Results`
- **Points:**
  - `01` **Works with your existing machines:** `No rip-and-replace: connects across Modbus, OPC-UA, MQTT, PROFINET and major PLC/DCS platforms.`
  - `02` **Engineering and digital, together:** `Plant engineering, PLC panels, instrumentation, IIoT, software and AI delivered under one accountable team.`
  - `03` **Your data, your deployment choice:** `Deploy on-premise, in the cloud, or air-gapped inside your OT network alongside existing SCADA, CMMS and ERP.`
  - `04` **Deploy in weeks, scale with evidence:** `Start with one critical line, feeder or module, prove operational value, and expand systematically.`
  - `05` **Client-first execution & traceability:** `Multi-domain specialists delivering documented schematics, P&IDs, FAT/SAT records and SLA-backed support.`

### 1.8 Our Approach Strip (`home.approach`)
- **Overline:** `OUR DELIVERY PROCESS` *(eyebrow: `OUR APPROACH`)*
- **Title:** `A Structured Path from Idea to Impact`
- **Subtitle:** `A collaborative and transparent approach that turns your requirements into reliable, scalable solutions.`
- **CTA:** `Learn More About Our Approach` → `/our-approach`
- **Interactive Stations:**
  - `01` **Understand** (`Discovery Phase`) — `Discuss constraints, audit legacy systems, map data flows & define success criteria.` · Deliverable: `Requirement Traceability Matrix`
  - `02` **Design** (`Architecture Phase`) — `Plan hardware/software topology, specify components, and draft validation matrices.` · Deliverable: `Approved Functional Design (FDS)`
  - `03` **Implement** (`Execution Phase`) — `Program automation logic, build software pipelines, and conduct rigorous on-site tests.` · Deliverable: `FAT & SAT Verified System`
  - `04` **Support** (`Lifecycle Phase`) — `Deliver validation dossier, train plant operators, and maintain long-term reliability.` · Deliverable: `Commissioning Handover & AMC`

### 1.9 Closing CTA (`home.cta`)
- **Eyebrow:** `LET'S BUILD TOGETHER`
- **Title:** `Have an Engineering or Digital Challenge to Solve?`
- **Description:** `Tell us about your requirements. Our team will discuss the context, the outcomes you expect and a practical way forward.`
- **Primary CTA:** `Start a Conversation` → `/contact`
- **Secondary CTA:** `Email Us Directly` → `mailto:info@saphelon.com`

---

## 2. About Us — Unified with Company Overview (`/about`)

### 2.1 Split-Screen Hero & Company Snapshot Hub
- **Eyebrow:** `ABOUT SAPHELON`
- **Title:** `Built on Engineering. Driven by Possibility.` *(accent: `Possibility.`)*
- **Subtitle:** `We bring together industrial engineering, digital technology and a forward-looking approach to problem-solving, to support reliable operations, better information flow and continuous improvement.`
- **Company Snapshot & Domain Hub (4 Rows with Animated Stickers):**
  - `office`: `Saphelon Labs Private Limited` · *Incorporated in Pune, Maharashtra*
  - `location`: `Pune, Maharashtra, India` · *Engineering & Digital Delivery Hub*
  - `domains`: `4 Integrated Domains · 8 Capabilities` · *Full-Stack OT/IT & Software Delivery*
  - `compliance`: `GAMP 5 & 21 CFR Part 11 Aligned` · *Regulated Pharma & CSV Ready*

### 2.2 Split-Screen Who We Are + Mission & Vision
- **Media:** `/images/about-team-collaboration.jpg` · Badge: `Pune Engineering & Technology Lab` · Sticker: `engineering-lab`
- **Highlight Pills:** `8 Services` (`4 Domains`) · `Pune` (`Engineering Hub`) · `GAMP 5` (`Validation Support`)
- **Overline:** `WHO WE ARE` · **Title:** `Technology that works where it matters.`
- **Paragraph 1:** `Saphelon Labs Private Limited is a Pune-based company focused on industrial technology and digital solutions. Our services span industrial automation, IIoT (Industrial Internet of Things) and Industry 4.0, AI, software solutions & application modernisation, complemented by Annual Maintenance Contracts (AMC) and Computer System Validation (CSV) support for pharmaceutical environments.`
- **Paragraph 2:** `We believe successful technology starts with understanding how a business operates. By connecting technical requirements with operational priorities, we aim to build solutions that are relevant, usable and aligned with your objectives.`
- **Our Mission (`mission`):** `To help businesses address engineering and digital challenges through practical, reliable and thoughtfully designed technology solutions.`
- **Our Vision (`vision`):** `To be a trusted technology partner for industrial and pharmaceutical organisations as they modernise operations, connect systems and adopt new possibilities.`

### 2.3 Engineering Domains (`ENGINEERING DOMAINS — Capabilities Across the Full Operational Stack`)
1. **01 Control & Plant Engineering (`domain-control`)** — `PLC/DCS automation, instrumentation & P&IDs, PLC panel engineering, and multidisciplinary plant, electrical & mechanical engineering.`
   - `Industrial & Process Automation` (`/services/industrial-automation`) · `PLC Control Panel Engineering` (`/services/control-panel-design`) · `Plant, Electrical & Mechanical Engineering` (`/services/plant-engineering`)
2. **02 Connect & Analyse (`domain-connect`)** — `Industrial intelligence that turns existing machine, energy, and CCTV signals into shift-level decisions and predictive insights.`
   - `IIoT & Industrial Intelligence` (`/services/iiot-industry-4-0`) · `AI, Vision & Immersive Analytics` (`/services/artificial-intelligence`)
3. **03 Build & Modernise (`domain-build`)** — `Custom operational modules, OEE portals, Asset Traceability & WMS, and phased legacy application modernisation.`
   - `Software Solutions, WMS & Modernisation` (`/services/software-solutions`) · `Dedicated Legacy Modernisation Track` (`/services/application-modernisation`)
4. **04 Field Support & Assure (`domain-assure`)** — `Commissioning, calibration, remote diagnostics, SLA-backed Annual Maintenance Contracts (AMC), and regulated CSV validation.`
   - `Field Service, AMC & Verification` (`/services/technical-support-validation`) · `Pharmaceutical & CSV Solutions` (`/services/pharmaceutical-csv`)

### 2.4 Core Values (`What We Stand For`) & `Why SAPHELON` (The Name & The Mark)
- **Values (`OUR VALUES — What We Stand For`):**
  - `01` **Engineering Integrity (`value-integrity`):** `Decisions based on technical requirements, sound engineering practice and clear expectations.`
  - `02` **Practical Innovation (`value-innovation`):** `Technology chosen for a defined need, never for its own sake.`
  - `03` **Accountability (`value-accountability`):** `Clear deliverables, open communication and ownership of agreed commitments.`
  - `04` **Continuous Improvement (`value-improvement`):** `Better processes, usability and long-term maintainability for every solution delivered.`
- **The Name and The Mark (`THE NAME AND THE MARK — Why SAPHELON`):**
  - `The name draws on sapere, the Latin verb meaning to know, understand and apply wisdom. It reflects how we work: understand first, then build.`
  - `Our mark is a geometric S built from two identical halves. One stands for human understanding, the other for engineering precision, and the channel between them is the clear path we create by removing complexity.`

### 2.5 Methodology Strip (`How We Work`)
- **Overline:** `METHODOLOGY` · **Title:** `How We Work` · **Flow:** `Understand → Design → Implement → Support`
- **Body:** `We start from your process and your constraints, agree scope and acceptance criteria up front, and keep requirements, tests and decisions traceable through to handover.`
- **Button:** `See Our Approach` → `/our-approach`

### 2.6 Leadership (`LEADERSHIP — Leadership`) *(Currently hidden via `showSection: false`)*
- **Intro:** `SAPHELON's leadership combines deep engineering expertise, business strategy, and disciplined project delivery to build long-term customer partnerships.`
- **Profile 1 — Rakesh Jaiswal:**
  - **Portrait:** `/images/rakesh-jaiswal.jpeg`
  - **Role Pill:** `Founder & CEO`
  - **Title:** `Director, Business & Client Relations`
  - **Qualification:** `B.Tech in Electrical Engineering`
  - **Executive Bio:** `Rakesh Jaiswal leads business strategy, client partnerships, and enterprise delivery at Saphelon Labs Private Limited. With over ten years of hands-on leadership across complex industrial and regulated programmes, he has guided compliant, audit-ready engagements across pharmaceutical and manufacturing organisations—including Emcure Pharmaceuticals, Mylan Laboratories, Mondelēz International, and Cipla.`
- **Profile 2 — Vishal Bhurke:**
  - **Role Pill:** `Co-Founder & COO`
  - **Title:** `Director, Operations & Delivery`
  - **Executive Bio:** `Vishal Bhurke leads operational execution and project delivery at Saphelon Labs Private Limited. Focusing on structured execution, cross-functional coordination, and operational governance, he ensures every engineering engagement moves cleanly from defined requirements to reliable, maintainable production outcomes.`

### 2.7 Closing CTA
- **Heading:** `Let's Build the Right Solution for Your Business.`
- **Subtitle:** `Share your operational or digital requirements with our engineering team.`
- **Button:** `Discuss Your Project` → `/contact`

---

## 3. Services Hub (`/services`)

### 3.1 Split-Screen Hero & Domain Matrix
- **Eyebrow:** `OUR SERVICES`
- **Title:** `Integrated Engineering and Industrial Intelligence` *(accent: `Industrial Intelligence`)*
- **Subtitle:** `Eight equal engineering and digital services spanning automation, IIoT, AI, software & WMS, PLC panel engineering, plant engineering, field commissioning, and pharmaceutical CSV.`
- **Actions:** `Explore Core Pillars ↓` (`#core-pillars`) · `Not Sure Where to Start?` (`#solution-finder`)
- **8 Capabilities · 4 Technical Domains Matrix Card:** `01 Control & Plant Engineering` (`automation`) · `02 Connect & Analyse` (`iiot`) · `03 Build & Modernise` (`software`) · `04 Field Support & Assure` (`pharma-csv`)
- **Sticky Jump Bar:** `Core Services (01–04)` · `Engineering & Validation (05–08)` · `Solution Finder` · `Engagement Models`

### 3.2 Core Pillars (`#core-pillars` — 2×2 Enterprise Grid)
1. `01` **Industrial & Process Automation** (`/images/service-industrial-automation.jpg`, `automation`, `/services/industrial-automation`) — `Custom automation flows, PLC/DCS programming (Siemens, Allen-Bradley, Mitsubishi), HMI/SCADA deployment, and field instrumentation with P&ID documentation.`
2. `02` **IIoT & Industrial Intelligence** (`/images/iiot-smart-factory.jpg`, `iiot`, `/services/iiot-industry-4-0`) — `5-layer OT-to-edge connectivity turning existing machines and meters into live OEE/MEE, downtime CAPA, and machine-level energy intelligence.`
3. `03` **AI, Vision & Immersive Analytics** (`/images/service-artificial-intelligence.jpg`, `ai`, `/services/artificial-intelligence`) — `AI/ML predictive maintenance, CCTV safety and operational Vision analytics, AR/VR digital twins, and technical RAG knowledge search.`
4. `04` **Software Solutions, WMS & Modernisation** (`/images/service-software-solutions.jpg`, `software`, `/services/software-solutions`) — `Custom control modules, OEE/downtime portals, real-time Asset Traceability & WMS, OT/IT APIs, and phased modernisation of legacy tools.`

### 3.3 Engineering, Field & Validation Services (`#supporting-services` — 2×2 Grid)
5. `05` **PLC Control Panel Engineering** (`/images/service-control-panel-design.jpg`, `panel`, `/services/control-panel-design`) — `PLC-related control panel engineering, electrical schematics, GA layouts, I/O schedules, BOMs, and panel testing & FAT documentation.`
6. `06` **Plant, Electrical & Mechanical Engineering** (`/images/service-plant-engineering.jpg`, `plant`, `/services/plant-engineering`) — `Plant layout simulation, HV/LV & MCC electrical design, arc flash studies, 3D CAD (AutoCAD/SolidWorks), HVAC, and thermal/stress analysis.`
7. `07` **Field Service, AMC & Verification** (`/images/service-field-support-amc.jpg`, `amc`, `/services/technical-support-validation`) — `On-site commissioning and start-up, field instrumentation calibration, remote diagnostics, supply chain coordination, and SLA-backed AMC.`
8. `08` **Pharmaceutical & CSV Solutions** (`/images/service-pharmaceutical-csv.jpg`, `pharma-csv`, `/services/pharmaceutical-csv`) — `Structured Computer System Validation (CSV) and ongoing CSV AMC support—including periodic reviews, change control documentation, audit trail reviews, and re-qualification—for pharmaceutical and regulated environments.`

### 3.4 Not Sure Where to Start? (`#solution-finder` — 4×2 Scenario Grid)
- `Your plant needs PLC/DCS control, SCADA, or P&ID instrumentation engineering` (`automation`) → **View Industrial & Process Automation**
- `You want live OEE/MEE, downtime CAPA, and machine-level energy intelligence` (`iiot`) → **View IIoT & Industrial Intelligence**
- `You need predictive asset health, CCTV safety vision, AR/VR training, or RAG search` (`ai`) → **View AI, Vision & Immersive**
- `You need custom control dashboards, Asset Traceability & WMS, or legacy upgrades` (`software`) → **View Software, WMS & Modernisation**
- `You need PLC control panel schematics, GA layouts, BOMs, or FAT documentation` (`panel`) → **View PLC Panel Engineering**
- `You need plant simulation, HV/LV & MCC design, 3D CAD, HVAC, or stress analysis` (`plant`) → **View Plant, Electrical & Mechanical**
- `You need commissioning start-up, calibration, remote diagnostics, or preventive AMC` (`amc`) → **View Field Service, AMC & Verification**
- `You operate in a regulated pharmaceutical or life sciences environment` (`pharma-csv`) → **View Pharmaceutical & CSV**

### 3.6 How We Can Work Together (`#engagement-models` — 4-Column Matrix)
- `BEST FOR: EARLY DISCOVERY` (`review`) — **Assessment or Consultation**
- `BEST FOR: TURNKEY DELIVERY` (`engineering-lab`) — **Project-Based Engagement**
- `BEST FOR: SINGLE-LINE VALIDATION` (`value-improvement`) — **Pilot, Then Scale**
- `BEST FOR: LIFECYCLE UPTIME & CSV` (`amc`) — **Ongoing Support & AMC**

### 3.7 Closing CTA
- **Heading:** `Tell Us What You Need.` · **Subtitle:** `Share your technical challenge with our engineering team.` · **Button:** `Discuss Your Project` → `/contact`

---

## 4. Individual Service Detail Pages (`/services/:slug`)

### Shared Service Detail UI Labels
- **Overview Overline:** `SERVICE OVERVIEW`
- **Visual Mode Tabs:** `System Architecture` | `Engineering Environment`
- **Key Solutions Section:** Overline `DELIVERABLE TECHNICAL CAPABILITIES` · Title `Our Key Solutions` · Subtitle `Structured engineering capabilities delivered with transparent scope, concrete deliverables, and documented acceptance criteria:`
- **Outcomes Note:** `Strategic outcomes driven by disciplined execution:`
- **Framework Prefix:** `Framework Alignment: `
- **FAQ Overline:** `COMMON QUESTIONS`

### Service 01 — Industrial & Process Automation (`/services/industrial-automation`)
- **Image:** `/images/service-industrial-automation.jpg`
- **Promise:** `Custom Automation Flows. Field Instrumentation to Supervisory Control.`
- **Highlights:** `PLC / SCADA: Multi-Vendor` · `Batch Standard: ISA-88` · `Commissioning: FAT / SAT` · `Engineering Hub: Pune, India`
- **Key Solutions:** Custom Automation Flows & PLC/DCS Programming · HMI / SCADA Systems & Process Monitoring · Field Instrumentation & P&ID Documentation · Batch & Skid Automation (CIP/SIP & ISA-88) · Legacy PLC & SCADA Migration · Fieldbus Networking & FAT/SAT Commissioning
- **CTA:** `Ready to Modernise Your Control Systems?` → `Discuss an Automation Project`

### Service 02 — IIoT & Industrial Intelligence (`/services/iiot-industry-4-0`)
- **Image:** `/images/iiot-smart-factory.jpg`
- **Promise:** `Industrial Intelligence for Plants That Run on Data.`
- **Highlights:** `Edge Protocol: MQTT / OPC UA` · `Plant Visibility: Live OEE` · `Data Integrity: Store & Forward` · `Architecture: Cloud / On-Prem`
- **Key Solutions:** Smart Manufacturing & Process Excellence (OEE / MEE) · Energy Intelligence & Sustainability Monitoring · 5-Layer End-to-End Connectivity & Edge Intelligence · Electronic Logbooks (e-Logbooks) · Digital Weighing & Scale Integration · MES & ERP Data Connectivity
- **CTA:** `Ready to Connect Your Plant Floor?` → `Explore IIoT Solutions`

### Service 03 — AI, Vision & Immersive Analytics (`/services/artificial-intelligence`)
- **Image:** `/images/service-artificial-intelligence.jpg`
- **Promise:** `Predict Failures Early. Turn CCTV & SOPs into Actionable Intelligence.`
- **Highlights:** `Evaluation: Use-Case First` · `Analytics: Anomaly Detection` · `Knowledge: RAG Search` · `Deployment: Private / On-Prem`
- **Key Solutions:** AI/ML Predictive Maintenance & Asset Health · Vision IQ — Safety, Security & Operations Analytics · Immersive Intelligence — AR/VR & Digital Twins · Document Extraction & Batch Record Processing · RAG Knowledge Search & Technical Query · Use-Case Discovery & Data Readiness Audits
- **CTA:** `Explore Practical AI for Your Operations` → `Explore AI Opportunities`

### Service 04 — Software Solutions, WMS & Modernisation (`/services/software-solutions`)
- **Image:** `/images/service-software-solutions.jpg`
- **Promise:** `Custom Control Modules, WMS & Software Built Around Real Operations.`
- **Highlights:** `Frontend Stack: React / TypeScript` · `Integration: REST / WebSocket` · `Access Control: Granular RBAC` · `Deployment: Docker / Cloud`
- **Key Solutions:** Customised Control Modules & Dashboards · OEE, Downtime & Operational Reporting · Asset Traceability & Warehouse Management (WMS) · Digital Shift & Quality Checklists · OT / IT API Integrations · Application Modernisation & Refactoring
- **Cross-Reference:** Dedicated Application Modernisation programme available at `/services/application-modernisation`
- **CTA:** `Need Software Built or Modernised for Your Engineers?` → `Discuss a Software Requirement`

### Service 05 — PLC Control Panel Engineering (`/services/control-panel-design`)
- **Image:** `/images/service-control-panel-design.jpg`
- **Promise:** `PLC-Related Panel Engineering, Schematics & FAT Testing.`
- **Highlights:** `Electrical CAD: Standard-Compliant` · `Signal Safety: AC / DC Segregation` · `Deliverables: Complete BOM & GA` · `Fabrication: Partner-Built`
- **Key Solutions:** PLC Panel Specification & Requirement Review · Electrical Schematics & Single Line Diagrams · I/O Lists & Signal Conditioning · Panel Layout & General Arrangement (GA) · BOM & Component Selection · Wiring Schedules & As-Built Redlines · Panel Testing & FAT Documentation
- **CTA:** `Need Precision Control Panel Engineering?` → `Discuss Panel Design`

### Service 06 — Plant, Electrical & Mechanical Engineering (`/services/plant-engineering`)
- **Image:** `/images/service-plant-engineering.jpg`
- **Promise:** `Concept-to-Commissioning Multidisciplinary Plant Engineering.`
- **Highlights:** `Plant: Layout & Simulation` · `Electrical: HV/LV, MCC & Arc Flash` · `Mechanical: AutoCAD / SolidWorks` · `Audits: Energy & Thermal`
- **Key Solutions:** Plant Engineering & Process Simulation · Electrical Engineering Solutions (HV / LV & MCC) · Mechanical Engineering & Equipment Design · 3D CAD Modelling, Piping & Stress Analysis
- **CTA:** `Planning a Plant Expansion, Utility Upgrade, or Retrofit?` → `Discuss Plant Engineering`

### Service 07 — Field Service, AMC & Verification (`/services/technical-support-validation`)
- **Image:** `/images/service-field-support-amc.jpg`
- **Promise:** `On-Site Commissioning. Remote Diagnostics. SLA-Backed AMC.`
- **Highlights:** `AMC Coverage: Automation, OT/IT & CSV` · `Part 1: Support: Preventive & SLA` · `Part 2: Validate: FAT / SAT & Loop` · `Integrity: Traceable Evidence`
- **Key Solutions:** Commissioning & On-Site Expertise · Remote Diagnostics & Troubleshooting · Supply Chain, Calibration & Field Services · Annual Maintenance Contracts (AMC) & Health Checks · FAT & SAT Execution & Verification Dossiers
- **CTA:** `Need an AMC, Ongoing Support, or Acceptance Testing?` → `Discuss Support, AMC & Testing`

### Service 08 — Pharmaceutical & CSV Solutions (`/services/pharmaceutical-csv`)
- **Image:** `/images/service-pharmaceutical-csv.jpg`
- **Promise:** `Structured Validation & Ongoing CSV AMC Support for Computerised Systems.`
- **Intro:** `Computer System Validation (CSV) helps demonstrate that a computerised system is suitable for its intended use and meets applicable requirements. SAPHELON offers project-based CSV execution and ongoing CSV Annual Maintenance Contracts (AMC)—covering periodic reviews, change control documentation, audit trail reviews, and re-qualification support—for pharmaceutical and regulated environments.`
- **Highlights:** `Lifecycle: GAMP 5 V-Model` · `Data Integrity: 21 CFR Part 11` · `Qualification: IQ / OQ / PQ` · `Ongoing Support: CSV AMC`
- **Key Solutions:** GAMP 5 V-Model Lifecycle Support · Qualification Protocol Execution (IQ / OQ / PQ) · 21 CFR Part 11 Audit Trail & Access Reviews · Cleanroom BMS / EMS Monitoring Qualification · CSV Annual Maintenance Contracts (AMC) & Periodic Reviews · Validation Summary & Handover Dossiers
- **CTA:** `Need Validation or CSV AMC Support for Regulated Systems?` → `Discuss CSV Support`

### Dedicated Track — Application Modernisation (`/services/application-modernisation`)
- **Promise:** `Keep What Works. Improve What Holds You Back.`
- **Highlights:** `Approach: Phased Cutover` · `Business Logic: Documented & Verified` · `Tech Stack: React / Web / APIs` · `Validation: Pharma-Ready (CSV)`
- **Key Solutions:** Application Assessment & Code Audit · Migration to Modern Web Platforms · User Interface (UI) Refresh & Usability · API Enablement & System Integration · Database & Data Migration · Performance, Security & Maintainability · Documentation & Knowledge Capture · Phased Delivery & Risk-Managed Cutover
- **CTA:** `Ready to Modernise Your Legacy Tools?` → `Discuss Application Modernisation`

---

## 5. Industries (`/industries`)

- **Split-Screen Hero (`INDUSTRIES WE SUPPORT`):** `Engineering & Intelligence Across 13 Sectors` + **Sector Coverage Matrix (`13 TARGET SECTORS`)** with quick-jump anchors (`01`–`13`).
- **Sticky Hierarchical Sector Filter Bar:** `All Sectors (13)` · `Process & Regulated` · `Manufacturing, Textile & OEM` · `Utilities & Infrastructure` + individual sector pills.
- **Sector Hierarchy (13 Sectors across 3 Clusters):**
  - *Process & Regulated (`01`–`04`):* Pharmaceuticals & Life Sciences (`/images/pharma-csv-facility.jpg`) · Chemicals & Process Industries (`/images/industry-chemicals.jpg`) · Food & Beverage Manufacturing (`/images/industry-food-beverage.jpg`) · Oil, Gas & Petrochemicals (`/images/industry-oil-gas.jpg`)
  - *Manufacturing, Textile & OEM (`05`–`09`):* Automobile & Discrete Manufacturing (`/images/industry-automobile-manufacturing.jpg`) · Textile & Spinning/Weaving Mills (`/images/industry-textile.jpg`) · OEM Machine Builders & Industrial Equipment (`/images/industry-oem-machinery.jpg`) · Heavy Engineering & Capital Equipment (`/images/industry-heavy-engineering.jpg`) · Pulp & Paper Processing (`/images/industry-pulp-paper.jpg`)
  - *Utilities, Infrastructure & Digital (`10`–`13`):* Energy & Power Utilities (`/images/industry-energy-utilities.jpg`) · Water & Wastewater Utilities (WTP / ETP / RO) (`/images/industry-water-utilities.jpg`) · Civil Construction & Infrastructure Projects (`/images/industry-infrastructure.jpg`) · Digitally Transforming Enterprises (`/images/service-immersive-intelligence.jpg`)
- **Note:** Home page displays 8 featured sectors (`featuredOnHome: true`) in a balanced 4×2 grid and links to `/industries` for all 13 sectors.

---

## 6. Our Approach (`/our-approach`)

- **Split-Screen Hero (`OUR APPROACH`):** `A Clear Process. A Defined Scope. A Practical Outcome.` + **Project Governance & Quality Gates (`4-GATE FRAMEWORK`)**:
  - `GATE 01` — **Scope & URS Lock:** `Requirements & acceptance criteria agreed before build`
  - `GATE 02` — **Design Freeze (FDS / Schematics):** `Traceable architecture & compliance sign-off`
  - `GATE 03` — **FAT & SAT Verification:** `Documented factory & site acceptance testing`
  - `GATE 04` — **Handover & AMC Readiness:** `As-built dossier, operator training & SLA support`
- **4 Phases / 6 Stages & Deliverable Chips:**
  - `01 Understand`: `Site & Legacy Audit` · `User Requirement Specification (URS)` · `Defined Scope & Timeline`
  - `02 Design`: `Functional Design Spec (FDS)` · `Electrical Schematics & I/O List` · `Requirement Traceability Matrix (RTM)`
  - `03 Implement`: `PLC / SCADA / Web Build` · `FAT & SAT Test Protocols` · `Deviation & Issue Log`
  - `04 Support`: `As-Built & Validation Dossier` · `Operator & Admin Training` · `AMC & Preventive Health SLA`
- **Delivery Tracks (`Tailored to Your Regulatory Environment`):**
  - `Track A — Industrial Automation, OT/IT & Software`: Minimal line downtime, phased legacy cutovers, FAT/SAT performance verification, and rapid ROI.
  - `Track B — Regulated Pharmaceutical & CSV (GAMP 5)`: V-Model lifecycle documentation (`URS`, `FS`, `DQ`, `IQ/OQ/PQ`, `RTM`), 21 CFR Part 11 audit trails, and QA-ready handover dossiers.
- **How We Define Project Success & Delivery Principles:** 5 structured governance cards per column (On-Time Milestone Delivery, Specification Conformance, Auditable Documentation, Verified Acceptance Testing, Operational Alignment; Risk-Based Planning, End-to-End Traceability, Security & Data Integrity, Practical Plant Integration, Transparent Change Control).
- **Engagement Models (`BEST FOR` + `Typical Output`):**
  - `BEST FOR: EARLY DISCOVERY & AUDITS` — **Assessment or Consultation** · *Typical Output:* `Feasibility Report, Architecture Options & Fixed-Scope Proposal`
  - `BEST FOR: TURNKEY DELIVERY` — **Project-Based Engagement** · *Typical Output:* `Turnkey System Build, FAT/SAT Sign-Offs & As-Built Dossier`
  - `BEST FOR: SINGLE-LINE VALIDATION` — **Pilot, Then Scale** · *Typical Output:* `Live Single-Line Pilot, Measured KPIs & Rollout Roadmap`
  - `BEST FOR: POST-GO-LIVE RELIABILITY & CSV` — **Ongoing Support & Annual Maintenance Contracts (AMC)** · *Typical Output:* `Preventive Health Reports, SLA Logs & Periodic CSV Reviews`

---

## 7. Careers (`/careers`)

- **Split-Screen Hero (`CAREERS AT SAPHELON`):** `Build Practical Engineering & Digital Solutions.` with `"Explore Open Tracks →"` (`#talent-pool`) and `"Our Culture & Environment"` (`#culture`) buttons alongside the **Pune Engineering Lab & Culture** 4-row card (`location`, `domains`, `engineering-lab`, `careers`).
- **4 Pillars (`WHY SAPHELON — An Environment Built for Real Technical Craft`):** `01 Real Engineering Problems` (`domain-control`) · `02 Build Under One Roof` (`domains`) · `03 Clear Ownership` (`value-accountability`) · `04 A Growing Engineering-Led Company` (`value-improvement`).
- **Culture & Expectations (2-Column Architectural Cards):** **How We Work** (`checklist`: *Problem First*, *Rigorous Documentation*, *Design Architecture*, *Collaborative Craft*) & **What We Look For** (`careers`).
- **How We Hire (Connected 4-Stage Horizontal Timeline):** `Stage 01 Profile Review` (`review`) → `Stage 02 Technical Discussion` (`call`) → `Stage 03 Practical Exercise` (`engineering-lab`) → `Stage 04 Offer & Welcome` (`propose`).
- **General Engineering Talent Pool (`#talent-pool` — 8 Clickable Tracks):** `Industrial Automation Engineer` · `Electrical & Control Panel Designer` · `IIoT & Edge Connectivity Engineer` · `Full-Stack Web Developer` · `Industrial AI & Data Analytics Engineer` · `Computer System Validation (CSV) Engineer` · `Field Commissioning & FAT/SAT Engineer` · `Technical Support & AMC Engineer`.
- **Split Application Section (`#apply-form`):** Application Tips & Direct Desks (`careers@saphelon.com` / `info@saphelon.com`) + Engineering Profile Form synced with the 8 open tracks, supporting Netlify Forms `multipart/form-data` CV/Resume file uploads (`.pdf`, `.doc`, `.docx`, max `10 MB`) alongside an optional Drive link/note.

---

## 8. Contact Us (`/contact`)

- **Split-Screen Hero (`GET IN TOUCH`):** `Let's Talk About Your Next Project.` with a `256px` animated `consultation` vector showcase and 3 floating trust pills (`24–48H Response` · `Technical Review` · `Zero-Obligation Consult`).
- **Company:** `Saphelon Labs Private Limited` · `Pune, Maharashtra, India` · `info@saphelon.com` · `+91 99889 97808 / +91 7028242253` (`office` badge).
- **What Happens Next (Connected Timeline):** `01 We Review` (`review`) · `02 We Reach Out` (`call`) · `03 We Propose` (`propose`).
- **Helpful to Include (`checklist`):** Industry/domain, equipment/process, target improvement/AMC/validation scope, timeline/constraints.
- **Service Dropdown Options:** `Industrial Automation` · `IIoT & Industry 4.0` · `Artificial Intelligence` · `Software Solutions & Application Modernisation` · `Control Panel Design` · `Technical Support, AMC & Validation` · `Pharmaceutical & CSV Solutions` · `Multiple / Not Sure Yet`
- **Industry Dropdown Options:** `Pharmaceuticals & Life Sciences` · `Automobile & Discrete Manufacturing` · `Chemicals & Process Industries` · `Water & Wastewater Utilities (WTP / ETP / RO)` · `OEM Machine Builders & Industrial Equipment` · `Digitally Transforming Businesses` · `Other`
- **Preferred Method of Contact Pills:** `Email` · `Phone` · `Video Call` + Confidentiality reassurance footer (`Secure data handling. All enquiries are held in strict confidentiality.`).
- **Direct Channels & Support Strip (3 Columns):**
  - `General & Project Enquiries` (`email`): `info@saphelon.com` · *Typical 24-hour engineering response*
  - `Careers & Engineering Roles` (`careers`): `Explore open positions at our Pune lab →` (`/careers`)
  - `AMC & SLA Client Support` (`amc`): `+91 99889 97808` · *Priority support for active Automation, OT/IT & CSV AMC clients*

---

## 9. Legal Pages & 404

- **Privacy Policy (`/privacy-policy`):** DPDP Act 2023 (India) disclosures, enquiry & applicant retention (12 months), Data Grievance Officer `info@saphelon.com`.
- **Terms of Use (`/terms-of-use`):** Intellectual property, informational scope, limitation of liability, Pune, Maharashtra, India jurisdiction.
- **404 Not Found (`*`):** `This Page Could Not Be Found.`

---

## 10. Brand & Logo Guidelines (`/guidelines`)

- **Sections:** Cover · `01` The Mark · `02` Construction (`25.9°` incline, `7 : 9` proportion) · `03` Logo Lockups · `04` Clear Space (`4x`) · `05` Colour · `06` Typography (`Manrope`) · `07` Misuse

---

## 11. SEO Metadata (All 19 Routes)

| Route | Title | Meta Description |
| --- | --- | --- |
| `/` | `SAPHELON \| Industrial Automation, IIoT, AI & CSV Solutions, Pune` | `Pune-based engineering company delivering PLC/SCADA automation, IIoT, AI, custom software, AMC and pharmaceutical CSV validation support. Discuss your project.` |
| `/about` | `About SAPHELON \| Company Overview, Capabilities & Leadership` | `Learn about Saphelon Labs Private Limited in Pune: our engineering domains, mission, values, delivery methodology, and leadership team.` |
| `/services` | `Engineering & Digital Services \| SAPHELON` | `Industrial automation, IIoT, AI, software & application modernisation, control panel design, AMC and CSV services from Pune, India. Explore all 8 services.` |
| `/services/industrial-automation` | `Industrial Automation: PLC, SCADA, HMI \| SAPHELON` | `PLC, SCADA and HMI engineering, control integration, FAT/SAT and commissioning support for industrial environments in India.` |
| `/services/iiot-industry-4-0` | `IIoT & Industry 4.0 Solutions \| SAPHELON` | `Machine connectivity, real-time dashboards, OEE and MES integration support for smarter, more visible manufacturing operations.` |
| `/services/artificial-intelligence` | `Industrial & Business AI Solutions \| SAPHELON` | `Use-case-driven AI for equipment data, documents and workflows: discovery, feasibility, solution design and integration.` |
| `/services/software-solutions` | `Software Solutions & Application Modernisation \| SAPHELON` | `Custom web applications, dashboards, workflow tools, OT/IT integrations, and phased legacy application modernisation built for your teams.` |
| `/services/control-panel-design` | `Control Panel Design & Schematics \| SAPHELON` | `Electrical schematics, panel layouts, BOM component selection, and wiring documentation engineered in Pune, India.` |
| `/services/application-modernisation` | `Application Modernisation & Migration \| SAPHELON` | `Modernise legacy internal tools, databases, and enterprise software to secure web platforms with zero unplanned downtime.` |
| `/services/technical-support-validation` | `Technical Support, AMC & Validation \| SAPHELON` | `Annual Maintenance Contracts (AMC) for Automation, OT/IT & CSV, preventive system health checks, troubleshooting, and FAT/SAT verification records.` |
| `/services/pharmaceutical-csv` | `Pharmaceutical CSV & CSV AMC Support \| SAPHELON` | `GAMP 5-aligned CSV and CSV AMC support in India: URS/FS, IQ/OQ/PQ, 21 CFR Part 11 reviews, periodic reviews and re-qualification. We support; your QA approves.` |
| `/industries` | `Industries We Support \| SAPHELON` | `Technology and engineering services for pharmaceutical, automobile & discrete manufacturing, chemical, water utilities, and OEM businesses.` |
| `/our-approach` | `Our Project Delivery Approach \| SAPHELON` | `See how SAPHELON handles requirements, planning, implementation, verification, handover, and AMC on every project.` |
| `/careers` | `Careers at SAPHELON \| Engineering & Tech Jobs in Pune` | `Explore engineering careers at SAPHELON in Pune. Join our team in industrial automation, IIoT, software engineering, AI, and CSV validation.` |
| `/contact` | `Contact SAPHELON \| Business Enquiries` | `Contact SAPHELON in Pune, India, to discuss automation, IIoT, AI, software modernisation, AMC, or CSV requirements.` |
| `/privacy-policy` | `Privacy Policy \| SAPHELON` | `Privacy Policy for Saphelon Lab Private Limited, outlining personal data processing under the DPDP Act 2023.` |
| `/terms-of-use` | `Terms of Use \| SAPHELON` | `Terms of Use governing access to the website of Saphelon Lab Private Limited.` |
| `/guidelines` | `Brand Guidelines \| SAPHELON` | `Brand identity, typography, color palette, and official logo guidelines for SAPHELON LABS PRIVATE LIMITED.` |
| `*` (404) | `Page Not Found \| SAPHELON` | `The requested page could not be found. Navigate back to SAPHELON home or services.` |
