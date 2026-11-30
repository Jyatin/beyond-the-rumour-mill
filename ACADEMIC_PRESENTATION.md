# Beyond the Rumour Mill — Academic Architecture & Project Structure
**Formal System Design & Viva Presentation Document**
**Institution:** Lovely Professional University (LPU)
**Domain:** Verified Campus Intelligence, Placement Analytics & Peer-to-Peer Recruitment System

---

## 1. System Overview & Problem Formulation

### The Problem
During university campus recruitment, students face significant uncertainty and misinformation:
- **Hearsay & Rumors:** Information regarding company interview rounds, online assessment (OA) questions, and difficulty levels spreads through informal word-of-mouth with no verification.
- **Unverified Claims:** Advice online often comes from unverified sources who may never have interviewed with the company.
- **The Free-Rider Problem:** Students consume placement advice passively without contributing back their own interview experiences once placed.

### The Engineered Solution
**Beyond the Rumour Mill** replaces the "campus rumour mill" with a unified, verified, community-driven placement intelligence platform:
- **Verified Campus Transcripts:** Multi-round interview breakdowns submitted by placed alumni.
- **Deterministic Employment Verification:** Work-email OTP challenges and administrative document validation.
- **Give-to-Get Flywheel:** Encourages active contributions by tying deep access to community participation.
- **Mathematical Consensus Engine:** Aggregates interview data using Wilson-score statistical confidence bounds rather than naive averages.

---

## 2. High-Level System Architecture

The application is engineered on a modern **Three-Tier Architecture**:

```mermaid
graph TD
    subgraph PresentationTier ["Presentation Tier (Client & Server Components)"]
        UI["React 19 Components"]
        Theme["Tailwind CSS + Custom Editorial Design System"]
        Routes["Next.js 16 App Router Routes"]
    end

    subgraph ControllerTier ["Application & Controller Tier"]
        Actions["Server Actions (Type-Safe Data Mutations)"]
        Handlers["Route Handlers (REST Endpoints & Webhooks)"]
        Guards["RBAC Middleware & Session Guards"]
    end

    subgraph LogicTier ["Business Logic & Intelligence Services"]
        AuthCore["Better Auth (Roles: Student, Alumni, Admin, TPO)"]
        VerifyCore["Verification Engine (OTP Challenges & Audits)"]
        ConsensusCore["Consensus Engine (Wilson Score & Entity Normalization)"]
    end

    subgraph PersistenceTier ["Data Persistence Tier"]
        ORM["Drizzle ORM (Schema & Migrations)"]
        Postgres[("Neon Serverless PostgreSQL (WebSocket Pooler)")]
    end

    UI --> Routes
    Routes --> Actions
    Routes --> Handlers
    Actions --> Guards
    Guards --> AuthCore
    Guards --> VerifyCore
    Guards --> ConsensusCore
    AuthCore --> ORM
    VerifyCore --> ORM
    ConsensusCore --> ORM
    ORM --> Postgres
```

---

## 3. Comprehensive Project Directory Hierarchy

Unlike fragmented module directories, the repository is cleanly partitioned into standard enterprise layers:

```text
beyond-the-rumour-mill-main/
│
├── src/
│   ├── app/                              # [PRESENTATION TIER] Next.js 16 App Router Routes
│   │   ├── page.jsx                      # Homepage / Campus Intelligence Dashboard
│   │   ├── layout.jsx                    # Root layout with navigation, auth, and theme providers
│   │   ├── companies/                    # Company intelligence directory & dossier (/companies/[id])
│   │   ├── experiences/                  # Experience repository & 10-step wizard (/experiences/new)
│   │   ├── questions/                    # Placement Q&A forum & question threads (/questions/[id])
│   │   ├── prepare/                      # Student preparation roadmap & skill gap checklist
│   │   ├── alumni/                       # Placed alumni directory & mentor profiles
│   │   ├── connect/                      # Peer-to-peer mentorship & mock interview scheduling
│   │   ├── profile/                      # Student & Alumni profile, verification & settings
│   │   ├── admin/                        # TPO & Administrative management (drives & moderation)
│   │   └── api/                          # REST endpoints (auth handlers, health checks, evidence)
│   │
│   ├── components/                       # [REUSABLE PRESENTATION SYSTEM]
│   │   ├── ui/                           # Atoms & Primitives (Buttons, Dialogs, Badges, Headers)
│   │   ├── layout/                       # SiteNav, MobileNav, Footer navigation
│   │   ├── auth/                         # Sign-in, Sign-up, Password recovery forms
│   │   ├── companies/                    # Company cards, hiring stats, dossier heros
│   │   ├── experiences/                  # 10-Step experience submission wizard, rounds viewer
│   │   ├── questions/                    # Company question slot dialog, answer composer
│   │   ├── prepare/                      # Preparation checklist cards and topic filters
│   │   ├── profile/                      # Verification client, user profile settings
│   │   └── admin/                        # Drive creation form, moderation review queue
│   │
│   ├── server/                           # [APPLICATION & BUSINESS LOGIC TIER]
│   │   ├── actions/                      # Type-safe Next.js Server Actions (Controllers)
│   │   │   ├── experiences.ts            # Experience submission, publishing, editing
│   │   │   ├── questions.ts              # Asking question slots, answering, feedback
│   │   │   ├── placement.ts              # Placement drives, student applications
│   │   │   ├── verification.ts           # Employment verification, OTP challenges
│   │   │   ├── mentorship.ts             # Mock interview booking & availability
│   │   │   ├── moderation.ts             # Content moderation, report resolutions
│   │   │   └── audit.ts                  # Immutable audit logs
│   │   ├── queries/                      # Read-only database queries (Data Access Layer)
│   │   ├── consensus/                    # Wilson-score confidence calculations
│   │   ├── normalization/                # Topic aliasing and entity deduplication
│   │   ├── auth.ts & auth-helpers.ts     # Better Auth engine & session security guards
│   │   ├── storage/                      # Secure file handling & magic-bytes validation
│   │   └── db/                           # [DATA TIER]
│   │       ├── index.ts                  # Neon Serverless PostgreSQL connection pooler
│   │       └── schema.ts                 # Complete Drizzle ORM relational database schema
│   │
│   ├── lib/                              # Shared helper utilities, nav data, constants
│   └── hooks/                            # Custom React hooks (breakpoints, debounce)
│
├── public/                               # Static imagery, editorial assets, branding
├── package.json                          # Project scripts and dependencies
└── tsconfig.json                         # TypeScript configuration
```

---

## 4. Frontend Layer Architecture

- **Next.js 16 App Router (Turbopack):** Embraces React Server Components (RSC) to render static and database-backed pages on the server with minimal client-side JavaScript.
- **Client vs. Server Separation:** Forms and interactive components (`"use client"`) handle local state and optimistic updates, while data-fetching pages run on the server with direct database connectivity.
- **Design System:** Custom Tailwind CSS configuration built around an editorial typography palette, guaranteeing full WCAG accessibility, clear hierarchy, and cross-device responsiveness.

---

## 5. Backend Layer Architecture

- **Server Actions Pattern:** Mutations avoid traditional REST boilerplate by running server-side functions with automatic input validation via Zod schemas and automatic Next.js cache revalidation (`revalidatePath`).
- **Role-Based Access Control (RBAC):**
  - **`student`:** Browse consensus, apply to placement drives, track interview preparation tasks, ask question slots.
  - **`alumni`:** Submit detailed interview experiences, answer questions, provide peer mentorship.
  - **`admin` / `tpo`:** Manage campus drives, verify evidence, moderate flagged content.
- **Consensus & Normalization Engine:** Employs Wilson-score statistical bounds to calculate reliable difficulty distributions and question weights from crowd-sourced responses.

---

## 6. Database Schema & Relational Design

The database is built on **PostgreSQL (via Neon Serverless)** with **Drizzle ORM**:

```mermaid
erDiagram
    USERS ||--o{ EXPERIENCES : "authors"
    USERS ||--o{ ALUMNI_PROFILES : "owns"
    USERS ||--o{ QUESTION_ASKS : "submits"
    USERS ||--o{ ANSWERS : "writes"
    COMPANIES ||--o{ EXPERIENCES : "targets"
    COMPANIES ||--o{ PLACEMENT_DRIVES : "conducts"
    COMPANIES ||--o{ ROLE_TITLES : "offers"
    COMPANIES ||--o{ QUESTIONS : "categorizes"
    EXPERIENCES ||--o{ INTERVIEW_ROUNDS : "contains"
    INTERVIEW_ROUNDS ||--o{ EXPERIENCE_QUESTIONS : "includes"
    QUESTIONS ||--o{ QUESTION_ASKS : "aggregates"
    QUESTIONS ||--o{ ANSWERS : "receives"
    ALUMNI_PROFILES ||--o{ EVIDENCE : "verifies"
```

### Key Relational Tables:
1. **`companies` & `role_titles`:** Normalized campus employers (Philips, Amazon, Google, etc.) and standardized job roles.
2. **`experiences` & `interview_rounds`:** Ordered rounds (OA, Technical, HR), difficulties, and candidates' narratives.
3. **`questions` & `answers`:** Canonical question slots linked to specific companies and intents with verified answers.
4. **`placement_drives` & `drive_applications`:** Campus placement schedules, criteria, and student registrations.
5. **`evidence` & `verification_challenges`:** Cryptographic OTP challenges and evidence documents for employment verification.

---

## 7. 5-Minute Presentation Guide for Your Professor

### 1. Opening Statement (30 seconds)
> *"Good morning, Professor. Our project is **Beyond the Rumour Mill** — a verified campus placement intelligence platform developed for Lovely Professional University. It replaces unverified rumors and hearsay with structured, statistically verified interview experiences and peer-to-peer Q&A directly from placed alumni."*

### 2. Architecture & Tech Stack (1 minute)
> *"From a software engineering perspective, the system is designed with a modern **Three-Tier Architecture**:*
> *- **Frontend:** Next.js 16 App Router using React Server Components for performance, and Tailwind CSS for responsive UI.*
> *- **Backend:** Next.js Server Actions with Zod schema validation, Better Auth for Role-Based Access Control, and a custom consensus engine.*
> *- **Database:** Neon Serverless PostgreSQL with Drizzle ORM, using connection pooling over WebSockets and GIN trigram indexing for high-speed search."*

### 3. Live Demonstration (2.5 minutes)
1. **Company Dossiers (`/companies`):** Show the Philips dossier with hiring criteria and historical interview rounds.
2. **10-Step Experience Wizard (`/experiences/new`):** Walk through the structured interview breakdown (OA, DSA, Core CS, HR rounds).
3. **Targeted Q&A Forum (`/questions`):** Show how students can filter by company (e.g. **Philips**) and use the **Ask Question Slot** modal to inquire about specific interview rounds.
4. **Student Roadmap (`/prepare`):** Display how the student's preparation checklist dynamically aligns with upcoming company drives.

### 4. Technical Innovation (1 minute)
> *"The key academic innovations include:*
> *- **Wilson-Score Statistical Consensus:** Eliminates bias from single extreme reviews.*
> *- **Give-to-Get Community Flywheel:** Prevents passive consumption by requiring students to contribute verified insights to unlock community datasets.*
> *- **Deterministic Verification:** Eliminates fake profiles through institutional email OTP challenges."*
