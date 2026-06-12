# AGENTS.md

## Project Overview

Single-page law firm website for S.G.HAMILTONLAW INTERNATIONAL (Hanover, Jamaica). Built as a TanStack Start app with all content in a single route component.

## Architecture

### Routing
- `src/routes/__root.tsx` — root layout with `<html>`, `<head>`, `<body>`, global styles
- `src/routes/index.tsx` — entire law firm site (single page with smooth-scroll sections)
- `src/routes/products/` — unused scaffold files from the marketing template; can be removed

### Sections (in order within `index.tsx`)
1. **Navbar** — fixed, transparent → navy on scroll, mobile hamburger menu
2. **Hero** — full-viewport, animated stat cards (IntersectionObserver)
3. **About** — lawyer photo (`/public/lawyer.png`), mission statement
4. **Services** — 4 expandable cards (click to reveal detail text)
5. **Contact** — Google Maps link button + Netlify Forms appointment form
6. **Footer** — links, address, copyright

### Forms (Netlify Forms)
Form name: `appointment`. Fields: `name`, `email`, `phone`, `service`, `message`.

- `public/__forms.html` — static skeleton required by Netlify for build-time detection
- React component submits via `fetch('/__forms.html', ...)` with `application/x-www-form-urlencoded`
- Email notifications must be configured in Netlify dashboard → Forms → Notifications (add sghamilton@sghamiltonlaw.com and secretary@sghamiltonlaw.com)
- Feature is enabled via `netlify-forms` skill enable script

### Styling
- All styles in `src/styles.css` (Tailwind 4 import + custom CSS with CSS variables)
- Color tokens: `--navy`, `--gold`, `--cream`, etc. defined on `:root`
- No Tailwind utility classes used in the law firm page — purely custom CSS classes for full design control

## Assets
- `/public/lawyer.png` — photo of Attorney Shadecia Gayle Hamilton
- `/public/__forms.html` — Netlify Forms skeleton (never shown to users)
- Logo is text-based (styled `.logo-emblem` with "SG" initials); the original PDF logo could not be converted to PNG with available build tools

## Conventions
- TypeScript strict mode, `@/` alias for `src/`
- Components: PascalCase. The entire site is one component `SGHamiltonLaw` in `index.tsx`
- No external UI libraries used — all components are hand-written HTML/CSS

## Non-Obvious Decisions
- The `fetch` URL for form submission is `/__forms.html` (not `/`) because in SSR frameworks, `fetch('/')` is intercepted by the SSR function before Netlify's form handler can process it
- Google Maps link opens `google.com/maps/search/` with the office address as a query — no API key required
- Stats section uses `IntersectionObserver` to animate cards when they scroll into view
- Service cards use CSS `max-height` transition (0 → 200px) for smooth expand/collapse without JavaScript layout thrashing

## Project Overview

An interactive resume/portfolio application with an AI-powered assistant. Built with TanStack Start and deployed on Netlify.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| UI Components | Radix UI + custom components |
| Content | Content Collections (type-safe markdown) |
| AI | TanStack AI with multi-provider support |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
├── public
│   ├── favicon.ico
│   ├── logo.png
│   ├── tanstack-circle-logo.png
│   └── tanstack-word-logo-white.svg  # TanStack wordmark logo (white) used in header/nav.
├── src
│   ├── components
│   │   ├── Header.tsx  # Header.
│   │   ├── HeaderNav.tsx  # Navigation sidebar template: mobile menu, Home link, add-on routes; EJS-driven for dynamic route generation.
│   │   ├── ProductAIAssistant.tsx  # AI marketing assistant.
│   │   └── ProductRecommendation.tsx  # Product recommendation card.
│   ├── data
│   │   └── products.ts  # Product catalog data template.
│   ├── lib
│   │   ├── product-ai-hook.ts  # useProductChat hook.
│   │   └── product-tools.ts  # AI tools: getProducts, recommendProduct.
│   ├── routes
│   │   ├── products
│   │   │   └── $productId.tsx  # Product detail page with recommendation.
│   │   ├── __root.tsx  # Root layout: Header, styles.
│   │   ├── api.product-chat.ts  # POST handler for product AI chat.
│   │   └── index.tsx  # Marketing home with ProductAIAssistant.
│   ├── store
│   │   └── product-assistant.ts  # Zustand store for assistant state.
│   ├── router.tsx  # TanStack Router setup: creates router from generated routeTree with scroll restoration.
│   └── styles.css  # Global styles.
├── .gitignore  # Template for .gitignore: node_modules, dist, .env, .netlify, .tanstack, etc.
├── AGENTS.md  # This document provides an overview of the project structure for developers and AI agents working on this codebase.
├── netlify.toml  # Netlify deployment config: build command (vite build), publish directory (dist/client), and dev server settings (port 8888, target 3000).
├── package.json  # Project manifest with TanStack Start, React 19, Vite 7, Tailwind CSS 4, and Netlify plugin dependencies; defines dev and build scripts.
├── pnpm-lock.yaml
├── tsconfig.json  # TypeScript config: ES2022 target, strict mode, @/* path alias for src/*, bundler module resolution.
└── vite.config.ts  # Vite config template: TanStack Start, React, Tailwind, Netlify plugin, and optional add-on integrations; processed by EJS.
```

## Key Concepts

### File-Based Routing (TanStack Router)

Routes are defined by files in `src/routes/`:

- `__root.tsx` - Root layout wrapping all pages
- `index.tsx` - Route for `/`
- `api.*.ts` - Server API endpoints (e.g., `api.resume-chat.ts` → `/api/resume-chat`)

### Component Architecture

**UI Primitives** (`src/components/ui/`):
- Radix UI-based, Tailwind-styled
- Card, Badge, Checkbox, Separator, HoverCard

**Feature Components** (`src/components/`):
- Header, HeaderNav, ResumeAssistant

## Configuration Files

| File | Purpose |
|------|---------|
| `vite.config.ts` | Vite plugins: TanStack Start, Netlify, Tailwind, Content Collections |
| `tsconfig.json` | TypeScript config with `@/*` path alias for `src/*` |
| `netlify.toml` | Build command, output directory, dev server settings |
| `content-collections.ts` | Zod schemas for jobs and education frontmatter |
| `styles.css` | Tailwind imports + CSS custom properties (oklch colors) |

## Development Commands

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run preview  # Preview production build
```

## Conventions

### Naming
- Components: PascalCase
- Utilities/hooks: camelCase
- Routes: kebab-case files

### Styling
- Tailwind CSS utility classes
- `cn()` helper for conditional class merging
- CSS variables for theme tokens in `styles.css`

### TypeScript
- Strict mode enabled
- Import paths use `@/` alias
- Zod for runtime validation
- Type-only imports with `type` keyword

### State Management
- React hooks for local state
- Zustand if you need it for global state
### Marketing Site with AI Assistant

Marketing site with TanStack AI chat assistant. No Stripe checkout.

**AI tools available:**
- `getProducts` - Get all products from catalog
- `recommendProduct` - Display product recommendation card (MUST use for recommendations)

**Components:** ProductAIAssistant, ProductRecommendation

**Dependencies:** @tanstack/ai, streamdown

## Environment Variables

For AI: ANTHROPIC_API_KEY, OPENAI_API_KEY, GEMINI_API_KEY, or OLLAMA_BASE_URL (same as ai add-on).

## Application Name

This starter uses "Application Name" as a placeholder throughout the UI and metadata. Replace it with the user's desired application name in the following locations:

### UI Components
- `src/components/Header.tsx` — app name displayed in the header
- `src/components/HeaderNav.tsx` — app name in the mobile navigation header

### SEO Metadata
- `src/routes/__root.tsx` — the `title` field in the `head()` configuration

Search for all occurrences of "Application Name" in the `src/` directory and replace with the user's application name.
