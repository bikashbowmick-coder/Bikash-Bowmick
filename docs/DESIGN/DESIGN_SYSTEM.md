# Design System Specification — Bikash Bowmick Personal Portfolio Website

**Status:** Draft (All unapproved tokens, components, and brand treatments are marked `Proposed`)  
**Last Updated:** 14 December 2026  
**Target Stack:** Plain HTML5, CSS3 Custom Properties, Vanilla JavaScript (no front-end framework)  
**Design Direction:** Creative Developer Portfolio (*Proposed* aesthetic sub-direction: *"Precision Workshop & Creative Studio"*)  
**Themes:** Dark Mode (primary / first-visit default from website settings) & Light Mode (secondary, persisted in `localStorage`)  
**Languages:** English (`en`, default) & Bangla (`bn`, secondary)  
**Accessibility Baseline:** WCAG 2.2 Level AA  

> **Companion & Downstream Documents:**  
> - Builds directly upon and stays synchronized with `docs/DESIGN/COLOR_SYSTEM.md` (*Proposed*) and `docs/DESIGN/TYPOGRAPHY.md` (*Proposed*).  
> - Downstream documents that depend on this specification: `docs/DESIGN/COMPONENT_LIBRARY.md`, `docs/DESIGN/PAGE_DESIGN.md`, `docs/DESIGN/RESPONSIVE_DESIGN.md`, and `docs/DESIGN/ACCESSIBILITY.md`.

---

## 1. Confirmed Baseline & Proposed Assumptions

### 1.1 Confirmed from PRD v1.0 & Owner Clarifications
- **Approved Design Direction:** *"Creative Developer Portfolio"* — dark primary look, full light theme parity, subtle purposeful motion, clean spacing, consistent components, zero overcrowding.
- **Languages & Numerals:** English default, Bangla secondary (`EN | বাংলা`), Bangla digits (`০–৯`) inside Bangla prose/dates/counts, English fallback when translations are missing.
- **First-Visit Theme:** Always start in **Dark Mode** from website settings (not visitor OS preference), persisting visitor toggle changes in `localStorage`.
- **Content & Security Constraints:** No invented logo, skills percentages, certificates, or social URLs; unconfirmed training (`DigiLearner — Digital Marketing`) must visually distinguish `unconfirmed` from `completed`; Admin Dashboard (`/admin`) uses Email + Password only (no Google login, no public registration).

### 1.2 Proposed Assumptions (Owner Declined Further Input — "continue")
1. **Q1 (UI Research / Style Direction — *Proposed*):** Because `docs/DESIGN/UI_REFERENCES.md` does not exist, this system adopts the **Proposed** *"Precision Workshop & Creative Studio"* aesthetic inside *"Creative Developer Portfolio"*.
2. **Q2 (Brand Colors, Logo & English Typeface — *Proposed*):** Carries forward the Cool Slate-Obsidian + Electric Cyan-Teal + Warm Amber-Gold tokens from `COLOR_SYSTEM.md`, `Plus Jakarta Sans` / `DM Sans` / `IBM Plex Mono` from `TYPOGRAPHY.md`, and a text-based wordmark (`Bikash Bowmick`) with no invented graphic logo.
3. **Q3 (Bangla Font — *Proposed*):** Retains `Hind Siliguri` (with `Noto Sans Bengali`, `SolaimanLipi`, `Kalpurush`, `Vrinda` fallbacks), verified under SIL OFL v1.1 on 14 December 2026.
4. **Q4 (Optional HTML Preview):** Not requested; specification covers `docs/DESIGN/DESIGN_SYSTEM.md` only.
5. **Stack Conflict Noted (Section 05 Inspection):** The workspace root currently holds a starter Vite + React + Tailwind template, whereas PRD v1.0 specifies plain HTML5, CSS3, and vanilla JavaScript. This specification uses plain CSS custom properties and framework-agnostic component contracts; no code files were altered.

---

## 2. Design Foundations

### 2.1 Brand Identity (*Proposed*)
- **Tone Words:** Analytical, Credible, Approachable, Craft-Focused, Uncluttered.
- **Name Treatment (Wordmark):** Single-line typographic wordmark rendering `Bikash Bowmick` (EN) or `বিকাশ ভৌমিক` (BN) using `--font-display`, weight `700`, `--text-wordmark` (`1.125rem` / `18px`), `--color-text-primary`, with no subtitle pill, status dot, or decorative descriptor attached inside the header brand zone.
- **Logo Placeholder Rule:** Until the owner uploads a logo in `/admin/settings` (`website-assets` bucket), display **only** the text wordmark. If an image logo is uploaded later, constrain its rendered height to `32px` (`max-width: 160px`), supply descriptive `alt` text (`Bikash Bowmick`), and fall back automatically to the text wordmark if the image fails to load. Do **not** invent a monogram emblem or graphic mark as a final brand.
- **Favicon Guidance:** Support admin-uploaded favicon via `website-assets`; provide a clean typographic initial SVG/ICO (`BB` on `#0B1120` with `#22D3EE` border, marked *Proposed Placeholder*) in `16×16`, `32×32`, `.svg`, and `180×180` (`apple-touch-icon`).
- **Social Sharing Image (OG Image) Guidance:** `1200×630` (`1.91:1`), `24px`–`48px` safe inset margin, dark obsidian backdrop (`#0B1120`), high-contrast title (`#F1F5F9`), and portrait/site title stored via admin settings (`Social Sharing Image`).

### 2.2 Color Tokens (*Proposed*)
All color values synchronize with `docs/DESIGN/COLOR_SYSTEM.md`. Neutrals maintain `< 5%` chroma saturation across structural surfaces; 60% neutral canvas, 30% structural surfaces/borders, 10% primary/secondary accent.

- **Palette Summary:**
  - **Neutrals (Cool Slate-Obsidian):** `#0B1120` (`950`), `#131C31` (`875`), `#1B263F` (`850`), `#1E293B` (`800`), `#334155` (`700`), `#475569` (`600`), `#64748B` (`500`), `#94A3B8` (`400`), `#CBD5E1` (`300`), `#E2E8F0` (`200`), `#F1F5F9` (`100`), `#F8FAFC` (`50`), `#FFFFFF` (`0`).
  - **Primary Brand Accent (Electric Cyan-Teal):** `#22D3EE` (`400`, Dark primary) / `#0E7490` (`700`, Light primary), hover `#67E8F9` (Dark) / `#155E75` (Light), active `#06B6D4` (Dark) / `#164E63` (Light).
  - **Secondary Accent (Warm Amber-Gold):** `#FBBF24` (Dark) / `#B45309` (Light) — restricted to ≤ 2% viewport area (featured flags, career goal emphasis).
  - **Gradients:**
    - `--grad-surface-hero`: Subtle 135° hero canvas gradient (`#0B1120 → #101D35 → #0D1B2A` Dark; `#F8FAFC → #ECFEFF → #F1F5F9` Light).
    - `--grad-text-accent`: 120° accent gradient (`#67E8F9 → #38BDF8 → #FBBF24` Dark; `#0E7490 → #0369A1 → #B45309` Light), allowed **only** on short English Display/H1 spans (`≥ 30px`) with solid color fallback, and **prohibited** on Bangla text to prevent clipping tall vowel signs (*matras*).
    - `--grad-scrim-media`: `180deg, rgba(11,17,32,0.10) 0%, rgba(11,17,32,0.85) 100%` for text/controls over project thumbnails or hero photos.
  - **Semantic & Status Colors:** `success` (Emerald), `warning` (Amber), `error` (Crimson), `info` (Sky), plus dedicated tokens for all 7 PRD statuses (`published`, `hidden`, `read`, `unread`, `current`, `completed`, `unconfirmed`).

*(Complete Light/Dark values, usage rules, and verified WCAG 2.2 contrast ratios appear in Section 6 & Section 7.)*

### 2.3 Typography (*Proposed*)
Synchronized with `docs/DESIGN/TYPOGRAPHY.md`:
- **Font Families & Fallbacks:**
  - `--font-display`: `'Plus Jakarta Sans', 'DM Sans', system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif` (EN Headings; SIL OFL v1.1 verified 2026-12-14).
  - `--font-body`: `'DM Sans', system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif` (EN Body & UI; SIL OFL v1.1 verified 2026-12-14).
  - `--font-bn`: `'Hind Siliguri', 'Noto Sans Bengali', 'SolaimanLipi', 'Kalpurush', 'Vrinda', sans-serif` (BN Headings & Body via `:lang(bn)`; SIL OFL v1.1 verified 2026-12-14).
  - `--font-mono`: `'IBM Plex Mono', ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace` (Tech chips, code, SMV/SAM data, tabular admin metrics; SIL OFL v1.1 verified 2026-12-14).
- **Loading Behavior:** Self-hosted subsetted `.woff2` files in `/assets/fonts/` with `font-display: swap`, preloading only the 2 critical Latin weights (`DM Sans 400`, `Plus Jakarta Sans 700`), and `unicode-range` splitting (`U+0980-09FF`) so Bangla fonts download on demand when `lang="bn"` or Bangla text is active. Metric-matched fallback `@font-face` rules protect `CLS ≤ 0.1`.
- **Scale & Bangla Adjustments:**
  - Hybrid fluid `clamp()` headings (`display` `36→52px` EN / `34→46px` BN; `h1` `30→40px` EN / `28→36px` BN; `h2` `24→32px` EN / `24→30px` BN) and stepped `rem` UI/body sizes (`body` `15–16px` EN / strict `16px` floor BN; `badge` `12px` EN / strict `13px` floor BN; `form-input` `16px` both to prevent mobile focus zoom).
  - **Bangla Rules:** Larger line heights (`1.32–1.45` headings, `1.75` body, `1.55–1.60` UI/captions); `letter-spacing: 0em` globally in `:lang(bn)` to protect connected *matras*; zero `text-transform: uppercase`; emphasis via `font-weight: 600` (never italics); Bangla digits (`০–৯`) in prose/dates/counts; `<span lang="en">` / `<span lang="bn">` wrappers for mixed-script lines, inheriting the taller Bangla line-height ceiling.

### 2.4 Spacing, Grid, Layout & Responsive Breakpoints (*Proposed*)

#### Spacing Scale (4px Base Unit)
| Token | Value | Primary Usage |
|---|---|---|
| `--space-1` | `0.25rem` (`4px`) | Icon-to-text micro gaps, inline badge padding vertical |
| `--space-2` | `0.5rem` (`8px`) | Tight chip gaps, form label-to-input gap, compact button vertical padding |
| `--space-3` | `0.75rem` (`12px`) | Button horizontal/vertical rhythm, table cell padding vertical |
| `--space-4` | `1rem` (`16px`) | Mobile container gutter, paragraph gap, standard element stack |
| `--space-5` | `1.25rem` (`20px`) | Compact card padding (mobile) |
| `--space-6` | `1.5rem` (`24px`) | Card internal padding (desktop), grid column gap, tablet container gutter |
| `--space-8` | `2rem` (`32px`) | Desktop container gutter, major block separation inside sections |
| `--space-12` | `3rem` (`48px`) | Section heading-to-grid gap, mobile section vertical padding |
| `--space-16` | `4rem` (`64px`) | Tablet section vertical padding |
| `--space-24` | `6rem` (`96px`) | Desktop section vertical padding (`--space-section-y`) |

#### Responsive Breakpoints & Grid Structure
| Breakpoint Token | Viewport Width | Target Devices | Grid Columns | Container Gutter | Max Content Width |
|---|---|---|---|---|---|
| Base (Mobile Portrait) | `0 – 639px` | Small & standard phones | `4` columns | `16px` (`--space-4`) | `100%` |
| `--bp-sm` (Mobile Landscape) | `640px – 767px` | Landscape phones | `4`–`6` columns | `20px` (`--space-5`) | `600px` |
| `--bp-md` (Tablet) | `768px – 1023px` | Tablets | `8` columns | `24px` (`--space-6`) | `720px` |
| `--bp-lg` (Laptop) | `1024px – 1279px` | Small laptops | `12` columns | `32px` (`--space-8`) | `960px` |
| `--bp-xl` (Desktop) | `1280px – 1535px` | Standard desktops | `12` columns | `32px` (`--space-8`) | `1120px` (Public) / `1280px` (Admin) |
| `--bp-2xl` (Large Desktop) | `≥ 1536px` | Wide monitors | `12` columns | `32px` (`--space-8`) | `1200px` (Public) / `1360px` (Admin) |

*Layout Rules:*
- **Prose Measure:** `--measure-en: 68ch` (`~680px`), `--measure-bn: 64ch`.
- **Padding Hierarchy:** Outer container padding must always be `≥` inner child gap (`24px` card padding ≥ `16px` child gap).
- **No Nested Bordered Cards:** Separate sub-blocks inside a card using whitespace or `1px solid var(--color-border-subtle)` dividers, never cards inside cards.

### 2.5 Border Radius, Elevation, Shadows, Borders, Opacity & Overlays (*Proposed*)

| Category | Token | Light Value | Dark Value | Rule |
|---|---|---|---|---|
| **Radius** | `--radius-sm` | `6px` | `6px` | Inputs, checkboxes, code chips, compact buttons, table row badges |
| **Radius** | `--radius-md` | `10px` | `10px` | Standard buttons, toast banners, dropdown menus, skill chips |
| **Radius** | `--radius-lg` | `16px` | `16px` | Portfolio cards, timeline cards, modals, admin panels |
| **Radius** | `--radius-full` | `9999px` | `9999px` | Profile avatar, circular icon-only buttons, timeline dots (prohibited on static text metadata pills) |
| **Elevation / Shadow** | `--shadow-sm` | `0 1px 2px rgba(15, 23, 42, 0.06)` | `none` | Light cards use subtle shadow OR `1px` border; Dark cards use stepped lightness (`#131C31`) + `1px` border |
| **Elevation / Shadow** | `--shadow-md` | `0 8px 24px -4px rgba(15, 23, 42, 0.10)` | `0 8px 24px -4px rgba(2, 6, 23, 0.45)` | Dropdowns, popovers, sticky header scroll elevation |
| **Elevation / Shadow** | `--shadow-lg` | `0 20px 40px -12px rgba(15, 23, 42, 0.18)` | `0 20px 40px -12px rgba(2, 6, 23, 0.65)` | Modals, gallery lightbox, toasts |
| **Borders** | `--border-width-thin` | `1px` | `1px` | Dividers, cards, inputs, badges |
| **Borders** | `--border-width-focus` | `2px` | `2px` | Focus outlines, active input focus border |
| **Opacity** | `--opacity-disabled` | `0.55` | `0.55` | Disabled controls (paired with `--color-text-disabled`) |
| **Backdrop / Overlay** | `--color-backdrop-scrim` | `rgba(15, 23, 42, 0.55)` | `rgba(2, 6, 23, 0.72)` | Modal and mobile drawer backdrop (`backdrop-filter: blur(4px)` optional) |

*Z-Index Layer Tokens:* `--z-base: 0`, `--z-sticky: 20` (sticky header), `--z-dropdown: 30`, `--z-drawer: 40` (mobile nav / admin drawer), `--z-modal: 50`, `--z-toast: 60`.
*Dark-Mode Elevation Rule:* Elevation reads primarily through stepped canvas lightness (`#0B1120` → `#131C31` → `#1B263F`, brightness delta `≤ 12%`) paired with `1px` hairline borders, never dark muddy blurs alone.

### 2.6 Iconography (*Proposed*)

- **Style & Geometry:** `24×24` SVG `viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.75"` (UI icons) or `2` (`16px` micro icons), `stroke-linecap="round"`, `stroke-linejoin="round"`.
- **Size Tokens:** `--icon-sm: 16px` (inline text, status badges), `--icon-md: 20px` (buttons, nav triggers, inputs), `--icon-lg: 24px` (social links, section/stat card icons).
- **Licensing & Source Verification (Checked `2026-12-14`):**
  1. **UI & Admin Icons — Lucide (`https://lucide.dev`, `https://github.com/lucide-icons/lucide`):** Verified **ISC License** (legacy Feather icons carry MIT attribution). **Zero JS dependency** by embedding only the needed inline `<svg>` paths or a single static SVG sprite (`/assets/icons/ui-sprite.svg`, estimated `~6–8 KB` gzipped). *Important verification:* Lucide **explicitly excludes brand logos** per its Brand Logo Statement.
  2. **Social Platform Icons — Simple Icons (`https://simpleicons.org`, `https://github.com/simple-icons/simple-icons`) + LinkedIn Brand Asset:** Verified **CC0 1.0 Universal** for SVG artwork (subject to individual brand trademark policies) for 8 platforms (`Facebook`, `Instagram`, `GitHub`, `YouTube`, `WhatsApp`, `TikTok`, `X`, `Threads`). *Important verification:* **LinkedIn** was removed from Simple Icons due to LinkedIn's brand/trademark restrictions; therefore, the LinkedIn icon must be sourced from LinkedIn's official Brand Guidelines (`https://brand.linkedin.com`) or rendered with explicit brand compliance, falling back to an accessible labeled button if omitted.
- **Required Icon Inventory:**
  - *Navigation & Controls:* `menu`, `x` (close), `sun` / `moon` (theme toggle), `globe` / `languages` (language switcher), `external-link`, `download` (CV), `upload` (files), `chevron-down`, `chevron-left` / `chevron-right` (gallery/carousel), `eye` / `eye-off` (password toggle & visibility status).
  - *Admin Actions & Status:* `plus` (create), `pencil` (edit), `trash-2` (delete), `arrow-up` / `arrow-down` / `grip-vertical` (reorder), `archive` (archive message), `mail` (unread), `mail-open` (read), `check-circle` (published / completed / success), `clock` / `help-circle` (unconfirmed), `sparkles` / `briefcase` (current), `alert-triangle` (warning), `alert-circle` (error), `info` (info).
  - *Social Platforms (9, rendered only when URL exists):* Facebook, LinkedIn, Instagram, GitHub, YouTube, WhatsApp, TikTok, X (Twitter), Threads.

### 2.7 Motion & Reduced-Motion Rules (*Proposed*)

| Token | Value | Usage |
|---|---|---|
| `--duration-fast` | `120ms` | Hover color shifts, button active press, focus outline appearance |
| `--duration-base` | `180ms` | Card subtle elevation border shift, dropdown/toast fade, tab switch |
| `--duration-slow` | `260ms` | Mobile navigation drawer slide, modal entrance |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Entrances, drawer slides, micro-lifts |
| `--ease-in-out` | `cubic-bezier(0.4, 0, 0.2, 1)` | Theme color cross-fades, toggle knob slides |

- **Allowed Patterns:** Subtle opacity fades (`0 → 1`), micro-translate (`translateY(-2px)` card hover or `translateY(8px) → 0` modal/toast enter), toggle thumb slide (`transform`), skeleton shimmer (`background-position` or `opacity`).
- **Performance Rule:** Animate **only** compositor properties (`transform`, `opacity`). Never animate `width`, `height`, `top`, `left`, or `margin`. Never block first paint (`LCP`) behind scroll-reveal delays.
- **Reduced Motion (`@media (prefers-reduced-motion: reduce)`):** Set `--duration-fast: 0ms`, `--duration-base: 0ms`, `--duration-slow: 0ms`; freeze skeleton shimmer to solid `--color-skeleton-base`; disable smooth scroll (`scroll-behavior: auto`) and hover/entrance transforms while keeping functional state changes instantaneous.

---

## 3. Component Specifications (*Proposed*)

Every component below supports both Dark and Light modes, English (`en`) and Bangla (`bn`), and mobile/tablet/desktop viewports.

### 3.1 `COMP-BTN-001` — Buttons
- **Anatomy:** `[Optional Leading Icon (20px)] + Label (single-line preferred, wraps safely in Bangla if > container) + [Optional Trailing Icon / Spinner (16px)]`.
- **Variants:**
  1. *Primary (`btn--primary`):* `--color-action-primary-bg`, `--color-action-primary-text`, no outer border. Used for primary CTAs (`View My Projects`, `Send Message`, `Save`).
  2. *Secondary (`btn--secondary`):* `--color-action-secondary-bg`, `--color-action-secondary-text`, `1px solid var(--color-border-default)`. Used for `About Me`, `Download CV`, `Cancel`, `Edit`.
  3. *Tertiary / Ghost (`btn--ghost`):* Transparent bg, `--color-text-secondary` (hover: `--color-surface-overlay`, `--color-text-primary`). Used for secondary table actions and modal close.
  4. *Destructive (`btn--destructive`):* `--color-action-destructive-bg`, `--color-action-destructive-text`. Used exclusively for delete/remove actions.
  5. *Icon-Only (`btn--icon`):* Square `40×40px` desktop / `44×44px` mobile (`--radius-md` or `--radius-full`), centered `20px` icon, mandatory `aria-label`.
  6. *Link-Style (`btn--link`):* Transparent bg, `--color-text-link`, underline on hover, min touch height `40px` when standalone.
- **Sizes:** `sm` (`min-height: 36px` desktop / `40px` touch contexts, `padding: 6px 12px`), `md` (`min-height: 44px`, `padding: 10px 20px`), `lg` (`min-height: 48px`, `padding: 12px 24px`).
- **States:** `default`, `hover` (palette step shift), `focus` (`2px solid var(--color-focus-ring)` + `2px` offset), `active` (`translateY(1px)` + active fill), `disabled` (`--color-action-disabled-bg`, `--color-text-disabled`, `cursor: not-allowed`), `loading` (inline `16px` spinner + `aria-busy="true"` + preserved width so label swap does not jitter).
- **Responsive & Bangla Handling:** On `< 640px`, primary hero/form CTA groups stack vertically or wrap cleanly (`flex-wrap: wrap`). Never truncate Bangla button copy with `...`; allow `white-space: normal; text-align: center` if a longer Bangla CTA exceeds button width.

### 3.2 `COMP-FRM-001` — Forms & Inputs
- **Anatomy:** `Label (*required indicator) + Control Container + [Optional Help Text / Character Hint] + [Validation Error/Success Message with Icon]`.
- **Controls Covered:** Text input, Email, URL, Password (with accessible show/hide toggle button `aria-pressed`), Textarea (`min-height: 120px`, vertical resize), Select dropdown (custom chevron, native `<select>` for mobile accessibility), Date input, Toggle Switch (`role="switch"`, `aria-checked`, `44×24px` track with `≥ 44px` hit target), Checkbox (`20×20px` box inside `44×44px` touch area).
- **Bilingual Field Pairs (Admin Dashboard):** Render EN (`lang="en"`) and BN (`lang="bn"`) inputs side-by-side in a 2-column grid on Desktop (`≥ 1024px`) and stacked on Tablet/Mobile (`< 1024px`). Each input carries an explicit language badge/label (`Title (English)` / `Title (বাংলা)`) and applies `:lang(bn)` font/line-height rules inside the Bangla input/textarea.
- **States:** `default` (`--color-surface-page` or `raised`, `1px solid var(--color-border-default)`), `hover` (`--color-border-strong`), `focus` (`2px solid var(--color-focus-ring)`), `disabled` (`--color-action-disabled-bg`, `--color-text-disabled`), `error` (`2px solid var(--color-feedback-error-icon)` + `aria-invalid="true"` + `aria-describedby` pointing to icon + `--color-feedback-error-text` message), `success` (`--color-feedback-success-icon` border/message).
- **Font Size Rule:** Input text is strictly `16px` (`1rem`) on all devices to prevent mobile Safari auto-zoom.

### 3.3 `COMP-UPL-001` — File Upload Controls (Admin)
- **Anatomy:** `Label + Dropzone/File Picker Box (dashed border --color-border-default) + [Current File Preview / Filename] + Progress Bar + Action Row (Replace, Delete) + Validation Error`.
- **Supported Targets:** Profile photo, Project thumbnail/gallery, CV file (`.pdf`), Training/Membership certificate, Website logo/favicon.
- **States:** `empty` (upload prompt + allowed types/size hint in EN/BN), `drag-over` (`--color-border-strong` + `--color-surface-overlay`), `uploading` (determinate progress bar `--color-action-primary-bg` over `--color-skeleton-base` + percentage + `aria-valuenow`), `uploaded` (thumbnail or PDF filename + Replace/Delete buttons), `error` (invalid file type or size limit exceeded rendered in `--color-feedback-error-*` banner with retry action).

### 3.4 `COMP-CRD-001` — Cards
- **Common Anatomy:** Surface `--color-surface-raised`, `1px solid var(--color-border-subtle)` (Light adds `--shadow-sm`), `--radius-lg` (`16px`), padding `20px` (mobile) / `24px` (desktop), max 1 elevation level.
- **Variants:**
  1. *Profile / Hero Card:* Portrait frame (`1:1` or `4:5`, `rounded-lg`, fallback initial monogram if photo absent).
  2. *Education Card:* Qualification (`h3`), Institution (`body`), Year/Semester (`caption`), Status badge (`completed` or `current`).
  3. *Experience Card:* Designation (`h3`), Company & Department (`h4`), Floor/Workplace/Dates (`caption`), bulleted Responsibilities (`body`), Status badge (`current` / past).
  4. *Skill Group Card:* Category title (`h4` — IE Skills vs Technical Skills), unboxed or subtle-chip list (`COMP-TAG-001`). **Strict PRD rule:** No proficiency percentages or progress bars unless explicitly supplied by admin.
  5. *Project Card:* Optional `16:9` thumbnail (if missing, render clean typographic surface with category kicker—never a broken image box), Featured indicator (`--color-text-accent` + star icon, only when `is_featured`), Project Name (`h3`), Category & Status (`caption`), Description (`body`), Tech chips (`COMP-TAG-001`), action buttons (Live Demo / GitHub / Gallery — hidden individually if URL/gallery is null).
  6. *Training & Membership Cards:* Visually separate sections. Training displays course, provider link (`external-link` icon), and `unconfirmed` badge when certificate is pending; Membership displays organization, type, status, official portal link, and hides private Member ID by default.
  7. *Admin Count / Stat Card:* Real database count (`h2` with `tabular-nums`), entity label (`caption`), quick-link arrow, and `COMP-LOD-001` skeleton while fetching.
- **States:** `default`, `hover` (interactive project cards shift border to `--color-border-strong`), `loading` (skeleton), `empty` (graceful omission of absent media/links).

### 3.5 `COMP-TBL-001` — Data Tables, List Rows & Contact Message Reader (Admin)
- **Anatomy:** `Toolbar (Add New CTA + Filter/Count) + Header Row (--color-surface-overlay) + Data Rows + Row Action Cluster`.
- **Row Actions:** Edit, Publish/Hide visibility toggle, Reorder (`COMP-ORD-001`), Delete (always opens confirmation modal `COMP-MDL-001`).
- **Contact Message List & Reader:** Unread rows bold title + `unread` badge (`--color-status-unread-*`); Read rows regular weight + `read` badge. Clicking a row opens the Message Reader pane/modal displaying Sender Name, `mailto:` email, Subject, Timestamp, full Message body, and action buttons (`Mark Read/Unread`, `Archive`, `Delete` with confirmation).
- **Responsive Behavior:** On Desktop/Tablet (`≥ 768px`), standard full-width table (`tabular-nums` for dates/orders). On Mobile (`< 768px`), transforms cleanly into stacked list cards with `label: value` pairs and wrapping-safe Bangla cells (`min-width: 0`, `overflow-wrap: break-word`).

### 3.6 `COMP-NAV-001` — Navigation Systems
- **Public Sticky Header:**
  - *Desktop (`≥ 1024px`):* Single horizontal sticky bar (`min-height: 64px`, `--color-surface-overlay` / translucent backdrop, `border-bottom: 1px solid var(--color-border-subtle)`): Left Brand Wordmark → Center 8 section links (`Home`, `About Me`, `Education`, `Experience`, `Skills`, `Projects`, `Training & Membership`, `Contact`; `14px` EN / `14.5px` BN, `white-space: nowrap`, active scrollspy underline `--color-text-link`) → Right utility pair (Language Switcher `EN | বাংলা` segmented button + Theme Toggle icon button).
  - *Mobile & Tablet (`< 1024px`):* Brand Wordmark + Language/Theme toggles + Menu button (`44×44px`). Tapping Menu opens an accessible slide-over or full-height collapsible drawer (`--z-drawer`) containing the 8 stacked navigation links (`16px`, `min-height: 44px`), trap focus, and `ESC` / close button dismissal. Sticky bar height on mobile stays compact (`≤ 60px`, well below 15% mobile viewport cap).
  - *Bangla Header Tolerance:* At `1024px–1200px`, Bangla labels for 8 items widen; reduce nav `gap` from `24px` to `14px`–`16px` or collapse to drawer below `1120px` if Bangla nav items approach crowding.
- **Admin Navigation (`/admin/*`):** Persistent left sidebar (`240px`, `--color-surface-raised`) on Desktop (`≥ 1024px`) listing Overview, Profile, Education, Experience, Skills, Projects, Training, Memberships, Social Links, Contact Messages (with unread count), Settings, plus Language/Theme toggles and Logout; collapses to top bar + slide-out drawer on `< 1024px`.

### 3.7 `COMP-MDL-001` — Modals & Confirmation Dialogs
- **Anatomy:** `Backdrop (--color-backdrop-scrim) + Dialog Container (--color-surface-overlay, --radius-lg, --shadow-lg, max-width: 520px confirm / 760px reader) + Header (Title + Close X) + Body + Footer Actions`.
- **Variants:** Destructive Confirmation (primary action uses `btn--destructive`, secondary `Cancel` receives initial focus or close button to prevent accidental deletion), Message Reader Modal, Project Detail / Gallery Lightbox.
- **Accessibility:** `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, keyboard focus trap, `ESC` closes, returns focus to trigger element on close.

### 3.8 `COMP-NTF-001` — Notifications (Toasts & Inline Banners)
- **Toast:** Floating top-right (desktop) / bottom-center (mobile) `--z-toast`, max-width `380px`, left semantic icon + message + dismiss `X` button. Auto-dismisses `success`/`info` after `4s`–`5s` (`role="status"`, `aria-live="polite"`); `error` and `warning` persist until dismissed (`role="alert"`, `aria-live="assertive"`).
- **Inline Banners:** Full-width container inside forms/admin (`--color-feedback-{type}-bg`, `1px` semantic border, icon + text). Explicitly covers **Authentication Error** (invalid login credentials) and **Permission Denied** (unauthorized `/admin` access redirect/notice).

### 3.9 `COMP-LOD-001` — Loading States (Spinner & Skeleton)
- **Spinner:** `16px` (button) / `24px` (section) / `36px` (route guard) CSS border-arc (`border-top-color: var(--color-action-primary-bg)`).
- **Skeleton:** Rounded rectangles (`--radius-sm` / `--radius-md`) matching final card/text geometry for Supabase-driven sections (Projects, Education, Experience, Admin Dashboard counts) to prevent `CLS`. Uses subtle gradient sweep between `--color-skeleton-base` and `--color-skeleton-highlight`, frozen static under `prefers-reduced-motion`.

### 3.10 `COMP-EMP-001` — Empty, Error & Not-Found States
- **Empty State:** Centered inside `--color-surface-raised` with `--border-subtle`, `24px` muted icon, title (`h4`), short bilingual explanation (`body`), and optional admin CTA (`Add First Project`).
- **Graceful Public Omissions:** Absent CV file → Download CV button omitted (never disabled dead link); empty Social Links → platform hidden; absent Project Thumbnail → clean typographic gradient card with category kicker.
- **Network Error / Not Found (404):** Inline `--color-feedback-error-*` card with plain-language message (never raw Supabase/SQL errors) and `Retry` / `Back to Home` button.

### 3.11 `COMP-BDG-001` — Status Badges & Chips
- **Anatomy:** Inline-flex container (`min-height: 24px`, `padding: 2px 10px`, `--radius-sm` or `9999px` strictly for status badges, `1px solid` status border) containing **`[14–16px Icon] + [Text Label]`**.
- **All 7 Required Statuses:** `published`, `hidden`, `read`, `unread`, `current`, `completed`, `unconfirmed`.
- **Critical Rule:** Never rely on color alone. `unconfirmed` (e.g., Digital Marketing certificate status) uses warm amber (`--color-status-unconfirmed-*`) + clock/pending icon + explicit text (`Certificate: Not Confirmed` / `সনদ: নিশ্চিত নয়`) so it can never be mistaken for `completed`.

### 3.12 `COMP-TML-001` — Timeline (Education & Experience)
- **Anatomy:** Vertical rail (`2px` `--color-border-subtle`) + milestone node (`12px` circle `--color-action-primary-bg` for `current`, `--color-border-strong` for `completed`) + connected `COMP-CRD-001` card.
- **Responsive:** Alternating or date-gutter left rail on Desktop (`≥ 768px`); compact left-aligned rail (`16px` gutter) on Mobile (`< 768px`).

### 3.13 `COMP-TAG-001` — Tags & Technology Chips
- **Anatomy:** Compact inline block (`--color-surface-overlay`, `1px solid var(--color-border-subtle)`, `--radius-sm`, `padding: 4px 10px`), `--font-mono` (`13px` EN) or `--font-body` (`13.5px` BN) for Skills and Project Technologies.
- **Discipline:** Keep concise; wrap naturally (`flex-wrap: wrap; gap: 8px`) with zero single-line overflow.

### 3.14 `COMP-SOC-001` — Social Icon Links
- **Anatomy:** `44×44px` (`min-width/height`) interactive anchor (`--radius-md`, `--color-surface-raised`, `1px solid var(--color-border-default)`), `20px` platform SVG icon, `target="_blank" rel="noopener noreferrer"`, explicit `aria-label` (e.g. `"Bikash Bowmick on GitHub (opens in new tab)"`).
- **PRD Rule:** Render **only** platforms whose URL is non-empty and `is_visible = true` in Supabase.

### 3.15 `COMP-GAL-001` — Project Gallery / Lightbox (Optional)
- **Anatomy:** Opens from Project Card (`View Gallery` button, rendered only when gallery array has ≥ 1 image) inside `COMP-MDL-001` dark backdrop. Shows active `16:9` / contained image, caption (`caption`), `Previous` / `Next` `44×44px` arrow buttons, image counter (`1 / 3` or `১ / ৩`), and thumbnail strip. Keyboard: `ArrowLeft`, `ArrowRight`, `Escape`.

### 3.16 `COMP-ORD-001` — Reordering Controls (Admin)
- **Requirement Alignment:** PRD explicitly requires reordering for Education, Experience, Skills, Projects, and Social Links. Pagination is **not** required for the single-page portfolio; admin Contact Messages can use simple "Load More" / page controls only if message volume requires it.
- **Anatomy:** Paired `Move Up` / `Move Down` icon buttons (`40×40px` desktop / `44×44px` mobile, `aria-label="Move [item] up"`) — keyboard-accessible alternative to pointer drag-and-drop, avoiding complex drag library dependencies.

---

## 4. Accessibility Specifications (WCAG 2.2 AA)

- **Verified Guidance (Checked `2026-12-14`, `https://www.w3.org/TR/WCAG22/`):**
  - **Contrast (SC 1.4.3 & SC 1.4.11):** Normal text (`< 24px` or `< 19px` bold) **≥ 4.5:1**; Large text (`≥ 24px` or `≥ 19px` bold `700`) **≥ 3.0:1**; UI component borders, focus indicators, and essential icons **≥ 3.0:1**. All active text pairings in `COLOR_SYSTEM.md` achieve **4.80:1 – 18.00:1**; all interactive borders (`--color-border-default`) achieve **3.16:1 – 4.76:1**; focus rings achieve **5.12:1 – 12.99:1**.
  - **Focus Ring (SC 2.4.11 & SC 2.4.13 reference):** `:focus-visible { outline: 2px solid var(--color-focus-ring); outline-offset: 2px; }`. Never suppressed with `outline: none` without replacement.
  - **Touch Targets (SC 2.5.8 & Mobile Best Practice):** Minimum `44×44px` CSS pixels on touch/mobile (`< 1024px`) and `40×40px` minimum on desktop icon buttons and form controls.
  - **Keyboard & Screen Reader Patterns:**
    - *Skip Link:* Visually hidden `"Skip to main content"` (`মূল বিষয়বস্তুতে যান`) visible on focus at top of page.
    - *Header & Mobile Drawer:* `aria-expanded`, `aria-controls`, focus moves into drawer on open and returns to hamburger trigger on close.
    - *Language Switcher (`EN | বাংলা`):* Two-button group (`aria-pressed="true/false"`) updating `<html lang="en|bn">` and announcing switch politely via `aria-live`.
    - *Theme Toggle:* `<button type="button" aria-pressed="true|false">` with dynamic `aria-label` describing the action (`Switch to Light theme` / `হালকা থিমে যান`).
    - *Modals & Upload:* Focus trap inside dialogs; `<input type="file">` paired with visible `<label>` and `aria-describedby` status/error region.

---

## 5. Theme Application & Persistence (Design Terms)

- **Mechanism:** Semantic CSS custom properties defined on `:root` represent **Dark Mode** (default). **Light Mode** overrides the exact same variable names under `:root[data-theme="light"]`. No separate light/dark stylesheets or `!important` overrides are used.
- **First Visit & Persistence:**
  1. Website settings (`site_settings.default_theme`) default to `'dark'`. On first visit, OS `prefers-color-scheme` is **ignored** per owner requirement so visitors experience the primary Creative Developer Portfolio dark look.
  2. When a visitor clicks the Theme Toggle, `data-theme` updates on `<html>` and saves to `localStorage` (`bb_theme_preference`).
  3. On return visits, a small synchronous pre-paint script in `<head>` reads `localStorage` before styles render, applying `data-theme="light"` if saved—preventing any white flash on Dark Mode load.

---

## 6. CSS Token Architecture & Master Reference Table (*Proposed*)

- **Naming Convention:** `--{category}-{role}-{variant}-{state}` (all lowercase kebab-case, e.g., `--color-action-primary-bg`, `--space-6`, `--text-body`, `--radius-lg`, `--duration-base`).
- **Recommended CSS File Organization (Plain CSS, No Build Step Required):**
  - `styles/tokens.css`: Primitive palettes, spacing, radii, typography scales, motion, z-index.
  - `styles/themes.css`: `:root` (Dark semantic tokens), `:root[data-theme="light"]` (Light semantic overrides), and `:lang(bn)` typography overrides.
  - `styles/base.css`: CSS reset, `@font-face` declarations, focus-visible ring, reduced-motion media query, typography defaults.
  - `styles/layout.css`: Container widths, responsive grid, section spacing, sticky header layout.
  - `styles/components/*.css`: Modular stylesheets per component (`buttons.css`, `forms.css`, `cards.css`, `tables.css`, `modals.css`, `badges.css`), imported cleanly or concatenated for production.

### Illustrative Token Declaration Snippet (Plain CSS Custom Properties)
```css
:root {
  color-scheme: dark;
  --color-surface-page: #0B1120;
  --color-surface-raised: #131C31;
  --color-text-primary: #F1F5F9;
  --color-action-primary-bg: #22D3EE;
  --color-action-primary-text: #082F49;
  --color-focus-ring: #67E8F9;
  --space-4: 1rem;
  --radius-lg: 16px;
  --font-display: 'Plus Jakarta Sans', 'DM Sans', system-ui, sans-serif;
  --duration-base: 180ms;
}
:root[data-theme="light"] {
  color-scheme: light;
  --color-surface-page: #F8FAFC;
  --color-surface-raised: #FFFFFF;
  --color-text-primary: #0F172A;
  --color-action-primary-bg: #0E7490;
  --color-action-primary-text: #FFFFFF;
  --color-focus-ring: #0E7490;
}
```

### Master Token Reference Table (*Proposed*)

| Token | Light Value | Dark Value | Usage & Contrast Note |
|---|---|---|---|
| `--color-surface-page` | `#F8FAFC` | `#0B1120` | Page canvas background |
| `--color-surface-raised` | `#FFFFFF` | `#131C31` | Cards, panels, admin dashboard blocks |
| `--color-surface-overlay` | `#F1F5F9` | `#1B263F` | Sticky header, table headers, modals, chips |
| `--color-surface-inverse` | `#0B1120` | `#F8FAFC` | Inverse tooltips |
| `--color-text-primary` | `#0F172A` | `#F1F5F9` | Headings & primary body (`17.06:1`–`17.85:1` Light / `13.74:1`–`17.19:1` Dark) |
| `--color-text-secondary` | `#334155` | `#CBD5E1` | Lead copy, nav links, descriptions (`9.90:1`+ Light / `11.42:1`+ Dark) |
| `--color-text-muted` | `#475569` | `#94A3B8` | Captions, dates, help text (`6.92:1`+ Light / `5.87:1`+ Dark) |
| `--color-text-disabled` | `#94A3B8` | `#64748B` | Disabled controls (WCAG inactive exemption) |
| `--color-text-link` | `#0E7490` | `#22D3EE` | Links & active nav (`5.12:1`+ Light / `9.39:1`+ Dark) |
| `--color-text-accent` | `#B45309` | `#FBBF24` | Featured badges/goals (`4.80:1`+ Light / `10.16:1`+ Dark) |
| `--color-border-subtle` | `#E2E8F0` | `#1E293B` | Decorative dividers only (prohibited on inputs) |
| `--color-border-default` | `#64748B` | `#64748B` | Active inputs, secondary button borders (`4.34:1`+ Light / `3.16:1`+ Dark) |
| `--color-border-strong` | `#334155` | `#94A3B8` | Hover/active borders (`9.45:1` Light / `5.87:1` Dark) |
| `--color-action-primary-bg` | `#0E7490` | `#22D3EE` | Primary CTA fill (`5.36:1` Light / `7.68:1` Dark with text token) |
| `--color-action-primary-hover` | `#155E75` | `#67E8F9` | Primary CTA hover |
| `--color-action-primary-text` | `#FFFFFF` | `#082F49` | Primary CTA text/icon |
| `--color-action-secondary-bg` | `#F1F5F9` | `#1B263F` | Secondary CTA fill (`16.30:1` Light / `13.74:1` Dark with text token) |
| `--color-action-secondary-text` | `#0F172A` | `#F1F5F9` | Secondary CTA text/icon |
| `--color-action-destructive-bg` | `#B91C1C` | `#F87171` | Destructive CTA fill (`6.47:1` Light / `5.84:1` Dark with text token) |
| `--color-action-destructive-text` | `#FFFFFF` | `#450A0A` | Destructive CTA text/icon |
| `--color-focus-ring` | `#0E7490` | `#67E8F9` | 2px focus outline (`5.12:1`+ Light / `11.70:1`+ Dark) |
| `--color-skeleton-base` | `#E2E8F0` | `#1E293B` | Loading skeleton base |
| `--color-status-published-bg/text` | `#D1FAE5`/`#065F46` | `#064E3B`/`#6EE7B7` | Published status (`6.78:1` Light / `6.38:1` Dark) |
| `--color-status-hidden-bg/text` | `#E2E8F0`/`#334155` | `#1E293B`/`#CBD5E1` | Hidden status (`8.40:1` Light / `9.85:1` Dark) |
| `--color-status-read-bg/text` | `#F1F5F9`/`#475569` | `#1E293B`/`#94A3B8` | Read message (`6.92:1` Light / `5.71:1` Dark) |
| `--color-status-unread-bg/text` | `#E0F2FE`/`#075985` | `#0C4A6E`/`#7DD3FC` | Unread message (`6.59:1` Light / `5.67:1` Dark) |
| `--color-status-current-bg/text` | `#CFFAFE`/`#155E75` | `#164E63`/`#67E8F9` | Currently Studying/Working (`6.49:1` Light / `6.29:1` Dark) |
| `--color-status-completed-bg/text` | `#A7F3D0`/`#064E3B` | `#065F46`/`#A7F3D0` | Completed / Confirmed (`7.58:1` Light / `5.99:1` Dark) |
| `--color-status-unconfirmed-bg/text` | `#FEF3C7`/`#78350F` | `#78350F`/`#FDE68A` | Unconfirmed certificate (`8.15:1` Light / `7.28:1` Dark) |
| `--color-feedback-success-bg/text` | `#ECFDF5`/`#065F46` | `#052E22`/`#6EE7B7` | Success alert (`7.29:1` Light / `9.70:1` Dark) |
| `--color-feedback-warning-bg/text` | `#FFFBEB`/`#92400E` | `#451A03`/`#FCD34D` | Warning alert (`6.84:1` Light / `10.39:1` Dark) |
| `--color-feedback-error-bg/text` | `#FEF2F2`/`#991B1B` | `#450A0A`/`#FCA5A5` | Error alert (`7.60:1` Light / `8.51:1` Dark) |
| `--color-feedback-info-bg/text` | `#F0F9FF`/`#075985` | `#082F49`/`#7DD3FC` | Info alert (`7.09:1` Light / `8.32:1` Dark) |
| `--space-4` / `--space-6` / `--space-24` | `16px` / `24px` / `96px` | `16px` / `24px` / `96px` | Gutters, card padding, section rhythm |
| `--radius-sm` / `--radius-md` / `--radius-lg` | `6px` / `10px` / `16px` | `6px` / `10px` / `16px` | Controls, buttons/toasts, cards/modals |
| `--duration-fast` / `--duration-base` | `120ms` / `180ms` | `120ms` / `180ms` | Micro-interactions (0ms under reduced-motion) |

---

## 7. Interface Coverage Table (Public `/` & Admin `/admin`)

| Interface Element (Section 02 Inventory) | Component ID(s) | Primary Tokens Used | Gap Status |
|---|---|---|---|
| **Public: Sticky Header (8 nav links, switcher, toggle, mobile menu)** | `COMP-NAV-001`, `COMP-BTN-001` | `--color-surface-overlay`, `--color-text-link`, `--color-focus-ring`, `--z-sticky`, `--z-drawer` | Covered (0 gaps) |
| **Public: Hero (photo, name, title, intro, location, social icons, 3 CTAs)** | `COMP-CRD-001`, `COMP-BTN-001`, `COMP-SOC-001` | `--grad-surface-hero`, `--grad-text-accent` (EN only), `--color-action-primary/secondary-*` | Covered (absent CV hidden cleanly) |
| **Public: About Me** | `COMP-CRD-001` | `--color-surface-raised`, `--color-text-primary/secondary/accent`, `--measure-en/bn` | Covered |
| **Public: Education (timeline/cards)** | `COMP-TML-001`, `COMP-CRD-001`, `COMP-BDG-001` | `--color-status-completed-*`, `--color-status-current-*` | Covered |
| **Public: Work Experience (timeline/cards + responsibilities)** | `COMP-TML-001`, `COMP-CRD-001`, `COMP-BDG-001` | `--color-status-current-*`, `--color-text-primary/secondary` | Covered |
| **Public: Skills (2 categories, no invented percentages)** | `COMP-CRD-001`, `COMP-TAG-001` | `--color-surface-raised`, `--color-surface-overlay`, `--font-mono` | Covered |
| **Public: My Projects (cards, demo/GitHub, optional gallery)** | `COMP-CRD-001`, `COMP-TAG-001`, `COMP-BTN-001`, `COMP-GAL-001`, `COMP-MDL-001` | `--grad-scrim-media`, `--color-text-accent`, `--color-status-published-*` | Covered (graceful null thumbnail/URL fallback) |
| **Public: Training & Learning (DigiLearner + unconfirmed certificate)** | `COMP-CRD-001`, `COMP-BDG-001` | `--color-status-unconfirmed-*`, `--color-text-link` | Covered |
| **Public: Membership & Activities (Ansar & VDP TDP)** | `COMP-CRD-001`, `COMP-BDG-001` | `--color-status-current-*`, `--color-text-link` | Covered |
| **Public: Social Links (9 platforms, hidden when unset)** | `COMP-SOC-001` | `--color-border-default`, `--color-text-link-hover` | Covered (LinkedIn guideline note flagged) |
| **Public: Contact (Email, Phone, WhatsApp, Location, Form)** | `COMP-FRM-001`, `COMP-BTN-001`, `COMP-NTF-001` | `--color-border-default`, `--color-feedback-success/error-*` | Covered |
| **Public: States (Loading, Skeleton, Empty, Validation/Network Error, 404)** | `COMP-LOD-001`, `COMP-EMP-001`, `COMP-NTF-001` | `--color-skeleton-*`, `--color-feedback-error-*` | Covered |
| **Admin: Login (`/admin`, Email + Password only)** | `COMP-FRM-001`, `COMP-BTN-001`, `COMP-NTF-001` | `--color-surface-raised`, `--color-feedback-error-*` | Covered |
| **Admin: Dashboard Overview (Summary, Real Counts, Recent, Quick Links)** | `COMP-CRD-001`, `COMP-LOD-001` | `--color-surface-raised`, `--color-skeleton-*`, `tabular-nums` | Covered |
| **Admin: Navigation & Website Settings Form** | `COMP-NAV-001`, `COMP-FRM-001`, `COMP-UPL-001` | `--color-surface-raised`, `--color-border-default` | Covered |
| **Admin: Tables / Lists (CRUD, Reorder, Publish/Hide)** | `COMP-TBL-001`, `COMP-ORD-001`, `COMP-BDG-001`, `COMP-MDL-001` | `--color-surface-overlay`, `--color-action-destructive-*`, `--color-status-*` | Covered |
| **Admin: Bilingual Forms & File Upload Controls** | `COMP-FRM-001`, `COMP-UPL-001`, `COMP-NTF-001` | `--font-bn` (`:lang(bn)`), `--color-feedback-error-*` | Covered |
| **Admin: Contact Message List & Reader (Read/Unread/Archive/Delete)** | `COMP-TBL-001`, `COMP-MDL-001`, `COMP-BDG-001` | `--color-status-read/unread-*`, `--color-action-destructive-*` | Covered |
| **Admin: Modals, Toasts, Permission Denied & Auth Error** | `COMP-MDL-001`, `COMP-NTF-001`, `COMP-EMP-001` | `--color-backdrop-scrim`, `--color-feedback-error-*`, `--z-modal`, `--z-toast` | Covered |

---

## 8. Open Questions & Items Pending Owner Approval

1. **Palette & Typeface Approval:** Confirm acceptance of the **Proposed** Cool Slate + Cyan-Teal + Amber-Gold palette (`COLOR_SYSTEM.md`) and `Plus Jakarta Sans` / `DM Sans` / `Hind Siliguri` / `IBM Plex Mono` fonts (`TYPOGRAPHY.md`).
2. **Wordmark & Favicon Placeholder:** Confirm using the plain text wordmark (`Bikash Bowmick`) until a custom brand logo is uploaded in `/admin/settings`.
3. **LinkedIn Icon Sourcing:** Because Simple Icons removed LinkedIn due to trademark restrictions, confirm whether you will supply an approved LinkedIn SVG asset from `brand.linkedin.com` or prefer a clean labeled text/monogram fallback button until supplied.
4. **Workspace Template Alignment:** Confirm that the starter Vite + React + Tailwind template in the workspace root will be replaced or adapted to plain HTML5, CSS3, and vanilla JavaScript during implementation stages.
