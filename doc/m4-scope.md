# M4 Scope

**Team 10 · CPSC 455 · Milestone 4 (Beta Release)**  
**Branch:** `Milestone4`  
**Due:** Jul 24, 2026 · **Points:** 50  
**Status:** Historical — superseded by [M5 Final scope](./m5-scope.md)  
**Related:** [README](../README.md) · [Test plan](./test-plan.md) · [M5 Final scope](./m5-scope.md) · [M3 alpha scope](./m3-alpha-scope.md) · [Technical design](./technical-design.md) · [M1 proposal](./team-10-proposal.md)

This document is the source of truth for **what M4 included** relative to the M3 alpha. M4 was the **second-to-last** course release (**M5** is Final). At that stage, standard goals were expected complete; work focused on stretch goals, bug fixes, polishing, and an **XSS security assessment**. M5 is a hard deadline — Team Grace Days cannot be used after M4.

---

## Grading alignment (M4)

| Component | Points | Deliverable |
| --- | --- | --- |
| Documentation | /5 | `Milestone4` branch README — [Milestone 4 Functionality](../README.md#milestone-4-functionality); scope vs M1 documented here |
| Docker | /5 | `cd PullUp && docker compose up --build` + Canvas `.env` zip |
| Milestone release | /10 | Core / main functionality feature-complete and demoable |
| XSS security assessment | /10 | [README](../README.md#xss-security-assessment) + [XSS Vulnerability Assessment.pdf](./XSS%20Vulnerability%20Assessment.pdf) |
| Test plan | /10 | [test-plan.md](./test-plan.md) — automated + manual |
| Bug list | /10 | GitHub Issues (P0–P5; New / Open / Closed / Won't-Fix); plan to clear by M5 |

---

## What changed since M3

| Area | M3 state | M4 state |
| --- | --- | --- |
| Pullup delete | API only, no UI control | **UI delete shipped** (`PullupDetailsForm` / `PullupDetailsModal`) |
| Plus-ones | Invite by id list | Invitations carry **`extendedBy`** so plus-ones track who invited them |
| Unknown routes | No handler | **`NotFoundPage`** route |
| Username input | Unvalidated | Validation added (PR #175) |
| Album photos | Stale photos / leaked `setInterval` | Fixed (PR #172) |
| Automated tests | 21 API cases, no frontend runner | **69 API (Mocha)** + **27 frontend unit (Vitest)** + **Playwright smoke/mutating E2E** |

---

## Scope vs M1 (what stays / what drops)

M4 expects **standard goals complete**. Relative to the [M1 proposal](./team-10-proposal.md):

| Decision | Item | Notes |
| --- | --- | --- |
| **Kept (met)** | Auth, dashboard, friends, create/publish events, geolocation, photo upload | Core + standard — feature-complete for M4 |
| **Dropped** | Notifications / notifications inbox | Removed in M3; stays out through Final unless reintroduced |
| **Dropped** | Suggested Friends / mutual-friend suggestions | Removed in M3 |
| **Not met (candidate cut for M5)** | Parse photo metadata for timeline | Still not built; prioritize or formally drop before Final |
| **Stretch — out of M4** | Shared expenses, car pool, tentative events | Not started; only pursue if core + bugs are under control |

Anything still unfinished that is not stretch must be prioritized, modified, or dropped for **M5** — discuss with the TA if core is still incomplete.

---

## XSS security assessment (M4 focus)

Canvas requires documenting **text input points**, XSS probes, **results**, and **mitigations**. Primary write-ups:
- [README § XSS Security Assessment](../README.md#xss-security-assessment) (summary + probe table)
- [XSS Vulnerability Assessment.pdf](./XSS%20Vulnerability%20Assessment.pdf) (full manual + backend testing)

Linear: [CPS-83](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-83/xss-security-assessment-document).

Related scanner / hardening findings:

| Finding | Linear | GitHub | Status |
| --- | --- | --- | --- |
| XSS security assessment document | [CPS-83](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-83/xss-security-assessment-document) | — | **Done** — README + PDF; probes passed |
| No CSP defined for `localhost:5173` | [CPS-87](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-87/bug-no-csp-defined-for-get-request-to-localhost5173-154) | #154 | Open — planned for M5 |
| API leaks information through HTTP headers | [CPS-86](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-86/bug-api-server-leaks-information-through-http-headers-153) | #153 | **Resolved in M4** |
| Hidden `.DS_Store` file exposed | [CPS-85](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-85/bug-hidden-ds_store-file-found-by-zap-scan-152) | #152 | **Resolved in M4** |
| No `robots.txt` defined | [CPS-84](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-84/bug-no-robotstxt-is-defined-151) | #151 | Open — planned for M5 |

**Also mitigated in M4:** ReDoS on friend username regex → collation; profile name/username character validation.

App XSS resistance for form fields relies largely on React default escaping. `bad-words` covers profanity only. There is no automated XSS suite.

---

## Feature status carried into M4

All M3 non-trivial and core flows remain **Working**; see [M3 alpha scope](./m3-alpha-scope.md) for per-feature demo notes.

| Feature | Type | M4 status |
| --- | --- | --- |
| Pullup creation & sharing | Non-trivial | Working |
| Pullup detail (host/attendee) | Non-trivial | Working |
| Host Edit (fields + invitees + location) | Non-trivial | Working |
| Pullup delete | Standard (CRUD) | **Working** — API + UI |
| Plus-ones | Non-trivial | Working (incl. `extendedBy` attribution) |
| Social circles | Non-trivial | Working |
| Friends management | Non-trivial | Working |
| Map view of events | Non-trivial | Working |
| Auth0 login | Non-trivial | Working |
| Shared album / photos | Non-trivial | Working |

### Standard features (M1 list → M4)

| Feature | M4 status |
| --- | --- |
| User signup and login | **Met** (Auth0 + onboarding) |
| Dashboard view of events | **Met** |
| Friend requests | **Met** |
| Creating and publishing events | **Met** |
| Geolocation support for events | **Met** (Maps + location fields) |
| Photo upload | **Met** (album UI + S3) |
| Parse photo metadata for timeline | **Not met** — cut or finish by M5 |
| Notifications | **Removed from scope** |

---

## External services

| Service | Purpose | M4 status |
| --- | --- | --- |
| **Auth0** | Login / JWT for API | Integrated (SPA + API `validateToken`) |
| **Google Maps / Places (New)** | Map page, location picker | Integrated (`VITE_GOOGLE_MAPS_API_KEY`) |
| **MongoDB** | Primary data store | Integrated via Docker Compose |
| **AWS S3** | Photo storage (presigned) | Integrated — shared album per pullup: upload/view/download/delete/react |

---

## Test coverage entering M4

| Layer | Command | Cases |
| --- | --- | --- |
| API — Mocha/Chai/Supertest (in-memory Mongo) | `cd PullUp/api && npm test` | **69** |
| Frontend unit — Vitest | `cd PullUp/front-end && npm test` | **27** |
| Frontend E2E — Playwright (ephemeral Docker stack) | `cd PullUp/front-end && npm run test:e2e` | smoke + authenticated + mutating |
| API coverage — c8 (local, no CI gate) | `cd PullUp/api && npm run test:coverage` | ~81% lines |

Details and manual procedures: [test-plan.md](./test-plan.md).

**Open testing gaps:** no XSS/sanitization suite; ≥70% coverage CI gate still future ([CPS-54](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-54/set-up-jenkins-pipeline)); S3/Maps flows remain partly manual.

---

## Bug list plan (toward M5)

Bugs live as **GitHub Issues** (P0–P5; New / Open / Closed / Won't-Fix). M4 emphasizes outstanding + closed bugs and a plan so **all bugs are resolved or closed during M5**. If feature work still competes with bugs, cut scope with the TA before Final.

---

## Explicitly removed from scope

| Feature | Notes |
| --- | --- |
| Notifications / notifications inbox | Dropped in M3 — no system notifications, invitee-on-create alerts, or host plus-one approval notifications |
| Suggested Friends / mutual-friend suggestions | Dropped in M3 — Friends page covers add-by-username + friend requests only |

## Stretch goals (proposal) — out of M4 (optional for M5)

| Feature | Status |
| --- | --- |
| Shared expenses add-on | Not started |
| Car pool add-on | Not started |
| Tentative events | Not started |

---

## TA demo script (M4)

1. **Docker** — place Canvas env files → `cd PullUp && docker compose up --build` → http://localhost:5173  
2. **Auth0** — log in; complete onboarding if needed  
3. **Create pullup** — valid create; confirm creator is the logged-in user on detail  
4. **Host controls** — Edit visible for host; **Delete** removes the pullup  
5. **Friends / circles** — send/accept request; create/edit/delete circle  
6. **Plus-one** — as RSVP'd attendee, Invite Plus-One → Confirm  
7. **Map** — open `/map`; confirm upcoming pullups with locations plot (needs Maps API key)  
8. **Shared album** — Home → album card → upload JPEG/PNG; view / download / delete / react  
9. **Profile** — open Profile; logout  
10. **Automated tests** — `cd PullUp/api && npm install && npm test` (69 passing); `cd PullUp/front-end && npm test` (27 passing)  
11. **XSS assessment** — see [README](../README.md#xss-security-assessment)

---

## Document history

| Date | Author | Change |
| --- | --- | --- |
| 2026-07-25 | Team 10 (David) | Initial M4 beta scope — Canvas grading, XSS focus, M3 carry-over, M5 cut decisions |
| 2026-07-25 | Team 10 (David) | Corrected M4 = Beta (not Final); Final is M5 |
| 2026-08-07 | Team 10 (David) | Marked historical; pointer to [m5-scope.md](./m5-scope.md) |
