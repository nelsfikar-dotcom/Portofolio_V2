# PRD & Master Implementation Plan: Personal Digital Experience & Admin CMS (porto_v2)

**Project**: Dzulfikar Tadah — Personal Digital Experience & Admin CMS  
**Repository**: `C:\PROFiK\porto_v2`  
**Tech Stack**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Material UI (MUI v9) + Emotion, Three.js / React Three Fiber (R3F), Prisma ORM (PostgreSQL), Framer Motion  
**Status**: Active Development — Phase 1 Implemented, Phase 2 & 3 Planned & Expanding  

---

## 1. Executive Summary & Core Vision

Transform Dzulfikar Tadah's portfolio from a conventional web portfolio into an elite, memorable **Personal Digital Experience**. The platform demonstrates authentic senior-grade fullstack engineering through interactive systems, cyber-architectural visual polish, high-performance rendering, and a self-hosted headless-style Admin CMS.

### 1.1 Core Aesthetic & Identity
* **Theme**: Cyber-Architectural / Modern Fullstack Engineering Console.
* **Palette**: Deep void dark backgrounds (`#06080D`, `#0C1019`), neon emerald (`#10B981`), electric cyan (`#38BDF8`), cyber lime (`#D4FF00`), and slate borders.
* **Typography**: Clean modern sans paired with precision monospaced accents (`JetBrains Mono` / `Fira Code` styling).
* **Performance Budget**: Target 90+ Core Web Vitals, 60fps animations, automatic WebGL fallback for mobile/low-power devices, and zero layout shift.

### 1.2 The "Dual-Experience" Strategy
To balance visual wonder with recruiting pragmatism:
1. **Experience Mode (Default/Interactive)**: Immersive 3D workspace, interactive CLI terminal, micro-interactions, sound effects, and rich case study visualizer.
2. **Recruiter / Fast Mode (Accessible Toggle)**: A one-click switcher that hides intensive WebGL canvases and jumps directly to a data-dense, hyper-clean resume view (Skills, Work History, Direct Contacts, Download PDF CV) optimized for fast-scanning recruiters.

---

## 2. Current Implementation Status Audit

| Area | Feature / Module | Status | File Path |
| :--- | :--- | :---: | :--- |
| **Database** | Prisma Schema Models (Profile, Project, Experience, Media, SiteSetting, Analytics) | ✅ Complete | [schema.prisma](file:///C:/PROFiK/porto_v2/prisma/schema.prisma) |
| **Public** | Interactive Terminal (`dzulfikar-cli`) | ✅ Complete | [InteractiveTerminal.tsx](file:///C:/PROFiK/porto_v2/src/components/public/InteractiveTerminal.tsx) |
| **Public** | Dynamic Availability Status Pill | ✅ Complete | [HeroDeveloperVisual.tsx](file:///C:/PROFiK/porto_v2/src/components/public/HeroDeveloperVisual.tsx) |
| **Public** | Interactive Tech Stack Explorer | ✅ Complete | [InteractiveTechStackExplorer.tsx](file:///C:/PROFiK/porto_v2/src/components/public/InteractiveTechStackExplorer.tsx) |
| **Public** | Developer Journey Timeline | ✅ Complete | [ScrollExperienceTimeline.tsx](file:///C:/PROFiK/porto_v2/src/components/public/ScrollExperienceTimeline.tsx) |
| **Public** | Project Case Study Deep-Dive View | ✅ Complete | [slug/page.tsx](file:///C:/PROFiK/porto_v2/src/app/(public)/projects/[slug]/page.tsx) |
| **Public** | Global Command Palette (`Ctrl+K`) | ✅ Complete | [CommandPalette.tsx](file:///C:/PROFiK/porto_v2/src/components/public/CommandPalette.tsx) |
| **Public** | Dual Mode ("Recruiter / Fast Mode" Toggle) | ✅ Complete | [HeroDeveloperVisual.tsx](file:///C:/PROFiK/porto_v2/src/components/public/HeroDeveloperVisual.tsx) |
| **Public** | Audio UI / Tactile Sound Toggle | ✅ Complete | [sound.ts](file:///C:/PROFiK/porto_v2/src/lib/sound.ts) |
| **Public** | Tech Setup & Gear (`/uses`) | ✅ Complete | [uses/page.tsx](file:///C:/PROFiK/porto_v2/src/app/(public)/uses/page.tsx) |
| **Public** | Public Changelog (`/changelog`) | ✅ Complete | [changelog/page.tsx](file:///C:/PROFiK/porto_v2/src/app/(public)/changelog/page.tsx) |
| **Public** | 3D Canvas Visualizer (Hero Mesh) | 🟡 In Evolution to 3D Desk | [HeroCanvas.tsx](file:///C:/PROFiK/porto_v2/src/components/canvas/HeroCanvas.tsx) |
| **Public** | "Ask Dzulfikar AI" Chatbot | 🔴 Planned (Phase 3) | `src/components/public/PortfolioAiChat.tsx` |
| **Admin** | Media Library Manager & Asset Picker | ✅ Complete | [MediaManager.tsx](file:///C:/PROFiK/porto_v2/src/components/admin/MediaManager.tsx) |
| **Admin** | Site Settings & Availability Controller | ✅ Complete | [SiteSettingsManager.tsx](file:///C:/PROFiK/porto_v2/src/components/admin/SiteSettingsManager.tsx) |
| **Admin** | Project & Case Study CRUD | ✅ Complete | [ProjectManager.tsx](file:///C:/PROFiK/porto_v2/src/components/admin/ProjectManager.tsx) |
| **Admin** | SEO & Social Meta Manager | ✅ Complete | [SeoManager.tsx](file:///C:/PROFiK/porto_v2/src/components/admin/SeoManager.tsx) |
| **Admin** | Telemetry & Interaction Analytics Overview | 🟡 Basic (Enhance with charts) | [admin/page.tsx](file:///C:/PROFiK/porto_v2/src/app/(admin)/admin/page.tsx) |
| **Admin** | GitHub Repository Telemetry & Auto-Drafter | 🔴 Planned (Phase 3) | `src/app/api/github/route.ts` |

---

## 3. Architecture & System Flow

```mermaid
graph TD
  subgraph Client_Experience ["Public Digital Experience"]
    Nav["Navbar + Recruiter Mode Toggle + Command Palette (Ctrl+K)"]
    Hero["Hero Console + Dynamic Availability Badge"]
    ThreeD["3D Workspace / Hologram Canvas (Three.js/R3F)"]
    Term["Interactive Terminal (dzulfikar-cli)"]
    Stack["Interactive Tech Stack (Filter-to-Project)"]
    Timeline["Developer Journey & Milestones"]
    CaseStudy["Deep Project Case Studies (Problem/Solution/Metrics)"]
    Journal["Engineering Journal & Snippets"]
    Uses["Uses / Hardware & Dev Setup (/uses)"]
    Changelog["Public Shipping Changelog (/changelog)"]
    AIChat["Ask Dzulfikar AI Assistant (RAG on Resume)"]
  end

  subgraph Admin_CMS ["Headless Admin CMS Engine"]
    Dash["Telemetry & Realtime Interaction Analytics"]
    ProjMgr["Project & Case Study Manager (Markdown + Metrics)"]
    MediaLib["Media Library (Drag & Drop + URL Clipboard)"]
    JournalMgr["Journal & Article Editor"]
    SettingsMgr["Site Settings & Availability Status Controller"]
    SeoMgr["SEO & OpenGraph Meta Tag Engine"]
    Inbox["Contact Messages Dispatch"]
    GitSync["GitHub Telemetry & Repo Case Study Drafter"]
  end

  subgraph Database_Layer ["PostgreSQL Database (Prisma ORM)"]
    Profile["Profile & Availability"]
    Projects["Projects & Case Studies"]
    Screenshots["Project Screenshots"]
    Skills["Skills & Categorization"]
    Experience["Experience & Milestones"]
    Articles["Articles & Snippets"]
    Media["Media Assets Metadata"]
    Messages["Contact Messages"]
    SiteSetting["Dynamic Site Settings (JSON/KV)"]
    Analytics["Interaction & Telemetry Logs"]
  end

  Client_Experience --> Database_Layer
  Admin_CMS --> Database_Layer
```

---

## 4. Comprehensive Feature Specifications

### 4.1 Public Digital Experience

#### Feature 1: Interactive Terminal (`dzulfikar-cli`)
* **Status**: Implemented (`InteractiveTerminal.tsx`).
* **Capabilities**:
  * Simulated bash terminal with commands: `help`, `about`, `skills`, `projects`, `journey`, `contact`, `clear`, `sudo`, `cat <file>`, `theme`, `date`.
  * Keyboard navigation: History recall (`Up`/`Down`), autocomplete (`Tab`), and quick escape.
  * Direct action execution: Typing `projects` outputs quick cards with instant navigation links.
  * Integration: Available inside the Hero visual switcher and via standalone trigger in the footer/Command Palette.

#### Feature 2: Interactive 3D Workspace / Holographic Console
* **Status**: Evolving from current `HeroCanvas.tsx`.
* **Design Decision**: *Futuristic Cyber Holographic Console & Developer Desk*:
  * Floating holographic 3D terminal nodes, dynamic lighting, and orbital data rings.
  * Interactive mesh objects: Hovering triggers wireframe dissolution and particle dispersion; clicking focuses specific technical dossiers.
  * High-performance fallback: Automatic detection of mobile viewports or low FPS will downgrade to a lightweight Canvas or static stylized SVG.

#### Feature 3: Global Command Palette (`Ctrl + K` / `Cmd + K`) [NEW ADDITION]
* **Priority**: High (Phase 2).
* **Rationale**: Industry-standard power-user UX (Linear, Raycast, Vercel).
* **Actions Supported**:
  * Navigation: Jump to any page (`/projects`, `/experience`, `/journal`, `/skills`, `/uses`, `/contact`).
  * Quick Actions: "Copy Email", "Download Resume (PDF)", "Toggle Sound Effects", "Toggle Recruiter Mode", "Open Terminal".
  * Search: Live fuzzy search across project titles, tags, and journal posts.

#### Feature 4: Dual Mode ("Experience Mode" vs "Recruiter Mode") [NEW ADDITION]
* **Priority**: High (Phase 2).
* **Behavior**:
  * An ambient pill button in the Navbar/Hero: `[⚡ RECRUITER MODE]`.
  * When active: Bypasses 3D rendering and lengthy terminal animations. Renders an ultra-fast, high-density layout featuring:
    * Quick summary & contact actions.
    * Curated top 4 production projects with live links.
    * Core skill badges and seniority breakdown.
    * Career timeline without nested expansions.
    * One-click PDF download button.

#### Feature 5: Interactive Tech Stack Explorer
* **Status**: Implemented (`InteractiveTechStackExplorer.tsx`).
* **Capabilities**:
  * Categorized tabs: Frontend, Backend, Database, Cloud/DevOps, Architecture.
  * Interactive selection: Clicking any skill (e.g., *Next.js*, *PostgreSQL*, *Docker*) filters projects dynamically to highlight real-world usage.

#### Feature 6: Deep Project Case Studies
* **Status**: Schema & Routing implemented (`/projects/[slug]`).
* **Structure**:
  1. Executive Summary & Quick Specs (Role, Timeline, Client/Context, Live URL, Repo URL).
  2. The Problem Statement & Objectives.
  3. Architecture & Technical Solution (with architecture diagrams).
  4. Engineering Challenges & Trade-offs (What broke? How was it fixed?).
  5. Measurable Metrics & Impact (Lighthouse score, latency reduction, user scale).
  6. High-resolution Screenshots Lightbox.

#### Feature 7: "Uses" & Gear Page (`/uses`) [NEW ADDITION]
* **Priority**: Medium (Phase 2).
* **Content**:
  * Hardware: Machine specs, monitor, mechanical keyboard, mouse, audio gear.
  * Development Environment: OS, Terminal (Ghostty / Windows Terminal / Zsh), IDE (VS Code / Neovim), color scheme, key extensions.
  * Productivity Software & Services.

#### Feature 8: Audio UI & Tactile Feedback [NEW ADDITION]
* **Priority**: Medium (Phase 2).
* **Description**:
  * Subtle sound synthesis using Web Audio API (zero audio file assets to download):
    * Subtle high-frequency blip on terminal keystroke.
    * Deep soft click on button toggle.
    * Ambient hum toggle for focused reading.
  * Master mute switch persisted in `localStorage`.

#### Feature 9: "Ask Dzulfikar AI" Chatbot [NEW ADDITION]
* **Priority**: Phase 3.
* **Capabilities**:
  * Recruiter-focused Q&A assistant embedded in the site.
  * Answers questions such as: *"Does Dzulfikar have experience with Next.js 16 and microservices?"* or *"What was his role in the largest project?"*.
  * Built using a lightweight Next.js route handler streaming responses with curated profile & project context.

#### Feature 10: Public Changelog (`/changelog`) [NEW ADDITION]
* **Priority**: Phase 3.
* **Description**:
  * Engineering changelog recording releases, major code refactors, and project launches. Demonstrates continuous learning and shipping discipline.

---

### 4.2 Headless Admin CMS Engine

#### Module 1: Dashboard Telemetry & Interaction Analytics
* **Status**: Implemented (`/admin/page.tsx`).
* **Metrics**:
  * Total page visits, unique sessions.
  * Terminal command frequency (which commands visitors execute most).
  * Project views and click-through counts to live URLs.
  * Contact inquiry submission rates.

#### Module 2: Project & Case Study Manager
* **Status**: Implemented (`/admin/projects`).
* **Capabilities**:
  * Rich form fields for standard meta plus deep case studies (`problemStatement`, `solutionDetails`, `challengesFaced`, `metricsImpact`).
  * Technology tagging and screenshot gallery manager with sort ordering.

#### Module 3: Media Library & Asset Picker
* **Status**: Implemented (`/admin/media`).
* **Capabilities**:
  * Drag-and-drop file upload to `/api/upload`.
  * Grid preview with dimensions, file size, and file type badges.
  * One-click copy markdown or direct URL snippet.
  * Asset deletion with safeguard checks.

#### Module 4: Site Settings & Dynamic Availability Controller
* **Status**: Implemented (`/admin/settings`).
* **Capabilities**:
  * Instant update of Availability Status pill (e.g., *"Available for Fullstack Projects"* vs *"Currently Busy"*).
  * Color picker for the availability indicator dot.
  * Homepage section visibility switches.

#### Module 5: SEO & OpenGraph Meta Manager [NEW ADDITION]
* **Priority**: High (Phase 2 / Sprint 2).
* **File Target**: `src/app/(admin)/admin/seo/page.tsx` & `src/components/admin/SeoManager.tsx`.
* **Capabilities**:
  * Configure default meta title, description template, keywords, and canonical URL.
  * Upload custom OpenGraph (`og:image`) and Twitter card preview.
  * Per-page SEO overrides for `/`, `/projects`, `/about`, `/journal`, `/experience`.

#### Module 6: GitHub Telemetry & Case Study Auto-Drafter [NEW ADDITION]
* **Priority**: Medium (Phase 3).
* **Capabilities**:
  * Input a public GitHub repo URL.
  * Fetch repo description, star/fork count, language breakdown, and `README.md`.
  * Auto-populate the Project Case Study form to reduce writing friction.

---

## 5. Database Schema & Data Models

The PostgreSQL database powered by Prisma schema (`prisma/schema.prisma`) encapsulates:

```prisma
// Core Profile & Live Availability
model Profile {
  id                 String   @id @default(cuid())
  fullName           String   @default("Dzulfikar Tadah")
  role               String   @default("Fullstack Developer")
  headline           String   @db.Text
  biography          String   @db.Text
  location           String?
  avatarUrl          String?
  cvUrl              String?
  githubUrl          String?
  linkedinUrl        String?
  emailPublic        String?
  availabilityStatus String   @default("AVAILABLE FOR FULL-STACK & ENGINEERING PROJECTS")
  availabilityColor  String   @default("#10B981")
  statusNote         String?
  updatedAt          DateTime @updatedAt
}

// Projects & Case Studies
model Project {
  id               String              @id @default(cuid())
  title            String
  slug             String              @unique
  summary          String              @db.Text
  description      String              @db.Text
  category         String
  thumbnail        String?
  liveUrl          String?
  repoUrl          String?
  year             Int
  featured         Boolean             @default(false)
  status           ContentStatus       @default(DRAFT)
  problemStatement String?             @db.Text
  solutionDetails  String?             @db.Text
  challengesFaced  String?             @db.Text
  metricsImpact    String?             @db.Text
  technologies     ProjectTechnology[]
  screenshots      ProjectScreenshot[]
  createdAt        DateTime            @default(now())
  updatedAt        DateTime            @updatedAt
}

// Experience & Milestones
model Experience {
  id           String    @id @default(cuid())
  title        String
  organization String
  description  String    @db.Text
  startDate    DateTime
  endDate      DateTime?
  isCurrent    Boolean   @default(false)
  categoryType String    @default("WORK") // WORK, EDUCATION, MILESTONE
  createdAt    DateTime  @default(now())
  updatedAt    DateTime  @updatedAt
}

// Media Assets Storage
model Media {
  id        String   @id @default(cuid())
  fileName  String
  fileUrl   String
  fileType  String
  fileSize  Int
  createdAt DateTime @default(now())
}

// Key-Value CMS & Theme Settings
model SiteSetting {
  id        String   @id @default(cuid())
  key       String   @unique
  value     String   @db.Text
  updatedAt DateTime @updatedAt
}

// Privacy-Friendly Telemetry Logs
model AnalyticsLog {
  id        String   @id @default(cuid())
  eventType String   // PAGE_VIEW, TERMINAL_COMMAND, PROJECT_VIEW
  payload   String?  @db.Text
  createdAt DateTime @default(now())
}
```

---

## 6. Phased Implementation Roadmap

### Phase 1: Interactive Foundation & Core CMS (COMPLETED ✅)
- [x] Extend Prisma schema with Case Studies, Availability, Media, and SiteSettings.
- [x] Build `InteractiveTerminal.tsx` with bash-like commands and autocomplete.
- [x] Build `InteractiveTechStackExplorer.tsx` with filter-to-project capability.
- [x] Upgrade `ScrollExperienceTimeline.tsx` with category tabs and milestone cards.
- [x] Enrich `/projects/[slug]` with deep case study sections.
- [x] Implement `/admin/media` Media Library.
- [x] Implement `/admin/settings` Site Settings & Availability Controller.
- [x] Zero TypeScript compilation errors across entire application.

### Phase 2: Power-User Experience & Visual Polish (COMPLETED ✅)
- [x] **Global Command Palette (`Ctrl + K`)**: Built `src/components/public/CommandPalette.tsx` accessible globally across public pages.
- [x] **Dual Mode Switcher**: Added Recruiter / Fast Mode toggle in Navbar and Hero Executive Dossier.
- [x] **SEO Manager Module**: Built `src/app/(admin)/admin/seo/page.tsx` and `src/components/admin/SeoManager.tsx` with dynamic layout `<head>` generator.
- [x] **Audio UI Feedback**: Lightweight procedural Web Audio API sound synthesizer with persisted sound toggle.
- [x] **Uses Page (`/uses`)**: Built developer gear, hardware, and configurations showcase.
- [x] **Public Changelog (`/changelog`)**: Built software shipping timeline and release history.

### Phase 3: AI Intelligence & 3D Evolution (CURRENT FOCUS 🚀)
- [ ] **3D Workspace Refinement**: Enhance `HeroCanvas.tsx` with interactive orbital hotspot nodes linking to terminal/skills.
- [ ] **"Ask Dzulfikar AI" Chatbot**: Context-aware assistant powered by curated profile & case study knowledge.
- [ ] **GitHub Auto-Drafter**: Route handler to auto-populate Project Case Study forms from GitHub repository URLs.
- [ ] **Analytics Drill-down**: Visual charts for page views, project clicks, and terminal command telemetry in `/admin`.

---

## 7. Performance, Security & Quality Standards

1. **Performance Budget**:
   - Total First Load JS < 150KB for initial route.
   - Images served via WebP/AVIF with responsive `sizes` attribute.
   - Dynamic lazy-loading for Three.js canvas (`next/dynamic` with `ssr: false`).
2. **Security Guidelines**:
   - Admin routes guarded by server-side session checks (`auth.ts`).
   - File uploads restricted to safe MIME types (`image/jpeg`, `image/png`, `image/webp`, `image/gif`, `application/pdf`) and size capped at 10MB.
   - Input sanitization on all markdown renderings to prevent XSS.
3. **Accessibility (a11y)**:
   - Full keyboard navigability across Terminal, Command Palette, and Case Studies.
   - Contrast ratio ≥ 4.5:1 on text elements.
   - Screen-reader labels (`aria-label`) on all icon-only buttons.

---

## 8. Verification & QA Protocol

```bash
# 1. Typecheck and linting (Must produce zero errors)
cmd /c npx.cmd tsc --noEmit
cmd /c npm run lint

# 2. Prisma schema validation
cmd /c npx.cmd prisma validate

# 3. Production build test
cmd /c npm run build
```

### Manual Checklist:
1. **Interactive Terminal**: Press `Tab` for autocomplete, run `projects`, click a rendered project chip.
2. **Command Palette**: Press `Ctrl+K` (or `Cmd+K`), type "experience", hit Enter, verify instant navigation.
3. **Availability Status**: Change availability in `/admin/settings`, refresh `/`, verify immediate badge color & text update.
4. **Media Library**: Upload an asset, verify copy-link works, and embed in a project case study.
5. **Recruiter Mode**: Toggle Recruiter mode, confirm 3D canvas unmounts and high-density resume displays cleanly.