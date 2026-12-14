# Typography Specification — Bikash Bowmick Personal Portfolio Website

**Document Status:** Proposed (awaiting owner approval; aligned with PRD v1.0 approved requirements)  
**Target Stack:** Plain HTML5, CSS3 Custom Properties, Vanilla JavaScript (no front-end framework)  
**Languages Supported:** English (`en`, default) & Bangla (`bn`, secondary)  
**Performance Targets:** LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 (Lighthouse targets, not guarantees)  
**Accessibility Baseline:** WCAG 2.2 Level AA, 200% zoom resilience  
**Date:** 14 December 2026  

> **Status & Proposal Notice:**  
> Confirmed from PRD v1.0 and owner clarification: English default with Bangla secondary (`EN | বাংলা`), Bangla digits (`০–৯`) used inside Bangla prose/dates/counts, Dark Mode default, and *"Creative Developer Portfolio"* aesthetic. All font family selections, weights, scales, loading budgets, and CSS custom properties below are marked **`Proposed`**.  
>  
> **Downstream Dependents:** `docs/DESIGN/DESIGN_SYSTEM.md`, `docs/DESIGN/COMPONENT_LIBRARY.md`, `docs/DESIGN/PAGE_DESIGN.md`, `docs/DESIGN/RESPONSIVE_DESIGN.md`, and `docs/DESIGN/ACCESSIBILITY.md`.

---

## 1. Font Families, Fallback Stacks & Rationale (*Proposed*)

Selecting typefaces for a bilingual (English + Bangla) portfolio aimed at both **Industrial Engineering / garment recruiters** and **web development contacts** on variable mobile networks requires keeping total font families tightly bounded (`2 Latin + 1 Bangla + 1 Mono`), matching geometric proportions across scripts, and minimizing WOFF2 payload weight.

| Role | Proposed Primary Font | Complete CSS Fallback Stack | Rationale (Audience, Direction & Performance) | Proposed Alternative |
|---|---|---|---|---|
| **English Headings (`display`, `h1`–`h6`)** | **Plus Jakarta Sans** | `'Plus Jakarta Sans', 'DM Sans', system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif` | Geometric neo-grotesque with open counters and clean architectural terminals; communicates modern engineering precision and creative confidence without generic default fatigue. | **Bricolage Grotesque** (higher editorial quirk/expression if a bolder studio tone is preferred) |
| **English Body & UI (`body`, `lead`, forms, tables)** | **DM Sans** | `'DM Sans', system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif` | Low-contrast geometric sans sharing structural DNA with `Plus Jakarta Sans`, offering crisp legibility at `13px–16px` and lean WOFF2 file sizes (`~15–30 KB` per static weight). | **Public Sans** (ultra-neutral USWDS utilitarian clarity for admin tables) |
| **Bangla Headings (`display`, `h1`–`h6`)** | **Hind Siliguri** | `'Hind Siliguri', 'Noto Sans Bengali', 'SolaimanLipi', 'Kalpurush', 'Vrinda', sans-serif` | Designed specifically by Indian Type Foundry for clean UI pairing with geometric Latin sans-serifs; balanced matra height and open loops remain crisp at display and section heading sizes (`600`, `700`). | **Anek Bangla** (variable-width expressive Bangla display option) |
| **Bangla Body & UI (`body`, `lead`, forms, tables)** | **Hind Siliguri** | `'Hind Siliguri', 'Noto Sans Bengali', 'SolaimanLipi', 'Kalpurush', 'Vrinda', sans-serif` | Reusing `Hind Siliguri` across Bangla headings and body avoids loading a second heavy Bengali font file on mobile networks while delivering superior conjunct (*juktakkhor*) clarity at `13px–16px`. | **Noto Sans Bengali** (maximum glyph/Unicode completeness as a standalone primary) |
| **Monospace & Technical Metrics (`code`, `tech-chip`, tabular stats)** | **IBM Plex Mono** | `'IBM Plex Mono', ui-monospace, 'SFMono-Regular', Menlo, Consolas, 'Liberation Mono', monospace` | Engineered industrial aesthetic ideal for SMV/SAM Industrial Engineering tags, technical project stacks, URLs, and tabular table numerals. | **JetBrains Mono** (tall x-height developer classic with code ligatures) |

*Note on System Fallbacks:* Bangla system stacks include `Noto Sans Bengali` (Android/Linux), `SolaimanLipi` / `Kalpurush` (common Bangladeshi Windows installations), and `Vrinda` (Windows legacy) so Bangla characters never fall back to missing-glyph tofu boxes (`□`) during font swap or offline rendering.

---

## 2. Font Licensing Verification

All primary and alternative fonts were verified against official repositories and Google Fonts documentation on **14 December 2026**:

| Font Family | License Type | Self-Hosting Permitted? | Commercial Use Permitted? | Official Source / Verification URL | Date Checked | Verification Notes |
|---|---|---|---|---|---|---|
| **Plus Jakarta Sans** | SIL Open Font License v1.1 (OFL-1.1) | Yes (WOFF2 bundling/subsetting allowed) | Yes (free; cannot sell font files standalone) | `https://github.com/tokotype/PlusJakartaSans` · `https://fonts.google.com/specimen/Plus+Jakarta+Sans` | 2026-12-14 | Verified OFL-1.1 |
| **Bricolage Grotesque** | SIL Open Font License v1.1 (OFL-1.1) | Yes | Yes | `https://fonts.google.com/specimen/Bricolage+Grotesque` | 2026-12-14 | Verified OFL-1.1 |
| **DM Sans** | SIL Open Font License v1.1 (OFL-1.1) | Yes | Yes | `https://fonts.google.com/specimen/DM+Sans` | 2026-12-14 | Verified OFL-1.1 |
| **Public Sans** | SIL Open Font License v1.1 (OFL-1.1) | Yes | Yes | `https://github.com/uswds/public-sans` · `https://fonts.google.com/specimen/Public+Sans` | 2026-12-14 | Verified OFL-1.1 |
| **Hind Siliguri** | SIL Open Font License v1.1 (OFL-1.1) | Yes | Yes | `https://fonts.google.com/specimen/Hind+Siliguri` | 2026-12-14 | Verified OFL-1.1 (Indian Type Foundry) |
| **Noto Sans Bengali** | SIL Open Font License v1.1 (OFL-1.1) | Yes | Yes | `https://github.com/notofonts/noto-sans-bengali` · `https://fonts.google.com/specimen/Noto+Sans+Bengali` | 2026-12-14 | Verified OFL-1.1 |
| **Anek Bangla** | SIL Open Font License v1.1 (OFL-1.1) | Yes | Yes | `https://fonts.google.com/specimen/Anek+Bangla` | 2026-12-14 | Verified OFL-1.1 |
| **IBM Plex Mono** | SIL Open Font License v1.1 (OFL-1.1) | Yes | Yes | `https://fonts.google.com/specimen/IBM+Plex+Mono` | 2026-12-14 | Verified OFL-1.1 |
| **JetBrains Mono** | SIL Open Font License v1.1 (OFL-1.1) | Yes | Yes | `https://www.jetbrains.com/lp/mono/` · `https://github.com/JetBrains/JetBrainsMono` | 2026-12-14 | Verified OFL-1.1 |

*Condition:* Under SIL OFL v1.1, self-hosted font files must retain their embedded copyright/license notice and must not be sold as standalone font products.

---

## 3. Loading Performance & Delivery Strategy (*Proposed*)

### 3.1 Delivery Options: Self-Hosted (Recommended) vs. Google Fonts CDN
- **Recommended — Self-Hosted Subsetted WOFF2 on Vercel Edge CDN (`/assets/fonts/`):**
  - *Performance:* Eliminates extra DNS lookup, TCP handshake, and TLS negotiation to `fonts.googleapis.com` / `fonts.gstatic.com` (saves ~100–300 ms on 3G/4G mobile networks in Bangladesh), supporting `LCP ≤ 2.5 s`. Allows `Cache-Control: public, max-age=31536000, immutable`.
  - *Privacy:* Zero visitor IP logging or third-party tracking requests sent to external font servers.
  - *Availability:* Fonts live in the same Vercel deployment as HTML/CSS—no external CDN outage or ISP throttling mismatch.
- **Alternative — Google Fonts CDN:**
  - Simpler setup without manual font file downloads, with automatic browser-agent WOFF2 slicing. *Trade-off:* Adds third-party connection overhead, external privacy exposure (IP addresses sent to Google), and render-blocking CSS unless loaded asynchronously.

### 3.2 Formats, Weights, Subsets & Estimated Payload Budget

| Font Family | Format | Subsets Needed | Weights Loaded | Estimated WOFF2 Size *(Estimated)* | Load Trigger |
|---|---|---|---|---|---|
| **Plus Jakarta Sans** | WOFF2 only | `latin` | `600`, `700` (static subsetted) | ~22–32 KB per weight (~52 KB total) | Critical (Hero + Section headings) |
| **DM Sans** | WOFF2 only | `latin` | `400`, `500`, `700` (static subsetted) | ~18–26 KB per weight (~66 KB total) | Critical (`400`, `500` above fold) |
| **IBM Plex Mono** | WOFF2 only | `latin` | `400`, `500` (static subsetted) | ~16–22 KB per weight (~38 KB total) | Deferred / `unicode-range` triggered when `<code>` / `.tech-chip` renders |
| **Hind Siliguri** | WOFF2 only | `bengali` (+ minimal `latin` fallback via `unicode-range: U+0980-09FF, U+200C-200D, U+25CC`) | `400`, `500`, `600`, `700` | ~35–55 KB per static weight (~150–190 KB across 4 weights; ~95 KB for initial `400`+`600`+`700`) | **Conditional via `unicode-range`:** Not downloaded on initial English visit! Downloads automatically when visitor switches to `বাংলা` or renders Bangla text. |

- **What is Verified vs. Estimated:**
  - *Verified (via Fontsource specifications, 2026-12-14):* Static WOFF2 ranges for `Plus Jakarta Sans` (~20–35 KB/weight), `DM Sans` (~15–30 KB/weight), `Hind Siliguri` (~35–55 KB/weight; uncompressed TTF ~240–280 KB), and `Noto Sans Bengali` (~30–60 KB/weight static, ~90–140 KB variable).
  - *Estimated (until final `fonttools` / production build):*
    - **Default English Initial Page Load Font Budget:** **~118 KB – 156 KB** (`Plus Jakarta Sans 600/700` + `DM Sans 400/500` + `IBM Plex Mono 400/500`, with Bangla fonts dormant via `unicode-range`).
    - **Bangla Mode Font Budget (on switch or `lang="bn"`):** Adds **~140 KB – 190 KB** (`Hind Siliguri` Bengali subset), keeping total bilingual font payload around **~260 – 340 KB** cached long-term.

### 3.3 Preloading, `font-display`, and CLS Prevention
1. **`font-display: swap`:** Required on all `@font-face` declarations so headline and biography text render immediately in fallback system fonts (`FCP` unblocked) and swap cleanly without invisible text (`FOIT`).
2. **Targeted `<link rel="preload">`:** Preload **at most 2–3 critical above-the-fold font files** (`DM Sans 400`, `Plus Jakarta Sans 700`) with `as="font" type="font/woff2" crossorigin` in `<head>`. Do **not** preload Bangla weights on the English default page (wasted mobile bandwidth) or `IBM Plex Mono` weights.
3. **Fallback Metric Matching (`CLS ≤ 0.1`):** Define metric-adjusted fallback `@font-face` aliases (`DM Sans Fallback`, `Plus Jakarta Fallback`, `Hind Siliguri Fallback`) using `size-adjust`, `ascent-override`, `descent-override`, and `line-gap-override` so line breaks and hero height remain stable when web fonts swap in. *(Exact override percentages must be measured against the final chosen WOFF2 build using `fontaine` or `capsize` during Phase 4 implementation.)*

---

## 4. Responsive Type Scale & Bilingual Roles (*Proposed*)

### 4.1 Responsive Scaling Method
- **Hybrid Stepped + Fluid Scaling:** Major display and section headings (`display`, `h1`, `h2`) use CSS `clamp(min, preferred, max)` with `rem` + `vw` units for smooth continuous scaling across Mobile (`320–767px`), Tablet (`768–1023px`), and Desktop (`≥ 1024px`). Body, UI controls, forms, and admin table text use clean **stepped `rem` tokens** (anchored to `1rem = 16px`) so body readability never shrinks unexpectedly on narrow phones and respects browser zoom.

### 4.2 English (`lang="en"`) & Bangla (`lang="bn"`) Type Scale Table

*WCAG 2.2 Large Text Rule:* Text is classified **Large Text (3:1 minimum)** only when `>= 24px` (`1.5rem`) at any weight, OR `>= 19px` (`>= 14pt`) at bold weight (`700`). All other roles are classified **Normal Text (4.5:1 minimum)**.

| Role | Mobile (`< 768px`) EN / BN | Tablet (`768–1023px`) EN / BN | Desktop (`≥ 1024px`) EN / BN | Weight (EN / BN) | Line Height (EN / BN) | Letter Spacing (EN / BN) | WCAG Size Class |
|---|---|---|---|---|---|---|---|
| `display` (Hero Name) | `36px` / `34px` | `44px` / `40px` | `52px` / `46px` | `700` / `700` | `1.10` / `1.32` | `-0.025em` / `0em` | **Large Text** (≥ 24px) |
| `h1` (Page / Admin Title) | `30px` / `28px` | `36px` / `32px` | `40px` / `36px` | `700` / `700` | `1.15` / `1.38` | `-0.020em` / `0em` | **Large Text** (≥ 24px) |
| `h2` (Section Heading) | `24px` / `24px` | `28px` / `26px` | `32px` / `30px` | `700` / `700` | `1.22` / `1.42` | `-0.015em` / `0em` | **Large Text** (≥ 24px) |
| `h3` (Card / Modal Title) | `20px` / `20px` | `22px` / `21px` | `24px` / `23px` | `600` / `600` | `1.28` / `1.45` | `-0.010em` / `0em` | **Normal Text** (< 24px at 600 on mobile/BN) |
| `h4` (Sub-section / Skill Group) | `18px` / `18px` | `18px` / `18px` | `20px` / `20px` | `600` / `600` | `1.35` / `1.50` | `-0.010em` / `0em` | **Normal Text** |
| `h5` (Compact Subhead) | `16px` / `16px` | `16px` / `16px` | `16px` / `16px` | `600` / `600` | `1.40` / `1.55` | `0em` / `0em` | **Normal Text** |
| `h6` (Kicker / Overline) | `14px` / `14px` | `14px` / `14px` | `14px` / `14px` | `600` / `600` | `1.40` / `1.55` | `+0.020em` / `0em` | **Normal Text** |
| `lead` (Hero / Section Intro) | `17px` / `17px` | `18px` / `18px` | `19px` / `19px` | `400` / `400` | `1.60` / `1.75` | `0em` / `0em` | **Normal Text** (`400` weight) |
| `body` (Primary Prose) | `15px` / `16px` | `16px` / `16px` | `16px` / `16px` | `400` / `400` | `1.62` / `1.75` | `0em` / `0em` | **Normal Text** |
| `caption` (Dates, Locations, Meta) | `13px` / `13.5px` | `13px` / `13.5px` | `13px` / `14px` | `400` / `400` | `1.45` / `1.60` | `+0.005em` / `0em` | **Normal Text** |
| `label` (Form Field Labels) | `14px` / `14px` | `14px` / `14px` | `14px` / `14px` | `500` / `500` | `1.40` / `1.55` | `0em` / `0em` | **Normal Text** |
| `button` (CTAs & Actions) | `14px` / `14.5px` | `15px` / `15px` | `15px` / `15px` | `600` / `600` | `1.20` / `1.40` | `+0.005em` / `0em` | **Normal Text** |
| `form-input` (Inputs & Textarea) | `16px` / `16px` | `16px` / `16px` | `16px` / `16px` | `400` / `400` | `1.50` / `1.65` | `0em` / `0em` | **Normal Text** (`16px` prevents mobile auto-zoom) |
| `form-help` (Validation / Hints) | `13px` / `13.5px` | `13px` / `13.5px` | `13px` / `13.5px` | `400` / `400` | `1.45` / `1.60` | `0em` / `0em` | **Normal Text** |
| `nav-link` (Header & Drawer) | `16px` / `16px` (drawer) | `14px` / `14.5px` | `14px` / `14.5px` | `500` / `500` | `1.35` / `1.50` | `0em` / `0em` | **Normal Text** |
| `badge` (Status Badges) | `12px` / `13px` | `12px` / `13px` | `12px` / `13px` | `600` / `600` | `1.25` / `1.45` | `+0.010em` / `0em` | **Normal Text** |
| `table-header` (Admin Tables) | `13px` / `13.5px` | `13px` / `13.5px` | `13px` / `13.5px` | `600` / `600` | `1.35` / `1.50` | `+0.010em` / `0em` | **Normal Text** |
| `table-cell` (Admin Tables) | `14px` / `14.5px` | `14px` / `14.5px` | `14px` / `14.5px` | `400` / `400` | `1.45` / `1.60` | `0em` / `0em` | **Normal Text** |
| `code` / `tech-chip` (Mono Tags) | `13px` / `13px` | `13px` / `13px` | `13px` / `13px` | `500` / `500` | `1.40` / `1.40` | `0em` / `0em` | **Normal Text** |

*Note on Dark Mode Optical Compensation:* On dark surfaces (`#0B1120` / `#131C31`), thin strokes look slightly lighter than on white. Use `font-weight: 400`–`500` (`DM Sans` / `Hind Siliguri`) cleanly without ultra-light `300` weights, and apply `-webkit-font-smoothing: antialiased` selectively for macOS/iOS dark-mode clarity while keeping `0em` tracking on Bangla.

---

## 5. Bangla-Specific Typographic Rules

1. **Explicit Language Attributes (`lang`):**
   - Root element switches between `<html lang="en">` (default) and `<html lang="bn">` when the Language Switcher toggles.
   - Mixed-script runs (e.g., `"HKD Outdoor Innovation Limited"` or `"SMV/SAM"` inside a Bangla sentence, or `"বাংলা"` inside the English header switcher) **must** wrap the foreign-script segment in `<span lang="en">...</span>` or `<span lang="bn">...</span>` so screen readers switch pronunciation engines and CSS applies the matching font stack and line height.
2. **Mixed-Language Line Integrity:**
   - Whenever Bangla and English words share a line, the line box inherits the **larger Bangla `line-height`** (`1.60–1.75`) so tall Bangla ascenders (`ি`, `ী`, `ৈ`, `ৌ`) and descenders (`ু`, `ূ`, `ৃ`, `্র`) never collide with adjacent rows.
   - Set `Hind Siliguri` ahead of Latin system fallbacks inside `:lang(bn)` rules while allowing Latin technical terms (`IBM Plex Mono` or `DM Sans`) to fall back cleanly.
3. **Numeral Handling (Confirmed Owner Rule):**
   - **Bangla text uses Bangla digits (`০, ১, ২, ৩, ৪, ৫, ৬, ৭, ৮, ৯`)** for prose dates, years, semester numbers, and counts (e.g., `১৮ জুন ২০২৬`, `৫ম সেমিস্টার`, `২০২৩`, `৩টি প্রজেক্ট`).
   - **Exceptions (Latin `0–9`):** Monospace `code` / `tech-chip` tokens, URLs, email addresses, telephone URIs (`+8801862978128`), and raw database IDs in the Admin Dashboard retain Latin digits (`tabular-nums`) for technical accuracy.
4. **Zero `letter-spacing` on Bangla:**
   - **Never** apply non-zero `letter-spacing` (`tracking-wide` or `tracking-tight`) to Bangla text. Positive or negative tracking breaks the continuous *matra* (headline bar) and detaches vowel signs (*kar*) from base consonants. `:lang(bn)` enforces `letter-spacing: 0em;` across all roles.
5. **No `text-transform` on Bangla:**
   - Do not use `text-transform: uppercase` or `font-variant: small-caps` on bilingual UI labels (`h6` kickers, table headers, badges). Use clean natural casing in English and standard Bangla orthography.
6. **Emphasis Without Italics:**
   - Bangla script does not have a true cursive italic tradition; browser-synthesized oblique distortion harms *juktakkhor* legibility. Inside `:lang(bn)`, map `<em>` and emphasis spans to **`font-style: normal; font-weight: 600;`** (SemiBold) or subtle `--color-text-link` / underline decoration rather than slanting glyphs.
7. **Truncation & Wrapping of Longer Bangla Labels:**
   - Bangla translations are frequently **15–35% wider** horizontally than concise English equivalents.
   - **Navigation & Buttons:** Allow responsive wrapping or generous horizontal padding without clipping text; apply `min-width: 0` on flex/grid children. Mobile drawer nav wraps naturally at `16px`. Desktop top nav links use concise Bangla labels (1–2 words) with `gap` tolerance so the sticky bar does not wrap onto two cramped rows at `1024px`.
   - **Cards & Admin Tables:** Never lock card titles (`h3`) or bilingual form labels (`label`) to fixed single-line `height` or `white-space: nowrap`. Use `overflow-wrap: break-word` (never `word-break: break-all`, which splits Bangla syllables mid-conjunct). Apply `text-wrap: balance` on headings (`display`, `h1`–`h3`) to avoid orphan trailing words.
8. **Minimum Readable Sizes for Bangla:**
   - **Bangla Body Prose:** Strict floor of **`16px` (`1rem`)** on all viewports (mobile through desktop).
   - **Bangla UI Micro-copy (`badge`, `caption`, `form-help`, `table-header`):** Strict floor of **`13px` (`0.8125rem`)** (never `11px` or `12px`), preserving dense conjunct glyphs (*যুক্তাক্ষর*) on mobile screens.

---

## 6. Measure, Spacing, Alignment & Zoom Rules (*Proposed*)

| Layout Property | English Rule | Bangla Rule | Rationale |
|---|---|---|---|
| **Line Length (Measure)** | `60ch–72ch` (`max-width: 68ch`) for prose (`body`, `lead`) | `46ch–56ch` (`max-width: 64ch` visual container) | Bangla glyphs have wider average advance width than Latin; capping at ~64ch prevents eye fatigue across long lines. |
| **Paragraph Spacing** | `1em` (`16px`) bottom margin between prose paragraphs | `1.15em` (`18px–19px`) bottom margin | Compensates for taller Bangla ascender/descender envelope (`1.75` line height). |
| **Heading Spacing** | `margin-top: 2em` before sections; `0.5em` below heading | Same `em` rhythm (`2em` above, `0.6em` below) | Clear visual grouping between section titles and content blocks. |
| **Text Alignment** | Left-aligned (`text-align: left`) for prose, timelines, cards, and forms | Left-aligned (`text-align: left`); avoid full `justify` | Full justification creates uneven gaps in Bangla and harms readability for screen magnifiers. |
| **Tabular Figures** | `font-variant-numeric: tabular-nums` on all tables, dates, and IE/project counts | `font-variant-numeric: tabular-nums` on table cells and counts | Aligns numeric columns cleanly in Admin Dashboard tables and Experience dates. |
| **Hyphenation & Wrapping** | `hyphens: none` on headings; `overflow-wrap: break-word` for long URLs | `hyphens: none` globally; `overflow-wrap: break-word` (never `break-all`) | Prevents broken Bengali ligatures and awkward mid-word splits. |
| **200% Browser Zoom & User Font Size** | All sizes defined in `rem` / `clamp(rem, vw, rem)` relative to root `16px` (`100%`) | Same `rem` architecture; containers grow vertically (`min-height`, never fixed `height`) | Guarantees full readability at 200% zoom and custom OS/browser font sizes without clipped buttons, overlapping cards, or horizontal scrollbars. |

---

## 7. Illustrative CSS Custom Property Snippet & Loading Approach

```css
/* Proposed Typography Tokens — Default English (:root) & Bangla (:lang(bn)) */
:root {
  --font-display: 'Plus Jakarta Sans', 'DM Sans', system-ui, -apple-system, sans-serif;
  --font-body: 'DM Sans', system-ui, -apple-system, sans-serif;
  --font-mono: 'IBM Plex Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace;

  /* Type Sizes (Fluid Headings + Stepped UI/Body) */
  --text-display: clamp(2.25rem, 1.8rem + 2.2vw, 3.25rem); /* 36px -> 52px */
  --text-h1: clamp(1.875rem, 1.55rem + 1.5vw, 2.5rem);     /* 30px -> 40px */
  --text-h2: clamp(1.5rem, 1.25rem + 1.1vw, 2rem);         /* 24px -> 32px */
  --text-h3: clamp(1.25rem, 1.15rem + 0.4vw, 1.5rem);      /* 20px -> 24px */
  --text-h4: 1.125rem; /* 18px (1.25rem at >=1024px) */
  --text-lead: clamp(1.0625rem, 1rem + 0.3vw, 1.1875rem);  /* 17px -> 19px */
  --text-body: 0.9375rem; /* 15px mobile -> 1rem (16px) tablet+ */
  --text-label: 0.875rem; /* 14px */
  --text-caption: 0.8125rem; /* 13px */
  --text-badge: 0.75rem; /* 12px */
  --text-code: 0.8125rem; /* 13px */

  /* Line Heights & Tracking */
  --lh-display: 1.10;
  --lh-heading: 1.22;
  --lh-lead: 1.60;
  --lh-body: 1.62;
  --lh-ui: 1.40;
  --tracking-display: -0.025em;
  --tracking-heading: -0.015em;
  --tracking-body: 0em;
}

/* Bangla Script Overrides */
:lang(bn) {
  --font-display: 'Hind Siliguri', 'Noto Sans Bengali', 'SolaimanLipi', sans-serif;
  --font-body: 'Hind Siliguri', 'Noto Sans Bengali', 'SolaimanLipi', sans-serif;

  --text-display: clamp(2.125rem, 1.75rem + 1.8vw, 2.875rem); /* 34px -> 46px */
  --text-h1: clamp(1.75rem, 1.5rem + 1.1vw, 2.25rem);        /* 28px -> 36px */
  --text-h2: clamp(1.5rem, 1.35rem + 0.7vw, 1.875rem);       /* 24px -> 30px */
  --text-body: 1rem;       /* 16px strict floor on all screens */
  --text-caption: 0.875rem; /* 14px desktop / 0.84375rem mobile */
  --text-badge: 0.8125rem;  /* 13px strict Bangla floor */

  --lh-display: 1.32;
  --lh-heading: 1.42;
  --lh-lead: 1.75;
  --lh-body: 1.75;
  --lh-ui: 1.55;
  --tracking-display: 0em;
  --tracking-heading: 0em;
  --tracking-body: 0em;
}
```

### Loading Implementation Summary
1. Host subsetted `.woff2` files in `/assets/fonts/` with immutable cache headers.
2. Preload only `dm-sans-400-latin.woff2` and `plus-jakarta-sans-700-latin.woff2` in `<head>`.
3. Declare `@font-face` with `font-display: swap` and explicit `unicode-range` splitting (`latin` vs `bengali`) so Bangla fonts only fetch when Bangla content is active.
4. Set `<html lang="en">` initially (per PRD default language); the vanilla JS language switcher updates `document.documentElement.lang` between `'en'` and `'bn'` and persists the choice in `localStorage`.

---

## 8. Cross-Check: Color System × Typography

1. **"Large Text" Classification vs. Contrast Thresholds:**
   - Roles classified **Large Text** in Part B (`display` ≥ 34px, `h1` ≥ 28px, `h2` ≥ 24px, all `700` weight) qualify for WCAG 2.2's `3.0:1` minimum threshold.
   - All remaining roles (`h3`–`h6`, `lead`, `body`, `caption`, `label`, `button`, `form-input`, `form-help`, `nav-link`, `badge`, `table-*`, `code`) are strictly classified **Normal Text (`4.5:1` minimum)**.
   - **Result:** Every foreground text token in Part A (`--color-text-primary`, `secondary`, `muted`, `inverse`, `link`, `accent`, action button text, status badge text, and feedback text) achieves **≥ 4.80:1** in Light Mode and **≥ 5.67:1** in Dark Mode across every surface (`page`, `raised`, `overlay`), clearing even the stricter `4.5:1` threshold for all roles.
2. **Surface × Text Role Audit:**
   - `surface-page` (`#0B1120` Dark / `#F8FAFC` Light): Hosts Hero (`display`, `lead`), section headings (`h2`), and links (`text-link`). Worst active pairing (`text-accent` `#B45309` on `#F8FAFC`) = **4.80:1** (Pass).
   - `surface-raised` (`#131C31` Dark / `#FFFFFF` Light): Hosts cards, timelines, forms (`h3`, `h4`, `body`, `caption`, `label`, `form-input`, `form-help`). Worst active pairing (`text-accent` `#B45309` on `#FFFFFF` = **5.02:1**; `text-muted` `#94A3B8` on `#131C31` = **6.61:1**) (Pass).
   - `surface-overlay` (`#1B263F` Dark / `#F1F5F9` Light): Hosts sticky header (`nav-link`), modals (`h3`, `body`), table headers (`table-header`). Worst active pairing (`text-muted` `#94A3B8` on `#1B263F` = **5.87:1**) (Pass).
3. **Bangla Smallest-Size Legibility & Contrast:**
   - Smallest Bangla text (`badge` at `13px` bold `600`, `caption`/`form-help` at `13.5px–14px` regular `400`) requires `4.5:1` minimum.
   - Pairing `text-muted` with `surface-overlay` delivers **5.87:1** (Dark) and **6.92:1** (Light); pairing status badge text with badge backgrounds delivers **5.67:1 – 9.85:1** (Dark) and **6.49:1 – 8.40:1** (Light). Zero tracking (`0em`) and `1.45–1.60` line height prevent *matra* crowding at `13px`.
4. **Gradient-Text Rules vs. Type Scale:**
   - `--grad-text-accent` is restricted solely to `display` / `h1` English highlight spans (`≥ 30px`, `700` weight) where every stop exceeds `4.80:1` on `surface-page`. Prohibited on Bangla text and on any role `< 30px`, avoiding matra/ascender clipping.

---

## 9. Interface Coverage Table (Public & Admin Surfaces)

Every interface element specified in the PRD and prompt Section 02 is mapped below to its exact Color Tokens and Type Roles:

| Interface Element | Surface & Border Tokens | Text / Action / Status Color Tokens | Type Roles (EN / BN) | Gaps / Notes |
|---|---|---|---|---|
| **Public: Sticky Header** | `--color-surface-overlay`, `--color-border-subtle` | `--color-text-primary` (brand), `--color-text-secondary` / `--color-text-link` (active), `--color-focus-ring` | `h5` (brand name), `nav-link` | Language (`EN \| বাংলা`) & Theme Toggle use `action-secondary` + `focus-ring`. Zero gaps. |
| **Public: Hero Section** | `--grad-surface-hero`, `--grad-scrim-media` (portrait edge) | `--color-text-primary`, `--grad-text-accent` (EN optional), `--color-text-secondary`, `--color-action-primary-*`, `--color-action-secondary-*` | `display`, `h4` (title), `lead`, `caption` (location), `button` | CV button hidden/disabled until uploaded (`--color-action-disabled-bg` / `--color-text-disabled`). Zero gaps. |
| **Public: About Me** | `--color-surface-raised`, `--color-border-subtle` | `--color-text-primary`, `--color-text-secondary`, `--color-text-accent` (career goal label) | `h2`, `h4`, `body` | Handles empty optional bio gracefully. Zero gaps. |
| **Public: Education** | `--color-surface-raised`, `--color-border-subtle` | `--color-text-primary`, `--color-text-muted`, `--color-status-completed-*` (SSC 2023), `--color-status-current-*` (Diploma 5th Sem) | `h2`, `h3`, `body`, `caption`, `badge` | Status paired with text + icon. Zero gaps. |
| **Public: Experience** | `--color-surface-raised`, `--color-border-subtle` | `--color-text-primary`, `--color-text-secondary`, `--color-status-current-*` (HKD IE Motivator), `--color-status-completed-*` (future past roles) | `h2`, `h3`, `h4`, `body`, `caption`, `badge` | Responsibilities list uses `body` with `1.62` / `1.75` LH. Zero gaps. |
| **Public: Skills** | `--color-surface-raised`, `--color-border-subtle` | `--color-text-primary`, `--color-text-secondary`, `--color-surface-overlay` (skill chips) | `h2`, `h4` (IE vs Technical), `code` / `label` | No invented proficiency bars (per PRD). Zero gaps. |
| **Public: Projects** | `--color-surface-raised`, `--color-border-subtle`, `--grad-scrim-media` | `--color-text-primary`, `--color-text-secondary`, `--color-text-accent` (Featured), `--color-text-link`, `--color-action-secondary-*` | `h2`, `h3`, `body`, `caption`, `code` / `tech-chip`, `button` | Handles missing thumbnail/URLs with clean typographic card fallback. Zero gaps. |
| **Public: Training & Membership** | `--color-surface-raised`, `--color-border-subtle` | `--color-text-primary`, `--color-text-link` (DigiLearner / Ansar portal), `--color-status-unconfirmed-*` (DigiLearner certificate), `--color-status-current-*` / `published` (Ansar TDP registered member) | `h2`, `h3`, `body`, `caption`, `badge` | Training and Membership visually separated; `unconfirmed` badge clearly distinct from `completed`. Zero gaps. |
| **Public: Social Links** | `--color-surface-page` / `raised`, `--color-border-default` | `--color-text-secondary`, `--color-text-link-hover`, `--color-focus-ring` | `button` / `nav-link` (accessible icon labels) | Unset URLs hidden (no dead links per PRD). Zero gaps. |
| **Public: Contact Form & Direct Links** | `--color-surface-raised`, `--color-border-default` (inputs), `--color-border-strong` (hover) | `--color-text-primary`, `--color-text-muted`, `--color-action-primary-*`, `--color-feedback-success-*` / `error-*` | `h2`, `label`, `form-input` (`16px`), `form-help`, `button` | Inline error pairs border + icon + `form-help` text. Zero gaps. |
| **Admin: Login (`/admin`)** | `--color-surface-page`, `--color-surface-raised`, `--color-border-default` | `--color-text-primary`, `--color-action-primary-*`, `--color-feedback-error-*` | `h1`, `label`, `form-input`, `form-help`, `button` | Email + Password only (no Google button per PRD). Zero gaps. |
| **Admin: Dashboard Cards** | `--color-surface-raised`, `--color-border-subtle` | `--color-text-primary`, `--color-text-muted`, `--color-skeleton-*` (loading) | `h1`, `h3`, `display`/`h2` (real counts), `caption` | Tabular numerals (`tabular-nums`) for counts. Zero gaps. |
| **Admin: Tables & Lists** | `--color-surface-raised`, `--color-surface-overlay` (header), `--color-border-subtle` | `--color-text-primary`, `--color-text-muted`, `--color-action-secondary-*`, `--color-action-destructive-*` | `table-header`, `table-cell`, `badge`, `button` | Wrapping tolerance for Bangla cell text. Zero gaps. |
| **Admin: Bilingual Forms & Upload Controls** | `--color-surface-raised`, `--color-border-default`, `--color-border-strong` (drag-over) | `--color-text-primary`, `--color-text-muted`, `--color-action-primary-*`, `--color-action-secondary-*`, `--color-feedback-error-*` | `h3`, `label` (EN/BN pairs), `form-input`, `form-help`, `button` | Distinct `lang="en"` and `lang="bn"` inputs apply matching script fonts and line heights. Zero gaps. |
| **Admin: Status Badges (All 7)** | `--color-status-{state}-bg` & `border` | `--color-status-{state}-text` (`published`, `hidden`, `read`, `unread`, `current`, `completed`, `unconfirmed`) | `badge` (`12px` EN / `13px` BN) | Always accompanied by text + semantic icon. Zero gaps. |
| **Admin & Public: Modals & Toasts** | `--color-surface-overlay` / `raised`, `--color-border-default`, `--color-feedback-{type}-bg` | `--color-text-primary`, `--color-feedback-{type}-text` & `icon`, `--color-action-destructive-*` (confirm delete) | `h3`, `body`, `button`, `caption` | Dismiss button retains `focus-ring`. Zero gaps. |

**Coverage Gap Summary:** **0 unexplained gaps.** All 19 interface areas and states map cleanly to verified color tokens and type roles.

---

## 10. Open Questions & Assumptions Summary

All items below are **`Proposed`** unless already marked confirmed from the PRD or owner clarification:

1. **Proposed Brand Palette:** Electric Cyan-Teal primary (`#22D3EE` Dark / `#0E7490` Light) + Warm Amber-Gold accent (`#FBBF24` Dark / `#B45309` Light) + Cool Slate-Obsidian neutrals (`#0B1120` Dark / `#F8FAFC` Light) await owner approval before UI component design.
2. **Proposed Font Pairings:** `Plus Jakarta Sans` + `DM Sans` + `Hind Siliguri` + `IBM Plex Mono` await owner sign-off; alternatives (`Bricolage Grotesque`, `Public Sans`, `Anek Bangla`, `Noto Sans Bengali`, `JetBrains Mono`) are documented if preferred.
3. **Self-Hosting Font Build Assumption:** Assumes Vercel deployment permits hosting static subsetted `.woff2` files in `/assets/fonts/` (around 120–156 KB initial English payload, 140–190 KB additional Bangla subset on demand).
4. **Metric-Override Calibration:** Exact `size-adjust` / `ascent-override` percentages for fallback font metric matching will be generated once the final `.woff2` files are subsetted during frontend setup.
5. **Open Question for Owner:** Do you approve the Electric Cyan-Teal + Warm Amber-Gold palette and `Plus Jakarta Sans` / `DM Sans` / `Hind Siliguri` / `IBM Plex Mono` pairing for Phase 2 UI/UX component design, or would you like any palette hue or font alternative swapped?
