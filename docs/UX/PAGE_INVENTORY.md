# Page Inventory — Bikash Bowmick Personal Portfolio Website

**Status:** Draft (All items not explicitly named in PRD v1.0 are marked `Proposed` or `Implied by feature`)  
**Last Updated:** 14 December 2026  
**Target Stack:** Proposed plain HTML5, CSS3, vanilla JavaScript; Supabase (PostgreSQL, Auth, Storage, RLS); Vercel hosting  
**Roles Used:** `visitor`, `administrator` (derived from PRD v1.0; `docs/USER_ROLES.md` does not exist)  
**Default Route Implementation Status:** All entries start at `NOT STARTED`  

> **Existing Workspace Inspection & Sources:**  
> - Existing docs in workspace: `docs/DESIGN/COLOR_SYSTEM.md`, `docs/DESIGN/TYPOGRAPHY.md`, `docs/DESIGN/DESIGN_SYSTEM.md`, and `docs/UX/NAVIGATION.md` (all `Draft` / `Proposed`).  
> - Missing docs: `docs/FEATURE_LIST.md`, `docs/USER_ROLES.md`, `docs/NON_FUNCTIONAL_REQUIREMENTS.md`, `docs/DECISIONS.md`, and `docs/UX/PAGE_INVENTORY.md` do not exist. Therefore, features and roles are derived directly from **PRD v1.0** (available in project context).  
> - Note on stack conflict: The workspace root holds a starter Vite + React + Tailwind template, whereas PRD v1.0 specifies plain HTML5, CSS3, and vanilla JavaScript. No code files were modified.  
> - **Downstream Dependents:** `docs/UX/SITEMAP.md`, `docs/UX/USER_FLOWS.md`, `docs/UX/CONTENT_STRUCTURE.md`, `docs/UX/WIREFRAMES.md`, and cross-checks in `docs/UX/NAVIGATION.md`.

---

## 1. Inventory Categories & Scope Rules

- **Public:** One single page at `/` (`PG-PUB-001`). Its eleven sections live on `/` and are **not** separate pages.
- **Authentication:** Admin login, conditional password reset, and logout handling (`/admin` and auth actions). Email + Password only; no Google login, no public registration.
- **User Dashboard:** **Not applicable in the initial release (no visitor accounts).**
- **Admin:** Protected dashboard (`/admin/dashboard`) and content/settings management routes (`/admin/*`).
- **System:** Machine-readable SEO files (`sitemap.xml`, `robots.txt`) and server-backed functional endpoints (contact submission, CV/asset delivery).
- **Error:** 404 Not Found and Unauthorized / Permission Denied handling.
- **Legal:** **None in PRD v1.0** (no Privacy Policy or Terms pages are defined in the initial release; see Section 6 for missing/implied review).

---

## 2. Master Page, Screen & Endpoint Inventory

*Every route not explicitly named in PRD v1.0 is marked `Proposed` or `Implied by feature`. All implementation statuses start at `NOT STARTED`.*

| ID | Category | Page / Screen / Endpoint | Purpose | Route / Location | Access Rule | Required Components | Data / Feature Dependencies | Key States Needed | Status |
|---|---|---|---|---|---|---|---|---|---|
| `PG-PUB-001` | Public | **Public Portfolio Page** | Presents Bikash Bowmick's bilingual single-page portfolio across 11 ordered sections. | `/` (PRD) | `visitor` & `administrator` (public read) | Sticky Header, Mobile Drawer, Language Switcher, Theme Toggle, Hero, Cards, Timelines, Skill Chips, Optional Gallery Modal, Contact Form, Toasts, Skeletons | `profiles`, `education`, `experience`, `skills`, `projects`, `training`, `memberships`, `social_links`, `site_settings` (`F-01`–`F-12`, `F-22`, `F-24`) | Loading/skeleton, populated, empty/absent optional fields, validation error, network error, success | **NOT STARTED** |
| `PG-AUTH-001` | Authentication | **Admin Login** | Authenticates the single authorized administrator via Email + Password. | `/admin` (PRD) | Unauthenticated `visitor` (already-authenticated `administrator` redirects to `/admin/dashboard`) | Login Form (Email, Password + visibility toggle), Submit Button, Inline Auth Error Banner, Conditional Forgot Password Link | Supabase Auth (`F-13`) | Default, loading, validation error, authentication error, session-expired notice, redirect | **NOT STARTED** |
| `PG-AUTH-002` | Authentication | **Password Reset Request & Update** | Allows administrator password recovery when configured. *(Implied by feature: PRD §9.2)* | `/admin/reset-password` *(Proposed)* | Unauthenticated requesting reset / recovery-token bearer | Email Input / New Password + Confirm Inputs, Submit Button, Feedback Banner | Supabase Auth password recovery (`F-13`) | Default, loading, invalid/expired token error, email-sent confirmation, success | **NOT STARTED** |
| `PG-AUTH-003` | Authentication | **Admin Logout Action** | Terminates authenticated admin session and returns user to `/admin`. *(Implied by feature: PRD §9.2)* | Action triggered from `/admin/*` → redirects to `/admin` | `administrator` | Logout Button in admin nav, Confirmation/Status Toast | Supabase Auth signOut (`F-13`) | Loading, success redirect, network error fallback | **NOT STARTED** |
| `PG-USR-001` | User Dashboard | *Not Applicable* | Visitor accounts and user dashboards are out of scope in PRD v1.0. | N/A | N/A | None | Out of scope (`PRD §23`) | N/A | **NOT STARTED** *(N/A)* |
| `PG-ADM-001` | Admin | **Admin Dashboard Overview** | Shows profile summary, real DB entity counts, recently updated items, and quick management links. | `/admin/dashboard` (PRD) | `administrator` only | Admin Sidebar/Drawer, Stat/Count Cards, Recent Activity List, Quick Links, Skeletons | Read aggregates across all portfolio tables & `contact_messages` (`F-14`) | Loading, populated, empty DB counts (`0`), network error, unauthorized redirect | **NOT STARTED** |
| `PG-ADM-002` | Admin | **Profile Management** | Edits full name, bilingual titles/bios/goals, location, email/phone, profile photo upload, and CV PDF upload. | `/admin/profile` (PRD) | `administrator` only | Bilingual Form Fields, Image Upload Control, CV File Upload Control, Save Button, Toasts | `profiles`, Storage `profile-images` & `cv-files` (`F-15`, `F-21`) | Loading, populated, upload progress, upload error, validation error, success | **NOT STARTED** |
| `PG-ADM-003` | Admin | **Education Management** | Creates, edits, deletes, reorders, and toggles visibility of education records (inline/modal form implied by CRUD). | `/admin/education` (PRD) | `administrator` only | Data Table/List, Reorder Controls, Visibility Toggle, Create/Edit Form (Modal/Drawer), Delete Confirmation Modal | `education` (`F-16`) | Loading, populated, empty list, validation error, delete confirm, success | **NOT STARTED** |
| `PG-ADM-004` | Admin | **Experience Management** | Creates, edits, deletes, reorders work experience and editable responsibilities lists. | `/admin/experience` (PRD) | `administrator` only | Data Table/List, Dynamic Responsibilities List Editor, Reorder Controls, Create/Edit Form, Delete Modal | `experience` (`F-17`) | Loading, populated, empty list, validation error, delete confirm, success | **NOT STARTED** |
| `PG-ADM-005` | Admin | **Skills Management** | Creates, edits, deletes, categorizes (IE vs Technical), reorders, and publishes/hides skills. | `/admin/skills` (PRD) | `administrator` only | Categorized Table/List, Category Selector, Reorder Controls, Publish/Hide Toggle, Create/Edit Form, Delete Modal | `skills` (`F-18`) | Loading, populated, empty list, validation error, success | **NOT STARTED** |
| `PG-ADM-006` | Admin | **Projects Management** | Creates, edits, deletes, reorders, features, and publishes/hides projects; uploads thumbnail & optional gallery. | `/admin/projects` (PRD) | `administrator` only | Data Table/List, Create/Edit Form (EN/BN, tech list, URLs, featured/publish toggles), Thumbnail & Multi-Image Gallery Uploaders, Delete Modal | `projects`, Storage `project-images` (`F-19`, `F-21`) | Loading, populated, empty, upload progress/error, validation error, success | **NOT STARTED** |
| `PG-ADM-007` | Admin | **Training Management** | Adds, edits, deletes, shows/hides training courses, sets completion status, and uploads certificates. | `/admin/training` (PRD) | `administrator` only | Data Table/List, Create/Edit Form, Certificate Status Selector (`unconfirmed`/`completed`), Private Certificate Uploader, Delete Modal | `training`, Storage `certificates` (`F-20`, `F-21`) | Loading, populated, empty, upload progress/error, success | **NOT STARTED** |
| `PG-ADM-008` | Admin | **Membership Management** | Adds, edits, deletes, and manages visibility of organizational memberships (keeps private Member ID secure). | `/admin/memberships` (PRD) | `administrator` only | Data Table/List, Create/Edit Form, Visibility Toggle, Certificate Uploader (if applicable), Delete Modal | `memberships` (`F-20`) | Loading, populated, empty, validation error, success | **NOT STARTED** |
| `PG-ADM-009` | Admin | **Social Links Management** | Adds/edits/removes URLs for the 9 social platforms, toggles display, and reorders icons. | `/admin/social-links` (PRD) | `administrator` only | Platform List/Table, URL Input (validated), Display Toggle, Reorder Controls, Save/Delete Actions | `social_links` (`F-20`) | Loading, populated, invalid URL error, empty URLs, success | **NOT STARTED** |
| `PG-ADM-010` | Admin | **Contact Message Management** | Views incoming contact messages, marks read/unread, archives, and deletes messages with confirmation. *(Implied by feature: PRD §9.11)* | `/admin/messages` *(Proposed)* | `administrator` only | Filter Tabs (All/Unread/Archived), Message List Table, Message Reader Drawer/Modal, Read/Unread/Archive/Delete Buttons, Delete Confirm Modal | `contact_messages` (`F-12`, `F-20`) | Loading, populated, empty inbox, unread/read visual states, delete confirm, success | **NOT STARTED** |
| `PG-ADM-011` | Admin | **Website Settings** | Manages site name, logo upload, default theme, default language, SEO title/description, favicon, OG sharing image, public contact info. | `/admin/settings` (PRD) | `administrator` only | Settings Form, Theme/Language Selectors, Logo/Favicon/OG Image Uploaders, Save Button, Toasts | `site_settings`, Storage `website-assets` (`F-21`, `F-22`, `F-24`) | Loading, populated, upload progress/error, validation error, success | **NOT STARTED** |
| `PG-SYS-001` | System | **XML Sitemap** | Provides search engines with the canonical public URL (`/`). | `/sitemap.xml` (PRD §13) | Public crawlers & `visitor` | Static or generated XML document | SEO requirements (`F-24`) | Available (`200 OK`) | **NOT STARTED** |
| `PG-SYS-002` | System | **Robots Directive File** | Instructs crawlers on indexing `/` and disallowing `/admin/*` paths. | `/robots.txt` (PRD §13) | Public crawlers & `visitor` | Plain-text crawler directives referencing sitemap | SEO requirements (`F-24`) | Available (`200 OK`) | **NOT STARTED** |
| `PG-SYS-003` | System | **Contact Form Submission Endpoint** | Server-side validates, spam-checks, rate-limits, and securely stores/delivers contact submissions. *(Implied by feature: PRD §8.11)* | Server/Edge endpoint *(Proposed)* | Public POST (`visitor`); Read/Manage (`administrator` via RLS) | Server handler + RLS insert policy / Edge Function | `contact_messages` (`F-12`) | Processing, 201 success, 400 validation error, 429 rate-limit, 500 safe error | **NOT STARTED** |
| `PG-SYS-004` | System | **CV & Private Asset Delivery** | Serves uploaded public CV download (`cv-files`) or signed private certificate URLs for admin. *(Implied by feature: PRD §8.2, §11)* | Storage asset URL / signed URL *(Implied)* | Public CV read (`visitor` when uploaded); Private certs (`administrator` only) | Storage bucket access policy / signed URL check | Storage `cv-files`, `certificates` (`F-02`, `F-21`) | Available, 404/absent, permission denied | **NOT STARTED** |
| `PG-ERR-001` | Error | **404 Not Found Page** | Displays friendly bilingual message and `"Back to Home"` link for unknown URLs. *(Implied by feature: PRD §16)* | Fallback unmatched routes (`/*`) *(Proposed)* | `visitor` & `administrator` | Error State Card, Language/Theme support, Back-to-Home CTA | Required UI state: Not Found (`F-23`) | Static friendly 404 (no raw stack/DB errors) | **NOT STARTED** |
| `PG-ERR-002` | Error | **Unauthorized / Permission Denied View** | Blocks non-admin or invalid sessions attempting `/admin/*` without revealing admin data. *(Implied by feature: PRD §9.2, §12.2, §16)* | Guard state on `/admin/*` or redirect to `/admin` | Unauthenticated `visitor` or non-admin account | Permission Denied Alert Banner, Redirect / Logout / Back-to-Home Action | Auth & RLS authorization (`F-13`, `F-23`) | Permission denied banner, auth redirect | **NOT STARTED** |
| `PG-LEG-001` | Legal | *None in Initial Release* | PRD v1.0 specifies no Privacy Policy or Terms & Conditions pages. | N/A | N/A | None | Flagged in Section 6 | N/A | **NOT STARTED** *(N/A)* |

*Note on Inline Create/Edit Sub-Views:* Creating and editing records (Education, Experience, Skills, Projects, Training, Memberships, Social Links) and reading individual Contact Messages are **not** listed as separate standalone pages; they operate as modal/drawer/inline sub-views within their parent `/admin/{module}` screen to match PRD routes cleanly and keep admin navigation flat.

---

## 3. Sections of `/` (Single Public Portfolio Page — `PG-PUB-001`)

All eleven sections below live sequentially on `/` (`PG-PUB-001`). None are separate pages.

| Section ID | Order | Section Name (PRD) | Purpose | Content Source | Required Components | Key States Needed |
|---|---|---|---|---|---|---|
| `SEC-PUB-01` | 1 | **Header and Navigation** | Sticky top navigation across all public sections, plus `EN \| বাংলা` language switcher and theme toggle. | Static labels + `site_settings` (name/logo) | Sticky Header Bar, 8 Anchor Links, Language Switcher, Theme Toggle, Mobile Drawer | Default, active scrollspy, mobile menu open/closed, hidden section link omitted |
| `SEC-PUB-02` | 2 | **Hero Section** | First-impression identity: photo, name, title, intro, location, social icons, and primary CTAs (`About Me`, `View My Projects`, `Download CV`). | `profiles` + `social_links` + `cv-files` | Portrait Frame, Display Heading, CTA Buttons, Social Icon Links, Skeleton | Loading, populated, absent photo fallback, absent CV (button omitted), absent social links |
| `SEC-PUB-03` | 3 | **About Me** | Communicates background, current IE Motivator role, career objective, and technical/professional interests. | `profiles` | Section Header, Prose Block, Career Objective Highlights | Loading, populated, Bangla-missing EN fallback |
| `SEC-PUB-04` | 4 | **Education** | Shows academic progression (SSC 2023 completed; Diploma in Textile Engineering 5th Sem, expected 2029). | `education` | Timeline or Cards, Status Badges (`completed`, `current`), Skeleton | Loading, populated, empty (if all hidden) |
| `SEC-PUB-05` | 5 | **Work Experience** | Presents current employment at HKD Outdoor Innovation Limited (`IE Motivator`, Floor B4, K2, Chittagong, joined 18 June 2026) and responsibilities. | `experience` | Timeline or Cards, Responsibilities List, Status Badge (`current`), Skeleton | Loading, populated, empty |
| `SEC-PUB-06` | 6 | **Skills & Expertise** | Displays Industrial Engineering Skills and Technical Skills in two distinct categories without invented percentages. | `skills` | Two Categorized Skill Groups, Skill Chips/Lists | Loading, populated, empty |
| `SEC-PUB-07` | 7 | **My Projects** | Showcases IE-Stopwatch App, Time Task BD Website, Prokhik App, and future projects with optional thumbnails, galleries, and links. | `projects` + `project-images` | Interactive Project Cards, Tech Chips, Featured Indicator, Demo/GitHub Buttons, Optional Gallery Lightbox | Loading, populated, missing description/thumbnail/URLs handled gracefully, empty |
| `SEC-PUB-08` | 8 | **Training & Learning** | Lists DigiLearner Digital Marketing course and strictly shows certificate status as unconfirmed until verified. | `training` | Training Card, External Link, Status Badge (`unconfirmed` / `completed`) | Loading, populated, unconfirmed state, empty |
| `SEC-PUB-09` | 9 | **Membership & Activities** | Lists Bangladesh Ansar & VDP (TDP) registered membership separately from training while keeping private Member ID hidden. | `memberships` | Membership Card, External Portal Link, Status Badge (`current` / registered) | Loading, populated, empty |
| `SEC-PUB-10` | 10 | **Social Media** | Links to configured external profiles from the 9 supported platforms. | `social_links` | Social Icon Links (`rel="noopener noreferrer"`) | Populated (only saved URLs shown), all empty (section/strip hidden cleanly) |
| `SEC-PUB-11` | 11 | **Contact** | Provides direct email (`mailto:`), phone (`tel:`), WhatsApp link, Chittagong location, and a validated contact form. | `profiles` / `site_settings` + `contact_messages` | Contact Info Cards/Shortcuts, Validated Form (`name`, `email`, `subject`, `message`), Loading/Success/Error Feedback | Default, loading/submitting, validation error, spam/rate error, network error, success |

---

## 4. Feature-to-Page Mapping

*Because `docs/FEATURE_LIST.md` does not exist, feature IDs `F-01`–`F-24` are derived directly from PRD v1.0.*

| Feature ID | PRD Feature Summary | Mapped Page / Section ID(s) | Gap Status |
|---|---|---|---|
| `F-01` | Sticky header, 8 nav links, mobile drawer | `PG-PUB-001` (`SEC-PUB-01`) | Mapped |
| `F-02` | Hero identity, photo, 3 CTAs, conditional CV download | `PG-PUB-001` (`SEC-PUB-02`), `PG-SYS-004` | Mapped |
| `F-03` | About Me biography & career objectives | `PG-PUB-001` (`SEC-PUB-03`) | Mapped |
| `F-04` | Education timeline/cards | `PG-PUB-001` (`SEC-PUB-04`) | Mapped |
| `F-05` | Work Experience & responsibilities | `PG-PUB-001` (`SEC-PUB-05`) | Mapped |
| `F-06` | Skills in two categories (no invented %) | `PG-PUB-001` (`SEC-PUB-06`) | Mapped |
| `F-07` | My Projects cards + optional gallery + Demo/GitHub | `PG-PUB-001` (`SEC-PUB-07`) | Mapped |
| `F-08` | Training & Learning (unconfirmed cert handling) | `PG-PUB-001` (`SEC-PUB-08`) | Mapped |
| `F-09` | Membership & Activities (Ansar & VDP TDP, private ID hidden) | `PG-PUB-001` (`SEC-PUB-09`) | Mapped |
| `F-10` | Social Media links (9 platforms, hide unset) | `PG-PUB-001` (`SEC-PUB-10`, `SEC-PUB-02`) | Mapped |
| `F-11` | Direct contact (Email, Phone `tel:`, WhatsApp, Location) | `PG-PUB-001` (`SEC-PUB-11`) | Mapped |
| `F-12` | Contact form submission, validation, spam protection | `PG-PUB-001` (`SEC-PUB-11`), `PG-SYS-003`, `PG-ADM-010` | Mapped |
| `F-13` | Admin Email/Password Login, Logout, Password Reset, Auth Guards | `PG-AUTH-001`, `PG-AUTH-002`, `PG-AUTH-003`, `PG-ERR-002` | Mapped |
| `F-14` | Admin Dashboard overview (summary, real counts, recent, quick links) | `PG-ADM-001` | Mapped |
| `F-15` | Admin Profile management (EN/BN text, photo, CV) | `PG-ADM-002` | Mapped |
| `F-16` | Admin Education CRUD & ordering | `PG-ADM-003` | Mapped |
| `F-17` | Admin Experience CRUD, responsibilities & ordering | `PG-ADM-004` | Mapped |
| `F-18` | Admin Skills CRUD, category, visibility & ordering | `PG-ADM-005` | Mapped |
| `F-19` | Admin Projects CRUD, featured flag, visibility & ordering | `PG-ADM-006` | Mapped |
| `F-20` | Admin Training, Memberships, Social Links & Contact Message management | `PG-ADM-007`, `PG-ADM-008`, `PG-ADM-009`, `PG-ADM-010` | Mapped |
| `F-21` | Storage uploads (profile, projects, certs, CV, website assets) | `PG-ADM-002`, `PG-ADM-006`, `PG-ADM-007`, `PG-ADM-011`, `PG-SYS-004` | Mapped |
| `F-22` | Bilingual `EN \| বাংলা` switching + Theme Dark/Light persistence | `PG-PUB-001` (`SEC-PUB-01`), `PG-ADM-001`–`PG-ADM-011` | Mapped |
| `F-23` | Required UI states (loading, error, empty, denied, not found) | `PG-PUB-001`, `PG-AUTH-001`, `PG-ADM-001`–`PG-ADM-011`, `PG-ERR-001`, `PG-ERR-002` | Mapped |
| `F-24` | SEO metadata, canonical URL, OG image, favicon, sitemap, robots.txt | `PG-PUB-001`, `PG-ADM-011`, `PG-SYS-001`, `PG-SYS-002` | Mapped |

**Mapping Audit:** **0 unmapped PRD features** and **0 orphan pages** (`PG-USR-001` and `PG-LEG-001` are explicitly marked `Not Applicable`).

---

## 5. Access Rules Summary

| Page / Route Group | Visitor (Unauthenticated) | Administrator (Authenticated & Authorized) | Unauthenticated / Non-Admin Requesting Protected Route |
|---|---|---|---|
| Public Portfolio (`/`) + Public Sections | Full read access to published/visible content; can submit contact form (`PG-SYS-003`). | Same public read view. | Same as Visitor (public access). |
| Public System Files (`/sitemap.xml`, `/robots.txt`, public CV/images) | Read access. | Read access. | Read access (private buckets like `certificates` blocked). |
| Admin Login (`/admin`) | Sees Email + Password login form. | Redirected automatically to `/admin/dashboard`. | Sees login form (no admin data exposed). |
| Password Reset (`/admin/reset-password`, *Proposed*) | Can initiate reset only if configured. | Redirected or allowed password update. | Sees reset form only if configured; otherwise disabled/404. |
| Admin Dashboard & Management (`/admin/dashboard`, `/admin/*`) | **Blocked.** | Full CRUD & file upload access within authorized role. | **Unauthenticated:** redirected to `/admin` (no dashboard HTML/data rendered). **Authenticated non-admin:** shown `PG-ERR-002` Permission Denied with no admin data or controls. |
| Private Contact Messages & Private Storage (`contact_messages`, `certificates`) | **Blocked** (write-only insert for contact form; zero read access). | Full read/manage access. | Blocked at both route guard and Supabase RLS / Storage policies. |

---

## 6. Missing or Implied Pages (For Owner Decision — Not Added to Approved Scope)

| Item | Reason / PRD Link | Required by PRD? | Recommended Handling |
|---|---|---|---|
| **Privacy Notice / Policy for Contact Form** | Contact form collects visitor Name, Email, Subject, Message (`PRD §8.11`). | **No** (PRD §23/§24 does not list legal pages). | Keep out of scope for initial release, or add a single-sentence inline data-use note below the Contact Form later if desired. |
| **Dedicated Admin Route for Contact Messages (`/admin/messages`)** | `PRD §9.11` specifies Contact Management (view, read/unread, archive, delete) without listing a route slug in `§5.2`. | **Functionality Required; Slug Implied (`Proposed`)**. | Approve `/admin/messages` as the dedicated management route (consistent with `NAVIGATION.md`). |
| **Separate Admin Route for CV or Media Files** | `PRD §9.4, §9.8, §9.9, §9.12` require file uploads across Profile, Projects, Training, and Settings. | **No.** | Keep uploads embedded inside their owning screens (`/admin/profile`, `/admin/projects`, `/admin/training`, `/admin/settings`) rather than adding a separate media library page. |
| **Session-Expired Screen / State** | `PRD §9.2` requires session management & unauthorized handling; `§16` requires Authentication Error feedback. | **Implied state (no separate URL required)**. | Handle as a clear session-expired banner on `/admin` after redirecting from an expired `/admin/*` session. |
| **Password-Reset Confirmation / Update Screen (`/admin/reset-password`)** | `PRD §9.2` lists `"Password Reset (when properly configured)"`. | **Conditional (`Implied when enabled`)**. | Include `/admin/reset-password` only when Supabase email reset is configured; otherwise keep hidden/disabled. |
| **Maintenance or Generic Fatal Error Page** | `PRD §16` requires Network Error and Not Found states without exposing raw database errors. | **404 Not Found implied; Maintenance optional**. | Provide `PG-ERR-001` (404) + inline Network Error retry state on `/` and `/admin/*`; maintenance page is optional via Vercel/static fallback. |

---

## 7. Assumptions & Open Questions

### Assumptions (*Labeled*)
1. **PRD as Source of Truth:** Because `docs/FEATURE_LIST.md` and `docs/USER_ROLES.md` do not exist, all features (`F-01`–`F-24`) and roles (`visitor`, `administrator`) are derived strictly from PRD v1.0.
2. **Inline CRUD Sub-Views:** Record creation, editing, and message reading occur inside overlays/inline views within each `/admin/*` management route rather than multiplying separate URL routes.
3. **All Statuses Initial:** Every inventory entry carries status `NOT STARTED` until implementation begins.

### Open Questions for Owner
1. Do you approve `/admin/messages` as the dedicated route for Contact Management (`PG-ADM-010`)?
2. Should `PG-AUTH-002` (Password Reset flow `/admin/reset-password`) be enabled in the initial release, or deferred?
3. Do you want a brief inline privacy notice beneath the public Contact Form (without creating a separate Legal page), or omit it completely?
4. Do you confirm keeping all CRUD create/edit forms as inline/modal views within their parent `/admin/*` routes rather than separate `/new` and `/edit` URLs?
