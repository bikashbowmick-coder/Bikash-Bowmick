# Feature Identification and Prioritization — Bikash Bowmick Personal Portfolio Website

**Status:** Draft (`Proposed` for owner approval; features aligned with PRD v1.0)  
**Last Updated:** 14 December 2026  
**Target Stack:** Proposed HTML5, CSS3, vanilla JavaScript; Supabase (PostgreSQL, Auth, Storage, RLS) in a new dedicated project (`bikash-personal-portfolio`); Vercel hosting  
**Authoritative Baseline:** PRD v1.0 (supplied in project context; `docs/02-product/prd.md` and `docs/PRD.md` do not exist)  

> **Existing Workspace Inspection:**  
> - Existing docs: `docs/DESIGN/COLOR_SYSTEM.md`, `docs/DESIGN/TYPOGRAPHY.md`, `docs/DESIGN/DESIGN_SYSTEM.md`, `docs/UX/NAVIGATION.md`, `docs/UX/PAGE_INVENTORY.md`, and `docs/USER_ROLES.md` (all `Draft` / `Proposed`).  
> - Missing docs: No standalone PRD file or prior `docs/FEATURE_LIST.md` existed in the workspace. Full PRD v1.0 text from the initial project specification matches all Section 02 excerpts with zero contradictions.  
> - Stack note: Starter Vite + React + Tailwind files exist at workspace root vs. PRD plain HTML/CSS/JS; untouched during this documentation stage.

---

## 1. Classification & Prioritization Framework

### 1.1 Category Definitions (Consistent Application Rules)
Every feature is assigned **exactly one** category:
- **`Essential`:** Mandatory public portfolio functionality, core sections, bilingual switching, theming, accessibility, and baseline error/empty handling required for a viable launch.
- **`Core`:** High-value public portfolio sections and interactive enhancements explicitly defined in the PRD (e.g., Projects gallery, Training, Membership, Social Links, CV download).
- **`Advanced`:** Conditional/optional rich enhancements already permitted by PRD rules (e.g., skill progress bars displayed *only* if admin supplies values).
- **`Premium`:** *(0 features — not applicable to a free personal portfolio with no paid tiers).*
- **`Admin`:** Content-management dashboard, CRUD modules, storage uploads, inbox management, and website settings used solely by the owner (`ROLE-03`).
- **`Security`:** Authentication (`Email + Password`), database-side `admin_profiles` authorization, RLS policies, secret isolation, storage privacy, input sanitization/XSS prevention, spam/rate limiting, and safe error masking.
- **`Performance`:** Asset optimization, lazy loading, caching, query efficiency, Bangla font subsetting, and Core Web Vitals (`LCP ≤ 2.5 s`, `INP ≤ 200 ms`, `CLS ≤ 0.1`).
- **`Future`:** Post-MVP or optional capabilities explicitly deferred by the PRD (e.g., optional privacy-conscious analytics, custom domain cutover).

### 1.2 Priority & Complexity Definitions
- **Priority:** `P0` = MVP Blocker (must launch day one); `P1` = MVP Complete (completes PRD v1.0 launch quality); `P2` = Release 2 Enhancement (safe post-launch polish); `P3` = Future / Optional.
- **Complexity:** `S` (Small: straightforward static/UI or single CRUD form), `M` (Medium: multi-state UI, bilingual/theme logic, or Supabase table + RLS), `L` (Large: multi-layer security, file upload pipeline, spam/rate-limited backend, or cross-cutting performance/accessibility).

---

## 2. Prioritized Feature Specification

### 2.1 Public Website Features (`F-PUB-*`)

| Feature ID | Feature & Sub-Feature Description | Category | Priority | Dependencies | Complexity & One-Line Reason | PRD Trace |
|---|---|---|---|---|---|---|
| `F-PUB-001` | **Sticky Header & 8-Item Single-Page Navigation:** Brand name `"Bikash Bowmick"`, exact 8 section links (`Home`–`Contact`), active section scroll highlight. | `Essential` | `P0` | `None` | `S` — Plain anchor scroll + IntersectionObserver active state. | `PRD §8.1` |
| `F-PUB-002` | **Accessible Mobile Collapsible Navigation:** Responsive drawer/menu toggle for mobile/tablet with keyboard & screen-reader support. | `Essential` | `P0` | `F-PUB-001` | `S` — Focus trap, `Escape` close, and touch-friendly toggle state. | `PRD §6.4, §8.1, §15` |
| `F-PUB-003` | **Hero Section & Primary CTAs:** Profile photo (with graceful fallback), name, title, intro, Chittagong location, `About Me` and `View My Projects` buttons. | `Essential` | `P0` | `F-ADM-005`, `F-XCT-001` | `S` — Single dynamic profile query with localized display. | `PRD §8.2` |
| `F-PUB-004` | **Conditional CV Download:** Renders `Download CV` button in Hero and serves PDF **only** after admin uploads a CV file. | `Core` | `P1` | `F-ADM-005`, `F-XCT-003` | `S` — Conditional render check on `cv_file_url` presence. | `PRD §8.2` |
| `F-PUB-005` | **About Me Section:** Displays editable intro, educational background, current profession, primary/secondary career objectives, and interests. | `Essential` | `P0` | `F-ADM-005`, `F-XCT-001` | `S` — Localized prose binding with English fallback. | `PRD §8.3` |
| `F-PUB-006` | **Education Timeline / Cards:** Displays SSC (`2023`, Completed) and Diploma in Textile Engineering (`5th Sem`, expected `2029`, Currently Studying) plus future records. | `Essential` | `P0` | `F-ADM-006`, `F-XCT-001` | `S` — Ordered list of visible education records with status badges. | `PRD §8.4` |
| `F-PUB-007` | **Work Experience Timeline / Cards:** Displays HKD Outdoor Innovation Ltd (`IE Motivator`, Floor B4, K2, `18 June 2026`, current), 7 editable responsibilities, and future roles. | `Essential` | `P0` | `F-ADM-007`, `F-XCT-001` | `M` — Nested editable responsibilities array and employment status formatting. | `PRD §8.5` |
| `F-PUB-008` | **Categorized Skills Display:** Displays *Industrial Engineering Skills* (8 initial) and *Technical Skills* (5 initial) without invented proficiency percentages. | `Essential` | `P0` | `F-ADM-008`, `F-XCT-001` | `S` — Grouped ordered chip/list rendering filtered by `is_visible`. | `PRD §8.6` |
| `F-PUB-009` | **Optional Skill Progress Indicators:** Displays numeric/bar indicators **only** when the administrator explicitly supplies values for a skill. | `Advanced` | `P2` | `F-PUB-008`, `F-ADM-008` | `S` — Conditional bar rendering gated on non-null admin value. | `PRD §8.6` |
| `F-PUB-010` | **Interactive Project Cards:** Displays `IE-Stopwatch App`, `Time Task BD Website`, `Prokhik App`, and future projects (name, category, description, thumbnail, tech stack, status, featured flag, Demo/GitHub buttons; omits absent URLs/images). | `Core` | `P0` | `F-ADM-009`, `F-XCT-001` | `M` — Dynamic card grid with resilient fallbacks for missing media/URLs. | `PRD §8.7` |
| `F-PUB-011` | **Optional Project Gallery Viewer:** Lightbox/modal gallery when a project includes extra gallery images. | `Core` | `P2` | `F-PUB-010`, `F-ADM-009` | `M` — Accessible modal image switcher with keyboard navigation. | `PRD §8.7` |
| `F-PUB-012` | **Training & Learning Card:** Displays Digital Marketing via DigiLearner (`https://digilearner.net/`) with `unconfirmed` certificate status never shown as awarded. | `Core` | `P1` | `F-ADM-010`, `F-XCT-001` | `S` — Distinct `unconfirmed` vs `completed` status presentation. | `PRD §8.8` |
| `F-PUB-013` | **Membership & Activities Card:** Displays Bangladesh Ansar & VDP (`Town Defence Party (TDP)`, Registered Member, `https://avmis.ansarvdp.gov.bd/`) separately from Training; Member ID private by default. | `Core` | `P1` | `F-ADM-011`, `F-XCT-001` | `S` — Strict exclusion of private fields from public view. | `PRD §8.9` |
| `F-PUB-014` | **Conditional Social Media Links:** Supports 9 platforms (Facebook, LinkedIn, Instagram, GitHub, YouTube, WhatsApp, TikTok, X, Threads); hides unset URLs, shows zero broken links. | `Core` | `P1` | `F-ADM-012`, `F-SEC-006` | `S` — Filtered external links with `rel="noopener noreferrer"`. | `PRD §8.10` |
| `F-PUB-015` | **Direct Contact Information & Actions:** Displays email (`mailto:`), mobile (`tel:+8801862978128`), direct WhatsApp link, and Chittagong location. | `Essential` | `P0` | `F-ADM-005` | `S` — Formatted URI links synchronized with admin settings/profile. | `PRD §8.11` |
| `F-PUB-016` | **Public Contact Form:** Name, email, subject, message with client + server validation, loading/success/error feedback, spam protection, and secure write-only delivery. | `Essential` | `P0` | `F-SEC-005`, `F-XCT-005` | `M` — End-to-end client validation + secure server/Edge processing. | `PRD §8.11` |

### 2.2 Admin Dashboard Features (`F-ADM-*`)

| Feature ID | Feature & Sub-Feature Description | Category | Priority | Dependencies | Complexity & One-Line Reason | PRD Trace |
|---|---|---|---|---|---|---|
| `F-ADM-001` | **Admin Email + Password Login (`/admin`):** Authenticates the single owner via Supabase Auth (Email + Password only; no Google login, no public registration). | `Security` | `P0` | `F-SEC-001` | `M` — Login UI, password visibility toggle, generic auth error handling. | `PRD §5.2, §9.2` |
| `F-ADM-002` | **Admin Session, Protected Routes & Logout:** Enforces auth + `admin_profiles` check on `/admin/*`, persists session, handles expiry, and signs out cleanly. | `Security` | `P0` | `F-ADM-001`, `F-SEC-001` | `M` — Client route guard backed by strict RLS session verification. | `PRD §9.2, §12.1` |
| `F-ADM-003` | **Conditional Password Reset:** Allows admin password recovery when email/SMTP reset is configured. | `Future` | `P2` | `F-ADM-001` | `S` — Recovery request + update-password form via Supabase Auth. | `PRD §9.2` |
| `F-ADM-004` | **Admin Dashboard Overview (`/admin/dashboard`):** Profile summary, real DB counts (projects, skills, education, experience, messages), recently updated content, quick links. | `Admin` | `P0` | `F-ADM-002` | `M` — Aggregate count queries + recent timestamps without hardcoded numbers. | `PRD §9.3` |
| `F-ADM-005` | **Profile Management (`/admin/profile`):** Edit full name, bilingual titles/bios/goals, location, contact email/phone, upload/replace profile photo and CV. | `Admin` | `P0` | `F-ADM-002`, `F-XCT-003` | `M` — Bilingual form pairs + two storage bucket uploaders. | `PRD §9.4` |
| `F-ADM-006` | **Education Management (`/admin/education`):** Create, edit, delete, reorder, change status/years/institution for education records. | `Admin` | `P0` | `F-ADM-002`, `F-SEC-002` | `M` — CRUD table, bilingual form, ordering controls, delete confirmation. | `PRD §9.5` |
| `F-ADM-007` | **Experience Management (`/admin/experience`):** Create, edit, delete, reorder employment records, current/previous status, and dynamic responsibilities list. | `Admin` | `P0` | `F-ADM-002`, `F-SEC-002` | `M` — CRUD + dynamic list-item editor for responsibilities. | `PRD §9.6` |
| `F-ADM-008` | **Skills Management (`/admin/skills`):** Create, edit, delete, categorize, reorder, and publish/hide skills (plus optional admin-only value field if enabled). | `Admin` | `P0` | `F-ADM-002`, `F-SEC-002` | `S` — Categorized CRUD list with visibility toggle and sort order. | `PRD §9.7` |
| `F-ADM-009` | **Projects Management (`/admin/projects`):** Create, edit, delete, reorder, feature, publish/hide projects; upload thumbnail & optional gallery; manage technologies & URLs. | `Admin` | `P0` | `F-ADM-002`, `F-XCT-003` | `L` — Multi-field bilingual form + multi-image gallery upload & ordering. | `PRD §9.8` |
| `F-ADM-010` | **Training Management (`/admin/training`):** Create, edit, delete courses, completion/certificate status, visibility, and private certificate file upload. | `Admin` | `P1` | `F-ADM-002`, `F-XCT-003`, `F-SEC-004` | `M` — CRUD + private `certificates` bucket upload & explicit status toggle. | `PRD §9.9` |
| `F-ADM-011` | **Membership Management (`/admin/memberships`):** Create, edit, delete, toggle visibility, and manage private Member ID / optional certificate separately from Training. | `Admin` | `P1` | `F-ADM-002`, `F-SEC-002` | `S` — Separate CRUD module enforcing private-by-default Member ID. | `PRD §9.9` |
| `F-ADM-012` | **Social Media Management (`/admin/social-links`):** Add, edit, delete, enable/disable, and reorder the 9 supported platform URLs. | `Admin` | `P1` | `F-ADM-002`, `F-SEC-002` | `S` — URL-validated CRUD list with enable toggle & sort order. | `PRD §9.10` |
| `F-ADM-013` | **Contact Message Management:** View incoming messages, inspect sender details, mark Read/Unread, Archive, and Delete with confirmation. | `Admin` | `P0` | `F-ADM-002`, `F-PUB-016`, `F-SEC-002` | `M` — Protected inbox table, reader view, state transitions, confirm delete. | `PRD §9.11` |
| `F-ADM-014` | **Website Settings Management (`/admin/settings`):** Configure site name, logo upload, default theme/language, SEO title/description, favicon, OG image, public contact info. | `Admin` | `P1` | `F-ADM-002`, `F-XCT-003` | `M` — Key-value settings form + `website-assets` uploads. | `PRD §9.12` |
| `F-ADM-015` | **Bilingual Admin Interface:** Translates admin navigation, labels, status badges, and validation messages between English and Bangla. | `Admin` | `P1` | `F-XCT-001`, `F-ADM-004` | `M` — Localization dictionary applied across admin routes. | `PRD §7.4` |

### 2.3 Security Features (`F-SEC-*`)

| Feature ID | Feature & Sub-Feature Description | Category | Priority | Dependencies | Complexity & One-Line Reason | PRD Trace |
|---|---|---|---|---|---|---|
| `F-SEC-001` | **Dedicated Supabase Project & DB-Side Admin Authorization:** Isolated project (`bikash-personal-portfolio`), `admin_profiles` lookup (`user_id`, `role`), never `user_metadata`; controlled single-admin setup. | `Security` | `P0` | `None` | `M` — Schema constraint + controlled admin seeding + auth guard. | `PRD §4.4, §10.1, §10.2, §12.2` |
| `F-SEC-002` | **Row Level Security (RLS) on All Exposed Tables:** Public reads restricted to published/visible non-private rows; mutations restricted to verified `admin_profiles`; `contact_messages` unreadable publicly. | `Security` | `P0` | `F-SEC-001` | `L` — 11 tables requiring strict, tested positive & negative RLS policies. | `PRD §12.3` |
| `F-SEC-003` | **Browser Key & Secret Isolation:** Only publishable/anon key in client JS; service-role keys kept strictly in server/Vercel environment variables; `.gitignore` protection. | `Security` | `P0` | `F-SEC-001` | `S` — Environment separation + static build audit. | `PRD §12.4` |
| `F-SEC-004` | **Storage Bucket Privacy Policies:** Public read for published `profile-images`, `project-images`, `website-assets`, active `cv-files`; private access for `certificates` & restricted files. | `Security` | `P0` | `F-SEC-001` | `M` — Per-bucket RLS storage policies + signed URL retrieval for private certs. | `PRD §11, §12.3` |
| `F-SEC-005` | **Contact Form Spam Protection, Rate Limiting & Server Validation:** Server-side input validation, anti-spam check, and rate limiting preventing abuse. | `Security` | `P0` | `F-SEC-003` | `M` — Server/Edge endpoint validation + rate-limit enforcement. | `PRD §8.11, §12.5` |
| `F-SEC-006` | **XSS Prevention & External Link Security:** Sanitize/escape rendered user/admin text safely via DOM text APIs; apply `rel="noopener noreferrer"` on external links. | `Security` | `P0` | `None` | `S` — Safe DOM text rendering (`textContent`) and URL protocol validation (`https:`/`http:`/`mailto:`/`tel:`). | `PRD §8.10, §12.5` |
| `F-SEC-007` | **Safe Error Masking:** Suppress raw Supabase/PostgreSQL errors, table names, and stack traces from all visitor and UI responses. | `Security` | `P0` | `F-XCT-005` | `S` — Centralized error mapper returning safe localized messages. | `PRD §16` |

### 2.4 Cross-Cutting Capabilities (`F-XCT-*`)

| Feature ID | Feature & Sub-Feature Description | Category | Priority | Dependencies | Complexity & One-Line Reason | PRD Trace |
|---|---|---|---|---|---|---|
| `F-XCT-001` | **Bilingual Language Engine (`EN \| বাংলা`):** English default on first visit, header switcher, `localStorage` persistence, Bangla script rendering, English fallback for missing translations, translated validation. | `Essential` | `P0` | `None` | `M` — Static UI i18n dictionary + dynamic EN/BN field fallback resolver. | `PRD §7.1–7.4` |
| `F-XCT-002` | **Theme Persistence System (Dark / Light):** Dark primary default from settings, Light secondary option, persistent preference without load flash. | `Essential` | `P0` | `None` | `S` — CSS custom-property theme swap + pre-paint `localStorage` read. | `PRD §6.3` |
| `F-XCT-003` | **File Upload Pipeline:** Client + server MIME/type and max size validation, safe filenames, upload progress indicator, replace/delete, and upload error recovery across 5 buckets. | `Admin` | `P0` | `F-SEC-004` | `L` — Shared upload controller with progress, MIME/size checks, and cleanup on replace. | `PRD §11` |
| `F-XCT-004` | **Clean URL Routing & Fallback Handling:** Serves `/`, `/admin`, `/admin/dashboard`, `/admin/*`, and friendly 404 Not Found state on Vercel. | `Essential` | `P0` | `None` | `S` — Clean route resolution + unmatched route 404 view. | `PRD §5.1, §5.2, §13, §16` |
| `F-XCT-005` | **Required UI State System:** Loading/skeletons for DB sections, success toasts, empty data states, validation/network/auth/permission/upload/not-found errors. | `Essential` | `P0` | `F-XCT-001` | `M` — Consistent state templates across public sections and admin modules. | `PRD §14, §16` |
| `F-XCT-006` | **On-Page SEO & Social Sharing Metadata:** Dynamic/configured SEO title, meta description, canonical URL, Open Graph tags, favicon, social image, semantic HTML, descriptive alt text. | `Essential` | `P1` | `F-ADM-014` | `S` — Semantic landmarks + dynamic head metadata sync. | `PRD §13` |
| `F-XCT-007` | **Search Engine System Files:** `/sitemap.xml` and `/robots.txt` indexing `/` while disallowing `/admin/*`. | `Essential` | `P1` | `F-XCT-006` | `S` — Static/generated XML and plain-text crawler directives. | `PRD §13` |
| `F-XCT-008` | **Performance & Core Web Vitals Optimization:** `LCP ≤ 2.5 s`, `INP ≤ 200 ms`, `CLS ≤ 0.1` goals; WebP/modern images, lazy-loaded non-critical media, minimal JS, caching, Bangla font subsetting. | `Performance` | `P1` | `F-XCT-001` | `M` — Zero-framework lean bundle, subsetted WOFF2 fonts, image dimensions/lazy loading. | `PRD §6.5, §14` |
| `F-XCT-009` | **WCAG 2.2 AA Accessibility & Reduced Motion:** Keyboard navigation, visible focus states, ≥4.5:1/3:1 contrast, semantic labels, reduced-motion compliance, readable EN & BN. | `Essential` | `P0` | `F-XCT-001`, `F-XCT-002` | `M` — Focus management, ARIA controls, contrast tokens, reduced-motion media queries. | `PRD §15` |
| `F-XCT-010` | **Optional Privacy-Conscious Basic Analytics:** Track visits, page/project views, CV downloads, and form submissions without unnecessary personal data collection. | `Future` | `P3` | `F-PUB-001` | `M` — Lightweight privacy-safe event counters / external integration. | `PRD §17` |
| `F-XCT-011` | **Custom Domain Cutover & Verification:** Connect owner-purchased custom domain on Vercel with HTTPS and canonical URL update. | `Future` | `P3` | `F-XCT-006` | `S` — DNS/Vercel domain binding + canonical/OG URL update. | `PRD §20.3` |

### 2.5 Proposed Additions (Not Explicitly in PRD — Excluded from MVP Pending Approval)

| Feature ID | Proposed Feature | Category | Priority | Dependencies | Complexity | Status |
|---|---|---|---|---|---|---|
| `F-PROP-001` | **Inline Contact Privacy Notice:** Single-sentence data-use note beneath the Contact Form explaining inquiry use without creating a separate Legal page. | `Essential` | `P2` | `F-PUB-016` | `S` — Static localized micro-copy below form. | **Proposed addition** |
| `F-PROP-002` | **Dedicated `/admin/messages` Slug & Unread Count Badge:** Explicit URL slug and unread badge in admin sidebar for Contact Message Management (`PRD §9.11`). | `Admin` | `P1` | `F-ADM-013` | `S` — Route registration + count badge query. | **Proposed addition** *(Route slug implied)* |
| `F-PROP-003` | **Public Footer & Back-to-Top Control:** Compact bottom anchor summary, copyright, and quick scroll-to-top button. | `Core` | `P2` | `F-PUB-001` | `S` — Static landmark footer + scroll threshold button. | **Proposed addition** |

---

## 3. MVP Boundary & Release Roadmap (*Proposed*)

### Release 1 — MVP (Production Launch)
Includes all **`P0`** and core launch **`P1`** features (`F-PUB-001`–`008`, `F-PUB-010`, `F-PUB-012`–`016`; `F-ADM-001`, `002`, `004`–`015`; all `F-SEC-001`–`007`; `F-XCT-001`–`009`):
- Complete single-page bilingual portfolio (`/`) with all 11 PRD sections, resilient empty/missing-asset handling, dark/light theme, and secure contact form.
- Complete protected Admin Dashboard (`/admin`, `/admin/dashboard`, and all management modules including contact message management and 5 storage buckets) so the owner manages 100% of content without touching code.
- Full Supabase RLS, security hardening, WCAG 2.2 AA accessibility, performance baseline, and SEO files deployed on Vercel URL (`HTTPS`).

### Release 2 — Post-Launch Polish
- `F-PUB-009` (Optional skill progress indicators, only if admin enters values)
- `F-PUB-011` (Optional multi-image project gallery lightbox)
- `F-ADM-003` (Admin password reset email flow, if not configured at launch)
- Any owner-approved `F-PROP-001`–`003` items (`F-PROP-002` `/admin/messages` recommended for Release 1 approval)

### Future (Release 3+)
- `F-XCT-010` (Optional privacy-conscious basic analytics)
- `F-XCT-011` (Custom domain setup once purchased)

### Explicitly Out of Scope (Per PRD §23)
Public user registration, visitor accounts, Google Authentication, blog/articles, online payments, subscription systems, e-commerce, public comments, chat system, advanced analytics dashboards, multiple administrator roles, and multi-user content approval.

---

## 4. Legal, Privacy & Payment Implications

- **Payment Implications:** **None.** There are no payments, subscriptions, invoices, or e-commerce features anywhere in scope (`PRD §23`).
- **Contact Form Personal Data & Anti-Spam (`F-PUB-016`, `F-SEC-005`, `F-ADM-013`):** Collects visitor Name, Email, Subject, and Message. Must enforce strict RLS (zero public `SELECT`), server-side validation/rate-limiting, and minimal retention/delete capability (`F-PROP-001` inline privacy notice recommended).
- **Private Membership Data (`F-PUB-013`, `F-ADM-011`):** Bangladesh Ansar & VDP optional **Member ID** is personally identifiable and private by default; must be excluded from public queries and API responses.
- **Certificate & CV File Access (`F-PUB-004`, `F-ADM-010`, `F-SEC-004`):** Uploaded `cv-files` become publicly downloadable only when the owner intentionally uploads a CV; `certificates` must remain in a private bucket by default (signed URLs for admin) so unpublished/personal documents cannot leak via guessable public URLs.
- **Unconfirmed Credential Representation (`F-PUB-012`):** Displaying the DigiLearner Digital Marketing certificate as confirmed/awarded before verification would misrepresent qualifications; UI and data rules must enforce `unconfirmed` state until verified.
- **Bilingual EN/BN Data Handling (`F-XCT-001`, `F-ADM-015`):** Language preference is stored strictly in browser `localStorage` (not tracked per user server-side); missing Bangla fields fall back cleanly to English without exposing raw placeholder keys.
- **Social Platform Trademarks & External Links (`F-PUB-014`, `F-SEC-006`):** External social links open safely (`rel="noopener noreferrer"`), and any third-party brand icon (notably LinkedIn) must respect platform brand guidelines.
- **Optional Future Analytics (`F-XCT-010`):** If enabled later, must avoid invasive personal tracking or third-party cookie banners unless legally required by the chosen tool.

---

## 5. Assumptions & Open Questions

### Assumptions (*Labeled*)
1. **Proposed Stack:** HTML5, CSS3, vanilla JS, Supabase (dedicated project), and Vercel free/hobby tiers are treated as `Proposed` until formally signed off.
2. **Initial Seed Content:** Initial public records provided in PRD §8.2–8.9 (`Bikash Bowmick` profile, SSC 2023, Diploma 5th Sem, HKD Outdoor Innovation Ltd, 13 initial skills, 3 initial projects, DigiLearner course, Ansar TDP membership) are pre-populated as editable admin records.
3. **Contact Message Route:** Assumes `F-ADM-013` (Contact Message Management) will use `/admin/messages` (`F-PROP-002`) unless owner prefers embedding it inside `/admin/dashboard`.

### Open Questions & PRD Open Items (Do Not Invent)
1. **Open PRD Content Pending Owner Supply (`PRD §24`):** Custom domain, all 9 social media URLs, descriptions/images/Demo & GitHub URLs for `Time Task BD Website` and `Prokhik App` (plus media/URLs for `IE-Stopwatch App`), Digital Marketing certificate status, CV PDF file, Ansar TDP membership date, Bangla biography, website logo, and admin login email.
2. **Release 1 Approval of Proposed Additions:** Approve or reject `F-PROP-001` (inline contact privacy note), `F-PROP-002` (`/admin/messages` route + unread badge), and `F-PROP-003` (public footer + back-to-top)?
3. **Password Reset at Launch (`F-ADM-003`):** Will Supabase Auth email password reset be configured for Release 1 MVP or deferred to Release 2?
4. **Confirmed Certificate Visibility:** When `F-ADM-010` certificate status becomes confirmed, should the uploaded certificate file remain private to Admin only or optionally be downloadable by visitors?
