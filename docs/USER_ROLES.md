# User Roles and Permissions Matrix — Bikash Bowmick Personal Portfolio Website

**Status:** Draft (Recommendations and edge-case assumptions are marked `Proposed` or `Assumption`)  
**Last Updated:** 14 December 2026  
**Target Stack:** Proposed HTML5, CSS3, vanilla JavaScript; Supabase (PostgreSQL, Auth, Storage, RLS); Vercel hosting  
**Source of Truth:** PRD v1.0 (supplied in project context; `docs/FEATURE_LIST.md` does not exist)  

> **Existing Workspace Inspection:**  
> - Existing docs in workspace: `docs/DESIGN/COLOR_SYSTEM.md`, `docs/DESIGN/TYPOGRAPHY.md`, `docs/DESIGN/DESIGN_SYSTEM.md`, `docs/UX/NAVIGATION.md`, and `docs/UX/PAGE_INVENTORY.md` (all `Draft` / `Proposed`).  
> - Missing docs: `docs/FEATURE_LIST.md`, `docs/DECISIONS.md`, and any prior `docs/USER_ROLES.md` do not exist. Therefore, features and resource references below are derived directly from **PRD v1.0** (using the same `F-01`–`F-24` feature IDs established in `docs/UX/PAGE_INVENTORY.md`).  
> - Stack note: Starter Vite + React + Tailwind files exist at workspace root vs. PRD plain HTML/CSS/JS; no code files were modified.  
> - **Downstream Dependents:** Business rules, security plan, database/RLS plan, QA security test plan, and follow-up alignment in `docs/UX/PAGE_INVENTORY.md` / `docs/UX/USER_FLOWS.md`.

---

## 1. Role Definitions

### 1.1 Active Roles in Initial Release

| Role ID | Role Name | Description | Primary Goals | Authentication / Trust Basis |
|---|---|---|---|---|
| `ROLE-01` | **Anonymous Visitor** | Any unauthenticated member of the public (recruiters, HR professionals, IE/garment peers, employers, web clients, developers). | Browse published portfolio sections, switch language (`EN \| বাংলা`) and theme (Dark/Light), download CV if uploaded, follow saved social/project links, submit contact form. | Unauthenticated (`anon` client context); read-only for published data only. |
| `ROLE-02` | **Authenticated Non-Admin User** *(Assumption — Guarded Edge Case)* | Any account present in the authentication system that lacks an authorized record in `admin_profiles` (or whose admin role was revoked). *PRD disables public sign-up, so this role should not exist operationally; it is defined to enforce defense-in-depth.* | None beyond `ROLE-01` public browsing. Must receive **zero** admin read/write privileges and see Permission Denied if requesting `/admin/*`. | Authenticated session **without** matching `admin_profiles` authorization. Demonstrates that authentication alone is never authorization. |
| `ROLE-03` | **Administrator** | The single authorized website owner (Bikash Bowmick). | Log in via Email + Password at `/admin`, manage all portfolio content (CRUD, visibility, ordering), upload assets/CV/certificates, manage contact messages, and update website settings. | Authenticated session **plus** verified server/database-side record in `admin_profiles` (`user_id` + `role`). |
| `ROLE-04` | **System / Service Actor** | Trusted server-side or controlled setup execution context (e.g., server-side contact validation/spam protection, initial admin provisioning, trusted backend tasks). | Validate and persist public contact submissions safely, enforce rate limits, provision the single administrator, and issue/verify secure operations without exposing privileged secrets. | Server-side privileged execution only; **never** exposed in browser assets or frontend JavaScript. |

### 1.2 Roles Explicitly Not Supported (Out of Scope for Initial Release)
Per PRD v1.0 (§3.2, §9.2, §23), the following roles are **Not applicable in the initial release** and must not be implemented:
- Registered visitor / member accounts
- Premium / paid subscriber roles
- Multiple administrator roles (e.g., Content Editor, Support Admin)
- Staff / Moderator roles or multi-user content approval workflows

---

## 2. Permissions Matrix (Role × Resource / Feature × Action)

Legend of Actions:  
- `Read (Published/Visible)` = Read only items marked published/visible and public fields  
- `Read (All)` = Read published, hidden, draft, and private records  
- `Create` / `Update` / `Delete` / `Reorder` / `Publish/Hide` = Standard management operations  
- `Upload` / `Download` = File storage operations  
- `Invoke` = Trigger controlled server-side action  
- `None` = Strictly denied at UI, route, and database/storage policy layers  

| Rule ID | Feature / Resource (PRD Ref & Table/Bucket) | `ROLE-01` (Anonymous Visitor) | `ROLE-02` (Authenticated Non-Admin — *Assumption*) | `ROLE-03` (Administrator) | `ROLE-04` (System / Service Actor) |
|---|---|---|---|---|---|
| `PERM-01` | **Language & Theme Preferences** (`F-22`, `localStorage`) | Read/Write local browser preference only | Read/Write local browser preference only | Read/Write local browser preference + Update site defaults (`PERM-16`) | None |
| `PERM-02` | **Public Header, Hero & Profile** (`F-01`, `F-02`, `F-15`, `profiles`) | Read (Published/public fields only) | Read (Published/public fields only) | Read (All), Update | Provision initial schema/seed if scripted |
| `PERM-03` | **About Me & Bilingual Bio/Goals** (`F-03`, `F-15`, `profiles`) | Read (Public EN/BN fields) | Read (Public EN/BN fields) | Read (All), Update | None |
| `PERM-04` | **Education Records** (`F-04`, `F-16`, `education`) | Read (`is_visible = true` only) | Read (`is_visible = true` only) | Read (All), Create, Update, Delete (`SENS-01`), Reorder, Publish/Hide | None |
| `PERM-05` | **Work Experience & Responsibilities** (`F-05`, `F-17`, `experience`) | Read (`is_visible = true` only) | Read (`is_visible = true` only) | Read (All), Create, Update, Delete (`SENS-01`), Reorder, Publish/Hide | None |
| `PERM-06` | **Skills & Expertise** (`F-06`, `F-18`, `skills`) | Read (`is_visible = true` only) | Read (`is_visible = true` only) | Read (All), Create, Update, Delete (`SENS-01`), Reorder, Publish/Hide | None |
| `PERM-07` | **My Projects** (`F-07`, `F-19`, `projects`) | Read (`is_published = true` only; open public Demo/GitHub URLs) | Read (`is_published = true` only) | Read (All including drafts/hidden), Create, Update, Delete (`SENS-01`), Reorder, Publish/Hide, Set Featured | None |
| `PERM-08` | **Training & Learning** (`F-08`, `F-20`, `training`) | Read (`is_visible = true` only; never shown as awarded unless confirmed) | Read (`is_visible = true` only) | Read (All), Create, Update, Delete (`SENS-01`), Publish/Hide, Confirm Certificate (`SENS-08`) | None |
| `PERM-09` | **Membership & Activities** (`F-09`, `F-20`, `memberships`) | Read (`is_visible = true` public fields only; **Member ID excluded**) | Read (`is_visible = true` public fields only; **Member ID excluded**) | Read (All including private fields), Create, Update, Delete (`SENS-01`), Publish/Hide | None |
| `PERM-10` | **Social Media Links** (`F-10`, `F-20`, `social_links`) | Read (`is_visible = true` and non-empty URL only) | Read (`is_visible = true` and non-empty URL only) | Read (All), Create, Update, Delete (`SENS-01`), Enable/Disable, Reorder | None |
| `PERM-11` | **Public Contact Info & Links** (`F-11`, `profiles` / `site_settings`) | Read public email, phone (`tel:`), WhatsApp link, location | Read public contact info | Read, Update (`SENS-06`) | None |
| `PERM-12` | **Contact Form & `contact_messages`** (`F-12`, `F-20`, `contact_messages`) | **Create only** (submit via validated/spam-checked path); **Read/Update/Delete: None** | **Create only**; **Read/Update/Delete: None** | Read (All `SENS-04`), Update status (Read/Unread/Archive), Delete (`SENS-02`); Create unnecessary | Validate, spam-check, rate-limit & store/deliver submission (`Invoke`) |
| `PERM-13` | **Admin Auth Screens (`/admin`, Logout, Reset)** (`F-13`) | Access `/admin` login form; initiate password reset only if enabled (`SENS-09`) | Redirected/Denied at `/admin/dashboard`; can Logout | Login, Logout, Manage session, Password Reset (`SENS-06`) | Verify credentials, issue/revoke session, send reset mail if configured |
| `PERM-14` | **Admin Dashboard Overview (`/admin/dashboard`)** (`F-14`) | **None** (redirected to `/admin`) | **None** (Permission Denied) | Read summary, real counts & recent updates | None |
| `PERM-15` | **Admin Authorization (`admin_profiles`)** (`PRD §10.2`, `§12.2`) | **None** | **None** (cannot read, insert, or self-promote) | Read own authorization status only; **cannot self-escalate or create extra admins from UI** | Controlled setup provisioning, role verification & emergency revocation (`Create`, `Update`, `Delete`) |
| `PERM-16` | **Website Settings (`site_settings`)** (`F-22`, `F-24`, `site_settings`) | Read non-secret public settings (site name, SEO, default theme/lang) | Read non-secret public settings | Read (All), Update (`SENS-05`) | None |
| `PERM-17` | **Storage: `profile-images`** (`F-21`) | Read published profile photo only | Read published profile photo only | Read, Upload, Replace, Delete (`SENS-03`) | Enforce MIME/size rules if server-checked |
| `PERM-18` | **Storage: `project-images`** (`F-21`) | Read images linked to published projects only *(Assumption)* | Read images linked to published projects only | Read (All), Upload, Replace, Delete (`SENS-03`) | Enforce MIME/size rules |
| `PERM-19` | **Storage: `cv-files`** (`F-02`, `F-21`) | Download active CV only when uploaded & linked by Admin | Download active CV when linked | Read, Upload, Replace, Delete (`SENS-03`) | Enforce PDF type/size rules |
| `PERM-20` | **Storage: `certificates`** (`F-21`) | **None** for unpublished/private certificates *(Private by default; `PRD §11`)* | **None** for private certificates | Read via authenticated signed access (`SENS-07`), Upload, Replace, Delete (`SENS-03`) | Generate short-lived signed access / enforce privacy |
| `PERM-21` | **Storage: `website-assets`** (`F-21`, `F-24`) | Read published logo, favicon, and OG sharing image | Read published site assets | Read, Upload, Replace, Delete (`SENS-03`) | Enforce MIME/size rules |
| `PERM-22` | **System SEO Endpoints (`/sitemap.xml`, `/robots.txt`)** (`F-24`) | Read | Read | Read (configured via Website Settings) | Serve/generate system files |

---

## 3. Role Assignment, Escalation Prevention & Revocation

### 3.1 Assignment (Provisioning the Single Administrator)
- **Controlled Setup Only:** The single authorized administrator (`ROLE-03`) is provisioned offline/server-side through a controlled setup procedure (creating the owner's Email + Password authentication account and inserting their `user_id` into `admin_profiles`).
- **No Public Registration:** Self-registration and Google OAuth sign-in are disabled; visitors cannot create accounts from the browser.

### 3.2 Escalation Prevention
- **Trusted Database-Side Authorization:** Admin authorization is checked strictly against the database-side `admin_profiles` table (`user_id` + `role`) inside Row Level Security policies—**never** against user-editable authentication metadata (`user_metadata`) or client-side flags.
- **No Client-Side Role Mutation:** Neither `ROLE-01` nor `ROLE-02` nor the browser UI of `ROLE-03` has write permission on `admin_profiles`, preventing self-promotion or creation of secondary admin accounts.
- **No Privileged Keys in Frontend:** Only public publishable keys reside in browser code; service-role keys are restricted exclusively to server-side `ROLE-04` environments.

### 3.3 Revocation & Compromised Account Recovery
- **Access Revocation:** Removing or deactivating the user's record in `admin_profiles` immediately revokes all administrative RLS permissions, even before an active JWT expires. Disabling/deleting the user in Supabase Auth terminates future sign-ins and invalidates active refresh tokens.
- **Loss or Compromise Procedure:** If the administrator loses credentials or suspects compromise: (1) revoke active sessions and disable/rotate credentials via the Supabase project console (`ROLE-04`), (2) inspect `profiles`, `site_settings`, `social_links`, and `website-assets` for unauthorized edits, (3) rotate password (or reset via verified owner email if configured), and (4) restore content if needed.

---

## 4. Sensitive Actions & Recommended Safeguards

*Extra verification mechanisms listed below (confirmation prompts, re-authentication, rate limits) are **recommendations for owner approval**, not finalized technical implementations.*

| Action ID | Sensitive Action | Permitted Role(s) | Risk / Impact | Recommended Safeguard (*Proposed for Approval*) |
|---|---|---|---|---|
| `SENS-01` | **Delete Portfolio Record** (Education, Experience, Skills, Projects, Training, Memberships, Social Links) | `ROLE-03` | Permanent removal of public portfolio history. | Require explicit modal confirmation naming the record before executing delete. |
| `SENS-02` | **Delete Contact Message** (`contact_messages`) | `ROLE-03` | Irreversible loss of recruiter or client inquiry. | Require explicit confirmation modal; offer `Archive` as non-destructive default. |
| `SENS-03` | **Upload, Replace, or Delete Storage Files** (all 5 buckets) | `ROLE-03` | Storage exhaustion, broken public assets, or unsafe file upload. | Enforce client + server file type & size checks, safe filenames, and replace/delete confirmation. |
| `SENS-04` | **Read Private Contact Messages** (`contact_messages`) | `ROLE-03` | Exposure of visitor emails and private inquiries. | Strict RLS (`admin_profiles` verification); never cache messages in `localStorage` or public endpoints. |
| `SENS-05` | **Change Website Settings** (`site_settings` — theme/lang defaults, SEO, contact info) | `ROLE-03` | Site-wide branding, SEO, or contact misconfiguration. | Validate email/URL formats before save; display clear confirmation toast. |
| `SENS-06` | **Change Auth Password / Public Contact Details** | `ROLE-03` | Account lockout or contact hijacking. | Require current-password check or email verification link for password/email updates; validate phone/email format. |
| `SENS-07` | **Access Private Files (`certificates`) or Private Fields (`Member ID`)** | `ROLE-03` | Leakage of personal government/training IDs or unverified credentials. | Store `certificates` in private bucket accessed via short-lived signed URLs; exclude private Member ID from public queries. |
| `SENS-08` | **Confirm & Publish Training Certificate** (`training`) | `ROLE-03` | Falsely presenting an unconfirmed course (e.g., DigiLearner) as certified. | Separate `completion_status` (`unconfirmed` vs `completed`) and require explicit admin toggle/upload. |
| `SENS-09` | **Admin Login & Password Reset Attempts** (`/admin`) | `ROLE-01`, `ROLE-03` | Brute-force credential guessing or email enumeration. | Generic auth error messages (`"Invalid credentials"`), plus rate-limiting on login/reset attempts. |

---

## 5. Visibility & Privacy Governance

- **`VIS-01` Published / Visible vs. Hidden / Draft:** Public queries and RLS `SELECT` policies must return only rows where `is_visible = true` (or `is_published = true` for `projects`). Hidden/draft items remain visible exclusively to `ROLE-03` inside `/admin/*`.
- **`VIS-02` Private Fields (Ansar & VDP Member ID):** Optional private identifiers (such as the Bangladesh Ansar & VDP Member ID) are restricted to `ROLE-03` by default and must never be returned in public API responses or rendered on `/` without explicit owner authorization.
- **`VIS-03` Unconfirmed Credentials (Digital Marketing Certificate):** Training records with unconfirmed certificate status (`DigiLearner`) may appear publicly only with an explicit unconfirmed/pending status label—never rendered as confirmed or awarded.
- **`VIS-04` Visitor & System Error Privacy:** Contact submissions (`contact_messages`) are write-only for `ROLE-01` and unreadable by any non-admin. Raw database errors, table names, or stack traces must never be displayed to visitors.

---

## 6. Security Test Mapping (PRD §12.6 Verification Matrix)

| PRD Security Test Expectation | Tested Role(s) | Matrix Rule(s) Exercised | Expected Pass Condition |
|---|---|---|---|
| **1. Public visitors cannot access Admin Dashboard data** | `ROLE-01` | `PERM-14`, `PERM-02`–`10`, `PERM-16` | Direct calls to admin views/endpoints return zero admin/draft records and redirect `/admin/*` to `/admin`. |
| **2. Unauthenticated visitors cannot perform administrative operations** | `ROLE-01` | `PERM-02`–`10`, `PERM-12`, `PERM-16`–`21` | Any `INSERT`/`UPDATE`/`DELETE` (except validated contact form `PERM-12`) is rejected at RLS/API level (`401`/`403`). |
| **3. Authenticated non-admin users cannot modify portfolio records** | `ROLE-02` | `PERM-02`–`10`, `PERM-14`, `PERM-15`, `PERM-16`–`21` | Signed-in user absent from `admin_profiles` receives `403` / Permission Denied on all admin mutations and `admin_profiles` writes. |
| **4. Private files cannot be accessed publicly** | `ROLE-01`, `ROLE-02` | `PERM-20`, `PERM-18`, `SENS-07` | Direct anonymous HTTP requests to private `certificates` or unlinked private storage paths fail (`403`/`404`). |
| **5. Contact messages cannot be retrieved by unauthorized visitors** | `ROLE-01`, `ROLE-02` | `PERM-12`, `SENS-04` | `SELECT` on `contact_messages` returns empty/denied for all roles except `ROLE-03` (and server-side `ROLE-04`). |
| **6. No privileged secret is exposed in frontend assets** | `ROLE-01` (inspection) | `ROLE-04`, `PERM-15` | Bundled/served HTML, CSS, and JS contain only public/publishable keys; zero service-role or admin secrets present. |

---

## 7. Assumptions & Open Questions

### Assumptions (*Labeled*)
1. **`ROLE-02` Edge Case:** Even though public registration is disabled, RLS and route guards explicitly handle an authenticated non-admin account as having zero admin privileges.
2. **Unpublished Project Images (`PERM-18`):** Assumes images belonging to draft/hidden projects are treated as non-public (or isolated via private paths/unlinked filenames) until the project is published.
3. **Contact Message Submission Path (`PERM-12`):** Assumes public submissions route through a server-side/Edge validation handler (`ROLE-04`) or strictly constrained RLS `INSERT`-only policy so spam/rate-limiting runs before storage.
4. **Feature IDs:** `F-01`–`F-24` are derived from PRD v1.0 because `docs/FEATURE_LIST.md` does not exist.

### Open Questions for Owner
1. **Unpublished Project & Certificate Storage Policy:** Should `project-images` use a single public bucket (relying on unreferenced filenames for drafts) or split/signed access like `certificates`?
2. **Confirmed Certificate Public Access:** Once a training certificate (such as DigiLearner Digital Marketing) is confirmed and uploaded by the administrator, should the public visitor be allowed to view/download that certificate file, or should certificate files remain private to the administrator unless explicitly marked public?
3. **Contact Message Retention & Export:** Should `ROLE-03` only archive/delete messages in `/admin/messages`, or do you expect any retention limit or email-forwarding notification (`ROLE-04`) when a new message arrives?
4. **Safeguard Preferences (`SENS-01`–`SENS-09`):** Do you approve requiring confirmation modals on all record/file/message deletions and retaining current-password verification for password changes?
