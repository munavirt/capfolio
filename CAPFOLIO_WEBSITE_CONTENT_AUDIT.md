# CAPFOLIO — COMPLETE WEBSITE CONTENT AUDIT

## 1. Project Overview

- **Project Name:** `capfolio` (`package.json`)
- **HTML Title:** `CapFolio — FinSchool & Trading Academy` (`index.html`)
- **HTML Meta Description:** `CapFolio FinSchool & Trading Academy — financial education and practical learning for the real markets.` (`index.html`)
- **Framework & Build Tooling:**
  - React `19.3.1` + React DOM `19.3.1`
  - Vite `8.4.0` (`@vitejs/plugin-react` `6.3.0`)
  - GSAP `3.15.1` (`ScrollTrigger` for pinned/scrubbed scroll animations and marquee loop)
  - `lucide-react` `1.88.0` (UI icons)
  - Fonts: `@fontsource/figtree` (weights 400, 500, 600, 700, 800) and `@fontsource/playfair-display` (weights 800, 900)
- **Routing & Pages:**
  - Single-page application with no client-side router (`react-router` is not installed).
  - Entry point: `index.html` → `src/main.jsx` → `src/App.jsx`.
  - No secondary pages or sub-routes exist.
- **Component Structure (`src/App.jsx`):**
  - `Header` (`src/components/Header.jsx`)
  - `Experience` (`src/components/Experience.jsx`) — wraps `Hero` (`src/components/Hero.jsx`) and `Philosophy` (`src/components/Philosophy.jsx`)
  - `Programmes` (`src/components/Programmes.jsx`) — inside `.seamB` wrapper
  - `Atlas` (`src/components/Atlas.jsx`) — inside `.seamB` wrapper
  - `BridgeB` (`src/components/Transitions.jsx`) — decorative SVG bridge inside `.seamB` wrapper
  - `LearningExperience` (`src/components/LearningExperience.jsx`)
  - `LifetimePrivileges` (`src/components/LifetimePrivileges.jsx`)
  - `HeaderSolid` (`src/components/HeaderSolid.jsx`) — non-visual ScrollTrigger controller
  - `Transitions` (`src/components/Transitions.jsx`) — non-visual ScrollTrigger controller
- **Content Sources Inspected:**
  - `index.html`
  - `src/App.jsx` and all components in `src/components/` and `src/components/philosophy/`
  - `src/data/programmes.js`, `src/data/atlas.js`, `src/data/experience.js`, `src/data/privileges.js`
  - `src/animations/*.js` and `src/hooks/useMedia.js`
  - `src/index.css`
  - `public/images/**/README.md` and image asset files in `public/images/`

---

## 2. Current Homepage Structure

| Order | Exact Section Name / Eyebrow | Section ID | Component Name | Wrapper / Notes |
|---|---|---|---|---|
| Nav | Header (`CapFolio.` / `FinSchool & Trading Academy`) | None (`data-header`) | `Header` (`src/components/Header.jsx`) | Fixed header; `.is-solid` toggled by `HeaderSolid` |
| 01 | `FinSchool & Trading Academy` (Hero) | `#top` | `Hero` (`src/components/Hero.jsx`) | Rendered inside `Experience` (`main.stage`) |
| 02 | `Our Philosophy` | `#philosophy` | `Philosophy` (`src/components/Philosophy.jsx`) | Rendered inside `Experience` (`main.stage`) |
| 03 | `Learning Programmes` | `#programmes` | `Programmes` (`src/components/Programmes.jsx`) | Inside `<div className="seamB">` |
| 04 | `04 / What you'll learn` | `#atlas` | `Atlas` (`src/components/Atlas.jsx`) | Inside `<div className="seamB">` |
| 05 | `05 / The CapFolio Experience` | `#experience` | `LearningExperience` (`src/components/LearningExperience.jsx`) | Direct child of `App` fragment |
| 06 | `06 / Lifetime Privileges` | `#privileges` | `LifetimePrivileges` (`src/components/LifetimePrivileges.jsx`) | Direct child of `App` fragment; last visible section |
| Footer | *Not implemented* | — | — | No `<footer>` component exists in `src/App.jsx` |

---

## 3. Complete Section-by-Section Content

### Section 01 — FinSchool & Trading Academy (Hero)

- **Section ID:** `top`
- **Component:** `Hero` (`src/components/Hero.jsx`), rendered inside `Experience` (`src/components/Experience.jsx`)
- **Position:** First section (`<div className="stage__box stage__box--hero">`)

**Eyebrow:**
`FinSchool & Trading Academy`

**Main Heading:**
`Financial education and practical learning for the real markets.`

**Subheading:**
None implemented.

**Description:**
None implemented.

**Individual Content Items:**
- Giant SVG Wordmark (`Wordmark` in `src/components/Wordmark.jsx`):
  - `aria-label="CapFolio"`
  - Renders the text `CapFolio` as eight `<text>` clip-paths (`C`, `a`, `p`, `F`, `o`, `l`, `i`, `o`) filled with deep-green and lime organic SVG shapes (`wide` single-line layout on desktop/tablet; `stack` two-line `Cap` / `Folio` layout on mobile).

**Buttons and CTAs:**
- Scroll cue link (`a.hero__cue`, `href="#philosophy"`):
  - Text: `Explore Programmes`
  - Icon: `ArrowDown` (`lucide-react`)
  - Note: Clicking `#philosophy` scrolls to the Philosophy section (`pinRef.current.end` on desktop pinned mode, or `#philosophy` on flow mode).

**Images and Visual Assets:**
Five photographic learner cut-outs rendered via `HeroPerson` (`src/components/HeroPerson.jsx`). All five have `alt=""` (decorative) and are documented in `public/images/hero/characters/README.md` as **AI-generated photographic cut-outs (Canva image generation + background removal)**:
1. `hero-walking-learner.webp` / `hero-walking-learner.png` (`/images/hero/characters/hero-walking-learner.webp`, `552x1000`, `alt=""`) — AI-generated cut-out: walking left to right with backpack.
2. `hero-laptop-learner.webp` / `hero-laptop-learner.png` (`/images/hero/characters/hero-laptop-learner.webp`, `1000x708`, `alt=""`) — AI-generated cut-out: seated on the ground, laptop on lap.
3. `hero-seated-learner.webp` / `hero-seated-learner.png` (`/images/hero/characters/hero-seated-learner.webp`, `587x1000`, `alt=""`) — AI-generated cut-out: seated on the top edge of the "F", legs hanging (`shadow={false}`).
4. `hero-standing-learner.webp` / `hero-standing-learner.png` (`/images/hero/characters/hero-standing-learner.webp`, `297x1000`, `alt=""`) — AI-generated cut-out: standing, holding a tablet (hidden via CSS `.hero__art[data-layout='stack'] .fig--looker { display: none; }` on mobile).
5. `hero-reading-learner.webp` / `hero-reading-learner.png` (`/images/hero/characters/hero-reading-learner.webp`, `774x1000`, `alt=""`) — AI-generated cut-out: cross-legged with a laptop.

Decorative SVG/CSS visuals in Hero (`aria-hidden`):
- Hanging lamp + light cone (`.hero__lamp` with `.hero__cone`, `.hero__cord`, and `.hero__shade` SVG; hidden on mobile via CSS).
- Rising trend-line arrow + 3-bar chart SVG (`svg.trend`).

**Additional Content:**
None.

---

### Section 02 — Our Philosophy

- **Section ID:** `philosophy`
- **Component:** `Philosophy` (`src/components/Philosophy.jsx`), rendered inside `Experience` (`src/components/Experience.jsx`)
- **Position:** Second section (`<div className="stage__box stage__box--philo">`)

**Eyebrow:**
`Our Philosophy`

**Main Heading:**
`The market rewards preparation, not prediction.`
*(Rendered across 4 `<Line>` spans: `The market` / `rewards` / `<em>preparation,</em>` / `not prediction.`)*

**Subheading:**
None implemented.

**Description:**
`We believe financial education begins with understanding, discipline and responsible decisions. Learn to approach the markets with clarity, manage risk and protect capital before chasing returns.`

**Individual Content Items:**
Three overlapping 3D-projected glass cards rendered in `PhilosophyArtwork` (`src/components/philosophy/PhilosophyArtwork.jsx`):

1. **Card 1 — Analyse** (`src/components/philosophy/AnalysePanel.jsx`):
   - **Label/Number:** `01 / Analyse`
   - **Title:** `Analyse`
   - **Body:** `Understand the market with a structured approach.`
   - **Icon:** `ChartNoAxesColumnIncreasing` (`lucide-react`, `aria-hidden`)
   - **Embedded Visual:** `MarketCandlestickChart` (`src/components/philosophy/MarketCandlestickChart.jsx`) — SVG rising candlestick chart (46 seeded candles + moving average curve, `aria-hidden`).

2. **Card 2 — Manage** (`src/components/philosophy/ManagePanel.jsx`):
   - **Label/Number:** `02 / Manage`
   - **Title:** `Manage`
   - **Body:** `Control risk and protect your capital.`
   - **Icon:** `Shield` (`lucide-react`, `aria-hidden`)
   - **Embedded Visual:** `ChessKingVisual` (`src/components/philosophy/ChessKingVisual.jsx`).

3. **Card 3 — Prepare** (`src/components/philosophy/PreparePanel.jsx`):
   - **Label/Number:** `03 / Prepare`
   - **Title:** `Prepare`
   - **Body:** `Build the right plan before you trade.`
   - **Icon:** `Layers` (`lucide-react`, `aria-hidden`)
   - **Embedded Visual:** `PreparationChecklist` (`src/components/philosophy/PreparationChecklist.jsx`):
     - **Sheet Heading:** `Trading plan`
     - **Checklist Items:**
       1. `Plan`
       2. `Analyse`
       3. `Manage risk`
       4. `Review`
     - **Decorative Visual:** SVG pen (`svg.pha-pen`, `aria-hidden`).

**Buttons and CTAs:**
None implemented.

**Images and Visual Assets:**
- `chess-king.webp` / `chess-king.png` (`/images/philosophy/chess-king.webp`, `343x900`, `alt=""`) — Documented in `public/images/philosophy/README.md` as an **AI-generated studio photograph (Canva) with background removed**, standing upright on the Manage card.
- `OrbitBack` & `OrbitFront` (`src/components/philosophy/OrbitalPath.jsx`) — Decorative SVG orbital green path with glowing nodes connecting the three cards (`aria-hidden`).
- `MarketCandlestickChart` SVG (`aria-hidden`) and `PreparationChecklist` SVG checkboxes & pen (`aria-hidden`).

**Additional Content:**
None.

---

### Section 03 — Learning Programmes

- **Section ID:** `programmes`
- **Component:** `Programmes` (`src/components/Programmes.jsx`), content from `src/data/programmes.js`
- **Position:** Third section (inside `.seamB`)

**Eyebrow:**
`Learning Programmes`

**Main Heading:**
`A structured learning journey for every stage of your trading career.`
*(With decorative green underline SVG `svg.prog__swoosh` under `trading career.`)*

**Subheading:**
None implemented.

**Description:**
`From building a strong foundation to real market exposure, choose the programme that fits your goals.`

**Individual Content Items:**
Three programme cards rendered via `ProgrammeCard` (`src/components/ProgrammeCard.jsx`):

1. **Programme 01 — Beginner Programme** (`id: 'beginner'`):
   - **Number:** `01`
   - **Title:** `Beginner Programme`
   - **Description:** `Build a strong foundation in finance, markets and investing.`
   - **CTA Text:** `Explore programme` (`href="#programmes"`, `aria-label="Explore programme: Beginner Programme"`)
   - **Image:** `/images/programmes/beginner-programme-learning.jpg` (`1280x720`)
   - **Alt Text:** `A student taking notes while studying at a laptop in a bright classroom`

2. **Programme 02 — Market Learners** (`id: 'market-learners'`):
   - **Number:** `02`
   - **Title:** `Market Learners`
   - **Description:** `Develop practical market knowledge, understand market behaviour and explore trading strategies.`
   - **CTA Text:** `Explore programme` (`href="#programmes"`, `aria-label="Explore programme: Market Learners"`)
   - **Image:** `/images/programmes/market-learners-mentor-chart.jpg` (`1280x720`)
   - **Alt Text:** `A mentor explaining a candlestick chart to a student at a monitor`

3. **Programme 03 — Live Trading Hub** (`id: 'live-trading'`):
   - **Number:** `03`
   - **Title:** `Live Trading Hub`
   - **Description:** `Apply your learning through guided live market sessions and practical market exposure.`
   - **CTA Text:** `Explore programme` (`href="#programmes"`, `aria-label="Explore programme: Live Trading Hub"`)
   - **Image:** `/images/programmes/live-trading-hub-group-session.jpg` (`1280x720`)
   - **Alt Text:** `A small group of learners and a mentor discussing a market screen`

**Buttons and CTAs:**
- Each card has an `Explore programme` link (`a.pcard__cta`) with `ArrowRight` icon.
- **Behaviour note:** All three links have `href="#programmes"`. In `Experience.jsx`, clicking `#programmes` is intercepted and scrolls to `#philosophy` (`pinRef.current.end` or `#philosophy`), not to any programme detail page or modal.

**Images and Visual Assets:**
- The three `.jpg` files in `/public/images/programmes/` are **NEUTRAL PLACEHOLDERS (soft tonal gradients, no people)** as explicitly documented in `public/images/programmes/README.md`, even though their `alt` attributes describe classroom/mentor/group scenes.
- `ProgressionPath` (`src/components/ProgressionPath.jsx`) — Decorative green SVG path with 3 nodes and an arrow underneath the 3 cards (rendered only when viewport `>= 1000px`, `aria-hidden`).
- `svg.bridgeA` — Decorative SVG bridge curve connecting from Philosophy (rendered only when viewport `>= 1024px` and reduced motion is off, `aria-hidden`).

**Additional Content:**
None.

---

### Section 04 — 04 / What you'll learn (Learning Atlas)

- **Section ID:** `atlas`
- **Component:** `Atlas` (`src/components/Atlas.jsx`), content from `src/data/atlas.js`
- **Position:** Fourth section (inside `.seamB`)

**Eyebrow:**
`04 / What you'll learn`

**Main Heading:**
`Understand more than just the numbers.`

**Subheading:**
None implemented.

**Description:**
`Explore the knowledge areas that help you approach financial markets with clarity, confidence and discipline.`

**Individual Content Items:**
Five numbered subject items rendered in an `<ol className="atl__list">` via `AtlasSubject` (`src/components/AtlasSubject.jsx`):

1. **Subject 01 — Personal Finance** (`id: 'personal-finance'`):
   - **Number:** `01` (also `visually-hidden` `"01. "` inside `<h3>`)
   - **Title:** `Personal Finance`
   - **Description:** `Build a foundation in managing money, financial planning and investing.`
   - **Image:** `/images/learning-atlas/personal-finance-planning.jpg` (`1600x1200`)
   - **Alt Text:** `A young professional planning personal finances at a desk with a laptop and notebook`

2. **Subject 02 — Indian Stock Market** (`id: 'indian-stock-market'`):
   - **Number:** `02` (also `visually-hidden` `"02. "` inside `<h3>`)
   - **Title:** `Indian Stock Market`
   - **Description:** `Understand the Indian stock market and how its major components work.`
   - **Image:** `/images/learning-atlas/indian-stock-market-analyst.jpg` (`1600x1200`)
   - **Alt Text:** `An analyst studying stock market information on a monitor in an office`

3. **Subject 03 — Equity & Derivatives** (`id: 'equity-derivatives'`):
   - **Number:** `03` (also `visually-hidden` `"03. "` inside `<h3>`)
   - **Title:** `Equity & Derivatives`
   - **Description:** `Explore equity instruments, derivatives and their trading concepts.`
   - **Image:** `/images/learning-atlas/equity-derivatives-educator.jpg` (`1600x1200`)
   - **Alt Text:** `An educator explaining market charts to a learner at a large monitor`

4. **Subject 04 — Global Forex** (`id: 'global-forex'`):
   - **Number:** `04` (also `visually-hidden` `"04. "` inside `<h3>`)
   - **Title:** `Global Forex`
   - **Description:** `Discover international currency markets and how forex trading works.`
   - **Image:** `/images/learning-atlas/global-forex-analyst.jpg` (`1600x1200`)
   - **Alt Text:** `An analyst reviewing currency market information across several screens`

5. **Subject 05 — Risk Management** (`id: 'risk-management'`):
   - **Number:** `05` (also `visually-hidden` `"05. "` inside `<h3>`)
   - **Title:** `Risk Management`
   - **Description:** `Understand position sizing, disciplined decisions and capital protection.`
   - **Image:** `/images/learning-atlas/risk-management-mentor.jpg` (`1600x1200`)
   - **Alt Text:** `A mentor and student reviewing a trading plan at a workstation`

**Buttons and CTAs:**
None implemented.

**Images and Visual Assets:**
- Desktop (`>= 900px`): Sticky `AtlasFrame` (`src/components/AtlasFrame.jsx`) displaying the 5 stacked images with a dynamic `aria-live="polite"` caption:
  - Initial caption: `01 / 05` `Personal Finance`
  - Updates on scroll to `02 / 05` `Indian Stock Market`, `03 / 05` `Equity & Derivatives`, `04 / 05` `Global Forex`, `05 / 05` `Risk Management`.
- Mobile/Tablet (`< 900px`): Each `AtlasSubject` renders its image inline (`.atl__inline`).
- **Asset status:** All five `.jpg` files in `/public/images/learning-atlas/` are **NEUTRAL PLACEHOLDERS (soft tonal gradients, no people)** as documented in `public/images/learning-atlas/README.md`, despite their descriptive `alt` text.
- `BridgeB` (`src/components/Transitions.jsx`) — Decorative SVG bridge below `Atlas` (rendered when viewport `>= 900px` and reduced motion is off, `aria-hidden`).

**Additional Content:**
None.

---

### Section 05 — 05 / The CapFolio Experience

- **Section ID:** `experience`
- **Component:** `LearningExperience` (`src/components/LearningExperience.jsx`), content from `src/data/experience.js`
- **Position:** Fifth section

**Eyebrow:**
`05 / The CapFolio Experience`

**Main Heading:**
`A better way to understand and experience the markets.`

**Subheading:**
None implemented.

**Description:**
`More than lessons. A structured approach to learning, practising and growing with guidance.`

**Individual Content Items:**
Four feature tiles rendered via `FeatureTile` (`src/components/FeatureTile.jsx`) plus one wide bottom panel rendered via `SupportPanel` (`src/components/SupportPanel.jsx`):

1. **Tile 1 — Structured Learning** (`id: 'structured-learning'`):
   - **Title:** `Structured Learning`
   - **Description:** `Learn through organised, progressive lessons.`
   - **Icon:** `BookOpen` (`lucide-react`, `aria-hidden`)

2. **Tile 2 — Practical Market Exposure** (`id: 'practical-exposure'`):
   - **Title:** `Practical Market Exposure`
   - **Description:** `Connect financial concepts with practical market understanding.`
   - **Icon:** `ChartNoAxesCombined` (`lucide-react`, `aria-hidden`)

3. **Tile 3 — Live Market Sessions** (`id: 'live-sessions'`):
   - **Title:** `Live Market Sessions`
   - **Description:** `Learn through guided Indian market and forex sessions.`
   - **Icon:** `MonitorPlay` (`lucide-react`, `aria-hidden`)

4. **Tile 4 — Mentor Guidance** (`id: 'mentor-guidance'`):
   - **Title:** `Mentor Guidance`
   - **Description:** `Get guidance while developing your understanding.`
   - **Icon:** `UsersRound` (`lucide-react`, `aria-hidden`)

5. **Wide Closing Panel — Continued Learning Support** (`id: 'continued-support'`):
   - **Title:** `Continued Learning Support`
   - **Description:** `Your learning doesn't have to end when the programme does. Stay connected through continued mentor and community support.`
   - **Icon:** `MessagesSquare` (`lucide-react`, `aria-hidden`) + decorative `ArrowRight` (`aria-hidden`, hidden on mobile). Note: Not wrapped in an `<a>` or `<button>` — non-interactive `<div>`.

**Buttons and CTAs:**
None implemented.

**Images and Visual Assets:**
Five `lucide-react` icons (`BookOpen`, `ChartNoAxesCombined`, `MonitorPlay`, `UsersRound`, `MessagesSquare`) and one decorative `ArrowRight` icon. No photographs or illustrations.

**Additional Content:**
None.

---

### Section 06 — 06 / Lifetime Privileges

- **Section ID:** `privileges`
- **Component:** `LifetimePrivileges` (`src/components/LifetimePrivileges.jsx`), content from `src/data/privileges.js`
- **Position:** Sixth and final section

**Eyebrow:**
`06 / Lifetime Privileges`

**Main Heading:**
`A course ends. The support doesn’t.`

**Subheading:**
None implemented.

**Description:**
`Your connection with CapFolio continues beyond the classroom.`

**Individual Content Items:**
Six benefits displayed in a continuous typographic strip (`BenefitMarquee` in `src/components/BenefitMarquee.jsx`, `aria-label="Lifetime privileges"`):
1. `Lifetime Community Support`
2. `Lifetime Mentor Support`
3. `Lifetime Personal Finance & Investing Support`
4. `One-to-one Pre-Enrollment Consultation`
5. `Official Course Completion Certification`
6. `Practical Trader Toolkit`

**Buttons and CTAs:**
- Marquee Pause/Play toggle button (`button.lpm__toggle`, rendered when `!mobile && !reduced`):
  - `aria-label`: `'Pause the moving list of privileges'` (when playing) / `'Play the moving list of privileges'` (when paused)
  - `aria-pressed`: `paused` (`false` / `true`)
  - Icon: `Pause` / `Play` (`lucide-react`, `aria-hidden`)

**Images and Visual Assets:**
- `capfolio-community.webp` (`2400x1200`) and `capfolio-community-1200.webp` (`1200x600`) (`/images/lifetime-privileges/capfolio-community.webp`):
  - **Alt Text:** `A mentor in conversation with a small group of adult learners around a shared table in a bright learning studio.`
  - **Asset status:** Documented in `src/data/privileges.js` and `public/images/lifetime-privileges/README.md` as an **AI-generated ILLUSTRATIVE image (created with Canva's image generator)**, not a record of real CapFolio students, mentors, or events.

**Additional Content:**
None.

---

## 4. Navigation Content

Implemented in `src/components/Header.jsx` (used for both desktop and mobile via responsive CSS):

- **Brand / Logo (`a.header__brand`, `href="#top"`, `aria-label="CapFolio — home"`):**
  - Logo text: `CapFolio.`
  - Subtitle text: `FinSchool & Trading Academy`
- **Navigation Links (`nav.header__nav`, `aria-label="Primary"`):**
  1. `Programmes` (`href="#programmes"`)
  2. `Curriculum` (`href="#curriculum"`)
  3. `Experience` (`href="#experience"`)
  4. `Workshops` (`href="#workshops"`)
  5. `About` (`href="#about"`)
  6. `Contact` (`href="#contact"`)
- **Dropdown Contents:**
  - None implemented.
- **CTA Button (`a.btn`, `href="#consultation"`):**
  - `Free Consultation` (with `ArrowUpRight` icon)
- **Mobile Navigation (`button.header__toggle`):**
  - Visible below desktop breakpoint; `aria-label` toggles between `'Open menu'` and `'Close menu'`; `aria-expanded` toggles `false` / `true`.
  - Renders the exact same 6 links and `Free Consultation` CTA inside the `.header__nav.is-open` drawer.
- **Anchor Link Behaviour (`src/components/Experience.jsx` lines 43–64):**
  - `#top`: scrolls smoothly to top (`0`).
  - `#philosophy`, `#about`, `#programmes`: all three scroll to the Philosophy section (`pinRef.current.end` on desktop pinned mode, or `#philosophy` in flow mode). Note that clicking `Programmes` in the header actually scrolls to `Philosophy`, not `#programmes`.
  - `#curriculum`, `#experience`, `#workshops`, `#contact`, `#consultation`: intercepted with `e.preventDefault()` and **do nothing** (`// sections that arrive later in the build — keep the page where it is`). Even though `#experience` exists in the DOM, it is not handled in `Experience.jsx`'s click listener and is therefore blocked by `e.preventDefault()`.

---

## 5. Footer Content

**No footer is implemented.**

- There is no `<footer>` element or footer component in `src/App.jsx` or anywhere in `src/components/`.
- The page ends immediately after Section 06 (`LifetimePrivileges`).
- Missing footer elements:
  - Footer headline or description: **Missing**
  - Navigation links: **Missing**
  - Contact details (phone, WhatsApp, email): **Missing**
  - Social media links: **Missing**
  - Physical location / address: **Missing**
  - Copyright information: **Missing**
  - Financial and trading-risk disclaimer: **Missing**

---

## 6. Business Information Inventory

| Category | Exact Wording Found | Where It Appears | Notes / Status |
|---|---|---|---|
| Business Name | `CapFolio` / `CapFolio.` | `index.html` (`<title>`, meta), `Header.jsx`, `Wordmark.jsx`, `Experience` (`data/experience.js`), `LifetimePrivileges` (`data/privileges.js`) | Consistent |
| Tagline / Descriptor | `FinSchool & Trading Academy` | `index.html`, `Header.jsx`, `Hero.jsx` | Consistent |
| Phone Number | *None* | — | **Missing** |
| WhatsApp Number / Link | *None* | — | **Missing** |
| Email Address | *None* | — | **Missing** |
| Physical Location | *None* | — | **Missing** |
| Workshop Location | *None* | — | **Missing** (`Workshops` nav link exists but has no section) |
| Online Webinar Info | *None* | — | **Missing** |
| Course / Programme Names | 1. `Beginner Programme`<br>2. `Market Learners`<br>3. `Live Trading Hub` | `Programmes` (`src/data/programmes.js`) | Names & 1-sentence descriptions only; no syllabus, duration, or fees |
| Curriculum Subjects | 1. `Personal Finance`<br>2. `Indian Stock Market`<br>3. `Equity & Derivatives`<br>4. `Global Forex`<br>5. `Risk Management` | `Atlas` (`src/data/atlas.js`) | High-level topics only |
| Seat Capacity | *None* | — | **Missing** |
| Learning Modes | `guided Indian market and forex sessions`, `guided live market sessions`, `classroom` (only in `privileges.js` sentence: `beyond the classroom`) | `Experience` (`data/experience.js`), `Programmes` (`data/programmes.js`), `LifetimePrivileges` (`data/privileges.js`) | Online vs. offline/in-person details are not specified |
| Certification Claims | `Official Course Completion Certification` | `LifetimePrivileges` (`src/data/privileges.js`) | Claimed in benefit marquee; no issuing body, criteria, or details provided |
| Support Promises | `Continued Learning Support`, `Lifetime Community Support`, `Lifetime Mentor Support`, `Lifetime Personal Finance & Investing Support`, `One-to-one Pre-Enrollment Consultation`, `Free Consultation` | `Experience` (`data/experience.js`), `LifetimePrivileges` (`data/privileges.js`), `Header.jsx` | Claimed, but no booking mechanism, terms, or contact channel exists |
| Other Claims / Offerings | `Practical Trader Toolkit` | `LifetimePrivileges` (`src/data/privileges.js`) | Listed in benefit marquee; contents of toolkit not explained |

---

## 7. Interactive and Hidden Content

1. **Mobile Navigation Drawer (`Header.jsx`):**
   - Controlled by `open` state via `.header__toggle` button (`Open menu` / `Close menu`). Hidden on desktop (`display: none` on `.header__toggle`).
2. **Hero Responsive Figure Hiding (`Hero.jsx` / `src/index.css`):**
   - `hero-standing-learner` (`.fig--looker`) is hidden on mobile (`data-layout="stack"`).
   - Hanging lamp (`.hero__lamp`) is hidden on mobile.
3. **Hero → Philosophy Pinned Scroll Stage (`Experience.jsx`):**
   - On desktop (`>= 1024px`) without reduced motion, `Hero` and `Philosophy` are pinned and scrubbed via GSAP `ScrollTrigger`.
4. **Programmes Decorative SVGs (`Programmes.jsx`):**
   - `ProgressionPath` is only rendered when `wide` (`>= 1000px`).
   - `bridgeA` SVG is only rendered when `bridge` (`>= 1024px` and `!reduced`).
5. **Learning Atlas Desktop vs. Mobile (`Atlas.jsx`, `AtlasFrame.jsx`, `AtlasSubject.jsx`):**
   - Desktop (`>= 900px`): Sticky `AtlasFrame` swaps between 5 stacked photos on scroll and updates an `aria-live="polite"` caption (`01 / 05 Personal Finance` through `05 / 05 Risk Management`). Inactive photos have `aria-hidden={true}`.
   - Mobile/Tablet (`< 900px`): `AtlasFrame` is not rendered; each `AtlasSubject` renders its image inline (`.atl__inline`).
   - Screen-reader-only numbering: `<span className="visually-hidden">{number}. </span>` inside each subject `<h3>`.
6. **BenefitMarquee (`BenefitMarquee.jsx`):**
   - When `moving` (`!mobile && !reduced`), renders a second duplicate `<ul className="lpm__set" aria-hidden="true">` for seamless looping, plus a Pause/Play toggle button (`.lpm__toggle`) that pauses/resumes the GSAP loop. Hovering with a mouse also eases the marquee to a pause.
   - On mobile or reduced motion, renders a single static wrapping list without the toggle button.
7. **Unused Component in Source (`src/components/Figures.jsx`):**
   - Contains 5 miniature flat SVG character components (`Walker`, `LaptopSitter`, `TopSitter`, `Looker`, `Reader`), none of which are imported or rendered anywhere in the current app (`Hero.jsx` uses `HeroPerson.jsx` photographic cut-outs instead).
8. **Non-Functional Navigation & Card Links (`Experience.jsx`):**
   - Header links `#curriculum`, `#experience`, `#workshops`, `#contact`, and `#consultation` are blocked by `e.preventDefault()` and do nothing.
   - Programme card links (`#programmes`) and header `Programmes` / `About` links all scroll to `#philosophy`.

---

## 8. Testimonials and Reviews

**No testimonials or reviews are implemented.**

- Actual testimonials: **None**
- Student names: **None**
- Student photographs: **None** (Note: `public/images/hero/characters/README.md`, `public/images/lifetime-privileges/README.md`, `public/images/programmes/README.md`, and `public/images/learning-atlas/README.md` explicitly warn that the AI-generated/placeholder people must not be presented as real CapFolio students or staff.)
- Ratings: **None**
- Review text: **None**
- Google review links: **None**
- Placeholder testimonials: **None**

---

## 9. Repeated and Overlapping Content

1. **Repeated "Understanding Markets / Clarity & Discipline / Risk & Capital" Messaging:**
   - **Hero:** `Financial education and practical learning for the real markets.`
   - **Philosophy:** `Learn to approach the markets with clarity, manage risk and protect capital before chasing returns.` + `01 / Analyse — Understand the market with a structured approach.` + `02 / Manage — Control risk and protect your capital.`
   - **Atlas Intro:** `Explore the knowledge areas that help you approach financial markets with clarity, confidence and discipline.`
   - **Atlas Subject 05 (Risk Management):** `Understand position sizing, disciplined decisions and capital protection.`
   - **Experience Intro:** `More than lessons. A structured approach to learning, practising and growing with guidance.`
2. **Repeated "Structured Learning / Approach" Phrasing:**
   - Philosophy (`01 / Analyse`): `Understand the market with a structured approach.`
   - Programmes: `A structured learning journey for every stage of your trading career.`
   - Experience Intro: `A structured approach to learning, practising and growing with guidance.`
   - Experience Tile 1: `Structured Learning` — `Learn through organised, progressive lessons.`
3. **Repeated "Practical Market Exposure / Live Sessions" Phrasing:**
   - Programmes Intro: `From building a strong foundation to real market exposure...`
   - Programmes (`02 Market Learners`): `Develop practical market knowledge...`
   - Programmes (`03 Live Trading Hub`): `Apply your learning through guided live market sessions and practical market exposure.`
   - Experience Tile 2: `Practical Market Exposure` — `Connect financial concepts with practical market understanding.`
   - Experience Tile 3: `Live Market Sessions` — `Learn through guided Indian market and forex sessions.`
4. **Overlapping Support / Lifetime Support Messaging (Section 05 vs. Section 06):**
   - Section 05 (`SupportPanel`): `Continued Learning Support` — `Your learning doesn't have to end when the programme does. Stay connected through continued mentor and community support.`
   - Section 06 (`LifetimePrivileges`): `A course ends. The support doesn’t. Your connection with CapFolio continues beyond the classroom.` + `Lifetime Community Support`, `Lifetime Mentor Support`, `Lifetime Personal Finance & Investing Support`.
5. **Repeated / Non-Functional CTAs:**
   - Three identical `Explore programme` CTAs on the three programme cards, all pointing to `#programmes` (which scrolls to `#philosophy`).
   - `Free Consultation` CTA in Header points to `#consultation`, which currently does nothing.
6. **Placeholder Visuals with Mismatched Alt Text:**
   - All 3 Programme images and all 5 Learning Atlas images are neutral tonal gradient placeholders (`README.md`), yet their `alt` attributes describe specific classroom, mentor, analyst, and workstation scenes.

---

## 10. Missing or Unconfirmed Information

### 1. Information Present on the Website
- Brand name (`CapFolio`) and tagline (`FinSchool & Trading Academy`)
- High-level philosophy (`Analyse`, `Manage`, `Prepare`)
- 3 programme titles and 1-sentence summaries (`Beginner Programme`, `Market Learners`, `Live Trading Hub`)
- 5 curriculum subject areas (`Personal Finance`, `Indian Stock Market`, `Equity & Derivatives`, `Global Forex`, `Risk Management`)
- 5 experience pillars (`Structured Learning`, `Practical Market Exposure`, `Live Market Sessions`, `Mentor Guidance`, `Continued Learning Support`)
- 6 lifetime privileges (`Lifetime Community Support`, `Lifetime Mentor Support`, `Lifetime Personal Finance & Investing Support`, `One-to-one Pre-Enrollment Consultation`, `Official Course Completion Certification`, `Practical Trader Toolkit`)

### 2. Information Found in Source Code / READMEs (Not Visibly Displayed)
- `public/images/hero/characters/README.md`: Hero learner cut-outs are AI-generated (Canva).
- `public/images/philosophy/README.md`: Chess king is AI-generated (Canva).
- `public/images/lifetime-privileges/README.md` & `src/data/privileges.js`: Community photo is AI-generated illustrative imagery, not real CapFolio students or events.
- `public/images/programmes/README.md` & `public/images/learning-atlas/README.md`: All 8 `.jpg` files are neutral tonal gradient placeholders.
- `src/components/Figures.jsx`: Unused SVG character components exist in the codebase.
- `src/components/Experience.jsx`: Comment confirms sections `#curriculum`, `#experience`, `#workshops`, `#contact`, `#consultation` were deferred (`// sections that arrive later in the build`).

### 3. Information That Appears to Be a Placeholder
- All 3 programme card photographs (`/images/programmes/*.jpg`)
- All 5 learning atlas photographs (`/images/learning-atlas/*.jpg`)
- Navigation links without target sections (`Curriculum`, `Workshops`, `Contact`, `Free Consultation`)
- `Explore programme` links that loop back to `#programmes` / `#philosophy`

### 4. Information Requiring Confirmation from the CapFolio Team
- Exact curriculum/syllabus for each of the 3 programmes
- Programme durations, schedules, and batch timings
- Programme fees, payment options, and refund/cancellation policies
- Eligibility criteria / prerequisites for each programme
- Concrete differences between `Beginner Programme`, `Market Learners`, and `Live Trading Hub`
- Online vs. offline/in-person learning arrangements and seat capacity
- Workshop schedules, locations, and online webinar details
- Mentor names, backgrounds, and qualifications
- Actual student testimonials, outcomes, and Google review links
- Certification details (issuing authority, accreditation/recognition, completion criteria)
- Real academy, classroom, and mentor photography
- Contact details (phone, WhatsApp, email, physical address)
- Legal & financial/trading-risk disclaimers (e.g., SEBI/educational disclaimer)

---

## 11. Content Extraction Notes

- **Browser Verification Status:** Attempted to verify the rendered site at `http://localhost:5173/` via the Chrome DevTools browser subagent, but Chrome remote debugging was not active (`Could not find DevToolsActivePort for chrome at /Users/munavirt/Library/Application Support/Google/Chrome/DevToolsActivePort`).
- **Verification Method:** All content, structure, attributes, responsive rules, and interactive behaviours were extracted directly from the complete React + Vite source files (`index.html`, `src/App.jsx`, `src/data/*.js`, `src/components/**/*.jsx`, `src/animations/*.js`, `src/index.css`) and verified against the image files and `README.md` documentation in `public/images/`.
- **Unused Code:** `src/components/Figures.jsx` exists in `src/components/` but is not imported or rendered anywhere.

---

## 12. Complete Section Order Summary

| Current Order | Exact Section Name | Main Purpose | Content Available | Issues Identified |
|---|---|---|---|---|
| Nav | Header (`CapFolio.` / `FinSchool & Trading Academy`) | Brand identity, primary navigation, consultation CTA | Brand text, 6 nav links, `Free Consultation` CTA, mobile menu toggle | 5 of 7 links do nothing (`Curriculum`, `Experience`, `Workshops`, `Contact`, `Free Consultation`); `Programmes` & `About` scroll to `Philosophy` |
| 01 | `FinSchool & Trading Academy` (Hero) | Brand introduction and primary value proposition | Eyebrow, H1 headline, `CapFolio` SVG wordmark, `Explore Programmes` cue, 5 AI-generated character cut-outs | No subheading or body copy; AI-generated people with empty `alt=""`; `Explore Programmes` scrolls to `Philosophy` |
| 02 | `Our Philosophy` | Communicate trading mindset (`preparation, not prediction`) | Eyebrow, H2 headline, body paragraph, 3D cards (`Analyse`, `Manage`, `Prepare`) + `Trading plan` checklist | Overlaps with `Atlas` and `Experience` on "structured approach", "clarity", and "risk/capital"; AI-generated chess king |
| 03 | `Learning Programmes` | Present the 3 core learning tracks | Eyebrow, H2 headline, description, 3 cards (`Beginner Programme`, `Market Learners`, `Live Trading Hub`) | Images are neutral gradient placeholders with mismatched `alt` text; no duration, fees, or curriculum; `Explore programme` CTAs scroll to `Philosophy` |
| 04 | `04 / What you'll learn` | Showcase the 5 core subject areas | Eyebrow, H2 headline, description, 5 numbered subjects (`Personal Finance` to `Risk Management`) | Images are neutral gradient placeholders with mismatched `alt` text; overlaps with `Philosophy` on risk/capital |
| 05 | `05 / The CapFolio Experience` | Explain how CapFolio teaches and supports learners | Eyebrow, H2 headline, description, 4 feature tiles + `Continued Learning Support` panel | Repeats `Structured Learning`, `Practical Market Exposure`, `Live Market Sessions`, and `Continued Learning Support` from Sections 02, 03, and 06; panel looks clickable (arrow icon) but is not |
| 06 | `06 / Lifetime Privileges` | Highlight post-course support and included privileges | Eyebrow, H2 headline, sentence, AI-generated community photo, 6-item marquee strip + Pause/Play button | Overlaps with Section 05's `Continued Learning Support`; `Certification`, `Consultation`, and `Trader Toolkit` lack details; AI-generated photo |
| Footer | *Not implemented* | Contact, legal/risk disclaimer, location, links | None | Entire footer is missing; no phone, WhatsApp, email, address, social links, copyright, or trading-risk disclaimer |
