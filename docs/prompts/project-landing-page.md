# Project landing page prompt

Use this to gather everything needed to build a **landing page** for a project that lives in another repo (first used for BudGet). The inventory card prompt (`project-summary.md`) only gets a few short lines; this one gets the full story, the screenshots and the design details a page needs.

The landing page uses the **project's own design**, not the portfolio's retro arcade style, so it looks like the product it's showing. That's why the prompt doesn't mention the arcade theme, and why it asks for the project's full design system (section 10).

## How to use

1. Open Claude Code (or any AI agent with file access) in the project's repo.
2. Paste the prompt below and send it. It writes `PORTFOLIO_BRIEF.md` at the root of that repo, so you can read it and fix it before it comes over here.
3. Read the brief. Fix anything wrong, fill in `ASK FUNG` items, and remove anything you don't want public.
4. Copy the screenshots and icons the brief lists into `assets/<slug>/` in this repo (e.g. `assets/budget/`). Then run `/project-landing-page <slug> <path to PORTFOLIO_BRIEF.md>` in Claude Code in this repo (e.g. `/project-landing-page budget ~/Repo/budget/PORTFOLIO_BRIEF.md`), adding any answers to the brief's open questions after the path. You can also paste the brief instead of giving a path, or save it at `docs/briefs/<slug>.md` and give just the slug.
5. Delete `PORTFOLIO_BRIEF.md` from the project repo, or add it to `.gitignore`, so it isn't committed there by accident.

## Prompt

````text
I'm building a landing page for this project on my personal portfolio. It will be a static HTML/CSS/JS page (no framework, no build step) in a separate public repo. The page should look and feel like this project, using its own colours, fonts, components and tone, not my portfolio's style. Read this repository and write a brief that gives me everything I need to build that page, so I don't have to open this repo again.

How to work:
- Work out every answer from the repo: README and other docs, package.json and lockfile, app/PWA manifest, routes and screens, components, data models, tests, build and deploy/hosting config, the git remote, and the git log (first commit, latest commit, commit count, milestones).
- Don't guess. If you can't confirm something from the repo, write UNKNOWN and say what you checked. If it's something only I can answer (why I built it, who uses it, usage numbers), write ASK FUNG and the exact question to ask me.
- Mark each fact you inferred, rather than read directly, with "(inferred)".
- The brief will be copied into a public repo. Leave out secrets, API keys, env values, Firebase/Supabase config, private URLs, emails, real user data, and internal or customer names. If a screenshot shows personal data, say so.
- Write for people who visit portfolios (recruiters, hiring managers, other developers): plain words, no buzzwords, describe what a user can do rather than what the code is called.

Write the brief to PORTFOLIO_BRIEF.md at the repo root, using exactly these sections. Don't change any other file. When you're done, reply with the file path and a list of every UNKNOWN and ASK FUNG item.

# <Project name> — portfolio brief

## 1. Basics
- Name (as users see it), and any other names used in the repo, app or README
- One-line pitch, ≤ 60 characters
- Two-sentence description: what it is and who it's for
- Type: web app / PWA / mobile app / CLI / library / other
- Status: active / maintained / archived (from git log dates)
- Timeline: first commit date, latest commit date, number of commits
- Live URL (or NONE; say whether it responds if you can check)
- Repo URL (or PRIVATE)
- Platforms or install options (browser, installable PWA, App Store, Play Store…)

## 2. The problem and the user
- The problem it solves, in 2–3 sentences
- Who it's for
- Why I built it (from README or docs; otherwise ASK FUNG)
- What makes it different from the obvious alternatives (otherwise ASK FUNG)

## 3. Features
List 4–8 user-facing features, most important first. For each:
- Title, ≤ 24 characters
- 1–2 sentences on what the user does or sees
- Where it lives in the code (file path), so I can check it

## 4. How it works (user flow)
The main journey a new user takes, as 3–6 numbered steps, from opening the app to getting the value. Name the screen or route for each step.

## 5. Screens
A table of every screen or route: route/path | what it shows | screenshot available? (path or NO)

## 6. Tech stack
Group by: Frontend, State/data, Backend/services, Storage/offline, Hosting/CI, Testing, Tooling. Give each library or service its version from package.json and one line on what it's used for in this project. Leave out minor utilities.

## 7. Architecture
- 4–8 lines on how the parts fit together (e.g. UI → state → local storage → sync)
- A Mermaid flowchart of the same, ≤ 10 nodes
- How data is stored and synced, how offline works, and how auth works, if any of these apply

## 8. Engineering highlights
2–4 technically interesting problems I solved. For each: the problem, what I did, and the files that show it. Prefer things a hiring manager would care about (offline sync, performance, data modelling, testing, accessibility) over boilerplate setup.

## 9. Numbers
Anything countable from the repo: screens, components, tests and coverage, bundle size if a build output or config shows it, Lighthouse/PWA scores if recorded. Don't invent usage numbers; ask for them as ASK FUNG.

## 10. Design system
The landing page will copy this project's look, so give me enough to rebuild it in plain CSS. Take values from the theme, CSS variables, Tailwind/UI-library config, global styles and the manifest. Give file paths for each.
- Overall look in 1–2 lines (e.g. "light, minimal, card-based, rounded, soft shadows")
- Colours: a table of name | hex | role (primary, accent, background, surface, text, muted text, success, warning, danger, chart colours…). Include dark-mode values if there's a dark theme, and the manifest theme_color/background_color
- Typography: font families and where they load from (Google Fonts, local files, system stack), the weights used, and the sizes for headings, body and small text
- Shape and spacing: border radius, spacing scale, shadows, borders, max content width
- Components: how buttons (primary and secondary), cards, inputs, lists, badges and the main navigation look, with the key CSS values (colours, radius, padding, shadow), and a file path for each
- Icons: the icon set used (e.g. Ionicons, Lucide, Material) and the icons tied to key features
- Charts or data visuals: library, chart types and colours, if any
- Motion: transitions or animations that are part of the feel
- Illustrations, emoji or empty-state art, if any
- App icon and logo files (paths, sizes, formats)
- Voice: how the app talks to users (button labels, empty states, error messages), with 3–5 real examples quoted from the UI

## 11. Media assets
A table of every image that could go on the landing page: screenshots, icons, logos, splash screens, store graphics, demo GIFs or videos. Columns: path | what it shows | dimensions | contains personal data? (yes/no).
If there are no screenshots, give the exact steps to run the app locally and the 3–4 screens I should capture, with what data to have on screen.

## 12. Calls to action
The links the page should have (try it live, install, GitHub, App Store…), with URLs, and which one should be the main button.

## 13. Roadmap and limits
- Planned or unfinished features (from TODOs, issues, open branches, README)
- Known limits worth being honest about

## 14. Copy drafts
Draft text I can edit, in the app's own voice (section 10):
- Hero headline, ≤ 40 characters
- Hero subheading, ≤ 120 characters
- Three short feature blurbs, ≤ 90 characters each
- A 3–4 sentence "About this project" paragraph in first person, as me (the developer)

## 15. Open questions
Every UNKNOWN and ASK FUNG item from above, as a numbered list.
````
