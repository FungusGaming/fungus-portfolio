---
name: project-landing-page
description: Build a project landing page sub-page from a portfolio brief. Usage /project-landing-page <slug> [path/to/brief.md], or paste the brief, or save it at docs/briefs/<slug>.md.
disable-model-invocation: true
argument-hint: <slug> [path/to/PORTFOLIO_BRIEF.md] [answers to the brief's open questions]
---

Build a landing page for one of Fung's projects from its **brief**: the `PORTFOLIO_BRIEF.md` an agent wrote in the project's own repo using `docs/prompts/project-landing-page.md`. The brief's section numbers below refer to that template.

Arguments: `$ARGUMENTS`. The first word is the **slug** (e.g. `budget`). When the second word is a file path (it ends in `.md`, or starts with `/`, `~` or `.`), it is the **brief path**. Everything after the slug and brief path is Fung's answers to the brief's open questions.

The page is a **mirror** of the product: it looks like the project, using the project's own design system, and shares nothing with the portfolio's arcade style.

## Steps

### 1. Gather

- Find the brief, in this order:
  1. The brief path, when given. Expand `~`, read the file, and copy it to `docs/briefs/<slug>.md` unchanged. If the path doesn't exist, say so and stop.
  2. A brief pasted in the conversation. Save it to `docs/briefs/<slug>.md` unchanged.
  3. An existing `docs/briefs/<slug>.md`.

  If none of these exist, ask for the brief and stop. When `docs/briefs/<slug>.md` already exists and differs from the new brief, show Fung the differences and ask before overwriting it.
- Read `CLAUDE.md`, the brief, and every file in `assets/<slug>/`.
- Match each `UNKNOWN` and `ASK FUNG` item in the brief against Fung's answers.

Done when the brief is saved and each open item is either answered or on your question list.

### 2. Plan, then stop

Reply with:

- The section plan: each section from **Page spec** below and the brief content that fills it, with skipped sections and why.
- The design tokens: name, value and role, taken from brief section 10. Mark each value you had to choose yourself.
- Images the brief lists that are missing from `assets/<slug>/`, and images it flags as showing personal data.
- Anything in the brief that looks wrong or contradicts itself.
- Your questions.

Then wait for Fung's go-ahead. Build only after it.

### 3. Build

Build to **Page spec**. Done when every planned section is on the page and every image and link resolves.

### 4. Verify

Serve the repo root (`python3 -m http.server 8080`) and open `http://localhost:8080/<slug>/`. Check at 360px, 768px and 1440px wide, plus dark mode if the page has one. Fix what you find and re-check.

Done when all of these hold at every width: no console errors, no broken images or links, no sideways scroll, and every section reads cleanly.

### 5. Report

Finish with a short summary:

- The files you created.
- Design values you chose yourself, for Fung to check.
- Brief content you left out, and why.
- A proposal for linking the INVENTORY card to the page, e.g. a `pageUrl` field in `data/data.json` that `loadProjects()` in `main.js` renders as a link. Change the root site only after Fung agrees.

Leave the changes uncommitted.

## Page spec

### Files

- The page lives in `<slug>/`: `index.html`, plus `style.css` and `script.js` when needed. Like the other sub-pages, it is self-contained, with its own CSS and JS.
- Images come from `assets/<slug>/`, referenced as `../assets/<slug>/...`.
- Plain HTML, CSS and JS. A CDN library only when a section truly needs one, pinned to an exact version.

### Design

- Turn brief section 10 into CSS custom properties on `:root`, named by role (`--primary`, `--surface`, `--radius-card`…), and style everything through those tokens.
- Dark mode only when the app has a dark theme: redefine the tokens under `prefers-color-scheme: dark`.
- Rebuild the app's components (buttons, cards, badges, nav) in CSS so the page feels like the app.
- Mobile first: it works at 360px and looks deliberate at 1440px.

### Sections

In this order. Skip any section the brief has no real content for.

1. **Hero**: headline, subheading, the main call to action plus a secondary link (brief section 12), and the strongest screenshot, in a phone or browser frame drawn in CSS when it suits the app.
2. **Problem**: brief section 2.
3. **Features**: 4–6 features from section 3, each with the app's own icon and a screenshot where one exists.
4. **How it works**: the user flow from section 4, as numbered steps.
5. **Under the hood**: the stack (section 6), the architecture diagram (section 7) as inline SVG or HTML/CSS, and the engineering highlights (section 8). Write this for developers and hiring managers, and keep it concrete.
6. **Roadmap**: a brief note on section 13.
7. **Footer**: the section 12 links, and "Built by Liew Wei Fung" linking to the portfolio (`../`).

### Copy

- Start from the brief's copy drafts (section 14), tighten them, and keep the app's voice.
- Every claim traces to the brief or to Fung's answers. Content still marked `UNKNOWN` or `ASK FUNG` stays off the page.

### Quality

- Semantic HTML with one `h1`, alt text on every image, visible keyboard focus, text contrast of at least 4.5:1, and `prefers-reduced-motion` respected.
- `<title>`, meta description, Open Graph tags with a screenshot as `og:image`, and a favicon from the app icon.
- Every image has `width` and `height`; images below the hero use `loading="lazy"`.
- The page is public: it carries no secrets, private URLs or personal data.
