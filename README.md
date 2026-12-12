# Personal Portfolio — Al Azher Al Kindi

A fast, static, bilingual (English LTR / Arabic RTL) developer portfolio built with semantic HTML, Tailwind CSS v3, and modular vanilla JavaScript.

## Architecture Overview

The project uses a zero-framework, static-first architecture suitable for GitHub Pages and direct static hosting, organized into three clear layers under `src/`:

```text
.
├── index.html                  # Semantic page shell and section markup
├── dist/
│   └── output.css              # Compiled, minified Tailwind CSS bundle
├── assets/                     # Optimized portraits and project media
├── src/
│   ├── data/                   # Static content & localization data
│   │   ├── projects.js         # Project catalog metadata & category mappings
│   │   └── translations.js     # English (LTR) & Arabic (RTL) strings/details
│   ├── styles/                 # Modular CSS partials compiled via Tailwind CLI
│   │   ├── main.css            # Entry point importing Tailwind + ordered partials
│   │   ├── base.css            # Design tokens, resets, typography, skip link
│   │   ├── motion.css          # Intro curtain, ambient canvas, cursor, reveals
│   │   ├── layout.css          # Sticky header, nav indicator, footer, back-to-top
│   │   ├── sections.css        # Hero, About, Experience, Skills, Projects, Contact
│   │   ├── modal.css           # Project details dialog
│   │   └── responsive.css      # RTL rules, tablet/mobile breakpoints, reduced-motion
│   └── scripts/                # IIFE-scoped feature modules (window.Portfolio)
│       ├── i18n.js             # Language state (EN default), persistence & DOM sync
│       ├── ui.js               # Scroll-lock, mobile drawer, focus traps, clipboard, reveals
│       ├── projects.js         # Card enrichment, filter counts, FLIP filtering, modal
│       ├── motion.js           # Intro choreography, parallax, magnetic, 3D tilt, cursor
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
