# Navigation Architecture — Bikash Bowmick Personal Portfolio Website

**Status:** Draft (Elements not explicitly named in PRD v1.0 are marked `Proposed`)  
**Last Updated:** 14 December 2026  
**Target Stack:** Proposed plain HTML5, CSS3, vanilla JavaScript; Supabase backend; Vercel hosting (no framework or routing library assumed here)  
**Design Direction:** Creative Developer Portfolio (dark primary, light secondary, subtle animation, clean spacing)  
**Languages:** English (`en`, default) & Bangla (`bn`, secondary)  
**Roles Covered:** Visitor (unauthenticated) & Administrator (single site owner, authenticated)  

> **Downstream Dependents:** `docs/UX/CONTENT_STRUCTURE.md`, `docs/UX/WIREFRAMES.md`, `docs/DESIGN/DESIGN_SYSTEM.md` (already drafted as `Proposed` and to be cross-aligned), and `docs/DESIGN/ACCESSIBILITY.md`.

---

## 1. Confirmed Baseline & Proposed Assumptions

### 1.1 Confirmed PRD v1.0 Rules
- The public website is **one single page at `/`**; portfolio sections are in-page destinations, not separate public pages.
- The public header includes `"Bikash Bowmick"` plus the **eight navigation items** in order: `Home`, `About Me`, `Education`, `Experience`, `Skills`, `Projects`, `Training & Membership`, `Contact`, alongside the Language Switcher (`EN | বাংলা`) and Theme Toggle.
- Hero actions: `About Me`, `View My Projects`, and `Download CV` (rendered only when a CV file exists), plus Social Media icons (rendered only when URLs are saved).
- Admin authentication is Email + Password only at `/admin` (no Google login, no public registration, no visitor accounts).
- Admin routes (`/admin/dashboard` and management routes) require authentication and authorization.

### 1.2 Proposed Assumptions (From Owner "Proposed" Approval)
1. **Q1 — Missing Upstream UX Docs (*Proposed*):** `docs/UX/SITEMAP.md`, `docs/UX/PAGE_INVENTORY.md`, `docs/USER_ROLES.md`, and `docs/UX/USER_FLOWS.md` do not exist in the workspace. All routes and roles (`Visitor`, `Administrator`) are derived strictly from PRD v1.0.
2. **Q2 — Public Link to Admin (*Proposed*):** **No link to `/admin` appears anywhere on the public page `/`**. The administrator accesses `/admin` directly by entering the URL or using a browser bookmark. *(Note: Hiding a link reduces noise for visitors and is **not** a security control; actual access protection is enforced server-side via authentication, authorization checks, and database Row Level Security.)*
3. **Q3 — Contact Message Route & Unread Indicator (*Proposed*):** Contact message management receives a dedicated admin navigation item and route **`/admin/messages`** (*Proposed*, as PRD Section 9.11 requires message management without naming a URL slug) and displays an optional **unread message count indicator** in the admin menu when unread messages > 0 (hidden when 0; real database count only).
4. **Q4 — Footer & Back-to-Top Control (*Proposed*):** Include a compact **Public Footer** (`NAV-PUB-FTR-01`, *Proposed*) with quick section links and direct contact links, plus an unobtrusive **Back-to-Top control** (`NAV-PUB-TOP-01`, *Proposed*) appearing after scrolling past the Hero section.

---

## 2. Navigation Architecture Overview & Menu Depth

| Area | Role | Navigation Depth | Structural Justification |
|---|---|---|---|
| **Public Portfolio (`/`)** | Visitor | **Depth 1** (Flat single-level sticky bar with 8 in-page section anchors; 0 dropdown submenus) | All public content resides on one vertical page (`/`). Flat Depth-1 navigation allows recruiters and garments-industry contacts on mobile devices to scan and jump to any section in a single tap without nested menus. |
| **Admin Area (`/admin` → `/admin/dashboard` → `/admin/*`)** | Administrator | **Depth 2** (Entry `/admin` → Dashboard home `/admin/dashboard` → flat 1-level module list) | A non-technical single administrator benefits from seeing every management area immediately at the top level of the admin navigation without multi-level accordions or nested sub-menus. Individual item edit/create forms or message readers open inline or in a focused overlay within that module. |

---

## 3. Visitor Navigation Specification (Public Page `/`)

### 3.1 Applicable Navigation Types (Visitor)
- **Primary Navigation (`NAV-PUB-PRI-01`):** Sticky top header bar containing Brand/Name + 8 single-level in-page section links.
- **Secondary Navigation:** **Not needed.** Because `/` is a single-page portfolio with concise sections, adding a secondary sub-navigation bar would cause vertical crowding and violate the uncluttered layout requirement.
- **In-Page Navigation (`NAV-PUB-INP-01` to `NAV-PUB-INP-04`):** Hero action buttons, active-section scrollspy highlighting, conditional social icons, and Contact shortcuts.
- **Utility Navigation (`NAV-UTL-01` to `NAV-UTL-03`):** Language Switcher (`EN | বাংলা`), Theme Toggle, and *Proposed* Back-to-Top button.
- **Footer Navigation (`NAV-PUB-FTR-01`, *Proposed*):** Compact anchor summary and direct contact shortcuts at page bottom (no `/admin` link).

### 3.2 Primary Header & Exact Section Mapping
The sticky header (`NAV-PUB-PRI-01`) remains anchored at the top of the viewport while scrolling, reserving scroll offset (`scroll-margin` on target sections) so anchor jumps and keyboard focus never land underneath the sticky bar.

| ID | Exact PRD Header Label (Order Fixed) | Target Section on `/` | Destination Behavior | Notes / Hidden Section Rule |
|---|---|---|---|---|
| `NAV-PUB-LNK-01` | **Home** | Hero Section (`#home`) | Scrolls to top of Hero (or `y = 0`). | "Home" maps to the Hero & top of page (`/`). Brand/Name `"Bikash Bowmick"` (`NAV-PUB-BRD-01`) also links to `#home`. |
| `NAV-PUB-LNK-02` | **About Me** | About Me (`#about`) | Smoothly scrolls to `#about` (instant jump under reduced motion). | Always visible when profile bio exists. |
| `NAV-PUB-LNK-03` | **Education** | Education (`#education`) | Scrolls to `#education`. | If all records are hidden/empty, follow empty-section rule below. |
| `NAV-PUB-LNK-04` | **Experience** | Work Experience (`#experience`) | Scrolls to `#experience`. | Same empty/hidden section rule. |
| `NAV-PUB-LNK-05` | **Skills** | Skills & Expertise (`#skills`) | Scrolls to `#skills`. | Same empty/hidden section rule. |
| `NAV-PUB-LNK-06` | **Projects** | My Projects (`#projects`) | Scrolls to `#projects`. | Same empty/hidden section rule. |
| `NAV-PUB-LNK-07` | **Training & Membership** | Training & Learning + Membership & Activities (`#training-membership`) | Scrolls to the combined Training & Membership area (while keeping Training and Membership as distinct content blocks/cards per PRD). | If *both* Training and Membership have zero visible items and are hidden, hide this nav item; if either is visible, keep active. |
| `NAV-PUB-LNK-08` | **Contact** | Contact (`#contact`) | Scrolls to `#contact` (contact details + form). | Always present. |

**Active-Section Highlighting (`NAV-PUB-SCR-01`):**  
As the visitor scrolls down `/`, an active-section observer highlights the header item whose section currently occupies the primary reading band of the viewport (updating `aria-current="location"` on the active link). When a visitor clicks a header link, active state updates to the target section and moves focus cleanly to the target section heading or landmark when appropriate.

**Empty or Hidden Section Rule (`NAV-PUB-EMP-01`):**  
If the administrator hides every record in an optional section (or no visible content exists yet) and the page hides that section, **omit its corresponding link from the header and footer** so visitors never click an anchor that leads nowhere. If a section remains visible with an explicit empty-state message, keep its link active.

### 3.3 Hero, Social & Contact In-Page Controls
- **`NAV-PUB-INP-01` (Hero CTAs):**
  1. `About Me` → scrolls to `#about`.
  2. `View My Projects` → scrolls to `#projects`.
  3. `Download CV` → triggers file download (or opens uploaded PDF safely); **completely omitted** from the DOM when no CV file has been uploaded by the administrator.
- **`NAV-PUB-INP-02` (Social Icon Links):** Displayed in the Hero (and optionally mirrored in Contact/Footer) **only** for the subset of the 9 platforms (Facebook, LinkedIn, Instagram, GitHub, YouTube, WhatsApp, TikTok, X, Threads) that have a saved, visible URL. Open in a new tab with `rel="noopener noreferrer"` and descriptive `aria-label`.
- **`NAV-PUB-INP-03` (Contact Shortcuts):** Direct `mailto:` email link, `tel:` call link, and external WhatsApp link (`https://wa.me/...`) inside `#contact`.
- **`NAV-PUB-TOP-01` (Back-to-Top, *Proposed*):** Appears only after scrolling past the Hero section; clicking returns to `#home` (`y = 0`) and moves focus cleanly to the top skip-link/landmark context.

### 3.4 Utility Controls (Public)
- **`NAV-UTL-01` (Language Switcher — `EN | বাংলা`):** Two-state selector in the header switching active copy, navigation labels, and `<html lang>` between English (default) and Bangla; persists in `localStorage`.
- **`NAV-UTL-02` (Theme Toggle):** Single button toggling Dark Mode (default on first visit) and Light Mode; persists in `localStorage`.

### 3.5 Responsive Behavior Across Viewports (Public `/`)

| Viewport Tier | Header Layout | Language & Theme Controls | Mobile Menu Behavior | Touch Targets & Orientation |
|---|---|---|---|---|
| **Large Desktop & Desktop** (`≥ 1280px`) | Single horizontal sticky row: Brand left → 8 nav items inline center/right → Utility controls far right. | Visible inline at right edge of sticky bar (`EN \| বাংলা` + Theme Toggle). | Not shown (all 8 links visible inline). | Min height `40px` for nav links and utility controls. |
| **Laptop** (`1024px – 1279px`) | Single horizontal row in English. **Bilingual rule:** If longer Bangla labels cause horizontal crowding below `~1160px`, collapse the 8 text links into the collapsible menu drawer while keeping Brand + Utilities visible. | Visible inline at right edge of sticky bar. | Collapsed drawer triggered only if Bangla label width requires it; otherwise inline. | No horizontal page overflow or two-line header wrapping. |
| **Tablet** (`768px – 1023px`) | Compact sticky bar: Brand left → Utility controls + Menu button right. | Always visible directly in top bar (never buried inside closed drawer) so switching language or theme takes 1 tap. | Collapsible slide-over panel / full-width drawer opens below or over header (`NAV-PUB-MOB-01`). | Menu button and drawer links `≥ 44×44px`. |
| **Mobile Portrait & Landscape** (`< 768px`) | Compact sticky bar (`≤ 60px` height to avoid obscuring landscape screens): Brand left → `EN \| বাংলা` + Theme Toggle + Menu button right. | Always accessible directly in top bar (or compact toggle icons in narrow `< 360px` viewports while keeping both `EN \| বাংলা` readable). | Collapsible navigation menu (`NAV-PUB-MOB-01`). Landscape mode ensures drawer scrolls vertically (`overflow-y: auto`) so all 8 links stay reachable on short screens. | Minimum `44×44px` tap targets with clear separation between Language, Theme, and Menu buttons. |

**Open Mobile Menu Behavior (`NAV-PUB-MOB-01`):**
- Triggered by the Menu button (`aria-expanded="false"` → `"true"`).
- Locks background page scrolling while open (`overflow: hidden` on document root).
- Moves keyboard focus immediately to the drawer's Close button or first navigation link; traps `Tab` / `Shift+Tab` inside the open menu.
- Closes automatically when: (a) a section link is selected (scrolls to target section and restores page scroll), (b) Close button is activated, (c) `Escape` key is pressed, or (d) user taps/clicks the backdrop outside the menu. On close without selection, returns focus to the Menu button.

---

## 4. Administrator Navigation Specification (`/admin` & `/admin/*`)

### 4.1 Applicable Navigation Types (Administrator)
- **Entry Point (`NAV-ADM-ENT-01`):** `/admin` Login page (Email + Password only; conditional `"Forgot Password"` link only if configured; optional subtle `"← Back to Portfolio"` link returning to `/`).
- **Primary Admin Navigation (`NAV-ADM-PRI-01`):** Persistent sidebar on Desktop/Laptop (`≥ 1024px`) and top bar + slide-out drawer on Tablet/Mobile (`< 1024px`). Home of the admin workspace is `/admin/dashboard`.
- **Secondary / Dashboard Quick Navigation (`NAV-ADM-SEC-01`):** Quick Management Links inside `/admin/dashboard` (summary cards and quick-action buttons jumping directly to each management section).
- **Admin Utility Navigation (`NAV-ADM-UTL-01`):** Language Switcher (`EN | বাংলা`), Theme Toggle, `"View Public Site"` (opens `/` in a new tab), and **`Logout`** button.
- **Admin Footer:** **Not needed.** Utility controls and Logout remain persistently accessible in the sidebar footer / top utility strip.

### 4.2 Admin Route & Menu Map (Depth 2)
All routes below are protected; unauthenticated or unauthorized visitors are blocked before content loads.

| ID | Menu Label (EN) | Route | Role / Notes |
|---|---|---|---|
| `NAV-ADM-01` | **Dashboard** | `/admin/dashboard` | Admin home; profile summary, real DB counts, recently updated items, quick links. |
| `NAV-ADM-02` | **Profile** | `/admin/profile` | Name, titles, EN/BN bios, goals, location, photo, CV upload, contact details. |
| `NAV-ADM-03` | **Education** | `/admin/education` | Create, edit, delete, reorder education records. |
| `NAV-ADM-04` | **Experience** | `/admin/experience` | Create, edit, delete, reorder work experience & responsibilities. |
| `NAV-ADM-05` | **Skills** | `/admin/skills` | Manage skills, categories, visibility, ordering. |
| `NAV-ADM-06` | **Projects** | `/admin/projects` | Manage projects, thumbnails, galleries, tech tags, featured & publish status, order. |
| `NAV-ADM-07` | **Training** | `/admin/training` | Manage courses, dates, status, certificate uploads. |
| `NAV-ADM-08` | **Memberships** | `/admin/memberships` | Manage organizational memberships, visibility, optional private ID. |
| `NAV-ADM-09` | **Social Links** | `/admin/social-links` | Manage the 9 platforms, URLs, display toggles, ordering. |
| `NAV-ADM-10` | **Messages** *(Proposed route)* | `/admin/messages` | Contact Message list & reader (Read, Unread, Archive, Delete). Shows real unread count badge when `> 0`. |
| `NAV-ADM-11` | **Website Settings** | `/admin/settings` | Site name, logo, default theme, default language, SEO title/desc, favicon, OG image, public contact info. |

### 4.3 Responsive Behavior (Admin `/admin/*`)
- **Desktop & Laptop (`≥ 1024px`):** Fixed left sidebar containing Brand/Admin label + 11 flat primary items + bottom utility cluster (`EN | বাংলা`, Theme Toggle, View Site, Logout). Active route has `aria-current="page"`.
- **Tablet & Mobile (`< 1024px`):** Top admin bar shows Drawer toggle + current active module title + quick `Logout` or utility access; tapping Drawer toggle opens the 11-item navigation drawer with identical focus-trap, `Escape`, and backdrop-dismissal behavior to `NAV-PUB-MOB-01`. On sub-views (e.g., editing a project or reading a contact message on mobile), provide a clear `"← Back to [Section]"` button.

---

## 5. Signed-Out vs. Signed-In Navigation Behavior (`NAV-AUTH-01` to `NAV-AUTH-04`)

| Aspect | Signed Out (Visitor) | Signed In (Authorized Administrator) |
|---|---|---|
| **Public Page (`/`)** | Full public navigation (Brand + 8 section links + Language/Theme utilities + conditional CV/Social links). **No link to `/admin`.** | Identical public experience when visiting `/` (no floating admin edit bars injected onto `/`), keeping the portfolio clean for screen-sharing or recruiter preview. |
| **Visiting `/admin`** | Displays Email + Password login form (plus optional `"← Back to Portfolio"` link). | Automatically redirects to `/admin/dashboard` if a valid authorized admin session already exists. |
| **Visiting `/admin/dashboard` or `/admin/*`** | **Blocked:** Immediately redirects to `/admin` (optionally preserving intended path in memory/query for post-login redirect) without rendering protected admin navigation or data. | Loads admin navigation (`NAV-ADM-PRI-01`) and requested management view after verifying both valid session and administrator authorization record (`admin_profiles`). |
| **Authenticated Non-Admin Account** | N/A (public registration is disabled). | If an authenticated user lacks administrator authorization, display **Permission Denied** state with a single `Logout` / `Back to Portfolio` escape action and **no** admin menu items. |
| **Logout Action** | Not shown. | Clears session and redirects to `/admin` with a signed-out confirmation notice. |
| **Session Expiry** | N/A | Intercepts stale session on navigation or action, clears state, redirects to `/admin`, and displays a session-expired notice prompting re-login. |

*Security Principle:* **Navigation visibility is never a security control.** Even though `/admin` is not linked from `/` and protected routes redirect signed-out users, all data access and mutations remain strictly enforced by backend authentication and Row Level Security (RLS).

---

## 6. Breadcrumbs & Site Search Assessment

- **Breadcrumbs — Not Needed:**
  - *Public `/`:* Single-page architecture (Depth 1); breadcrumbs have no hierarchy to show.
  - *Admin `/admin/*`:* Depth 2 flat sidebar clearly highlights the active module (`aria-current="page"`). When opening an inline edit view or message reader on mobile, a contextual `"← Back to [Module]"` action handles return navigation without adding a breadcrumb trail. *(Not added; if nested sub-pages are ever introduced in future versions, breadcrumbs can be evaluated then as `Proposed`.)*
- **Site Search — Not Needed:**
  - *Public `/`:* Single scannable page with 8 direct header shortcuts; browser find (`Ctrl/Cmd + F`) and sticky navigation handle lookup without adding search-bar clutter or client-side indexing JavaScript.
  - *Admin `/admin/*`:* Only 11 fixed modules for a single administrator. *(Note: simple status filtering inside Contact Messages e.g., All / Unread / Archived is a list filter, not global site search.)*

---

## 7. Behavioral States, Keyboard Operation & WCAG 2.2 AA Rules

All navigation rules below align with verified W3C WCAG 2.2 criteria (checked `2026-12-14`, `https://www.w3.org/TR/WCAG22/`): **SC 2.4.1 Bypass Blocks**, **SC 2.4.3 Focus Order**, **SC 2.4.7 Focus Visible**, **SC 2.4.11 Focus Not Obscured (Minimum)**, and **SC 2.5.8 Target Size (Minimum)**.

### 7.1 Behavioral Navigation States
- **Default:** Interactive links/controls clearly distinguished from static text and ready for pointer or keyboard input.
- **Hover:** Subtle visual state feedback indicating clickability without shifting layout geometry (no font-weight jumps that push adjacent nav links).
- **Focus (`:focus-visible`):** Unmistakable focus outline around the entire interactive element, never obscured behind sticky headers or floating controls (**SC 2.4.11**; enforce `scroll-margin-top` ≥ sticky header height + `16px`).
- **Active:**
  - Public: Indicates which section currently sits in view (`aria-current="location"`).
  - Admin: Indicates current route (`aria-current="page"`).
- **Disabled:** Used only where a control is temporarily unavailable (e.g., `Move Up` on the first item in a list or submit while saving); removes hover activation and sets `aria-disabled="true"` or native `disabled`. *(Conditional items like `Download CV` or unset Social Links are **omitted**, not shown disabled.)*

### 7.2 Keyboard & Screen Reader Behavior
- **Skip Link (`NAV-A11Y-01`):** First focusable element on both `/` and `/admin/*` (`"Skip to main content"` / `"মূল বিষয়বস্তুতে যান"`), hidden until focused, jumping keyboard focus straight to `<main>`.
- **Logical Tab Order (`NAV-A11Y-02`):** Skip Link → Brand/Home link → 8 Public Nav links (or Mobile Menu trigger when collapsed) → Language Switcher (`EN | বাংলা`) → Theme Toggle → Main content (`Hero` → sections → `Footer`).
- **Language Switcher (`NAV-UTL-01`):** Grouped `<div role="group" aria-label="Language">` with two `<button>` controls (`EN`, `বাংলা`) using `aria-pressed="true/false"`. Activating updates `<html lang>` and announces the switch via a polite `aria-live` status region.
- **Theme Toggle (`NAV-UTL-02`):** `<button type="button" aria-pressed="true/false">` with an explicit accessible name describing the toggle state (`Switch to Light mode` / `হালকা থিমে যান`).
- **Mobile Menu (`NAV-PUB-MOB-01`):** `Enter` / `Space` toggles drawer; `Escape` closes and returns focus to trigger; `Tab` cycles inside open drawer only.
- **Reduced Motion (`NAV-A11Y-03`):** When `prefers-reduced-motion: reduce` is enabled, in-page anchor navigation and Back-to-Top use instant scroll (`behavior: auto` instead of `smooth`), and mobile drawer opens/closes without slide animation.

---

## 8. Bilingual Navigation Behavior (`EN | বাংলা`)

- **Dynamic Label Swapping:** Switching `EN | বাংলা` updates all 8 public header labels, mobile drawer links, hero/footer CTAs, admin sidebar labels, skip link, and `aria-label` strings to their localized equivalents while preserving exact section order and destinations.
- **Accommodating Longer Bangla Labels (`NAV-BILING-01`):**
  - Bangla labels for multi-word items (especially `Training & Membership` → e.g., `প্রশিক্ষণ ও সদস্যপদ`, and `Work Experience` / `অভিজ্ঞতা`) can take **15–30% more horizontal width** than English.
  - Keep Bangla nav labels concise (1–2 short words where natural) and allow flexible horizontal spacing (`gap` scaling) on Desktop.
  - **Responsive Safety Valve:** Never allow the 8-item desktop header to wrap onto two messy lines or clip text. If Bangla header labels exceed available horizontal space on narrow laptops (`1024px–1180px`), automatically switch to the mobile drawer trigger at that breakpoint when `lang="bn"` (or globally below `1160px`).
  - Admin sidebar width (`240px–260px`) allows Bangla labels to wrap cleanly across 2 lines if needed without horizontal truncation.

---

## 9. Reachability Table (Desktop & Mobile)

Every public section and admin route from PRD v1.0 is accounted for below:

| Destination | Route / Anchor | Desktop Path | Mobile Path | Notes / Gaps |
|---|---|---|---|---|
| **Public: Hero / Home** | `/#home` | Sticky header `Home` or Brand link | Menu drawer `Home` or Brand link | Reachable (0 gaps) |
| **Public: About Me** | `/#about` | Header `About Me` or Hero `About Me` button | Menu drawer `About Me` or Hero `About Me` button | Reachable |
| **Public: Education** | `/#education` | Header `Education` | Menu drawer `Education` | Reachable |
| **Public: Work Experience** | `/#experience` | Header `Experience` | Menu drawer `Experience` | Reachable |
| **Public: Skills & Expertise** | `/#skills` | Header `Skills` | Menu drawer `Skills` | Reachable |
| **Public: My Projects** | `/#projects` | Header `Projects` or Hero `View My Projects` | Menu drawer `Projects` or Hero CTA | Reachable |
| **Public: Training & Learning** | `/#training-membership` | Header `Training & Membership` | Menu drawer `Training & Membership` | Reachable (kept visually distinct from Membership) |
| **Public: Membership & Activities** | `/#training-membership` | Header `Training & Membership` | Menu drawer `Training & Membership` | Reachable |
| **Public: Social Links** | `/#home` & `/#contact` | Hero / Contact / *Proposed* Footer | Hero / Contact / *Proposed* Footer | Hidden per-platform until URL saved |
| **Public: Contact & Form** | `/#contact` | Header `Contact` / *Proposed* Footer | Menu drawer `Contact` / *Proposed* Footer | Reachable |
| **Admin: Login** | `/admin` | Direct URL / bookmark (no public link, *Proposed*) | Direct URL / bookmark | Reachable by owner |
| **Admin: Dashboard** | `/admin/dashboard` | Post-login landing; Sidebar `Dashboard` | Post-login landing; Admin drawer `Dashboard` | Reachable |
| **Admin: Profile** | `/admin/profile` | Sidebar `Profile` or Dashboard Quick Link | Admin drawer `Profile` or Quick Link | Reachable |
| **Admin: Education** | `/admin/education` | Sidebar `Education` or Quick Link | Admin drawer `Education` or Quick Link | Reachable |
| **Admin: Experience** | `/admin/experience` | Sidebar `Experience` or Quick Link | Admin drawer `Experience` or Quick Link | Reachable |
| **Admin: Skills** | `/admin/skills` | Sidebar `Skills` or Quick Link | Admin drawer `Skills` or Quick Link | Reachable |
| **Admin: Projects** | `/admin/projects` | Sidebar `Projects` or Quick Link | Admin drawer `Projects` or Quick Link | Reachable |
| **Admin: Training** | `/admin/training` | Sidebar `Training` or Quick Link | Admin drawer `Training` or Quick Link | Reachable |
| **Admin: Memberships** | `/admin/memberships` | Sidebar `Memberships` or Quick Link | Admin drawer `Memberships` or Quick Link | Reachable |
| **Admin: Social Links** | `/admin/social-links` | Sidebar `Social Links` or Quick Link | Admin drawer `Social Links` or Quick Link | Reachable |
| **Admin: Contact Messages** *(Proposed)* | `/admin/messages` | Sidebar `Messages` or Dashboard Message Card | Admin drawer `Messages` or Dashboard Card | Reachable (`Proposed` route slug) |
| **Admin: Website Settings** | `/admin/settings` | Sidebar `Settings` or Quick Link | Admin drawer `Settings` or Quick Link | Reachable |

**Reachability Audit Result:** **0 unreachable public sections or admin pages.**

---

## 10. Open Questions & Items Pending Approval

1. **Direct `/admin` Access vs. Footer Link (*Proposed*):** Confirm whether `/admin` should remain unlinked from `/` (recommended) or have a discreet footer link.
2. **Contact Messages Route Slug (*Proposed*):** Confirm `/admin/messages` as the dedicated route and whether to show the unread count badge in the admin sidebar.
3. **Public Footer & Back-to-Top (*Proposed*):** Confirm adding the compact Public Footer (`NAV-PUB-FTR-01`) and Back-to-Top button (`NAV-PUB-TOP-01`).
4. **Empty Section Header Link Behavior:** Confirm whether a completely empty/hidden optional section (e.g., if Training is hidden) should omit its header link (`NAV-PUB-EMP-01`) or keep the section visible with an empty-state notice.
