# Portfolio Positioning & Content Context — Sumedh Gaikwad

> **Status:** Implemented in `src/` and verified locally (`npm test`, `npm run build`, `npm run lint`)  
> **Target Role:** `Applied AI Engineer | Full-Stack Developer`  
> **Design Philosophy:** Lean, fast, high-signal, single-view engineering portfolio — zero heavy UI gimmicks, verified production evidence only.

---

## 1. Core Identity & Positioning

- **Name:** Sumedh Gaikwad
- **Headline / Title:** `Applied AI Engineer | Full-Stack Developer`
- **Location:** Pune, India
- **Availability:** `OPEN_TO_WORK` — Open to Applied AI Engineering & Full-Stack Engineering roles
- **Canonical Email:** `sumedhgaikwad.dev@gmail.com`
- **Links:**
  - Portfolio: `https://sumedhgaikwad.com`
  - Resume: `/resume.pdf` *(note: will also need an updated PDF matching this new context)*
  - GitHub: `https://github.com/SumedhGaikwad03`
  - LinkedIn: `https://www.linkedin.com/in/sumedh-gaikwad-8b95292a6/`
  - X: `https://x.com/Suuumedhh`

### Positioning Narrative
Applied AI and Full-Stack Software Engineer building production-grade TypeScript systems, real-time distributed architectures, and agentic AI applications on Docker, Linux VMs, and AWS. Combines end-to-end product ownership (from client CRM platforms to high-throughput event-driven engines) with active work in **AI & Loop Engineering**—focused on making LLM-powered applications reliable, verifiable, and production-ready.

---

## 2. Portfolio Architecture: Lean & Single-View

Removing all heavy interactive machinery so visitors evaluate your work immediately without friction or artificial delays:

### Removed UI Machinery
- **Drop Dual View Toggle (`STD | ENG`):** Remove `ViewModeContext` and `ViewModeTransition` overlays; render one cohesive, clear view for both recruiters and engineers.
- **Drop Heavy Overlays & Widgets:** Remove `PortfolioBoot` loading screen, `PortfolioMascot` (`daemon:pid_4096`), `CustomCursor`, `HeroSystemProbe`, `TerminalInterface`, `SystemsMap`, and `TechnicalDNA` (plus `KeyboardShortcutsModal` / Easter egg clutter unless minimal).
- **Drop Removed Project Modules:** Delete `finance-one` and `smart-traffic` dossiers, diagrams, and probes.

### Streamlined Homepage Section Flow
1. **Hero:** Identity, `Applied AI Engineer | Full-Stack Developer` positioning, availability (`OPEN_TO_WORK`), concise tagline, Resume + Contact/GitHub links, and a compact `Currently Building` highlight.
2. **Summary:** 2 concise paragraphs covering full-stack systems ownership, AWS/Docker deployment experience, and Applied AI / Loop Engineering focus.
3. **Selected Work (Featured Spotlight + 3 Verified Projects):**
   - Top Spotlight Card (`IN_PROGRESS`): **AI App Builder (Lovable-Scale Replica)**
   - Project 01: **Perps (PackBag)**
   - Project 02: **Atrio**
   - Project 03: **Virtual2Reality**
4. **Work Experience:**
   - **Virtual2Reality** — Freelance Software Engineer & Sole Tech Lead (Phase 1 Aug 2025 → Full Platform & CRM Jul–Sep 2026, hardened Dec 2026)
   - **Actima Software** — Software Engineering Intern (Jan 2025 – Aug 2025)
5. **Tech Stack (Lean & High-Value):** Focused on current production stack (`TypeScript`, `React`, `Node.js / Bun`, `PostgreSQL / Redis`, `Docker`, `AWS / Linux VMs`, and Applied AI).
6. **Academics & Research:** B.E. Computer Engineering (Honors in AI & ML, SPPU, Nov 2022 – Jun 2026, CGPA `8.83` / SGPA `9.47`), upGrad certification, and a **subtle, compact single-line mention** of the peer-reviewed IJIRT paper.
7. **Current Focus:** Currently Building, Learning (Deployment / Infra / AI Systems), Exploring (`Loop Engineering`, `AI Engineering`), and Status.
8. **Contact & Links:** Direct email, GitHub, LinkedIn, X, Resume.

### Case Study Routes (`/projects/:slug`)
Keep clean, readable project dossiers for `/projects/perps`, `/projects/atrio`, and `/projects/virtual2reality` without heavy simulation clutter.

---

## 3. Removals & Scope Guardrails

| Item | Action | Reason / Nuance |
| :--- | :--- | :--- |
| **Finance One** (`finance-one`) | **Remove completely** | Remove from Projects, Currently Building, Dossiers, and Experience/Evidence. |
| **Smart Traffic Management System** | **Remove as project & dossier** | Remove project card, probes, and heavy research dossier. Keep only a **subtle compact line** under Academics for the published IJIRT paper. |
| **FORGE & LLM_text_Praser** | **Keep out of portfolio** | Side projects kept in GitHub repo profile only; do not feature on the portfolio site. |

---

## 4. Currently Building Spotlight & AI Focus

### Spotlight Card + Current Focus: `AI App Builder (Lovable-Scale Replica)`
- **Status:** `BUILDING / IN_PROGRESS`
- **Core Goal:** Building an AI-powered full-stack application builder engineered to behave as close to a real production system as possible.
- **Engineering Focus — AI & Loop Engineering:**
  - Designing structured **agentic execution loops** (generate → execute → verify → iterate) so AI outputs are grounded against real build/runtime feedback rather than one-shot text generation.
  - Focusing on production system concerns: isolated execution environments, containerized workflows (`Docker`), **Linux VMs**, and **AWS** deployment—extending the production infrastructure patterns already proven live with **Perps**.
- **Current Focus Panel Breakdown:**
  - **Building:** `AI App Builder (Lovable-Scale Replica)` — aiming for production-grade AI code generation and loop execution.
  - **Focus / Learning:** `AI Engineering`, `Loop Engineering`, and **Production Cloud Deployment** (building on live AWS EC2 VM + Docker + CI/CD deployment proven with Perps).
  - **Exploring:** Production agent loops, runtime verification harnesses, and full-stack AI workflows.
  - **Status:** Open to Applied AI Engineering & Full-Stack Developer opportunities.

---

## 5. Featured Projects (Selected Work)

### 01 // Perps (PackBag) — Perpetual Futures Trading Platform
- **Status:** `LIVE_DEPLOYED`
- **Live URL:** `https://packbag.sumedhgaikwad.com`
- **GitHub:** `https://github.com/SumedhGaikwad03/Perps`
- **Summary:** Event-driven perpetual futures trading platform built as a **TypeScript + Bun + Turborepo** monorepo, running an in-memory matching and risk engine decoupled from PostgreSQL persistence via Redis Streams and deployed live on an **AWS EC2 VM**.
- **Verified Architecture & Stack:**
  - **Monorepo Services:** `apps/backend` (Express 5 REST API with Redis Pub/Sub loopback correlation), `apps/engine` (deterministic single-threaded matching engine, L2 orderbook, 1s liquidation sweeper, hourly funding, Binance WS mark price oracle), `apps/ws` (Bun native WebSocket gateway), `apps/db-events` (Redis Stream consumer worker writing batched Prisma transactions), `apps/bots` (market-maker & taker simulation bots), and `apps/web` (React 19 + Vite + Zustand + TradingView Lightweight Charts).
  - **Data & Messaging:** `PostgreSQL 16` + `Prisma 7` (`@prisma/adapter-pg`), `Redis 7` (`Streams`, `Pub/Sub`, `Hashes` for zero-lag depth/balance snapshots).
  - **Production AWS VM Deployment & CI/CD:** Deployed on **AWS EC2 (Ubuntu)** behind **Cloudflare Tunnel** and **Caddy**, running containerized `postgres:16-alpine` & `redis:7-alpine` via **Docker Compose**, managed with **PM2**, and backed by **GitHub Actions CI/CD** (typecheck, Biome/ESLint lint, build, 6 workspace unit test suites, automated SSH deploy).

### 02 // Atrio — Real-Time Collaborative Workspace
- **Status:** `LIVE_DEPLOYED`
- **Live URL:** `https://atrio.sumedhgaikwad.com`
- **GitHub:** `https://github.com/SumedhGaikwad03/ATRIO` *(fixes previous profile-root link)*
- **Summary:** Real-time multi-user room workspace for collaborative sticky notes and live task checklists, migrated end-to-end to strict TypeScript.
- **Verified Architecture & Stack:**
  - **Dual-Channel Sync:** `Express 5` (`TypeScript` + `Zod` validation) + `MongoDB` (`Mongoose 8`) for durable persistence paired with `Socket.io 4` for low-latency room broadcasts.
  - **Presence & Concurrency:** Connection-counted in-memory presence map (`Map<roomId, Map<userId, socketCount>>`) preventing multi-tab disconnect flicker, live `"Editing..."` note locks with disconnect cleanup, and optimistic UI with item-level rollback.
  - **Security & Testing:** Stateless JWT revocation via `passwordChangedAt` (checked on both HTTP and Socket.io handshakes), Mongoose cascade deletion on room exit, PWA service worker, and Jest test coverage (`15` frontend suites / `57` tests + backend auth/socket tests).

### 03 // Virtual2Reality — Real Estate Discovery Platform & Internal CRM
- **Status:** `PRODUCTION_CLIENT`
- **Live URL:** `https://www.virtual2reality.in/`
- **GitHub:** `https://github.com/SumedhGaikwad03/virtual-reality`
- **Case Study Link:** `/projects/virtual2reality` (`https://sumedhgaikwad.com/projects/virtual2reality`)
- **Summary:** Production residential property discovery platform and internal administrative CRM built end-to-end for a Pune real estate advisory firm and actively used by their team.
- **Verified Architecture & Stack:**
  - **Stack:** `React 19`, `TypeScript`, `Vite`, `Node.js`, `Express 5`, `PostgreSQL 17`, `Prisma 7` (`@prisma/adapter-pg`), `Cloudinary`, `Docker`, `Vercel Edge Proxy` + `Render`.
  - **Internal CRM & Business Workflows:** Admin portal managing Developers, Projects, Unit Configurations, Rental Properties, Highlights/Amenities, memory-buffered Cloudinary media uploads, and Lead / Rental Enquiry workflows (visit tracking, lead ownership, Web Push notifications).
  - **Discovery, Integrity & Security:** `Tara` 100% database-grounded property discovery assistant, 64-bit `BigInt` paise currency modeling, SSRF-hardened URL/media validation, multi-tier draft/published isolation, and server-side SEO pre-rendering (`JSON-LD` + dynamic `/sitemap.xml`).

---

## 6. Work Experience

### 1. Virtual2Reality — Freelance Software Engineer & Sole Tech Lead
- **Location:** Pune, India
- **Timeline:**
  - **Phase 1 (Aug 2025):** Started as a freelance engagement building a clean landing & property enquiry site (`index.html`, `enquiry.html`) with enquiry capture mapped directly into Google Sheets / Excel.
  - **Phase 2 — Full Platform & CRM (Jul 2026 – Sep 2026, hardened through Dec 2026):** After the founder saw Phase 1's quality, proposed and led the build of a complete production discovery platform and internal CRM application as the sole engineer / tech lead.
- **Key Highlights:**
  - Owned architecture, backend, frontend, database design, SEO pre-rendering, and deployment end-to-end for an active commercial real estate business (`virtual2reality.in`).
  - Built and shipped the internal **CRM & admin console** actively used by the team to manage developer catalogs, unit configurations, rental inventory, Cloudinary media assets, and lead/visit pipelines with Web Push alerts.
  - Implemented `BigInt` paise pricing precision, strict draft/published data boundaries, SSRF/media URL hardening, and the `Tara` database-grounded property discovery advisor.
  - **Case Study Link:** `/projects/virtual2reality` (`https://sumedhgaikwad.com/projects/virtual2reality`)

### 2. Actima Software — Software Engineering Intern
- **Location:** Pune, India
- **Timeline:** `Jan 2025 — Aug 2025`
- **Key Highlights:**
  - Developed and maintained frontend and backend features for multiple client projects, contributing to REST APIs, database integration, and production-ready web applications.
  - Collaborated directly with clients to translate business requirements into functional software across diverse service engagements.
  - Worked closely with senior engineers in a lean team through Git workflows, code reviews, debugging, testing, and iterative delivery.

*(Note: Smart India Hackathon 2025 / Smart Traffic MVP is removed from the primary Work Experience timeline to keep Experience focused on commercial/internship delivery; its research outcome is preserved cleanly as a single subtle line under Academics & Research.)*

---

## 7. Lean Tech Stack (High-Value Core)

Focused strictly on active production tools—removing filler/legacy items (`C`, `C++`, `HTML5`, `CSS3`, `MVC Architecture`, `SUMO`, `TraCI`):

- **Languages & Core:** `TypeScript`, `JavaScript`, `Python`, `SQL`
- **Full-Stack & Runtime:** `React`, `Node.js`, `Express`, `Bun`, `FastAPI`, `Tailwind CSS`
- **Data & Messaging:** `PostgreSQL`, `Prisma ORM`, `Redis (Streams & Pub/Sub)`, `MongoDB`, `pgvector`
- **Infrastructure & Deployment:** `Docker`, `AWS (EC2, S3)`, `Linux VMs`, `Caddy / Cloudflare Tunnel`, `GitHub Actions CI/CD`, `Vercel`
- **Applied AI & Loop Engineering:** `LLM Integration`, `Agent & Loop Engineering`, `RAG & Embeddings`, `Structured Tool Calling`

---

## 8. Academics & Research

### Education
- **Degree:** `B.E. Computer Engineering`
- **Honors:** `Honors: Artificial Intelligence & Machine Learning`
- **Institution:** `Savitribai Phule Pune University (SPPU)`
- **Period:** `Nov 2022 — Jun 2026` *(Graduated)*
- **Performance:** `CGPA: 8.83` &bull; `SGPA: 9.47 (Final Semester)` *(aligned with `public/resume.pdf`)*

### Certification
- **Full Stack Web Development** — `upGrad` (`2024 — 2025`) · Verified credential link preserved.

### Research Publication *(Subtle Compact Line)*
- Keep as a **single understated line/strip** (not a large feature card or linked project dossier):
  > *Published Research:* **Adaptive Urban Traffic Signal Optimization Using Reinforcement Learning: A D-DQN Approach** — *IJIRT Vol. 12, Issue 11 (April 2026, ISSN: 2349-6002)* `[View Paper ↗]` `[PDF ↗]`

---

## 9. Review & Next-Step Checklist (Before Editing Code)

Once you review and confirm this `PORTFOLIO_CONTEXT.md`, implementation will:
1. Update `index.html`, `src/data/profile.ts`, `src/data/projects.ts`, `src/data/experience.ts`, `src/data/academics.ts`, and `src/data/technologies.ts` to reflect this exact spec.
2. Simplify `src/App.tsx`, `src/pages/Home.tsx`, `src/pages/ProjectDetail.tsx`, and `src/components/Nav.tsx` into the lean single-view architecture (removing ViewMode toggle, Boot overlay, Mascot, CustomCursor, Terminal, SystemsMap, TechnicalDNA, HeroProbe, and `finance-one` / `smart-traffic` modules).
3. Add the **Currently Building (`AI App Builder`)** spotlight card, build the **Perps** dossier (`/projects/perps`), update **Atrio** (linking `ATRIO` repo + TypeScript/Jest/edit-lock updates), and refine **Virtual2Reality** across both Experience and `/projects/virtual2reality`.
4. Render the subtle single-line IJIRT publication mention under Academics.
5. Remind/update `public/resume.pdf` separately when ready so the PDF mirrors the new `Applied AI Engineer | Full-Stack Developer` positioning and `Perps` / `Virtual2Reality CRM` updates.
