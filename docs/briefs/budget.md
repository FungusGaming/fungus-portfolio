# BudGet — portfolio brief

> Built from the repo as of commit `a1de9c6` (2026-11-28). Facts marked **(inferred)** were worked out from the code instead of being stated anywhere. **UNKNOWN** means the repo doesn't say. **(from Fung)** marks answers Fung gave on 2026-12-03 that aren't in the repo.

## 1. Basics

- **Name (as users see it):** **BudGet**. This is the name on the welcome screen ("Welcome to BudGet"), in the PWA manifest short name, and in backup file messages.
  - Other names in the repo:
    - `Bud_Get`: GitHub repo name and README title
    - `bud-get`: npm package name and the browser tab `<title>` in `index.html`
    - `BudGet - Offline Expense Tracker`: full manifest name in `vite.config.ts`
    - `BudGetDB`: the on-device database name
    - `shainu`: file name of the Shiba Inu app icons in `public/`
  - The welcome screen plays on the name: "You get the bud!"
  - The Shiba Inu pet is called **Bud** **(from Fung)**. The name doesn't appear anywhere in the app or code.
- **One-line pitch (≤ 60):** A budget tracker with a pixel Shiba that cheers you on (54 chars)
- **Two-sentence description:** BudGet is an expense tracker that installs on your phone. You set a monthly budget, log what you spend in a few taps, and see where your money went. It's for people who want a simple, private spending log: no sign-up, no bank linking, and your data stays on your device. A small pixel-art Shiba Inu runs around the screen and cheers you on each time you log an expense.
- **Type:** PWA (installable React web app).
- **Status:** Active **(inferred)**. The latest commit was on 2026-11-28, five days before this brief. Work happens in bursts: Dec 2025–Feb 2026, May–Jun 2026, then Nov 2026.
- **Timeline:**
  - First commit: 2025-12-31 ("Initial commit")
  - Latest commit: 2026-11-28 ("Merge pull request #2 … feat/backup-export-import")
  - Commit count: 40 on `main`, including 2 merge commits
  - Milestones from the git log:
    - 2025-12-31: project started, first dashboard
    - 2026-01-01: animated Shiba pet, editing transactions
    - 2026-01-02: onboarding flow, category icons, Home dashboard, receipt scanning (OCR) experiment, first Firebase deploy
    - 2026-01-31: OCR scanner hidden
    - 2026-02-12: month picker on Home, date-range bug fix
    - 2026-05-09 to 05-16: pet resized for mobile, docs added, meal-name auto-fill
    - 2026-06-05: meal-name auto-fill switched off behind a flag
    - 2026-11-28: Shiba app icons (PR #1), back up / restore to a JSON file (PR #2)
- **Live URL:** https://bud-get-310b5.web.app/ (from `README.md`). It returned HTTP 200 when checked on 2026-12-03, with the app's `<title>bud-get</title>` and a manifest link. This is the default Firebase Hosting domain, and it's the public link to use **(from Fung)**.
- **Repo URL:** PRIVATE, and it stays private. Don't link to it **(from Fung)**.
- **Platforms / install options:**
  - Use it in any modern browser.
  - Install it as a PWA (Add to Home Screen) on iOS and Android, or install it from desktop Chrome/Edge. The manifest sets `display: standalone`, and `index.html` includes an Apple touch icon.
  - No App Store or Play Store listing was found in the repo.

## 2. The problem and the user

- **The problem:** Most budgeting apps want an account, a bank connection or a subscription before you can log a coffee. BudGet does one thing quickly: you write down what you spent and see how you're doing against a monthly budget. Everything is saved on your device, so it opens instantly and works offline **(inferred from the local-first design and the PWA setup)**.
- **Who it's for:** People who track their own spending by hand on their phone and want something quick, free and private. The default currency is MYR (Malaysian ringgit), and the currency options are USD, EUR, MYR and SGD **(inferred: a Malaysia/Singapore focus)**.
  - Today the only user is Fung. It hasn't been shared or marketed **(from Fung)**.
- **Why I built it** **(from Fung)**:
  - Other expense apps were full of ads and fees.
  - I wanted tracking money to feel fun, like a game, so I added Bud the dog to encourage you.
- **What makes it different:** Fung hasn't compared it closely with other apps **(from Fung)**, so describe what BudGet does rather than comparing it with named apps. What the code shows:
  - no ads and no fees
  - no sign-up screen (a hidden anonymous account is created in the background)
  - data stays on the device
  - a status that compares your spending with how far through the month you are
  - Bud, a pixel-art Shiba Inu who cheers you on

## 3. Features

1. **Log an expense fast**
   Enter an amount, choose one of seven category icons (Food, Transport, Utilities, Entertainment, Health, Shopping, Other), and optionally add a description and date. Today's date and the Food category are already selected.
   `src/components/AddTransaction.tsx`, `src/utils/categoryIcons.tsx`

2. **Monthly budget at a glance**
   Home shows the month's total spending, a progress bar against your budget (it turns red past 90%), and a mood label with an emoji: "Excellent!", "On Track", "Watch Out" or "Bye bye saving!". The label compares the share of budget spent with the share of the month that has passed.
   `src/components/Home.tsx`

3. **See where it went**
   A donut chart breaks the month down by category, with the total in the middle. Below it are your three biggest expenses and a list of categories ranked by amount and percentage. A dropdown switches between months.
   `src/components/Home.tsx`

4. **A Shiba that cheers you on**
   A pixel-art Shiba Inu walks around at the top of the screen. When you save a new expense, it shows a speech bubble such as "Good job!" or "Budget master!".
   `src/components/Pet.tsx`, `src/components/Layout.tsx`, `docs/pet-feature.md`

5. **Swipe to delete, tap to edit**
   History lists every expense, newest first. Swipe an entry left to reveal a delete button, or tap it to edit.
   `src/components/History.tsx`, `src/components/TransactionItem.tsx`

6. **Back up and restore**
   Save all your data to a JSON file. On phones this opens the share sheet so you can "Save to Files". You can restore the file later, even on a new phone, straight from the first welcome screen.
   `src/utils/backup.ts`, `src/components/BackupActions.tsx`, `src/components/Welcome.tsx`

7. **Works offline, installs like an app**
   You can add BudGet to your home screen. A service worker caches the app so it opens without a connection **(inferred)**.
   `vite.config.ts`

8. **No sign-up**
   Onboarding is four swipeable slides: welcome, what the app does, set your monthly budget, and done. There's no account form.
   `src/components/Welcome.tsx`, `src/auth/AuthContext.tsx`

## 4. How it works (user flow)

1. **Open the app → `/welcome`.** New users are sent here automatically. The first slide says "Welcome to BudGet — Your personal finance companion." It also has a "Restore from backup" link for anyone switching phones.
2. **Set a budget → `/welcome` (slide 3, "Set Your Goal").** Type a monthly budget; 2000 is the default if you leave it blank. Tap the check mark on the "You get the bud!" slide to finish.
3. **Land on the dashboard → `/`.** You see "Total Spent", the budget bar and the mood label. The Shiba is wandering around. With no data yet, the screen says "No transactions yet this month".
4. **Log an expense → `/add`.** Tap the big blue + button in the bottom bar. Enter an amount, pick a category, and tap **Save Expense**.
5. **Get cheered on → `/`.** The app returns to Home. The Shiba shows a compliment bubble, and the total, chart and lists update straight away.
6. **Review and tidy up → `/history` and `/edit/:id`.** Scroll through past expenses, swipe one to delete it, tap one to edit it, or tap **Back up** to save a copy.

## 5. Screens

| Route / path | What it shows | Screenshot available? |
|---|---|---|
| `/welcome` | Four onboarding slides: welcome + "Restore from backup", "Track Simply", "Set Your Goal" (budget input), and "You get the bud!" with the Shiba illustration. Page dots and a round next button sit at the bottom. | NO |
| `/` (Home) | Month picker, Total Spent card with mood emoji and budget bar, "Spending Breakdown" donut chart, "Top Transactions" (top 3), "Top Categories" list | NO |
| `/history` | "Back up" / "Restore" buttons and the full expense list, newest first. Swipe left to delete. | NO |
| `/add` | "Add Expense" form: amount + currency, description, category icon grid, date, **Save Expense** | NO |
| `/edit/:id` | The same form titled "Edit Expense", filled in, with an **Update Expense** button | NO |
| `*` (any other path) | Redirects to `/` | n/a |

All screens except `/welcome` share a layout (`src/components/Layout.tsx`): a centred white column with the pet at the top and a fixed bottom bar with **Home**, a raised **+** button and **History**.

## 6. Tech stack

Versions are the ranges in `package.json`. The version actually installed (from `node_modules`) is shown in brackets when it differs.

**Frontend**
- React `^19.2.0` (19.2.3): the UI
- TypeScript `~5.9.3`: types for all source files
- React Router DOM `^7.11.0`: client-side routes and the onboarding redirect
- Tailwind CSS `^4.1.18` via `@tailwindcss/postcss`: all styling, using utility classes
- Framer Motion `^12.23.26`: sliding onboarding steps, swipe-to-delete gesture, and the category picker highlight
- Recharts `^2.15.0`: the spending donut chart on Home
- lucide-react `^0.562.0`: all icons

**State / data**
- Dexie `^4.2.1`: wrapper around the browser's built-in database (IndexedDB)
- dexie-react-hooks `^4.2.0`: `useLiveQuery`, so screens update by themselves when data changes
- currency.js `^2.0.4`: exact money arithmetic. Amounts are stored as whole cents.
- uuid `^13.0.0`: IDs for expenses and accounts

**Backend / services**
- Firebase `^12.7.0`
  - Anonymous Authentication: signs every visitor in silently
  - Firestore: set up, but not yet used to store anything (see section 13)

**Storage / offline**
- IndexedDB (through Dexie) holds all expenses and the account.
- vite-plugin-pwa `^1.2.0`: builds the web app manifest and a service worker that updates itself (`registerType: 'autoUpdate'`).
- `localStorage` keeps one value, the ID of the active account.

**Hosting / CI**
- Firebase Hosting serves the `dist/` folder (`firebase.json`). You deploy by hand with `firebase deploy --only hosting`.
- CI: none. There is no `.github/` folder and no other CI config.

**Testing**
- None. No test files or test runner were found.

**Tooling**
- Vite `^7.2.4` (7.3.0) with `@vitejs/plugin-react` `^5.1.1`: dev server and build
- ESLint `^9.39.1` with `typescript-eslint`, `react-hooks` and `react-refresh` plugins: linting
- PostCSS `^8.5.6` + Autoprefixer `^10.4.23`: CSS processing

Not used yet: `tesseract.js ^7.0.0` (receipt text scanning). It's installed, but the scanner is commented out (see section 13).

## 7. Architecture

- The app is a single-page React app. Every screen reads its data straight from the on-device database with Dexie's `useLiveQuery`, so there's no separate state store.
- A save writes to IndexedDB, and every open screen updates automatically.
- Money is stored as whole cents and converted only for display (`src/utils/money.ts`).
- `RequireOnboarding` in `src/App.tsx` checks the database for a finished account. If there isn't one, it sends the user to `/welcome`.
- On startup, Firebase signs the user in anonymously so each install gets a stable user ID (`src/auth/AuthContext.tsx`). Nothing is uploaded yet.
- The service worker caches the built app. After the first visit, it loads without a network connection **(inferred)**.
- Backups are plain JSON files that the user saves and restores by hand. No server is involved.

```mermaid
flowchart LR
  U[User] --> UI[React screens<br/>Home · History · Add/Edit · Welcome]
  UI -->|useLiveQuery| DX[Dexie]
  DX --> IDB[(IndexedDB<br/>on device)]
  UI --> M[money.ts<br/>integer cents]
  UI --> BK[Backup / restore<br/>JSON file]
  BK --> IDB
  SW[Service worker<br/>vite-plugin-pwa] -.caches app.-> UI
  UI --> AUTH[Firebase anonymous auth]
  IDB -.planned sync.-> FS[(Firestore<br/>not wired up)]
```

- **Data storage:** There are two tables in `src/db/db.ts`.
  - `transactions`: amount in cents, currency, category, description, ISO date, created/updated timestamps, and a `synced` flag. Indexed on date, category and synced.
  - `accounts`: name, currency, monthly budget in cents, and an onboarding-complete flag.
- **Sync:** Not built yet. Every expense is saved with `synced: false`, and the code never writes to Firestore, so data stays on the device. A Firestore client is created in `src/firebase.ts` but never used.
- **Offline:** All reads and writes go to IndexedDB, so the app doesn't need the network to work. The service worker caches the app files. If anonymous sign-in fails offline, the error is logged and the app loads anyway (`AuthContext.tsx`) **(inferred)**.
- **Auth:** Firebase anonymous sign-in runs automatically, with no login screen. The app shows nothing until the first auth check finishes.

## 8. Engineering highlights

1. **Local-first data with exact money maths**
   - *Problem:* A budgeting app has to be instant and has to get the sums right. Floating-point maths produces errors like 0.1 + 0.2 = 0.30000000000000004.
   - *What I did:*
     - All amounts are stored as whole cents in IndexedDB, and all maths goes through `currency.js` helpers.
     - Screens subscribe to the database with `useLiveQuery`, so adding, editing or deleting an expense updates Home and History with no extra state code.
     - The month view uses an indexed date-range query on ISO date strings.
   - *Files:* `src/db/db.ts`, `src/utils/money.ts`, `src/components/Home.tsx`

2. **Safe backup and restore with no server**
   - *Problem:* Data that lives on one phone gets lost when the phone is lost or replaced.
   - *What I did:*
     - Export writes a versioned JSON file. On phones it uses the Web Share API, so the share sheet opens with "Save to Files"; if sharing isn't available, it falls back to a normal download.
     - Import checks every record's shape, rejects files from a newer app version with a clear message, and merges by ID inside one database transaction, so a restore never wipes newer entries.
     - Users can restore from the very first onboarding screen.
   - *Files:* `src/utils/backup.ts`, `src/components/BackupActions.tsx`, `src/components/Welcome.tsx`

3. **A budget status that accounts for time**
   - *Problem:* "You've spent 60% of your budget" means different things on the 5th and the 28th.
   - *What I did:* The mood label compares the share of budget spent with the share of the month that has passed:
     - "Excellent!" when you're under pace
     - "On Track" when you're within 15 points of pace (and under 90% spent)
     - "Watch Out" when you're further over pace
     - "Bye bye saving!" when you've spent the whole budget

     It also handles past and future months correctly.
   - *Files:* `src/components/Home.tsx` (`getMonthRange`, `getStatusInfo`)

4. **Animation and gestures that feel like a native app**
   - The Shiba runs on a small state machine. It switches between idle (3–8 s) and running (2–5 s), moves at about 60 fps, turns around at screen edges, and plays CSS sprite-sheet animations.
   - Saving a new expense (not an edit) sends a one-off signal through router state. The signal is then cleared, so pressing Back doesn't trigger the compliment again.
   - Swipe-to-delete uses drag thresholds with a speed check, snaps open or closed, closes when you tap outside it, and slides the row out before deleting.
   - *Files:* `src/components/Pet.tsx`, `src/components/Layout.tsx`, `src/components/TransactionItem.tsx`, `src/index.css`, `docs/pet-feature.md`

## 9. Numbers

- **Screens:** 4 screen components (Welcome, Home, History, Add/Edit) serving 5 routes: `/welcome`, `/`, `/history`, `/add`, `/edit/:id`.
- **Components:** 9 files in `src/components/`.
  - 8 are in use: Welcome, Home, History, AddTransaction, Layout, Pet, TransactionItem, BackupActions.
  - 1 is parked: OCRScanner.
- **Categories:** 7. **Currencies offered:** 4 (USD, EUR, MYR, SGD).
- **Onboarding:** 4 slides. **Pet compliments:** 8.
- **Database:** 2 tables.
- **Tests / coverage:** 0 tests, no coverage.
- **Bundle size:** From the local `dist/` build dated 2026-11-28. `dist/` is git-ignored, so this is a local build, not one tracked in the repo.

  | File | Raw | Gzipped |
  |---|---|---|
  | JS (`dist/assets/index-*.js`) | 1,041,949 bytes (~1.04 MB) | ~320 KB |
  | CSS | 26,268 bytes | ~5.6 KB |

  All the JavaScript is in a single chunk. Of the images, the three Shiba sprites total about 96 KB.
- **Lighthouse / PWA scores:** None recorded. Left out on purpose **(from Fung)**.
- **Source size:** 1,495 lines of TypeScript/TSX in `src/`, not counting the parked OCR scanner (115 lines). Counted with `wc -l`.
- **Usage:** One user (Fung), who has used it for a few months. There are no analytics numbers **(from Fung)**. Don't put usage figures on the page.

## 10. Design system

**Overall look:** Light, clean, mobile-first and card-based. White rounded cards with thin grey borders and soft shadows sit in a phone-width centred column on a pale grey background. One strong blue is the accent, and a cute pixel-art Shiba adds the personality. There is no dark mode.

Sources:
- Styling is all Tailwind utility classes in `src/components/*.tsx`, plus custom animations in `src/index.css`.
- The app uses Tailwind v4's default theme. The values below were read from `node_modules/tailwindcss/theme.css` (v4.1.18), which defines colours in OKLCH; the hex values are converted from those.
- `tailwind.config.js` defines `background`/`foreground` colours, but Tailwind v4 doesn't load that file unless `@config` is used, and those CSS variables are never set. It has no effect **(inferred)**.

### Colours

| Name | Hex | Role | Where used |
|---|---|---|---|
| Blue 600 | `#155dfc` | **Primary**: + button, Save button, welcome title, active nav item, budget bar, page dots, icons in headings | Layout, AddTransaction, Welcome, Home |
| Blue 700 | `#1447e6` | Primary hover | buttons |
| Blue 500 | `#2b7fff` | Focus ring/border, selected category border, "Keep it up!" status | AddTransaction, Welcome, Home |
| Blue 50 | `#eff6ff` | Tinted icon tiles, selected category fill, header gradient | Home, TransactionItem, AddTransaction |
| White | `#ffffff` | **Surface**: cards, app column, bottom nav | everywhere |
| Gray 50 | `#f9fafb` | **Page background** behind the app column; hover fill | Layout |
| Gray 100 | `#f3f4f6` | Card borders, empty progress track, unselected category border | Home, TransactionItem |
| Gray 200 | `#e5e7eb` | Nav top border, input/button borders, speech-bubble border | Layout, BackupActions, Pet |
| Gray 300 | `#d1d5dc` | Inactive onboarding dot | Welcome |
| Gray 400 | `#99a1af` | Faint text: dates, "% of spent", empty states | Home, TransactionItem |
| Gray 500 | `#6a7282` | **Muted text**: labels, inactive nav | Home, Layout |
| Gray 600 | `#4a5565` | Onboarding body text | Welcome |
| Gray 700 | `#364153` | Form labels, section titles | AddTransaction, Home |
| Gray 800 | `#1e2939` | Transaction names, bubble text | TransactionItem, Pet |
| Gray 900 | `#101828` | **Main text**: headings, amounts | everywhere |
| Green 500 | `#00c950` | **Success**: "Excellent!", onboarding check badge | Home, Welcome |
| Green 600 | `#00a63e` | Success message text ("Backup saved.") | BackupActions |
| Yellow 500 | `#f0b100` | **Warning**: "On Track" | Home |
| Red 500 | `#fb2c36` | **Danger**: "Watch Out", "Bye bye saving!", budget bar over 90%, delete icon, error text | Home, TransactionItem, BackupActions |
| Red 700 | `#c10007` | Delete icon hover | TransactionItem |

**Chart colours** (literal hex in `src/components/Home.tsx`, `COLORS`, used in this order):
`#3b82f6` blue · `#10b981` emerald · `#f59e0b` amber · `#ef4444` red · `#8b5cf6` violet · `#ec4899` pink · `#6366f1` indigo · `#14b8a6` teal.
The same colours fill the category icon tiles in "Top Categories".

**Brand / mascot colours** (the pixel Shiba icon, `public/shainu.svg`):
`#DBA463` tan fur · `#FEF3C0` cream · `#BC7A2D` dark tan · `#141013` outline · `#DF3E23` tongue red.

**Manifest:** `theme_color: #ffffff`, `background_color: #ffffff`. Set in `vite.config.ts` and output to `dist/manifest.webmanifest`.

**Dark mode:** none.

### Typography

- **Font:** No custom font is loaded (no Google Fonts and no `@font-face`). The app uses Tailwind's default system stack:
  `ui-sans-serif, system-ui, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji'`
  That means SF Pro on Apple devices, Segoe UI on Windows and Roboto on Android.
- **Weights:** 500 medium (labels, nav), 600 semibold (section titles, buttons, transaction names), 700 bold (headings, amounts), 800 extrabold (welcome title only).
- **Sizes** (font size / line height):

  | Use | Size | Line height | Weight / other |
  |---|---|---|---|
  | Welcome title | 2.25rem (36px) | 2.5rem | 800, letter-spacing −0.025em, blue 600 |
  | Big amount ("Total Spent") and onboarding headings | 1.875rem (30px) | 2.25rem | 700 |
  | Page titles ("Home", "History", "Add Expense") | 1.5rem (24px) | 2rem | 700 |
  | Onboarding subtitle | 1.25rem (20px) | 1.75rem | |
  | Card titles ("Spending Breakdown"), onboarding body, amount input | 1.125rem (18px) | 1.75rem | |
  | Body / buttons / labels | 0.875rem (14px) | 1.25rem | |
  | Small text (nav labels, status label, transaction names) | 0.75rem (12px) | 1rem | |
  | Tiny meta (date, "% of spent") | 10px | | |

- **Caps:** Section headers are UPPERCASE with tight tracking (`text-sm font-bold uppercase tracking-tight`, gray 700). Status labels are UPPERCASE with 0.05em tracking.

### Shape and spacing

- **Radius:**
  - 0.5rem (8px): small icon tiles
  - 0.75rem (12px): inputs, buttons, selects, category tiles
  - 1rem (16px): cards and the speech bubble
  - full circle: the + button, the next button, progress bars, page dots
- **Spacing:** 4px base (Tailwind `--spacing: 0.25rem`).
  - Screens are padded 24px (`p-6`), with 24px between cards (`space-y-6`).
  - Cards are padded 24px; list rows 16px.
  - History rows are 8px apart.
- **Shadows** (the same values Tailwind uses):
  - Cards: `0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1)`
  - Main buttons: `0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1)`
  - + button: the same, tinted blue (`shadow-blue-600/30`)
  - App column: `0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1)`
  - Chart tooltip: `0 4px 6px -1px rgb(0 0 0 / .1)` with a 12px radius
- **Borders:** 1px gray 100 on cards, 1px gray 200 on the nav and secondary buttons, 2px on category tiles and the budget input.
- **Max content width:** 28rem (448px), centred. The whole app is a phone-width column (`max-w-md mx-auto` in `Layout.tsx`).

### Components

- **Primary button** (`src/components/AddTransaction.tsx`, "Save Expense"):
  - Full width, blue 600 background, white bold 14px text
  - Padding 16px, radius 12px, large shadow
  - Hover: blue 700 and `scale(1.02)`. Focus: 2px blue 500 ring with offset.
- **Round action buttons:**
  - Bottom-nav + (`Layout.tsx`): 56×56px circle in blue 600 with a white 32px `PlusCircle` icon. It sits 32px above the nav bar and has a blue-tinted shadow.
  - Onboarding next (`Welcome.tsx`): 16px padding, circular, blue 600, 24px chevron/check icon, `scale(.95)` when pressed.
- **Secondary button** (`src/components/BackupActions.tsx`, "Back up" / "Restore"):
  - White, 1px gray 200 border, radius 12px, padding 8px 12px
  - 14px semibold gray 700 text with a 16px icon and a 6px gap
  - Hover gray 50, `scale(.95)` when pressed
- **Text-link button** (`Welcome.tsx`, "Restore from backup"): 14px semibold blue 600, underlined with a 4px offset.
- **Card** (`src/components/Home.tsx`): white, radius 16px, padding 24px, 1px gray 100 border, small shadow. List cards have a 16px header row with a thin gray 50 divider; the "Top Transactions" header also has a faint left-to-right blue 50 gradient.
- **List row / transaction item** (`src/components/TransactionItem.tsx`):
  - A white card (16px radius, 16px padding, gray 100 border, small shadow)
  - Left: a 32×32px icon tile (8px radius, blue 50 background, blue 600 icon)
  - Middle: name (12px semibold) above "Category • Mon D" (10px gray 400)
  - Right: bold amount
  - A red trash button is revealed underneath when you swipe.
- **Inputs** (`AddTransaction.tsx`): 12px radius, 12px/16px padding, focus ring 2px blue 500. The amount field is 18px and has the currency `<select>` inside it on the right, on a gray 50 pill. The welcome budget input (`Welcome.tsx`) is big (24px bold, centred) with a 2px gray 200 border, a 16px radius and a blue 500 border on focus.
- **Category picker** (`AddTransaction.tsx`): 4-column grid of icon tiles (7 columns on wider screens), 12px gap, 12px padding, radius 12px, 2px border. Unselected tiles are gray 100 border with a gray 400 icon. The selected tile has a blue 500 border, blue 50 fill, a blue 600 icon at a heavier stroke, and an animated ring that slides between tiles.
- **Month select** (`Home.tsx`): white pill, 12px radius, gray 200 border, 14px semibold, chevron icon on the right.
- **Badges / status:**
  - Budget status: a large emoji (36px) above an UPPERCASE 12px bold label in green, yellow, red or blue (`Home.tsx`).
  - Onboarding success: a green circle with a white check over the dog image.
  - There are no other badges.
- **Progress bar** (`Home.tsx`): 8px tall, full radius, gray 100 track, blue 600 fill (red 500 over 90%). The width animates over 500ms.
- **Main navigation** (`src/components/Layout.tsx`):
  - Fixed bottom bar, 64px tall, white, 1px gray 200 top border
  - Three items: **Home** (`PieChart` icon), raised blue **+**, **History** (`Clock` icon)
  - Each item is a 24px icon over a 12px medium label. Active is blue 600, inactive gray 500 (hover gray 900).
- **Speech bubble** (`src/components/Pet.tsx`): white, 2px gray 200 border, 16px radius, medium shadow, bold gray 800 text ending in 🐶, with a rotated-square tail. It shows at half size. It fades and scales in from 75% over 300ms.
- **Onboarding page dots** (`Welcome.tsx`): 8px circles in gray 300. The active dot stretches to a 32px blue 600 pill over 300ms.

### Icons

- **Set:** Lucide (`lucide-react`).
- **Categories** (`src/utils/categoryIcons.tsx`): Food `Utensils`, Transport `Car`, Utilities `Zap`, Entertainment `Gamepad2`, Health `HeartPulse`, Shopping `ShoppingBag`, Other `Tag`.
- **Navigation and features:**
  - Home `PieChart`, Add `PlusCircle`, History `Clock`
  - Total Spent `Wallet`, chart/top headers `TrendingUp`, month picker `ChevronDown`
  - Delete `Trash2`, Back up `Download`, Restore `Upload`, Back `ArrowLeft`
  - Onboarding `ChevronRight` and `Check`
  - The parked OCR scanner uses `Camera` and `Loader2`.

### Charts

- Recharts `PieChart`, drawn as a **donut**:
  - inner radius 65, outer radius 85
  - 5° gap between slices, no stroke
  - 256px tall
- The month total sits in the centre ("TOTAL" in 12px gray 400 caps, then the amount in 18px bold gray 800).
- Colours are the eight chart colours above, in order.
- The tooltip has rounded corners (12px), no border and a soft shadow.
- `src/components/Home.tsx`

### Motion

- **Onboarding:** each slide slides in sideways (from x ±1000 with a fade), using a spring with no bounce over 0.5s (Framer Motion, `Welcome.tsx`).
- **Category picker:** the selection ring slides between tiles (shared `layoutId`, spring with 0.2 bounce over 0.6s, `AddTransaction.tsx`).
- **Swipe-to-delete:** the row drags horizontally and springs back (stiffness 300, damping 30). A deleted row slides out to the left and fades (`TransactionItem.tsx`).
- **Shiba:** 4-frame sprite loops (1.2s, `steps(4)`). While running, the dog bobs gently up and down over 1s. It flips to face the way it's running and eases to a stop over 0.5s (`src/index.css`, `Pet.tsx`).
- **Smaller touches:** buttons scale on hover and press, icon tiles grow 10% on row hover, and the progress bar width animates over 500ms. Tailwind's default transition is 150ms `cubic-bezier(0.4, 0, 0.2, 1)`.

### Illustrations, emoji and empty states

- **Pixel-art Shiba Inu:** the mascot and the app's main source of personality.
  - Onboarding "done" slide: `src/assets/shibainu2/dog.webp`
  - Wandering pet: `src/assets/shibainu2/idle.webp` and `run.webp`
- **Emoji:** used for mood, e.g. ✨ "Keep it up!", 😆 "Excellent!", 🙂 "On Track", 😰 "Watch Out", 💸 "Bye bye saving!". 🐶 ends every compliment.
- **Empty states** are text only, in italic gray 400:
  - "No transactions yet this month"
  - "Add transactions to see your spending patterns!"
  - "No transactions yet. Add one!"
- **Where the art comes from:** The Shiba sprites, the onboarding dog and the app icon are AI-generated pixel art **(from Fung)**. A short credit on the page, such as "Pixel art: AI-generated", is a good idea.

### App icon and logo files

| Path | Size | Format |
|---|---|---|
| `public/shainu.svg` | 32×32 viewBox, pixel art (`crispEdges`) | SVG favicon. Best source for a crisp logo at any size. |
| `public/shainu.png` | 32×32 | PNG favicon |
| `public/shainu-180x180.png` | 180×180 | PNG Apple touch icon |
| `public/shainu-192x192.png` | 192×192 | PNG PWA icon |
| `public/shainu-512x512.png` | 512×512 | PNG PWA icon |

There's no separate wordmark or logo. On screen, the name is set as text: "BudGet" in extrabold blue 600.

### Voice

Friendly, upbeat and short, like a supportive friend. It uses exclamation marks, light humour and puns on the name, and it never scolds. Error messages are plain and tell you what to do next.

Real examples from the UI:
- "You get the bud!" / "You're all set to start saving." (`Welcome.tsx`)
- "Keep track of your monthly expenses with ease. No clutter, just what you need." (`Welcome.tsx`)
- "Bye bye saving!" 💸 (budget used up, `Home.tsx`)
- "Add transactions to see your spending patterns!" (empty state, `Home.tsx`)
- "This backup is from a newer version of BudGet. Update the app and try again." (error, `src/utils/backup.ts`)
- Compliments: "Good job!", "Nice saving!", "Budget master!" (`Pet.tsx`)
- Button labels: "Save Expense", "Update Expense", "Back up", "Restore", "Restore from backup".

## 11. Media assets

| Path | What it shows | Dimensions | Contains personal data? |
|---|---|---|---|
| `public/shainu.svg` | Pixel-art Shiba face (app icon) | 32×32 (vector) | no |
| `public/shainu.png` | Same, favicon | 32×32 | no |
| `public/shainu-180x180.png` | Same, Apple touch icon | 180×180 | no |
| `public/shainu-192x192.png` | Same, PWA icon | 192×192 | no |
| `public/shainu-512x512.png` | Same, PWA icon. Good for a hero or logo. | 512×512 | no |
| `src/assets/shibainu2/dog.webp` | Full-body pixel Shiba standing, facing right (onboarding "done" image) | 323×256 | no |
| `src/assets/shibainu2/idle.webp` | Sprite sheet: 4 idle frames of the Shiba, side by side (320×256 each) | 1280×256 | no |
| `src/assets/shibainu2/run.webp` | Sprite sheet: 4 running frames (320×256 each) | 1280×256 | no |
| `src/assets/shibainu/idle.webp` | Older, larger idle sprite sheet. Not used by the app. | 1536×1024 | no |
| `src/assets/shibainu/run.webp` | Older, larger run sprite sheet. Not used by the app. | 1536×1024 | no |

`public/index.html` and `public/404.html` are Firebase's default placeholder pages, not app art.

There are **no screenshots, demo GIFs, videos or store graphics** in the repo. Fung will come back to these later **(from Fung)**. When you're ready, here's how to capture them:

1. `npm install`
2. Optional: `cp .env.example .env` and fill in your Firebase web config. Without it, Firebase gets placeholder values, so anonymous sign-in will fail. The failure is only logged, and the app still runs on local data **(inferred from `src/firebase.ts` and `AuthContext.tsx`)**.
3. `npm run dev` and open the local URL Vite prints (normally `http://localhost:5173`).
4. In Chrome DevTools, switch on device mode at an iPhone-sized viewport (e.g. 390×844). Use a fresh profile or Incognito so onboarding shows.

Screens to capture (use made-up data only):

1. **`/welcome`, slide 3 "Set Your Goal"** with a round budget typed in (e.g. 2000). Also capture slide 4, "You get the bud!", with the dog.
2. **`/` Home** in the current month, with about 8–12 made-up expenses across 4–5 categories so the donut has several colours. Keep the total around 40–55% of the budget, partway through the month, so the status reads "Excellent!" 😆. Try to catch the Shiba mid-run.
3. **`/add`** with an amount typed (e.g. 12.50), Food selected and a description like "Lunch". Take a second shot just after **Save Expense**, back on Home, while the "Good job! 🐶" bubble is showing. It lasts 4 seconds.
4. **`/history`** with a list of expenses, and one row swiped left to show the red trash icon.

Note: amounts are shown without a currency symbol (e.g. "1,234.50"), so screenshots won't show RM or $.

## 12. Calls to action

| Link | URL | Notes |
|---|---|---|
| **Try it live (main button)** | https://bud-get-310b5.web.app/ | It works in the browser straight away, with no sign-up, so this is the lowest-effort way in. |
| Install on your phone | same URL | There's no store listing. Explain "Open in Safari/Chrome → Share → Add to Home Screen" next to the button. |
| GitHub | NONE | The repo stays private and the page shouldn't link to it **(from Fung)**. |
| App Store / Play Store | NONE | Not published to any store. |

## 13. Roadmap and limits

**Planned or unfinished** (from code, comments and the git log; there are no open issues, and no branches left unmerged into `main`):
- **Cloud sync:** The manifest promises "Track your expenses offline and sync later." Every expense has a `synced` flag, and a Firestore client and anonymous user ID are ready, but nothing uploads yet (`src/db/db.ts`, `src/firebase.ts`).
- **Receipt scanning (OCR):** `src/components/OCRScanner.tsx` reads a photo of a receipt with Tesseract.js and guesses the total, date and shop name. It's built but commented out in `AddTransaction.tsx` (commits "Hide OCR Scanner" and "Comment OCR related…" on 2026-01-31).
- **Settings screen:** a Settings nav item is commented out in `Layout.tsx`.
- **Meal-name auto-fill:** pre-fills Breakfast, Lunch, Dinner or Supper for Food based on the time of day. It's built but switched off with `AUTO_POPULATE_DESCRIPTION = false` (`AddTransaction.tsx`).
- None of these are planned right now **(from Fung)**. Don't present them as "coming soon" on the page.

**Known limits worth being honest about:**
- Data lives only on the device you use. Moving to another device means a manual backup and restore.
- The monthly budget can't be changed after onboarding, because there's no settings screen **(inferred)**.
- The month picker covers only the current calendar year (`Home.tsx`).
- You can choose a currency per expense, but totals add everything together with no conversion, and amounts show without a currency symbol.
- Deleting an expense has no undo or confirmation.
- There are no automated tests and no CI.
- The JavaScript bundle is one ~1 MB file (~320 KB gzipped), much of it from Firebase and Recharts **(inferred)**.
- Accessibility is basic:
  - The category buttons show only icons, with no text label for screen readers.
  - Only one `aria-label` exists in the code.
  - Status relies partly on colour.
- There is no dark mode.

## 14. Copy drafts

- **Hero headline (≤ 40):** Track spending. Get the bud. (28 chars)
- **Hero subheading (≤ 120):** A simple, private budget tracker for your phone. Log what you spend in seconds and Bud the Shiba cheers you on. (112 chars)
- **Feature blurbs (≤ 90 each):**
  1. Know how your month is going at a glance: Excellent, On Track or Watch Out. (75)
  2. No ads, no fees, no sign-up. Your spending stays on your phone and works offline. (81)
  3. Log an expense, get a "Good job!" from Bud the dog. Budgeting, but more fun. (76)
- **About this project:**
  > I built BudGet because every expense app I tried was full of ads or wanted a fee, and logging money felt like a chore. I wanted it to feel more like a game, so I added Bud, a pixel-art Shiba Inu who runs around the screen and cheers me on each time I log something. It's a React and TypeScript PWA that keeps everything in the browser's own database, so it opens instantly, works offline and needs no account. I've used it myself for the past few months, and I paid attention to the details that make it feel like a real app: exact money maths in whole cents, swipe-to-delete, a budget status that knows how far through the month you are, and backups you can save to your phone.

## 15. Open questions

1. **Screenshots, demo GIFs or videos:** None exist yet. Fung will come back to these later; section 11 explains how to capture them.

All other questions were answered by Fung on 2026-12-03, and the answers are marked **(from Fung)** above. Lighthouse scores were skipped on purpose.
