# Color System Specification — Bikash Bowmick Personal Portfolio Website

**Document Status:** Proposed (awaiting owner approval; aligned with PRD v1.0 approved design direction)  
**Target Stack:** Plain HTML5, CSS3 Custom Properties, Vanilla JavaScript (no front-end framework)  
**Primary Theme:** Dark Mode (always applied on first visit from website settings)  
**Secondary Theme:** Light Mode (fully specified, user-toggleable, persisted in `localStorage`)  
**Languages Supported:** English (default) & Bangla (`বাংলা`)  
**Accessibility Baseline:** WCAG 2.2 Level AA (SC 1.4.3, SC 1.4.11, SC 2.4.11; informed by SC 2.4.13)  
**Date:** 14 December 2026  

> **Status & Proposal Notice:**  
> Confirmed from PRD v1.0 and owner clarification: *"Creative Developer Portfolio"* visual direction, Dark Mode as the first-visit default from website settings, full Light Mode parity, and no unverified personal brand logo or achievements. All hex scales, semantic token names, gradients, and CSS custom properties below are marked **`Proposed`**.  
>  
> **Downstream Dependents:** `docs/DESIGN/DESIGN_SYSTEM.md`, `docs/DESIGN/COMPONENT_LIBRARY.md`, `docs/DESIGN/PAGE_DESIGN.md`, `docs/DESIGN/RESPONSIVE_DESIGN.md`, and `docs/DESIGN/ACCESSIBILITY.md` depend directly on the tokens defined here.

---

## 1. Visual Mood & Color Architecture (*Proposed*)

To match the **"Creative Developer Portfolio"** direction tailored to Bikash Bowmick's dual profile—**Industrial Engineering (IE Motivator & Textile Engineering student)** and **Web Development enthusiast**—the color architecture balances industrial precision with modern developer restraint:

- **60% Dominant Neutral Canvas (Cool Slate-Obsidian):** Deep blue-tinted obsidian in Dark Mode (`#0B1120`) and crisp cool off-white in Light Mode (`#F8FAFC`). Cool neutrals keep saturation below 5% in structural layers while avoiding generic warm-beige tropes.
- **30% Structural Surfaces & Typography:** Stepped dark elevation surfaces, pure white light-mode cards, hairline separators, and clear secondary/muted text hierarchy for dense bilingual resumes, education timelines, and admin tables.
- **10% High-Intent Accent Budget:**
  - **Primary Accent — Electric Cyan-Teal (*Proposed*):** Signals engineering clarity, technical rigor, and interactive focus without leaning on overused purple-indigo AI gradients.
  - **Secondary Accent — Warm Amber-Gold (*Proposed*):** Reserved strictly (≤ 2% of viewport) for featured project indicators, active career/study highlights, and controlled dual-stop hero accents.
- **Theme-Invariant Clarity:** Semantic and status hues are calibrated independently per mode so meanings never invert or wash out when switching between Dark and Light themes.

---

## 2. Primitive Color Palettes (50–900 Scales) — *Proposed*

### 2.1 Neutral Palette — Cool Slate-Obsidian (*Proposed*)
**Mood:** Calm, disciplined, high-tech architectural neutrality that lets profile photography, project thumbnails, and bilingual copy lead without distraction.

| Scale | Hex | Role / Notes |
|---|---|---|
| `neutral-50` | `#F8FAFC` | Light page canvas |
| `neutral-100` | `#F1F5F9` | Light overlay/secondary surface; Dark primary text |
| `neutral-200` | `#E2E8F0` | Light decorative hairline border; Dark secondary text alt |
| `neutral-300` | `#CBD5E1` | Dark secondary text; Light secondary active surface |
| `neutral-400` | `#94A3B8` | Dark muted text & strong border; Light disabled text |
| `neutral-500` | `#64748B` | Interactive control border (`border-default`) in both modes; Dark disabled text |
| `neutral-600` | `#475569` | Light muted text |
| `neutral-700` | `#334155` | Light secondary text & strong border; Dark secondary active surface |
| `neutral-800` | `#1E293B` | Dark decorative hairline border; Dark disabled/hidden badge fill |
| `neutral-900` | `#0F172A` | Light primary text; Dark base dark tone |

*Surface Extensions (Proposed for Dark Elevation & Light Pure Card):*
- `neutral-0` (`#FFFFFF`): Light raised card/modal surface.
- `neutral-850` (`#1B263F`): Dark overlay/dropdown/secondary button surface.
- `neutral-875` (`#131C31`): Dark raised card surface.
- `neutral-950` (`#0B1120`): Dark page canvas & Light inverse surface.

### 2.2 Primary Palette — Electric Cyan-Teal (*Proposed*)
**Mood:** Crisp, analytical, forward-looking; evokes CAD/IE process precision and clean front-end engineering.

| Scale | Hex | Primary Usage |
|---|---|---|
| `primary-50` | `#ECFEFF` | Light subtle hero wash / soft tint |
| `primary-100` | `#CFFAFE` | Light "Current" badge background |
| `primary-200` | `#A5F3FC` | Light text selection background |
| `primary-300` | `#67E8F9` | Dark primary hover, focus ring, "Current" badge text, link hover |
| `primary-400` | `#22D3EE` | Dark primary action fill, inline text link |
| `primary-500` | `#06B6D4` | Dark primary active/pressed fill |
| `primary-600` | `#0891B2` | Status border accent |
| `primary-700` | `#0E7490` | Light primary action fill, inline text link, focus ring, Dark selection fill |
| `primary-800` | `#155E75` | Light primary hover, link hover, Light "Current" badge text |
| `primary-900` | `#164E63` | Light primary active/pressed, Dark "Current" badge background |
| `primary-950` | `#082F49` | Dark primary button foreground text (deep cyan-ink) |

### 2.3 Secondary / Accent Palette — Warm Amber-Gold (*Proposed*)
**Mood:** Human warmth, craftsmanship, and earned distinction; balances cool cyan/slate surfaces for featured milestones.

| Scale | Hex | Primary Usage |
|---|---|---|
| `accent-50` | `#FFFBEB` | Light warning/unconfirmed subtle surface |
| `accent-100` | `#FEF3C7` | Light "Unconfirmed" badge background |
| `accent-200` | `#FDE68A` | Dark "Unconfirmed" badge text |
| `accent-300` | `#FCD34D` | Dark warning banner text |
| `accent-400` | `#FBBF24` | Dark accent highlights, Dark gradient stop |
| `accent-500` | `#F59E0B` | Decorative icon highlight (paired with text) |
| `accent-600` | `#D97706` | Status border accent (unconfirmed/warning) |
| `accent-700` | `#B45309` | Light accent text, Light warning icon, Light gradient stop |
| `accent-800` | `#92400E` | Light warning banner text |
| `accent-900` | `#78350F` | Dark "Unconfirmed" badge background; Light "Unconfirmed" badge text |

### 2.4 Semantic Palettes (50–900 Scales) — *Proposed*

#### Success — Emerald (*Proposed*)
**Mood:** Verified completion, live visibility, steady production flow.
- `50`: `#ECFDF5` | `100`: `#D1FAE5` | `200`: `#A7F3D0` | `300`: `#6EE7B7` | `400`: `#34D399` | `500`: `#10B981` | `600`: `#059669` | `700`: `#047857` | `800`: `#065F46` | `900`: `#064E3B` | `950`: `#052E22`

#### Warning — Amber Ochre (*Proposed*)
**Mood:** Caution, unconfirmed status, pending verification (distinct from completed green and destructive red).
- `50`: `#FFFBEB` | `100`: `#FEF3C7` | `200`: `#FDE68A` | `300`: `#FCD34D` | `400`: `#FBBF24` | `500`: `#F59E0B` | `600`: `#D97706` | `700`: `#B45309` | `800`: `#92400E` | `900`: `#78350F` | `950`: `#451A03`

#### Error / Destructive — Crimson Rose (*Proposed*)
**Mood:** Validation failure, deletion hazard, transmission error.
- `50`: `#FEF2F2` | `100`: `#FEE2E2` | `200`: `#FECACA` | `300`: `#FCA5A5` | `400`: `#F87171` | `500`: `#EF4444` | `600`: `#DC2626` | `700`: `#B91C1C` | `800`: `#991B1B` | `900`: `#7F1D1D` | `950`: `#450A0A`

#### Info — Sky Cobalt (*Proposed*)
**Mood:** Neutral system guidance, unread message notification, informational state.
- `50`: `#F0F9FF` | `100`: `#E0F2FE` | `200`: `#BAE6FD` | `300`: `#7DD3FC` | `400`: `#38BDF8` | `500`: `#0EA5E9` | `600`: `#0284C7` | `700`: `#0369A1` | `800`: `#075985` | `900`: `#0C4A6E` | `950`: `#082F49`

---

## 3. Gradient Definitions & Usage Rules (*Proposed*)

| Token | Mode | Direction & Stops | Permitted Usage | Prohibited Usage |
|---|---|---|---|---|
| `--grad-surface-hero` | Dark | `135deg, #0B1120 0%, #101D35 55%, #0D1B2A 100%` | Subtle hero section ambient backdrop | Admin tables, form panels, cards with dense body copy |
| `--grad-surface-hero` | Light | `135deg, #F8FAFC 0%, #ECFEFF 55%, #F1F5F9 100%` | Subtle hero section ambient backdrop | Admin tables, form panels, high-density reading zones |
| `--grad-text-accent` | Dark | `120deg, #67E8F9 0%, #38BDF8 55%, #FBBF24 100%` | Short hero accent phrase (1–4 words, Display/H1 ≥ 30px) | Body prose, navigation links, Bangla runs with complex matras (risk of clipping), small captions |
| `--grad-text-accent` | Light | `120deg, #0E7490 0%, #0369A1 55%, #B45309 100%` | Short hero accent phrase (1–4 words, Display/H1 ≥ 30px) | Body prose, navigation links, Bangla runs, captions |
| `--grad-scrim-media` | Both | `180deg, rgba(11, 17, 32, 0.10) 0%, rgba(11, 17, 32, 0.85) 100%` | Bottom edge of hero portrait or project thumbnails when overlay text is present | Standalone decorative panels without media |

**Text-Over-Gradient Rules:**
1. Every stop in `--grad-surface-hero` must maintain ≥ 4.5:1 contrast with `--color-text-primary` and `--color-text-muted` at the **brightest** (Light mode `#ECFEFF`) or **lightest** (Dark mode `#101D35`) point.
2. Every stop in `--grad-text-accent` must maintain ≥ 4.5:1 against `--color-surface-page` so clipped gradient text remains legible even on high-contrast displays. Always provide a solid fallback (`color: var(--color-text-link)`) before `-webkit-background-clip: text`.
3. For Bangla text, `--grad-text-accent` is **discouraged** on multi-line headings and **prohibited** on body/UI text because `-webkit-text-fill-color: transparent` combined with tight clipping boxes can slice tall Bangla ascenders (`ৌ`, `ি`, `ী`, `ৈ`) and subscripts (`ু`, `ূ`, `ৃ`). Use solid `--color-text-primary` or `--color-text-link` for Bangla headlines.

---

## 4. Dark-Mode Elevation & State Governance (*Proposed*)

### 4.1 Dark-Mode Surface Elevation Rule
In Dark Mode, drop shadows become nearly invisible against dark canvases. Elevation hierarchy is expressed **through stepped surface lightness (HSV Brightness `V` delta ≤ 12% per step)** paired with subtle 1px hairline borders—never stacked heavy drop shadows:

| Elevation Level | Surface Token | Dark Hex | HSV Brightness (`V`) | Light Hex | Light Elevation Method |
|---|---|---|---|---|---|
| Level 0 (Canvas) | `--color-surface-page` | `#0B1120` | `12.5%` | `#F8FAFC` | Base canvas |
| Level 1 (Cards, Panels) | `--color-surface-raised` | `#131C31` | `19.2%` (+6.7%) | `#FFFFFF` | Pure white surface + `1px` `--color-border-subtle` |
| Level 2 (Sticky Header, Dropdowns, Modals, Secondary Controls) | `--color-surface-overlay` | `#1B263F` | `24.7%` (+5.5%) | `#F1F5F9` (or `#FFFFFF` + soft shadow for modals) | Elevated surface + `1px` `--color-border-default` + subtle shadow |
| Inverse | `--color-surface-inverse` | `#F8FAFC` | `98.8%` | `#0B1120` | High-contrast tooltips / inverted chips |

*Constraint:* Maximum one level of nested card elevation per screen (`page` → `raised`). Avoid putting bordered cards inside bordered cards; use whitespace or `--color-border-subtle` hairline dividers instead.

### 4.2 Interactive & Lifecycle State Coverage
- **Default:** Standard resting surface/text/border tokens.
- **Hover:** Shifts action fill one palette step lighter in Dark Mode (e.g., `#22D3EE` → `#67E8F9`) or one step darker in Light Mode (`#0E7490` → `#155E75`) while holding ≥ 4.5:1 foreground contrast.
- **Focus (`:focus-visible`):** 2px solid `--color-focus-ring` with `2px` `outline-offset` (ensures ≥ 3:1 contrast against adjacent surface and clear separation from borders).
- **Active / Pressed:** Shifts fill toward deeper tone (`#06B6D4` Dark / `#164E63` Light) with subtle scale or 1px press settle (≤ 150ms, respecting `prefers-reduced-motion`).
- **Disabled:** Muted neutral fill (`--color-action-disabled-bg`) and `--color-text-disabled` with `cursor: not-allowed`. No hover/focus elevation. (Explicitly documented as exempt under WCAG 1.4.3/1.4.11 inactive UI exceptions.)
- **Loading / Skeleton:** Animated shimmer sweep from `--color-skeleton-base` to `--color-skeleton-highlight` (frozen to static `--color-skeleton-base` when `prefers-reduced-motion: reduce` is active).
- **Empty State:** Placed on `--color-surface-raised` with `--color-border-subtle` dashed/solid hairline, `--color-text-secondary` heading, and `--color-text-muted` guidance (e.g., when optional social links or CV are not yet uploaded).
- **Error State:** Form inputs adopt `--color-feedback-error-border` (≥ 3:1) paired with `--color-feedback-error-text` message and error icon below the field—never red border alone.

---

## 5. Semantic Color Token Reference Table (*Proposed*)

| Semantic Token | Light Mode Value (Palette Ref) | Dark Mode Value (Palette Ref) | Intended Usage |
|---|---|---|---|
| **Surfaces** | | | |
| `--color-surface-page` | `#F8FAFC` (`neutral-50`) | `#0B1120` (`neutral-950`) | Root document background |
| `--color-surface-raised` | `#FFFFFF` (`neutral-0`) | `#131C31` (`neutral-875`) | Portfolio cards, timeline items, admin dashboard cards, form panels |
| `--color-surface-overlay` | `#F1F5F9` (`neutral-100`) | `#1B263F` (`neutral-850`) | Sticky header backdrop, modals, popovers, table header rows |
| `--color-surface-inverse` | `#0B1120` (`neutral-950`) | `#F8FAFC` (`neutral-50`) | Inverse tooltips, high-contrast callouts |
| **Text** | | | |
| `--color-text-primary` | `#0F172A` (`neutral-900`) | `#F1F5F9` (`neutral-100`) | Headings, primary prose, form input values, table primary cells |
| `--color-text-secondary` | `#334155` (`neutral-700`) | `#CBD5E1` (`neutral-300`) | Lead descriptions, card bodies, inactive nav links |
| `--color-text-muted` | `#475569` (`neutral-600`) | `#94A3B8` (`neutral-400`) | Dates, locations, captions, help text, metadata separators |
| `--color-text-disabled` | `#94A3B8` (`neutral-400`) | `#64748B` (`neutral-500`) | Disabled button labels, unavailable fields (inactive exception) |
| `--color-text-inverse` | `#F8FAFC` (`neutral-50`) | `#0B1120` (`neutral-950`) | Text rendered on `--color-surface-inverse` |
| `--color-text-link` | `#0E7490` (`primary-700`) | `#22D3EE` (`primary-400`) | Inline links, active nav indicator, clickable URLs |
| `--color-text-link-hover` | `#155E75` (`primary-800`) | `#67E8F9` (`primary-300`) | Link hover/focus text |
| `--color-text-accent` | `#B45309` (`accent-700`) | `#FBBF24` (`accent-400`) | Featured project indicator text, subtle highlight labels |
| **Borders** | | | |
| `--color-border-subtle` | `#E2E8F0` (`neutral-200`) | `#1E293B` (`neutral-800`) | Decorative hairline dividers, section separators, table row rules |
| `--color-border-default` | `#64748B` (`neutral-500`) | `#64748B` (`neutral-500`) | Interactive UI borders: form inputs, checkboxes, secondary button outlines (≥ 3:1) |
| `--color-border-strong` | `#334155` (`neutral-700`) | `#94A3B8` (`neutral-400`) | Input hover borders, active tab underlines, focused container edges |
| **Actions — Primary** | | | |
| `--color-action-primary-bg` | `#0E7490` (`primary-700`) | `#22D3EE` (`primary-400`) | Primary CTA buttons (e.g., View My Projects, Save, Send Message) |
| `--color-action-primary-hover` | `#155E75` (`primary-800`) | `#67E8F9` (`primary-300`) | Primary CTA hover background |
| `--color-action-primary-active` | `#164E63` (`primary-900`) | `#06B6D4` (`primary-500`) | Primary CTA active/pressed background |
| `--color-action-primary-text` | `#FFFFFF` (`neutral-0`) | `#082F49` (`primary-950`) | Foreground text/icons on primary CTA |
| **Actions — Secondary** | | | |
| `--color-action-secondary-bg` | `#F1F5F9` (`neutral-100`) | `#1B263F` (`neutral-850`) | Secondary buttons (About Me, Download CV, Cancel, Edit) |
| `--color-action-secondary-hover` | `#E2E8F0` (`neutral-200`) | `#263554` (Stepped Slate) | Secondary button hover background |
| `--color-action-secondary-active` | `#CBD5E1` (`neutral-300`) | `#334155` (`neutral-700`) | Secondary button active/pressed background |
| `--color-action-secondary-text` | `#0F172A` (`neutral-900`) | `#F1F5F9` (`neutral-100`) | Foreground text/icons on secondary buttons |
| **Actions — Destructive** | | | |
| `--color-action-destructive-bg` | `#B91C1C` (`error-700`) | `#F87171` (`error-400`) | Delete record, delete message, permanent removal buttons |
| `--color-action-destructive-hover` | `#991B1B` (`error-800`) | `#FCA5A5` (`error-300`) | Destructive hover background |
| `--color-action-destructive-active` | `#7F1D1D` (`error-900`) | `#DC2626` (`error-600`) | Destructive active background |
| `--color-action-destructive-text` | `#FFFFFF` (`neutral-0`) | `#450A0A` (`error-950`) | Foreground text on destructive button (active uses `#FFFFFF` in Dark) |
| `--color-action-disabled-bg` | `#F1F5F9` (`neutral-100`) | `#1E293B` (`neutral-800`) | Disabled button background |
| **Focus, Selection & Loading** | | | |
| `--color-focus-ring` | `#0E7490` (`primary-700`) | `#67E8F9` (`primary-300`) | `:focus-visible` 2px outline on all interactive elements |
| `--color-selection-bg` | `#A5F3FC` (`primary-200`) | `#0E7490` (`primary-700`) | `::selection` highlight background |
| `--color-selection-text` | `#0F172A` (`neutral-900`) | `#F8FAFC` (`neutral-50`) | `::selection` highlighted text |
| `--color-skeleton-base` | `#E2E8F0` (`neutral-200`) | `#1E293B` (`neutral-800`) | Loading skeleton placeholder fill |
| `--color-skeleton-highlight` | `#F1F5F9` (`neutral-100`) | `#283548` (Stepped Slate) | Shimmer highlight stop |
| **Status Tokens (Always Paired with Label + Icon)** | | | |
| `--color-status-published-bg` | `#D1FAE5` (`success-100`) | `#064E3B` (`success-900`) | Published project/skill/section badge fill |
| `--color-status-published-text` | `#065F46` (`success-800`) | `#6EE7B7` (`success-300`) | Published badge text & icon |
| `--color-status-published-border` | `#059669` (`success-600`) | `#059669` (`success-600`) | Published badge outer border |
| `--color-status-hidden-bg` | `#E2E8F0` (`neutral-200`) | `#1E293B` (`neutral-800`) | Hidden / draft item badge fill |
| `--color-status-hidden-text` | `#334155` (`neutral-700`) | `#CBD5E1` (`neutral-300`) | Hidden badge text & icon |
| `--color-status-hidden-border` | `#64748B` (`neutral-500`) | `#64748B` (`neutral-500`) | Hidden badge border |
| `--color-status-read-bg` | `#F1F5F9` (`neutral-100`) | `#1E293B` (`neutral-800`) | Read contact message badge fill |
| `--color-status-read-text` | `#475569` (`neutral-600`) | `#94A3B8` (`neutral-400`) | Read message badge text & icon |
| `--color-status-read-border` | `#64748B` (`neutral-500`) | `#64748B` (`neutral-500`) | Read message badge border |
| `--color-status-unread-bg` | `#E0F2FE` (`info-100`) | `#0C4A6E` (`info-900`) | Unread contact message badge fill |
| `--color-status-unread-text` | `#075985` (`info-800`) | `#7DD3FC` (`info-300`) | Unread message badge text & icon |
| `--color-status-unread-border` | `#0284C7` (`info-600`) | `#0EA5E9` (`info-500`) | Unread message badge border |
| `--color-status-current-bg` | `#CFFAFE` (`primary-100`) | `#164E63` (`primary-900`) | Currently Studying / Currently Working badge fill |
| `--color-status-current-text` | `#155E75` (`primary-800`) | `#67E8F9` (`primary-300`) | Current badge text & icon |
| `--color-status-current-border` | `#0891B2` (`primary-600`) | `#0891B2` (`primary-600`) | Current badge border |
| `--color-status-completed-bg` | `#A7F3D0` (`success-200`) | `#065F46` (`success-800`) | Completed Education / Confirmed Certificate badge fill |
| `--color-status-completed-text` | `#064E3B` (`success-900`) | `#A7F3D0` (`success-200`) | Completed badge text & icon |
| `--color-status-completed-border` | `#047857` (`success-700`) | `#10B981` (`success-500`) | Completed badge border |
| `--color-status-unconfirmed-bg` | `#FEF3C7` (`warning-100`) | `#78350F` (`warning-900`) | Unconfirmed Training Certificate (e.g., DigiLearner Digital Marketing) — visually distinct from Completed |
| `--color-status-unconfirmed-text` | `#78350F` (`warning-900`) | `#FDE68A` (`warning-200`) | Unconfirmed badge text & clock/pending icon |
| `--color-status-unconfirmed-border` | `#D97706` (`warning-600`) | `#D97706` (`warning-600`) | Unconfirmed badge border |
| **Feedback Alerts & Toasts** | | | |
| `--color-feedback-success-bg` | `#ECFDF5` (`success-50`) | `#052E22` (`success-950`) | Success toast / banner surface |
| `--color-feedback-success-text` | `#065F46` (`success-800`) | `#6EE7B7` (`success-300`) | Success message copy |
| `--color-feedback-success-icon` | `#047857` (`success-700`) | `#34D399` (`success-400`) | Success icon |
| `--color-feedback-warning-bg` | `#FFFBEB` (`warning-50`) | `#451A03` (`warning-950`) | Warning toast / banner surface |
| `--color-feedback-warning-text` | `#92400E` (`warning-800`) | `#FCD34D` (`warning-300`) | Warning message copy |
| `--color-feedback-warning-icon` | `#B45309` (`warning-700`) | `#FBBF24` (`warning-400`) | Warning icon |
| `--color-feedback-error-bg` | `#FEF2F2` (`error-50`) | `#450A0A` (`error-950`) | Error toast / banner / inline error container |
| `--color-feedback-error-text` | `#991B1B` (`error-800`) | `#FCA5A5` (`error-300`) | Error message copy |
| `--color-feedback-error-icon` | `#B91C1C` (`error-700`) | `#F87171` (`error-400`) | Error icon & error input border |
| `--color-feedback-info-bg` | `#F0F9FF` (`info-50`) | `#082F49` (`info-950`) | Info toast / banner surface |
| `--color-feedback-info-text` | `#075985` (`info-800`) | `#7DD3FC` (`info-300`) | Info message copy |
| `--color-feedback-info-icon` | `#0369A1` (`info-700`) | `#38BDF8` (`info-400`) | Info icon |

---

## 6. WCAG 2.2 Contrast Audit & Verification Report

### 6.1 Standards & Calculation Method
Checked against current W3C WCAG 2.2 specifications (`https://www.w3.org/TR/WCAG22/`, checked `2026-12-14`):
- **SC 1.4.3 Contrast (Minimum) — Level AA:** Normal text **≥ 4.5:1**; Large text (`≥ 24px` normal or `≥ 19px` bold weight `700`) **≥ 3.0:1**. Inactive/disabled components are explicitly exempt.
- **SC 1.4.11 Non-text Contrast — Level AA:** Active UI component boundaries (form inputs, buttons, checkboxes, toggles), graphical icons required to understand content, and status boundaries **≥ 3.0:1** against adjacent surfaces.
- **SC 2.4.13 Focus Appearance (Level AAA reference) & SC 2.4.11 Focus Not Obscured (Level AA):** Focus indicator uses a `2px` solid perimeter (`--color-focus-ring`) with `2px` offset and **≥ 3.0:1** contrast against adjacent surfaces.

**Formula & Tool Used:** Calculated programmatically using Node.js implementing the W3C sRGB relative luminance formula:
- For each channel $C \in \{R, G, B\}$ normalized to $[0,1]$: $C_{lin} = C/12.92$ if $C \le 0.04045$, else $((C + 0.055)/1.055)^{2.4}$.
- Relative luminance: $L = 0.2126 R_{lin} + 0.7152 G_{lin} + 0.0722 B_{lin}$.
- Contrast ratio: $(L_{lighter} + 0.05) / (L_{darker} + 0.05)$.

### 6.2 Text, Border, Focus & Component Contrast Matrix

| Pairing | Dark Mode Hexes | Dark Ratio | Dark Result | Light Mode Hexes | Light Ratio | Light Result | Threshold |
|---|---|---|---|---|---|---|---|
| `text-primary` on `surface-page` | `#F1F5F9` on `#0B1120` | **17.19:1** | Pass | `#0F172A` on `#F8FAFC` | **17.06:1** | Pass | ≥ 4.5:1 |
| `text-primary` on `surface-raised` | `#F1F5F9` on `#131C31` | **15.48:1** | Pass | `#0F172A` on `#FFFFFF` | **17.85:1** | Pass | ≥ 4.5:1 |
| `text-primary` on `surface-overlay` | `#F1F5F9` on `#1B263F` | **13.74:1** | Pass | `#0F172A` on `#F1F5F9` | **16.30:1** | Pass | ≥ 4.5:1 |
| `text-secondary` on `surface-page` | `#CBD5E1` on `#0B1120` | **12.68:1** | Pass | `#334155` on `#F8FAFC` | **9.90:1** | Pass | ≥ 4.5:1 |
| `text-secondary` on `surface-raised` | `#CBD5E1` on `#131C31` | **11.42:1** | Pass | `#334155` on `#FFFFFF` | **10.35:1** | Pass | ≥ 4.5:1 |
| `text-muted` on `surface-page` | `#94A3B8` on `#0B1120` | **7.34:1** | Pass | `#475569` on `#F8FAFC` | **7.24:1** | Pass | ≥ 4.5:1 |
| `text-muted` on `surface-raised` | `#94A3B8` on `#131C31` | **6.61:1** | Pass | `#475569` on `#FFFFFF` | **7.58:1** | Pass | ≥ 4.5:1 |
| `text-muted` on `surface-overlay` | `#94A3B8` on `#1B263F` | **5.87:1** | Pass | `#475569` on `#F1F5F9` | **6.92:1** | Pass | ≥ 4.5:1 |
| `text-inverse` on `surface-inverse` | `#0B1120` on `#F8FAFC` | **18.00:1** | Pass | `#F8FAFC` on `#0B1120` | **18.00:1** | Pass | ≥ 4.5:1 |
| `text-link` on `surface-page` | `#22D3EE` on `#0B1120` | **10.42:1** | Pass | `#0E7490` on `#F8FAFC` | **5.12:1** | Pass | ≥ 4.5:1 |
| `text-link` on `surface-raised` | `#22D3EE` on `#131C31` | **9.39:1** | Pass | `#0E7490` on `#FFFFFF` | **5.36:1** | Pass | ≥ 4.5:1 |
| `text-link-hover` on `surface-raised` | `#67E8F9` on `#131C31` | **11.70:1** | Pass | `#155E75` on `#FFFFFF` | **7.27:1** | Pass | ≥ 4.5:1 |
| `text-accent` on `surface-raised` | `#FBBF24` on `#131C31` | **10.16:1** | Pass | `#B45309` on `#FFFFFF` | **5.02:1** | Pass | ≥ 4.5:1 |
| `text-accent` on `surface-page` | `#FBBF24` on `#0B1120` | **11.28:1** | Pass | `#B45309` on `#F8FAFC` | **4.80:1** | Pass | ≥ 4.5:1 |
| `action-primary` text on bg (Default) | `#082F49` on `#22D3EE` | **7.68:1** | Pass | `#FFFFFF` on `#0E7490` | **5.36:1** | Pass | ≥ 4.5:1 |
| `action-primary` text on bg (Hover) | `#082F49` on `#67E8F9` | **9.57:1** | Pass | `#FFFFFF` on `#155E75` | **7.27:1** | Pass | ≥ 4.5:1 |
| `action-primary` text on bg (Active) | `#082F49` on `#06B6D4` | **5.72:1** | Pass | `#FFFFFF` on `#164E63` | **9.11:1** | Pass | ≥ 4.5:1 |
| `action-primary-bg` boundary on `page` | `#22D3EE` on `#0B1120` | **10.42:1** | Pass | `#0E7490` on `#F8FAFC` | **5.12:1** | Pass | ≥ 3.0:1 |
| `action-secondary` text on bg (Default) | `#F1F5F9` on `#1B263F` | **13.74:1** | Pass | `#0F172A` on `#F1F5F9` | **16.30:1** | Pass | ≥ 4.5:1 |
| `action-secondary` text on bg (Hover) | `#F1F5F9` on `#263554` | **11.15:1** | Pass | `#0F172A` on `#E2E8F0` | **14.48:1** | Pass | ≥ 4.5:1 |
| `action-secondary` text on bg (Active) | `#F1F5F9` on `#334155` | **9.45:1** | Pass | `#0F172A` on `#CBD5E1` | **12.02:1** | Pass | ≥ 4.5:1 |
| `action-destructive` text on bg (Default) | `#450A0A` on `#F87171` | **5.84:1** | Pass | `#FFFFFF` on `#B91C1C` | **6.47:1** | Pass | ≥ 4.5:1 |
| `action-destructive` text on bg (Hover) | `#450A0A` on `#FCA5A5` | **8.51:1** | Pass | `#FFFFFF` on `#991B1B` | **8.31:1** | Pass | ≥ 4.5:1 |
| `action-destructive` text on bg (Active) | `#FFFFFF` on `#DC2626` | **4.83:1** | Pass | `#FFFFFF` on `#7F1D1D` | **10.02:1** | Pass | ≥ 4.5:1 |
| `border-default` (inputs/controls) on `page` | `#64748B` on `#0B1120` | **3.96:1** | Pass | `#64748B` on `#F8FAFC` | **4.55:1** | Pass | ≥ 3.0:1 |
| `border-default` (inputs/controls) on `raised` | `#64748B` on `#131C31` | **3.56:1** | Pass | `#64748B` on `#FFFFFF` | **4.76:1** | Pass | ≥ 3.0:1 |
| `border-default` (inputs/controls) on `overlay` | `#64748B` on `#1B263F` | **3.16:1** | Pass | `#64748B` on `#F1F5F9` | **4.34:1** | Pass | ≥ 3.0:1 |
| `border-strong` on `overlay` | `#94A3B8` on `#1B263F` | **5.87:1** | Pass | `#334155` on `#F1F5F9` | **9.45:1** | Pass | ≥ 3.0:1 |
| `border-subtle` (decorative only) on `raised` | `#1E293B` on `#131C31` | **1.16:1** | Exempt* | `#E2E8F0` on `#FFFFFF` | **1.23:1** | Exempt* | Decorative only |
| `focus-ring` on `page` | `#67E8F9` on `#0B1120` | **12.99:1** | Pass | `#0E7490` on `#F8FAFC` | **5.12:1** | Pass | ≥ 3.0:1 |
| `focus-ring` on `raised` | `#67E8F9` on `#131C31` | **11.70:1** | Pass | `#0E7490` on `#FFFFFF` | **5.36:1** | Pass | ≥ 3.0:1 |
| `selection` text on selection bg | `#F8FAFC` on `#0E7490` | **5.12:1** | Pass | `#0F172A` on `#A5F3FC` | **14.30:1** | Pass | ≥ 4.5:1 |
| `text-disabled` on `action-disabled-bg` | `#64748B` on `#1E293B` | **3.07:1** | Exempt** | `#94A3B8` on `#F1F5F9` | **2.34:1** | Exempt** | Inactive exception |

*\*Note on `--color-border-subtle`:* Earlier check flagged `1.16:1` / `1.23:1`; therefore `--color-border-subtle` is **strictly prohibited** on interactive inputs, checkboxes, radio buttons, or button outlines (which must use `--color-border-default` at ≥ 3.16:1). It is restricted solely to decorative hairline dividers alongside elevated card contrast.  
*\*\*Note on Disabled Tokens:* Disabled UI states are explicitly exempt under WCAG 2.2 SC 1.4.3 and SC 1.4.11; ratios are still reported transparently.

### 6.3 Status Badges & Feedback Contrast Matrix

| Component Token | Dark Text/Icon on Bg | Dark Ratio | Dark Border on `raised` | Light Text/Icon on Bg | Light Ratio | Light Border on `raised` | Result |
|---|---|---|---|---|---|---|---|
| `status-published` | `#6EE7B7` on `#064E3B` | **6.38:1** | **4.50:1** (`#059669`) | `#065F46` on `#D1FAE5` | **6.78:1** | **3.77:1** (`#059669`) | Pass (≥ 4.5:1 / ≥ 3:1) |
| `status-hidden` | `#CBD5E1` on `#1E293B` | **9.85:1** | **3.56:1** (`#64748B`) | `#334155` on `#E2E8F0` | **8.40:1** | **4.76:1** (`#64748B`) | Pass |
| `status-read` | `#94A3B8` on `#1E293B` | **5.71:1** | **3.56:1** (`#64748B`) | `#475569` on `#F1F5F9` | **6.92:1** | **4.76:1** (`#64748B`) | Pass |
| `status-unread` | `#7DD3FC` on `#0C4A6E` | **5.67:1** | **6.12:1** (`#0EA5E9`) | `#075985` on `#E0F2FE` | **6.59:1** | **4.10:1** (`#0284C7`) | Pass |
| `status-current` | `#67E8F9` on `#164E63` | **6.29:1** | **4.61:1** (`#0891B2`) | `#155E75` on `#CFFAFE` | **6.49:1** | **3.68:1** (`#0891B2`) | Pass |
| `status-completed` | `#A7F3D0` on `#065F46` | **5.99:1** | **6.69:1** (`#10B981`) | `#064E3B` on `#A7F3D0` | **7.58:1** | **5.48:1** (`#047857`) | Pass |
| `status-unconfirmed` | `#FDE68A` on `#78350F` | **7.28:1** | **5.32:1** (`#D97706`) | `#78350F` on `#FEF3C7` | **8.15:1** | **3.19:1** (`#D97706`) | Pass |
| `feedback-success` (Text / Icon) | `#6EE7B7` / `#34D399` on `#052E22` | **9.70:1** / **7.69:1** | — | `#065F46` / `#047857` on `#ECFDF5` | **7.29:1** / **5.21:1** | — | Pass |
| `feedback-warning` (Text / Icon) | `#FCD34D` / `#FBBF24` on `#451A03` | **10.39:1** / **8.97:1** | — | `#92400E` / `#B45309` on `#FFFBEB` | **6.84:1** / **4.84:1** | — | Pass |
| `feedback-error` (Text / Icon) | `#FCA5A5` / `#F87171` on `#450A0A` | **8.51:1** / **5.84:1** | — | `#991B1B` / `#B91C1C` on `#FEF2F2` | **7.60:1** / **5.91:1** | — | Pass |
| `feedback-info` (Text / Icon) | `#7DD3FC` / `#38BDF8` on `#082F49` | **8.32:1** / **6.48:1** | — | `#075985` / `#0369A1` on `#F0F9FF` | **7.09:1** / **5.57:1** | — | Pass |

### 6.4 Gradient & Media Worst-Point Contrast Verification
- **Dark `--grad-surface-hero` worst stop (`#101D35`):** `text-primary` (`#F1F5F9`) = **15.35:1** (Pass); `text-muted` (`#94A3B8`) = **6.56:1** (Pass).
- **Light `--grad-surface-hero` worst stop (`#ECFEFF`):** `text-primary` (`#0F172A`) = **17.16:1** (Pass); `text-muted` (`#475569`) = **7.28:1** (Pass); `text-link` (`#0E7490`) = **5.15:1** (Pass).
- **Dark `--grad-text-accent` on `#0B1120`:** Stop 1 (`#67E8F9`) = **12.99:1**; Stop 2 (`#38BDF8`) = **8.79:1**; Stop 3 (`#FBBF24`) = **11.28:1** (All Pass ≥ 4.5:1).
- **Light `--grad-text-accent` on `#F8FAFC`:** Stop 1 (`#0E7490`) = **5.12:1**; Stop 2 (`#0369A1`) = **5.67:1**; Stop 3 (`#B45309`) = **4.80:1** (All Pass ≥ 4.5:1).
- **Media Overlay Scrim (`rgba(11,17,32,0.85)` over mid-luminance `#808080` photo = `#1C212E`):** White/light text (`#F1F5F9`) = **14.67:1** (Pass).

---

## 7. Accessibility Rules Beyond Contrast

1. **Never Convey Status by Color Alone:** Every status indicator (`published`, `hidden`, `read`, `unread`, `current`, `completed`, `unconfirmed`) and every feedback banner (`success`, `warning`, `error`, `info`) must always render an explicit text label in the active language (`EN` or `বাংলা`) and a distinct semantic icon (e.g., checkmark for `completed`, clock/alert icon for `unconfirmed`, eye-off for `hidden`, envelope-dot for `unread`).
2. **Color-Vision Deficiency (CVD) Safeguards:**
   - *Protanopia / Deuteranopia (Red–Green):* `completed` / `published` (emerald-teal-leaning `#047857` / `#6EE7B7` with high blue-green component) and `error` (warm crimson `#B91C1C` / `#F87171`) are separated by both lightness value and distinct icons so they never collapse into ambiguous browns.
   - *Tritanopia (Blue–Yellow):* `unread` (sky-blue) and `unconfirmed` (amber-gold) rely on clear text labels (`Unread` vs `Unconfirmed`) and distinct badge borders/icons rather than hue alone.
3. **Worst-Point Overlay Protection:** Whenever text or badges sit over project thumbnails or hero photography, enforce `--grad-scrim-media` so even bright highlights in underlying images stay ≥ 4.5:1 behind text.
4. **Dual-Mode Focus Visibility:** Never suppress `:focus-visible`. Apply `outline: 2px solid var(--color-focus-ring); outline-offset: 2px;` on every interactive control in both Dark and Light modes.
5. **Reduced Motion:** Shimmer animations on `--color-skeleton-*` and theme transition fades must disable under `@media (prefers-reduced-motion: reduce)`.

---

## 8. Illustrative CSS Custom Property Snippet & Theme Switching

```css
/* Proposed Semantic Color Tokens — Default Dark Mode */
:root {
  color-scheme: dark;

  --color-surface-page: #0B1120;
  --color-surface-raised: #131C31;
  --color-surface-overlay: #1B263F;
  --color-surface-inverse: #F8FAFC;

  --color-text-primary: #F1F5F9;
  --color-text-secondary: #CBD5E1;
  --color-text-muted: #94A3B8;
  --color-text-disabled: #64748B;
  --color-text-inverse: #0B1120;
  --color-text-link: #22D3EE;
  --color-text-link-hover: #67E8F9;
  --color-text-accent: #FBBF24;

  --color-border-subtle: #1E293B;
  --color-border-default: #64748B;
  --color-border-strong: #94A3B8;

  --color-action-primary-bg: #22D3EE;
  --color-action-primary-hover: #67E8F9;
  --color-action-primary-active: #06B6D4;
  --color-action-primary-text: #082F49;

  --color-action-secondary-bg: #1B263F;
  --color-action-secondary-hover: #263554;
  --color-action-secondary-active: #334155;
  --color-action-secondary-text: #F1F5F9;

  --color-action-destructive-bg: #F87171;
  --color-action-destructive-hover: #FCA5A5;
  --color-action-destructive-active: #DC2626;
  --color-action-destructive-text: #450A0A;

  --color-focus-ring: #67E8F9;
  --color-selection-bg: #0E7490;
  --color-selection-text: #F8FAFC;
  --color-skeleton-base: #1E293B;
  --color-skeleton-highlight: #283548;

  --color-status-unconfirmed-bg: #78350F;
  --color-status-unconfirmed-text: #FDE68A;
  --color-status-unconfirmed-border: #D97706;

  --grad-surface-hero: linear-gradient(135deg, #0B1120 0%, #101D35 55%, #0D1B2A 100%);
  --grad-text-accent: linear-gradient(120deg, #67E8F9 0%, #38BDF8 55%, #FBBF24 100%);
}

/* Light Mode Override via [data-theme="light"] on <html> */
:root[data-theme="light"] {
  color-scheme: light;

  --color-surface-page: #F8FAFC;
  --color-surface-raised: #FFFFFF;
  --color-surface-overlay: #F1F5F9;
  --color-surface-inverse: #0B1120;

  --color-text-primary: #0F172A;
  --color-text-secondary: #334155;
  --color-text-muted: #475569;
  --color-text-disabled: #94A3B8;
  --color-text-inverse: #F8FAFC;
  --color-text-link: #0E7490;
  --color-text-link-hover: #155E75;
  --color-text-accent: #B45309;

  --color-border-subtle: #E2E8F0;
  --color-border-default: #64748B;
  --color-border-strong: #334155;

  --color-action-primary-bg: #0E7490;
  --color-action-primary-hover: #155E75;
  --color-action-primary-active: #164E63;
  --color-action-primary-text: #FFFFFF;

  --color-action-secondary-bg: #F1F5F9;
  --color-action-secondary-hover: #E2E8F0;
  --color-action-secondary-active: #CBD5E1;
  --color-action-secondary-text: #0F172A;

  --color-action-destructive-bg: #B91C1C;
  --color-action-destructive-hover: #991B1B;
  --color-action-destructive-active: #7F1D1D;
  --color-action-destructive-text: #FFFFFF;

  --color-focus-ring: #0E7490;
  --color-selection-bg: #A5F3FC;
  --color-selection-text: #0F172A;
  --color-skeleton-base: #E2E8F0;
  --color-skeleton-highlight: #F1F5F9;

  --color-status-unconfirmed-bg: #FEF3C7;
  --color-status-unconfirmed-text: #78350F;
  --color-status-unconfirmed-border: #D97706;

  --grad-surface-hero: linear-gradient(135deg, #F8FAFC 0%, #ECFEFF 55%, #F1F5F9 100%);
  --grad-text-accent: linear-gradient(120deg, #0E7490 0%, #0369A1 55%, #B45309 100%);
}
```

### Theme Switching & No-FOUC Initialization Flow
1. **Default Behavior (Confirmed):** First-time visitors always start in **Dark Mode** (matching website settings), ignoring OS `prefers-color-scheme` until the visitor explicitly uses the Theme Toggle in the header.
2. **Pre-Paint Inline Script (`<head>`):** Before CSS stylesheets finish parsing, a tiny synchronous inline `<script>` checks `localStorage.getItem('bb_portfolio_theme')`. If `'light'`, it sets `document.documentElement.setAttribute('data-theme', 'light')`; otherwise it keeps the `:root` dark default (`data-theme="dark"`). This prevents white-flash FOUC on dark mode load.
3. **Interactive Toggle:** Clicking the header Theme Toggle updates `data-theme` on `<html>`, updates `aria-pressed` and accessible label (`Switch to Light Mode` / `সুইচ করুন`), and persists the choice in `localStorage`. All semantic CSS custom properties swap instantaneously without stylesheet reloading.
