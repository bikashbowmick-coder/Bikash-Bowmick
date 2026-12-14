# Architecture & Product Decisions Log — Bikash Bowmick Personal Portfolio Website

## DEC-001 — Feature Identification, Classification & MVP Boundary (`Proposed`)
- **Date:** 14 December 2026
- **Status:** **Proposed** *(pending owner approval)*
- **Context:** Extracted and prioritized all public, administrative, security, and cross-cutting features from PRD v1.0 into `docs/FEATURE_LIST.md`.
- **Decision Proposal:**
  1. **Categorization:** Adopt the 8-category taxonomy (`Essential`, `Core`, `Advanced`, `Premium` [0], `Admin`, `Security`, `Performance`, `Future`) with `F-PUB-*`, `F-ADM-*`, `F-SEC-*`, `F-XCT-*`, and `F-PROP-*` stable IDs.
  2. **MVP Boundary (Release 1):** Include all `P0` and core launch `P1` features across the single-page portfolio (`/`), protected Admin Dashboard (`/admin` + `/admin/*`), Supabase RLS & 5 storage buckets, bilingual `EN | বাংলা` switching, Dark/Light theme persistence, SEO baseline, and Vercel HTTPS deployment.
  3. **Deferred / Release 2+:** Defer optional skill progress indicators (`F-PUB-009`), optional multi-image project gallery (`F-PUB-011`), conditional password reset (`F-ADM-003` unless configured day one), optional analytics (`F-XCT-010`), and custom domain cutover (`F-XCT-011`).
  4. **Proposed Additions (Excluded from MVP until approved):** `F-PROP-001` (inline contact privacy notice), `F-PROP-002` (`/admin/messages` slug & unread count), `F-PROP-003` (public footer & back-to-top).
  5. **Out-of-Scope Enforcement:** Exclude public registration, visitor accounts, Google login, blog, payments, e-commerce, comments, chat, multiple admin roles, and multi-user approval per PRD §23.
- **Consequences:** Gives database design, security/RLS planning, user-role mapping, and QA testing a single prioritized feature ID baseline (`F-PUB-*`, `F-ADM-*`, `F-SEC-*`, `F-XCT-*`).
