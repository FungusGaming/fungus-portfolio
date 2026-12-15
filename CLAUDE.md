# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Static HTML/CSS/JS personal portfolio for Liew Wei Fung (FungusGaming), hosted at https://fungusgaming.github.io/fungus-portfolio/. No build system, bundler, or package manager — open files directly in a browser or serve with any static file server.

## Running Locally

```bash
# Any static server works, e.g.:
npx serve .
# or
python -m http.server 8080
```

The root `index.html` is the live production page. Data is loaded at runtime via XHR from `data/data.json` — this requires an HTTP server (not `file://` protocol) for CORS-free loading.

## Repository Structure

The repo contains the live site at root plus several experimental sub-pages:

| Path | Purpose |
|------|---------|
| `index.html` / `main.js` / `source.css` | Live portfolio (root) |
| `data/data.json` | Experience timeline data consumed by `main.js` |
| `v4/` | Earlier version of the portfolio (static snapshot) |
| `3d/` | Standalone 3D donut viewer using `@google/model-viewer` |
| `3d-ecommerce/` | Product card concept using `@google/model-viewer` |
| `neon/` | Neon-styled resume variant |

## Architecture

**v6 Gaming Theme (Retro Arcade SPA):**

The root site is a single-page arcade cabinet experience with 5 screens navigable via a bottom menu bar. No traditional scrolling — navigation is screen-based with smooth transitions.

**Screens (via `showScreen()` in `main.js`):**
1. **PLAYER 1** (`#screen-title`) — Profile/intro with pixelated photo, name, class, blinking "SELECT MODE" prompt
2. **QUEST LOG** (`#screen-quest`) — Experience timeline (data-driven from `data.json`)
3. **CHAR STATS** (`#screen-stats`) — Education block + RPG-style skill stat bars with fill animation
4. **INVENTORY** (`#screen-inventory`) — Project grid + featured 3D donut model viewer (idle auto-rotate)
5. **CREDITS** (`#screen-credits`) — Bio + spinning 3D coin (`assets/coin.glb`) with blinking "INSERT COIN TO CONTACT" + contact links

**Styling & Theme:**
- **Fonts**: Press Start 2P (headings, nav, pixel font) + VT323 (body, CRT terminal feel) from Google Fonts CDN
- **Color tokens** (named by role): `--primary` (#39ff14 green — cabinet, nav, headings, titles, skill bars), `--highlight` (#f1fa3c yellow — highlights only), `--cta` (#ff2d78 pink — links, company and item names; underlined if clickable), `--info` (#00e5ff cyan — labels, subheadings, numbers, standard cards), `--accent` (same pink, set to `var(--cta)` — arcade details: logo, SELECT MODE, active nav arrow), `--text` (body text, bullets, link hover), `--text-dim` (secondary text). For transparent tints use `color-mix(in srgb, var(--token) N%, transparent)`, not hard-coded `rgba()`
- **Glow effects**: `--glow-primary`, `--glow-highlight`, `--glow-info`, `--glow-accent` for neon styling; links don't glow
- **Effects**: CRT scanlines (fixed overlay), neon glow via box-shadow, blinking animations, pixel borders
- **Layout**: Flex-based screens filling viewport; `.screen.active` shown, others hidden; `@keyframes screenIn` for smooth fade/scale transitions

**Vanilla JS (no jQuery/Bootstrap):**
- `showScreen(id)` — toggle active screens and nav buttons; increments score the first time each screen is visited (QUEST LOG: 250, CHAR STATS: 300, INVENTORY: 500, CREDITS: 150; PLAYER 1 is the landing page and scores nothing). INVENTORY card links also score once per project: a title link to a landing page 200, `[ TRY IT ]` 400 (`LINK_POINTS`). Scored screens and links persist in `localStorage` (`fungus-scored-screens`); a floating `+points` label rises under the hi-score; clicking the FUNGUS.EXE logo 3 times quickly resets the score
- `loadEducation()` — build CHAR STATS education cards into `#edu-list` from `data.education`; dates render as `SEP 2017`, an empty `to` as `PRESENT`
- `loadSkills()` — build CHAR STATS skill tree bars into `#stat-bars` from `data.skills`
- `animateStatBars()` — re-trigger stat bar fill width on CHAR STATS activation
- `revealScreenModel()` / `initModelLoaders()` — 3D models are lazy: each `<model-viewer>` has `loading="lazy" reveal="manual"` and nothing downloads until its screen first opens (`SCREEN_MODELS` maps screen → viewer id), when `dismissPoster()` is called. Until the model loads, the `slot="poster"` `.mv-loader` shows an arcade LOADING bar (10 blocks) driven by the `progress` event. `prefers-reduced-motion` removes `auto-rotate`
- `loadJSON()` / `loadData()` — async XHR to fetch `data.json`
- `loadProjects()` — build INVENTORY project cards from `data.projects` after the featured donut (which stays hard-coded in `index.html`); the name links to `pageUrl` (landing page) and is plain text without one, and a link row shows `[ TRY IT ]` (`liveUrl`) and `[ GITHUB ]` (`repoUrl`); `docs/prompts/project-summary.md` is the prompt for gathering a new project's card info; `docs/prompts/project-landing-page.md` gathers the full brief for a project landing page, and the `/project-landing-page <slug>` skill (`.claude/skills/project-landing-page/`) builds the page from that brief
- `loadExperience()` — build experience cards DOM from data; first card labeled "CURRENT QUEST" in neon yellow with yellow left border, others labeled "▶ QUEST COMPLETED" in cyan (`--info`), matching their left border
- Nav buttons wired via `initNav()` event listeners
- Score display shows in-game hi-score at top of screen

**Data schema (`data/data.json`):**
```json
{
  "experience": [{
    "content": { "title": "", "company": "" },
    "description": ["bullet 1", "bullet 2"],
    "companyLink": "https://...",
    "from": "YYYY-MM-DD",
    "to": "YYYY-MM-DD"   // empty string = Present
  }],
  "projects": [{          // INVENTORY cards, shown in array order
    "tag": "SIDE PROJECT",
    "name": "",
    "description": "",    // one line, ≤ 50 chars
    "features": ["", "", ""],  // 3 items, ≤ 24 chars each
    "liveUrl": "https://...",  // empty = no [ TRY IT ] link
    "pageUrl": "budget/",      // landing page; the name links here (new tab). Empty = name not linked
    "repoUrl": "https://..."   // empty = no [ GITHUB ] link (use for private repos)
  }],
  "education": [{        // CHAR STATS education cards, shown in array order (latest first)
    "degree": "BACHELOR OF COMPUTER SCIENCE",
    "major": "SOFTWARE DEVELOPMENT",   // shown in brackets; empty = no line
    "school": "UTeM",
    "from": "YYYY-MM",
    "to": "YYYY-MM",      // empty string = Present
    "cgpa": "3.75",       // shown as "CGPA: 3.75 / 4.00"; empty = no line
    "awards": [""]        // one line each; empty array = none
  }],
  "skills": [{            // CHAR STATS skill tree bars, shown in array order (keep highest level first)
    "name": "TYPESCRIPT",
    "level": 80           // 0-100; sets bar width and the number shown
  }]
}
```

**Dependencies:**
- `@google/model-viewer` (CDN) — 3D donut in Inventory screen and coin in Credits screen
- Google Fonts (Press Start 2P, VT323) — no local font files needed
- No bundler, no framework, no build step

**Sub-pages (`3d/`, `3d-ecommerce/`, `neon/`)** are self-contained with their own assets — they do not share CSS or JS with the root.
