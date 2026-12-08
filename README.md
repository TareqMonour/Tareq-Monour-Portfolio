# Tareq Monour — Research & Engineering Portfolio

Personal academic and engineering portfolio of **Tareq Monour** — **AI Researcher × Data & Systems Engineer** — designed for graduate/PhD applications, research collaborations, and AI/ML & software systems engineering roles.

Live site: [tareqmonour.com](https://tareqmonour.com)

---

## Overview

Built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, and custom CSS design tokens on top of Tailwind CSS, the portfolio presents research manuscripts, interactive domain relationships, engineering systems, academic and industry experience, teaching service, and downloadable CVs in a calm, high-clarity interface (**Midnight Navy · Bio Teal · Research Blue · restrained Gold**).

### Key Sections

- **Hero & Highlights** — Positioning, Academic/Industry CV downloads, profile links, portrait, and key academic & professional metrics with staged first-load entrance and subtle ambient SVG contours.
- **About & Current Appointments** — Overview of research grounded in production systems alongside active academic and industry roles.
- **Research Focus & Ecosystem** — Six core research pillars paired with an interactive SVG domain map highlighting cross-domain connections across Agentic AI, Bioinformatics, Computational Biology, Spatial Transcriptomics, Explainable & Medical AI, and Cybersecurity.
- **Scholarly Work (`ResearchExplorer`)** — Real-time category filtering and multi-term search across manuscripts, journal submissions, and research systems, with conditional DOI, paper, PDF, arXiv, code, live tool, and BibTeX download actions.
- **Engineering Projects** — Responsive 3 / 2 / 1-column project grid with conditional `Live Demo` and `GitHub` actions, achievement callouts, and optional screenshot preview support (`ProjectPreview`) when real images are supplied.
- **Career Track (`Journey`)** — Structured timeline across Research & Academic, Industry & Engineering, and Education tracks.
- **Teaching, Skills & Honors** — Course-level teaching assistance breakdown, categorized technical stack, and academic/project recognitions.
- **Contact** — Dual email addresses with one-click copy feedback, profile links, and direct Academic/Industry CV access.

---

## Features & Engineering Polish

- **Navigation & Search**: Sticky header with smooth gliding active-section indicator, responsive mobile drawer, and `Ctrl/Cmd + K` keyboard-navigable command palette (`CommandPalette`).
- **Theming**: Persistent Dark/Light theme toggle and 3-accent palette selector (*Bio Teal*, *Research Blue*, *Signal Amber*).
- **Subtle Motion & Desktop Cursor**:
  - One-time `IntersectionObserver` section and staggered card reveals (`Reveal`).
  - Faint desktop-only pointer ring (`PointerFollower`) gated by `@media (pointer: fine) and (hover: hover)` and disabled on touch devices and `prefers-reduced-motion: reduce`.
  - Smooth fade-in/out back-to-top control.
- **Accessibility & Performance**: Semantic landmarks, skip link, `:focus-visible` outlines, `prefers-reduced-motion: reduce` overrides, static prerendering, and zero heavy animation dependencies.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router, Static Prerendering) |
| UI & Language | React 19, TypeScript 5 (`strict: true`) |
| Styling | Tailwind CSS 3.4 + CSS Custom Properties (`src/app/globals.css`) |
| Icons | `lucide-react`, `react-icons` |

---

## Project Structure

```text
├── public/
│   ├── documents/              # Academic & Industry CV PDFs
│   └── images/                 # Portrait image
└── src/
    ├── app/
    │   ├── globals.css         # Design tokens, layout, responsive rules, motion
    │   ├── icon.svg            # Custom TM brand mark & favicon
    │   ├── layout.tsx          # Metadata, JSON-LD Person schema, PointerFollower
    │   └── page.tsx            # Main portfolio sections
    ├── components/
    │   ├── Brand.tsx           # Header TM mark & title
    │   ├── CommandPalette.tsx  # Ctrl/Cmd + K quick navigation dialog
    │   ├── CopyEmail.tsx       # Clipboard copy button with inline status
    │   ├── Journey.tsx         # Academic, industry, and education tracks
    │   ├── PointerFollower.tsx # Desktop-only pointer ring
    │   ├── PortfolioIcons.ts   # Icon mapping for data-driven sections
    │   ├── ProfileLinks.tsx    # GitHub, LinkedIn, ORCID, and email links
    │   ├── ProjectCard.tsx     # Engineering project card
    │   ├── ProjectPreview.tsx  # Optional project screenshot preview frame
    │   ├── ResearchEcosystem.tsx # Interactive SVG research domain map
    │   ├── ResearchExplorer.tsx  # Filterable & searchable research list
    │   ├── Reveal.tsx          # IntersectionObserver reveal wrapper
    │   ├── SectionHeading.tsx  # Consistent section eyebrow/title/copy header
    │   └── SiteHeader.tsx      # Sticky nav, theme/accent controls, scroll-top
    ├── data/
    │   └── portfolio.ts        # Single source of truth for all portfolio content
    └── types/
        └── index.ts            # TypeScript interfaces for research, projects, timeline
```

---

## Getting Started

### Prerequisites

- Node.js 18+ and `npm`

### Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Verification & Production Build

```bash
npm run typecheck
npm run build
npm start
```

---

## Updating Content

All portfolio data lives in [`src/data/portfolio.ts`](src/data/portfolio.ts) and conforms to [`src/types/index.ts`](src/types/index.ts).

### Adding a Research Work

1. Add an entry to `research` with a unique `id`, `title`, `year`, `type`, `status`, `category`, `description`, and `tags` (plus `authors`, `venue`, or `organization` as needed). Primary and `secondaryCategories` populate the filter tabs automatically.
2. Add any relevant links (`doiUrl`, `paperUrl`, `pdfUrl`, `arxivUrl`, `githubUrl`, `liveUrl`). Local PDFs can be placed in `public/papers/` and referenced via `/papers/<file>.pdf`. Provide `bibtex` to enable `.bib` citation downloads.

### Adding an Engineering Project

1. Add an entry to `projects` with a unique `id`, `title`, `category`, `description`, and `tech` (plus optional `year`, `status`, `achievement`, and `featured`).
2. Add `liveUrl` and/or `githubUrl` when available; action links render conditionally only when URLs are present.
3. To display a project screenshot, place the image in `public/projects/` and set `image: "/projects/<file>"` along with a descriptive `imageAlt`. When `image` is omitted, cards remain compact without empty placeholder panels.

---

## Hydration Note

The root `<html>` and `<body>` elements in [`src/app/layout.tsx`](src/app/layout.tsx) include `suppressHydrationWarning` to prevent attribute-only warnings caused by browser extensions (such as Grammarly) injecting attributes before React hydrates. Descendant components retain standard React hydration checks.

---

## Connect

- **Website**: [tareqmonour.com](https://tareqmonour.com)
- **GitHub**: [github.com/TareqMonour](https://github.com/TareqMonour)
- **LinkedIn**: [Tareq Monour](https://www.linkedin.com/in/tareq-monour-806267384)
- **ORCID**: [0009-0004-6490-4145](https://orcid.org/0009-0004-6490-4145)
