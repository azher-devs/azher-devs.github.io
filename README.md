# Personal Portfolio — Al Azher Al Kindi

**Live Website:** [https://azher-devs.github.io/](https://azher-devs.github.io/)

A fast, static, bilingual (English LTR / Arabic RTL), dual-theme (Light & Dark Mode) developer portfolio built with semantic HTML, Neo-Brutalist Minimalist CSS, and modular vanilla JavaScript.

## Architecture Overview

The project uses a zero-framework, static-first architecture suitable for GitHub Pages and direct static hosting, organized into three clear layers under `src/`:

```text
.
├── index.html                  # Semantic page shell, SEO/OG/JSON-LD, zero-FOUC theme bootstrap
├── dist/
│   └── output.css              # Compiled, minified production CSS bundle
├── assets/                     # Optimized WebP portraits, project media, favicons, OG preview
├── src/
│   ├── data/                   # Static content & localization data
│   │   ├── projects.js         # Single source of truth for non-localized project metadata
│   │   └── translations.js     # English (LTR) & Arabic (RTL) strings, details & architecture
│   ├── styles/                 # Modular CSS partials compiled via Tailwind CLI
│   │   ├── main.css            # Entry point importing base reset + ordered partials
│   │   ├── base.css            # Design tokens, resets, typography, skip link
│   │   ├── motion.css          # Subtle dot grid, reveals, decorated titles, spotlights
│   │   ├── layout.css          # Sticky header, nav controls, theme toggle, footer, back-to-top
│   │   ├── sections.css        # Hero, About Snapshot, Experience, 4-Card Skills, Projects, Contact
│   │   ├── modal.css           # Project details dialog & layered architecture stack
│   │   ├── responsive.css      # RTL rules, tablet/mobile breakpoints, reduced-motion, print
│   │   └── theme.css           # Centralized Dark Mode tokens & scoped surface overrides
│   └── scripts/                # IIFE-scoped feature modules (window.Portfolio)
│       ├── i18n.js             # Language state (EN default), persistence & DOM sync
│       ├── theme.js            # Light/Dark mode state, OS preference, localStorage & a11y sync
│       ├── ui.js               # Scroll-lock, mobile drawer, focus traps, clipboard, reveals
│       ├── projects.js         # Card enrichment, featured badges, FLIP filtering, modal diagrams
│       ├── motion.js           # Hero parallax, magnetic buttons, sliding indicators, copy sparks
│       └── app.js              # Deterministic module bootstrapper
├── package.json
└── tailwind.config.js
```

## Development & Build

```bash
# Build minified production CSS
npm run build:css

# Watch CSS changes during development
npm run watch:css
```
