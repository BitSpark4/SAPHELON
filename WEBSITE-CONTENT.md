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
  - [Service 01 — Industrial Automation](#service-01--industrial-automation-servicesindustrial-automation)
  - [Service 02 — IIoT & Industry 4.0](#service-02--iiot--industry-40-servicesiiot-industry-4-0)
  - [Service 03 — Artificial Intelligence](#service-03--artificial-intelligence-servicesartificial-intelligence)
  - [Service 04 — Software Solutions & Application Modernisation](#service-04--software-solutions--application-modernisation-servicessoftware-solutions)
  - [Service 05 — Control Panel Design](#service-05--control-panel-design-servicescontrol-panel-design)
  - [Service 06 — Application Modernisation](#service-06--application-modernisation-servicesapplication-modernisation)
  - [Service 07 — Technical Support, AMC & Validation](#service-07--technical-support-amc--validation-servicestechnical-support-validation)
  - [Service 08 — Pharmaceutical & CSV Solutions](#service-08--pharmaceutical--csv-solutions-servicespharmaceutical-csv)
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
    1. `Industrial Automation` (`/services/industrial-automation`)
    2. `IIoT & Industry 4.0` (`/services/iiot-industry-4-0`)
    3. `Artificial Intelligence` (`/services/artificial-intelligence`)
    4. `Software Solutions & Application Modernisation` (`/services/software-solutions`)
  - *Supporting Services:*
    5. `Control Panel Design` (`/services/control-panel-design`)
    6. `Application Modernisation` (`/services/application-modernisation`)
    7. `Technical Support, AMC & Validation` (`/services/technical-support-validation`)
  - *Specialised:*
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
- **Title:** `Integrated Engineering and Digital Solutions`
- **Subtitle:** `Four service pillars to help you operate efficiently, make better use of data and prepare for what comes next.`
- **Explore Link:** `Explore All Services →` (`/services`)
- **Core Cards (`01`–`04`, each with `Learn More →`):**
  - `01` **Industrial Automation:** `Control system engineering, integration and commissioning support for industrial environments.`
  - `02` **IIoT & Industry 4.0:** `Industrial Internet of Things (IIoT) connectivity, real-time dashboards and smart-manufacturing foundations that make plant data useful.`
  - `03` **Artificial Intelligence:** `Practical AI for equipment data, documents and workflows, chosen by use case, not by trend.`
  - `04` **Software Solutions & Application Modernisation:** `Custom web applications, operational dashboards, workflow tools, and phased modernisation of legacy desktop tools, databases, and spreadsheets into secure, maintainable web platforms.` *(cross-link: `Explore Application Modernisation →` `/services/application-modernisation`)*
- **Supporting Section:**
  - **Overline:** `TARGETED ENGINEERING DISCIPLINES`
  - **Title:** `Supporting Services`
  - **Supporting Cards (`05`–`07`, each with `Learn More →`):**
    - `05` **Control Panel Design:** `Electrical schematics, GA layouts, I/O schedules, BOM specifications, and wiring documentation engineered before build.`
    - `06` **Application Modernisation:** `Refactoring legacy desktop tools, databases, and spreadsheets into secure, maintainable web applications in phased cutovers.`
    - `07` **Technical Support, AMC & Validation:** `Annual Maintenance Contracts (AMC) for Automation, OT/IT Infrastructure, and Computer System Validation (CSV), alongside preventive health checks, troubleshooting, and structured FAT/SAT verification.`

### 1.4 From Plant Floor to Decision Pipeline (`home.pipeline`)
- **Eyebrow:** `FROM PLANT FLOOR TO DECISION`
- **Title:** `From Machine Signal to Business Decision`
- **Subtitle:** `Automation, connectivity, software and AI work best as one connected path. We can help at any step, or across all of them.`
- **Image:** `/images/iiot-smart-factory.jpg` · Badge: `Plant Floor Telemetry Active`
- **Steps:**
  - `01` **Control:** `Controllers, supervisory systems and operator screens that run your process reliably.`
  - `02` **Connect:** `Sensors, gateways and edge data collection that bring machine data out of the plant.`
  - `03` **Visualise:** `Dashboards, alerts and performance views that make operations visible.`
  - `04` **Analyse:** `AI-assisted analysis that helps teams spot patterns and anomalies earlier.`
- **Footer Note:** `Start with a single step. Grow as your priorities and budget allow.`

### 1.5 Pharmaceutical & CSV Solutions Band (`home.csv`)
- **Eyebrow:** `PHARMACEUTICAL CSV CAPABILITY`
- **Title:** `Pharmaceutical & CSV Solutions`
- **Tagline:** `Automation that is built to be validated.`
- **Description:** `We provide Computer System Validation (CSV) and ongoing CSV Annual Maintenance Contract (AMC) support for pharmaceutical and regulated environments—focused on documented evidence, intended use, risk-based testing, periodic review, change control documentation, audit trail review, and re-qualification support.`
- **Image:** `/images/pharma-csv-facility.jpg` · Badge: `GAMP 5 & 21 CFR Part 11 Aligned`
- **Steps / Chips:** `01 Validation Planning` · `02 Requirements & Traceability` · `03 Risk-Based Testing & Re-Qualification` · `04 CSV AMC: Periodic & Audit Trail Review`
- **CTA:** `Explore Pharmaceutical & CSV Solutions` → `/services/pharmaceutical-csv`

### 1.6 Industries We Support (`home.industries`)
- **Eyebrow:** `INDUSTRIES WE SUPPORT`
- **Title:** `Built Around Your Industry’s Challenges`
- **Subtitle:** `From pharmaceuticals and automotive manufacturing to process industries, our solutions start from the challenges of your sector.`
- **Cards (from Industries List):**
  1. `Pharmaceuticals & Life Sciences` — `Controlled automation, digital record keeping, and structured computer system validation (CSV) and CSV AMC support engineered for regulated life-sciences facilities.`
  2. `Automobile & Discrete Manufacturing` — `Assembly line automation, robotic cell integration, press/weld/paint shop telemetry, poka-yoke and part traceability systems, and real-time OEE monitoring for automotive OEMs and Tier-1/Tier-2 suppliers alongside discrete manufacturing operations.`
  3. `Chemicals & Process Industries` — `Reliable batch and continuous control architectures designed for demanding chemical synthesis, blending, and utility operations.`
  4. `Water & Wastewater Utilities (WTP / ETP / RO)` — `Automated supervisory control and remote telemetry for Water Treatment Plants (WTP), Effluent Treatment Plants (ETP), and Reverse Osmosis (RO) systems.`
  5. `OEM Machine Builders & Industrial Equipment` — `Custom control system engineering, standardised electrical schematics, and digital interface software for Original Equipment Manufacturers (OEMs).`
  6. `Digitally Transforming Businesses` — `Pragmatic software development, application modernisation, operational dashboards, and practical AI discovery to modernise legacy workflows and data flow.`
- **Link:** `View All Industries →` (`/industries`)

### 1.7 Why SAPHELON (`home.why`)
- **Eyebrow:** `WHY SAPHELON`
- **Title:** `A Practical Partner for Technical Work`
- **Points:**
  - `01` **Problem first:** `We understand the requirement before proposing a solution.`
  - `02` **Engineering and digital, together:** `Control systems, connectivity, software and AI coordinated around your operating goals.`
  - `03` **Scope-driven delivery:** `Deliverables, responsibilities and acceptance criteria agreed up front.`
  - `04` **Documentation you can trace:** `Requirements, tests, decisions and handover records kept clear.`
  - `05` **Start small, scale with evidence:** `Begin with an assessment or pilot, then grow by priority and budget.`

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
1. **01 Control (`domain-control`)** — `Control system engineering, electrical schematics, and field device integration that run physical processes safely and consistently.`
   - `Industrial Automation` (`/services/industrial-automation`) · `Control Panel Design` (`/services/control-panel-design`)
2. **02 Connect & Analyse (`domain-connect`)** — `Getting useful operational data out of plant equipment and using practical analytics and AI to support better decisions.`
   - `IIoT & Industry 4.0` (`/services/iiot-industry-4-0`) · `Artificial Intelligence` (`/services/artificial-intelligence`)
3. **03 Build (`domain-build`)** — `Custom web software and phased application modernisation that replace spreadsheet bottlenecks with structured, maintainable tools.`
   - `Software Solutions & Application Modernisation` (`/services/software-solutions`) · `Application Modernisation` (`/services/application-modernisation`)
4. **04 Support & Assure (`domain-assure`)** — `Keeping systems running through Annual Maintenance Contracts (AMC), routine health checks, structured verification, and regulatory validation.`
   - `Technical Support, AMC & Validation` (`/services/technical-support-validation`) · `Pharmaceutical & CSV Solutions` (`/services/pharmaceutical-csv`)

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

### 2.6 Leadership (`LEADERSHIP — Leadership`)
- **Intro:** `SAPHELON's leadership combines hands-on industrial automation, OT/IT systems architecture, pharmaceutical validation, and disciplined project delivery to build long-term customer partnerships.`
- **Profile 1 — Rakesh Jaiswal:**
  - **Portrait:** `/images/rakesh-jaiswal.jpeg`
  - **Title:** `Founder & CEO · Director, Business & Client Relations`
  - **Qualification & Experience:** `B.Tech in Electrical Engineering · 10+ Years in Industrial Automation, Industry 4.0 & Pharma IT`
  - **Executive Bio:** `Rakesh Jaiswal leads business strategy, client partnerships, and automation architecture at Saphelon Labs Private Limited. With over ten years of hands-on experience bridging plant-floor PLC/SCADA systems with enterprise MES, LIMS, and cloud-native Industry 4.0 platforms, he has delivered compliant, audit-ready solutions across regulated pharmaceutical and industrial manufacturing facilities—including Emcure Pharmaceuticals, Mylan Laboratories, Mondelēz International, and Cipla.`
  - **Highlights / Tags:** `Industry 4.0 & OT/IT` · `PLC / SCADA / MES / LIMS` · `21 CFR Part 11 & GMP` · `IQ / OQ / PQ & CSV`
- **Profile 2 — Vishal Bhurke:**
  - **Title:** `Co-Founder & COO · Director, Operations & Delivery`
  - **Qualification:** `Software Engineering & Full-Stack Architecture · Operations & Digital Delivery`
  - **Executive Bio:** `Vishal Bhurke leads operational execution, software engineering, and digital solution delivery at Saphelon Labs Private Limited. Specialising in modern web platforms, real-time IIoT dashboards, cloud-to-plant integrations, and legacy application modernisation, he ensures engineering projects move cleanly from defined requirements to reliable, maintainable production systems.`
  - **Highlights / Tags:** `Full-Stack Architecture` · `IIoT Platforms` · `Application Modernisation` · `Operational Delivery`

### 2.7 Closing CTA
- **Heading:** `Let's Build the Right Solution for Your Business.`
- **Subtitle:** `Share your operational or digital requirements with our engineering team.`
- **Button:** `Discuss Your Project` → `/contact`

---

## 3. Services Hub (`/services`)

### 3.1 Split-Screen Hero & Domain Matrix
- **Eyebrow:** `OUR SERVICES`
- **Title:** `Integrated Engineering and Digital Solutions` *(accent: `Digital Solutions`)*
- **Subtitle:** `From the plant floor to executive dashboards, our services address technical challenges across industrial operations and business workflows. Four core pillars are reinforced by three targeted supporting services—including Annual Maintenance Contracts (AMC)—and our specialised pharmaceutical computer system validation practice.`
- **Actions:** `Explore Core Pillars ↓` (`#core-pillars`) · `Not Sure Where to Start?` (`#solution-finder`)
- **8 Capabilities · 4 Technical Domains Matrix Card:** `01 Control` (`automation`) · `02 Connect & Analyse` (`iiot`) · `03 Build` (`software`) · `04 Assure & Maintain` (`pharma-csv`)
- **Sticky Jump Bar:** `Core Pillars (01–04)` · `Supporting Disciplines (05–07)` · `Pharma & CSV (08)` · `Solution Finder` · `Engagement Models`

### 3.2 Core Pillars (`#core-pillars` — 2×2 Enterprise Grid)
1. `01` **Industrial Automation** (`/images/service-industrial-automation.jpg`, `automation`, `/services/industrial-automation`) — `Control system engineering, integration and commissioning support for industrial environments.`
2. `02` **IIoT & Industry 4.0** (`/images/iiot-smart-factory.jpg`, `iiot`, `/services/iiot-industry-4-0`) — `Industrial Internet of Things (IIoT) connectivity, real-time dashboards and smart-manufacturing foundations that make plant data useful.`
3. `03` **Artificial Intelligence** (`/images/service-artificial-intelligence.jpg`, `ai`, `/services/artificial-intelligence`) — `Practical AI for equipment data, documents and workflows, chosen by use case, not by trend.`
4. `04` **Software Solutions & Application Modernisation** (`/images/service-software-solutions.jpg`, `software`, `/services/software-solutions`) — `Custom web applications, operational dashboards, workflow tools, and phased modernisation of legacy desktop tools, databases, and spreadsheets into secure, maintainable web platforms.`

### 3.3 Supporting Services (`#supporting-services` — 3-Column Grid)
5. `05` **Control Panel Design** (`panel`, `/services/control-panel-design`) — `Electrical schematics, GA layouts, I/O schedules, BOM specifications, and wiring documentation engineered before build.`
6. `06` **Application Modernisation** (`modernisation`, `/services/application-modernisation`) — `Refactoring legacy desktop tools, databases, and spreadsheets into secure, maintainable web applications in phased cutovers.`
7. `07` **Technical Support, AMC & Validation** (`amc`, `/services/technical-support-validation`) — `Annual Maintenance Contracts (AMC) for Automation, OT/IT Infrastructure, and Computer System Validation (CSV), alongside preventive health checks, troubleshooting, and structured FAT/SAT verification.`

### 3.4 Specialised Practice Band (`#pharma-csv` — Service 08)
- **Badge:** `SPECIALISED PRACTICE · SERVICE 08`
- **Title:** `Pharmaceutical & CSV Solutions` (`/services/pharmaceutical-csv`, photo `/images/pharma-csv-facility.jpg`, `pharma-csv`)
- **Description:** `Structured Computer System Validation (CSV) and ongoing CSV AMC support—including periodic reviews, change control documentation, audit trail reviews, and re-qualification—for pharmaceutical and regulated environments.`
- **Scope Notice:** `Explicit QA Sign-Off Boundary: SAPHELON provides structured technical, validation, and ongoing CSV AMC support aligned with GAMP 5 and 21 CFR Part 11. Final release, qualification sign-offs, and compliance endorsement remain the responsibility of your Quality Assurance unit.`
- **CTA:** `Explore CSV Solutions` → `/services/pharmaceutical-csv`

### 3.5 Not Sure Where to Start? (`#solution-finder` — 4×2 Scenario Grid)
- `Your equipment needs better control or integration` (`automation`) → **View Industrial Automation**
- `You want to see what your machines and plant are doing` (`iiot`) → **View IIoT & Industry 4.0**
- `You have data or documents that people spend too long searching` (`ai`) → **View Artificial Intelligence**
- `You need a tool built around your own workflow or legacy software modernised` (`software`) → **View Software & Modernisation**
- `You need clean electrical schematics or panel engineering` (`panel`) → **View Control Panel Design**
- `Your existing desktop software or spreadsheet macro is slow or hard to maintain` (`modernisation`) → **View Application Modernisation**
- `You need an Annual Maintenance Contract (AMC), troubleshooting, or FAT/SAT verification` (`amc`) → **View Support, AMC & Validation**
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

### Service 01 — Industrial Automation (`/services/industrial-automation`)
- **Promise:** `Improve Control. Strengthen Operations.`
- **Highlights:** `PLC / SCADA: Multi-Vendor` · `Batch Standard: ISA-88` · `Commissioning: FAT / SAT` · `Engineering Hub: Pune, India`
- **Key Solutions:** PLC, SCADA & HMI Engineering · Batch & Skid Automation (CIP/SIP & ISA-88) · Legacy PLC & SCADA Migration · Control Panel Schematics & Partner Integration · FAT / SAT & Commissioning Support · Fieldbus & Device Communication
- **CTA:** `Ready to Modernise Your Control Systems?` → `Discuss an Automation Project`

### Service 02 — IIoT & Industry 4.0 (`/services/iiot-industry-4-0`)
- **Promise:** `Connect Equipment. Make Data Useful.`
- **Highlights:** `Edge Protocol: MQTT / OPC UA` · `Plant Visibility: Live OEE` · `Data Integrity: Store & Forward` · `Architecture: Cloud / On-Prem`
- **Key Solutions:** Edge Gateways & Sensor Integration · Real-Time OEE & Production Dashboards · Electronic Logbooks (e-Logbooks) · Digital Weighing & Scale Integration · MES & ERP Data Connectivity · Condition Monitoring & Automated Alerts
- **CTA:** `Ready to Connect Your Plant Floor?` → `Explore IIoT Solutions`

### Service 03 — Artificial Intelligence (`/services/artificial-intelligence`)
- **Promise:** `Apply AI Where It Creates Value.`
- **Highlights:** `Evaluation: Use-Case First` · `Analytics: Anomaly Detection` · `Knowledge: RAG Search` · `Deployment: Private / On-Prem`
- **Key Solutions:** Industrial Use-Case Discovery & Feasibility · Equipment Anomaly & Pattern Analytics · Vision-Based Quality Inspection Concepts · Document Extraction & Information Processing · RAG Knowledge Search & Technical Query · Operational Workflow & AI Integration
- **CTA:** `Explore Practical AI for Your Operations` → `Explore AI Opportunities`

### Service 04 — Software Solutions & Application Modernisation (`/services/software-solutions`)
- **Promise:** `Software Designed Around Real Workflows.`
- **Highlights:** `Frontend Stack: React / TypeScript` · `Integration: REST / WebSocket` · `Access Control: Granular RBAC` · `Deployment: Docker / Cloud`
- **Key Solutions:** Custom Web Applications · Operational Reporting Dashboards · Digital Shift & Quality Checklists · OT / IT API Integrations · Data-Driven Internal Tools · Application Modernisation & Refactoring
- **Cross-Reference:** Dedicated Application Modernisation programme available at `/services/application-modernisation`
- **CTA:** `Need Software Built or Modernised for Your Engineers?` → `Discuss a Software Requirement`

### Service 05 — Control Panel Design (`/services/control-panel-design`)
- **Promise:** `Design It Right Before It Is Built.`
- **Highlights:** `Electrical CAD: Standard-Compliant` · `Signal Safety: AC / DC Segregation` · `Deliverables: Complete BOM & GA` · `Fabrication: Partner-Built`
- **Key Solutions:** Requirement Review & Panel Specification · Electrical Schematics & Single Line Diagrams · I/O Lists & Signal Definition · Panel Layout & General Arrangement (GA) · BOM & Component Selection Support · Wiring & Terminal Documentation · Update of Existing Drawings (As-Built Redlines) · Support During Build & Testing
- **CTA:** `Need Precision Control Panel Engineering?` → `Discuss Panel Design`

### Service 06 — Application Modernisation (`/services/application-modernisation`)
- **Promise:** `Keep What Works. Improve What Holds You Back.`
- **Highlights:** `Approach: Phased Cutover` · `Business Logic: Documented & Verified` · `Tech Stack: React / Web / APIs` · `Validation: Pharma-Ready (CSV)`
- **Key Solutions:** Application Assessment & Code Audit · Migration to Modern Web Platforms · User Interface (UI) Refresh & Usability · API Enablement & System Integration · Database & Data Migration · Performance, Security & Maintainability · Documentation & Knowledge Capture · Phased Delivery & Risk-Managed Cutover
- **CTA:** `Ready to Modernise Your Legacy Tools?` → `Discuss Application Modernisation`

### Service 07 — Technical Support, AMC & Validation (`/services/technical-support-validation`)
- **Promise:** `Keep Systems Running. Maintain Compliance. Confirm They Work as Specified.`
- **Intro:** `Reliable industrial operations require proactive Annual Maintenance Contracts (AMC), responsive technical support for Automation and OT/IT Infrastructure, and structured validation for Computer System Validation (CSV) and engineering verification. SAPHELON provides disciplined lifecycle support and objective testing across plant, OT/IT, and regulated environments.`
- **Highlights:** `AMC Coverage: Automation, OT/IT & CSV` · `Part 1: Support: Preventive & SLA` · `Part 2: Validate: FAT / SAT & Loop` · `Integrity: Traceable Evidence`
- **Key Solutions:** Annual Maintenance Contracts (AMC) — Automation, OT/IT & CSV · Remote & On-Site Engineering Support · Preventive Health Checks & System Audits · Controlled Changes & Engineering Updates · Test Planning & Test Case Authoring · FAT & SAT Execution Support · Functional & Integration Testing · Verification Summary & System Handover
- **CTA:** `Need an AMC, Ongoing Support, or Acceptance Testing?` → `Discuss Support, AMC & Testing`

### Service 08 — Pharmaceutical & CSV Solutions (`/services/pharmaceutical-csv`)
- **Promise:** `Structured Validation & Ongoing CSV AMC Support for Computerised Systems.`
- **Intro:** `Computer System Validation (CSV) helps demonstrate that a computerised system is suitable for its intended use and meets applicable requirements. SAPHELON offers project-based CSV execution and ongoing CSV Annual Maintenance Contracts (AMC)—covering periodic reviews, change control documentation, audit trail reviews, and re-qualification support—for pharmaceutical and regulated environments.`
- **Highlights:** `Lifecycle: GAMP 5 V-Model` · `Data Integrity: 21 CFR Part 11` · `Qualification: IQ / OQ / PQ` · `Ongoing Support: CSV AMC`
- **Key Solutions:** GAMP 5 V-Model Lifecycle Support · Qualification Protocol Execution (IQ / OQ / PQ) · 21 CFR Part 11 Audit Trail & Access Reviews · Cleanroom BMS / EMS Monitoring Qualification · CSV Annual Maintenance Contracts (AMC) & Periodic Reviews · Validation Summary & Handover Dossiers
- **CTA:** `Need Validation or CSV AMC Support for Regulated Systems?` → `Discuss CSV Support`

---

## 5. Industries (`/industries`)

- **Split-Screen Hero (`INDUSTRIES WE SUPPORT`):** `Technology for Industry-Specific Challenges` + **Sector Coverage Matrix (`6 TARGET SECTORS`)** with quick-jump anchors (`01`–`06`).
- **Sticky Sector Filter Bar:** `All Sectors` · `Pharma & Life Sciences` · `Automobile & Manufacturing` · `Chemicals & Process` · `Water & Wastewater` · `OEM Machine Builders` · `Digital Transformation`
- **2-Column Enterprise Sector Cards:**
  1. **`01` Pharmaceuticals & Life Sciences (`pharma`)** · *Status Badge:* `GAMP 5 & 21 CFR Part 11` · *Tags:* `Automation`, `IIoT`, `CSV`, `AMC`
     - *Deliverables:* `GAMP 5 V-Model specifications, IQ/OQ/PQ protocols & RTM packages` · `21 CFR Part 11 audit trail, electronic signature & access reviews` · `Cleanroom BMS/EMS qualification & ongoing CSV AMC periodic reviews`
  2. **`02` Automobile & Discrete Manufacturing (`manufacturing`)** · *Status Badge:* `Robotic Cell & Line OEE` · *Tags:* `Automation`, `IIoT`, `Software`, `AI`
     - *Deliverables:* `Assembly line PLC/HMI engineering & robotic cell safety integration` · `Press, weld & paint shop telemetry with real-time OEE dashboards` · `Poka-yoke interlocks, barcode/RFID traceability & MES/ERP bridges`
  3. **`03` Chemicals & Process Industries (`chemicals`)** · *Status Badge:* `Batch & Continuous Control` · *Tags:* `Automation`, `IIoT`, `Software`, `AMC`
     - *Deliverables:* `ISA-88 modular batch recipe control & dosing sequence logic` · `Centralised SCADA mimics, dynamic alarms & safety interlocks` · `Fieldbus instrumentation integration & digital batch trend logs`
  4. **`04` Water & Wastewater Utilities (WTP / ETP / RO) (`water-utilities`)** · *Status Badge:* `SCADA & Remote Telemetry` · *Tags:* `Automation`, `IIoT`, `Software`, `AMC`
     - *Deliverables:* `Automated filtration backwash & RO skid sequence protection` · `Edge gateway telemetry streaming flow, pH, turbidity & tank levels` · `Tamper-resistant regulatory effluent logging & threshold alerts`
  5. **`05` OEM Machine Builders & Industrial Equipment (`oem-machinery`)** · *Status Badge:* `Custom OEM Control Panels` · *Tags:* `Automation`, `Panel Design`, `IIoT`, `FAT/SAT`
     - *Deliverables:* `Modular, reusable machine PLC/HMI libraries & touch interfaces` · `CAD electrical schematics, GA panel layouts & complete BOMs` · `Plug-and-play IIoT remote diagnostics & structured FAT protocols`
  6. **`06` Digitally Transforming Businesses (`digital-transformation`)** · *Status Badge:* `Legacy-to-Cloud Modernisation` · *Tags:* `Software`, `Modernisation`, `AI`, `IIoT`
     - *Deliverables:* `Phased legacy desktop & spreadsheet modernisation to React web apps` · `Custom workflow portals, shift checklists & OT/IT REST APIs` · `Use-case-driven AI feasibility, OCR extraction & RAG search`
- **Cross-Industry Compliance & Engineering Standards Strip:**
  1. `21 CFR Part 11 & GAMP 5` — *Audit-ready validation & electronic records*
  2. `ISA-88 / ISA-95` — *Standardised batch & enterprise-control integration*
  3. `OPC UA / MQTT / Profinet` — *Vendor-neutral plant-floor connectivity*
  4. `FAT / SAT & AMC Support` — *Verified commissioning & SLA lifecycle care*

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
- **Split Application Section (`#apply-form`):** Application Tips & Direct Desks (`careers@saphelon.com` / `info@saphelon.com`) + Engineering Profile Form synced with the 8 open tracks.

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
