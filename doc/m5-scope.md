# M5 Scope

**Team 10 · CPSC 455 · Milestone 5 (Final Release)**  
**Branch:** `FinalRelease`  
**Due:** Friday Aug 7, 2026 by 11:59 p.m. · **Points:** 50  
**Related:** [README](../README.md) · [Test plan](./test-plan.md) · [M4 beta scope](./m4-scope.md) · [M3 alpha scope](./m3-alpha-scope.md) · [Technical design](./technical-design.md) · [M1 proposal](./team-10-proposal.md)

This document is the source of truth for **what the Final Release includes** relative to M0/M1 goals and the M4 beta. M5 expects the application **complete**: outstanding features finished, dropped, or changed with an explanation in the README. Teams wrap up bugs, polish, and testing for the WS7 demo — **not** adding new features.

**No Team Grace Days** for M5. Deliver `FinalRelease` by the deadline. Late next day (WS7) → 50% penalty; after demo day → zero. Do **not** push changes to `FinalRelease` after the deadline (last change date is used for grading). Last-minute issues: contact the TA and record changes in a Canvas comment.

---

## Grading alignment (M5)

| Component | Points | Deliverable |
| --- | --- | --- |
| Documentation | /15 (5+5+3+2) | README: [Goals](../README.md#goals), [Key Features](../README.md#key-features) (+ screenshots), [Non-Trivial Features](../README.md#non-trivial-features), [Milestone 5 / Final Release](../README.md#milestone-5--final-release) |
| Docker | /5 | `cd PullUp && docker compose up --build` + Canvas `.env` zip; URL/ports + how to use |
| Milestone release | /5 | Core / main functionality feature-complete and demoable |
| Test plan | /5 | [test-plan.md](./test-plan.md) — automated + manual for TA |
| Bug list | /10 | GitHub Issues: P0–P1 resolved; P2–P3 resolved or Won't-Fix; other bugs resolved or noted |
| Demo (WS7) | /10 | 5-minute presentation + live demo to industry judges |

---

## What changed since M4

| Area | M4 state | M5 (Final) state |
| --- | --- | --- |
| Core / standard features | Feature-complete for beta | **Complete** — no new features; polish + bug fixes only |
| Docker seed (`mongo/init.js`) | Alice / Charlie display names; simpler Morning Run invitees | **Updated for demo** — display names David / Heaton; richer friends/circles; Morning Run plus-ones (`extendedBy`); dates pushed to Aug–Sep 2026 |
| Photo metadata timeline | Buggy. Was ordered by upload order | **Complete** — Shared album photos are sorted in ascending order based on EXIF metadata for `dateTaken` when available to parse. Otherwise, the upload time is used as a fallback |
| Stretch (expenses / car pool / tentative) | Not started | **Not completed** — out of Final scope |
| Notifications / Suggested Friends | Dropped in M3 | Still out of scope |
| Bug list | Burn-down + M5 plan | P0–P1 must be closed; P2–P3 closed or Won't-Fix; P4–P5 closed or noted |
| Docs | M4 Functionality + XSS | Goals, Key Features (+ screenshots), Non-Trivial status, Final Release section |
| Tests | 69 API + 27 Vitest + Playwright | Same suite maintained; [test-plan.md](./test-plan.md) updated for Final |

---

## Goals vs M0/M1 (summary)

Original goal (M0/M1): a low-friction private hangout app — create/share pullups with friends and circles, map of invited events, shared photos, plus-ones — without heavyweight public event platforms.

| Outcome | Notes |
| --- | --- |
| **Met** | Auth0 signup/login, dashboard, friends/requests, create/publish pullups, geolocation/Maps, photo upload (S3 album), social circles, plus-ones, host edit/delete, EXIF photo-metadata timeline |
| **Deviated / dropped** | Notifications inbox; Suggested Friends; host plus-one approval via notifications |
| **Exceeded** | Plus-one `extendedBy` attribution; shared album reactions; Docker-only TA deploy; Mocha + Vitest + Playwright coverage beyond early plans |
| **Stretch** | Shared expenses, car pool, tentative events — **none completed** for Final |

Full narrative: [README § Goals](../README.md#goals).

---

## Non-trivial features — final status

| Feature | Final status | Notes |
| --- | --- | --- |
| Pullup creation & sharing | **Completed** | Live create → DB; creator = logged-in user |
| Pullup detail (host/attendee) | **Completed** | Drawer; RSVP; only host can edit; location map |
| Pullup CRUD | **Completed** | Done... not much else to say |
| Plus-ones | **Completed** | Fully implemented. Friends of the host can invite plus-ones to the pull-up even if the person they want to invite aren't friends with the host (yet!). |
| Social circles & Sharing events to social circles | **Completed** | Support of all CRUD operations |
| Friends management | **Completed** | Send / accept / reject / remove |
| Map view of events | **Completed** | Map page showing pins of nearby Pullups that are clickable to open Pullup details. Pullup details drawer also includes an embedded map for quicker viewing of the pullup location|
| Shared album / photos | **Completed** | Upload/view/download/delete/reactions supported. Each Pullup has an associated shared album. Change was added during M5 to support multi-image uploads (up to a limit of 5 per batch). Nav buttons in the expanded photo view was added too for easier navigation between photos in an album as a nice QOL improvement. The photo with the earliest dateTaken is used as the default cover photo for pullups and the shared album|
| Photo timeline by EXIF metadata | **Completed** | Photos in a shared album are sorted in ascending order of `dateTaken` |
| Notifications | **Dropped** | Scoped out since M3 |
| Comments on Photos | **Dropped** | Scoped out since M3 |
| Suggested Friends | **Dropped** | Scoped out since M3 |

---

## Standard features (M1 → Final)

| Feature | Final status |
| --- | --- |
| User signup and login | **Met** (Auth0 + onboarding) |
| Dashboard view of events | **Met** |
| Friend requests | **Met** |
| Creating and publishing events | **Met** |
| Geolocation support for events | **Met** |
| Photo upload | **Met** |
| Photo timeline by EXIF metadata | **Met** | 
| Notifications | **Dropped** — incomplete; labeled in README |

---

## Stretch goals (M0) — Final

| Feature | Status |
| --- | --- |
| Shared expenses add-on | **Not completed** |
| Car pool add-on | **Not completed** |
| Tentative events | **Not completed** |

Per Canvas: completed stretch goals must be called out in the README. **None** of the M0 stretch goals shipped; they remain future work, not graded as missing core.

---

## Bug list requirements (Final)

Bugs live as **GitHub Issues** (P0–P5; New / Open / Closed / Won't-Fix).

| Severity | M5 expectation |
| --- | --- |
| **P0–P1** | Must be **resolved** (Closed) |
| **P2–P3** | Resolved **or** marked **Won't-Fix** with reason |
| **P4–P5 / other** | Resolved **or** notes explaining why not fixed for Final |

See [README § Bug List](../README.md#bug-list) for the current inventory. Before merging to `FinalRelease`, close or Won't-Fix every open issue (including #151 CSP, #154 `robots.txt`, and other M5 TODOs listed in the README).

---

## External services

| Service | Purpose | Final status |
| --- | --- | --- |
| **Auth0** | Login / JWT for API | Integrated |
| **Google Maps / Places (New)** | Map page, location picker | Integrated (`VITE_GOOGLE_MAPS_API_KEY`) |
| **MongoDB** | Primary data store | Integrated via Docker Compose |
| **AWS S3** | Photo storage (presigned) | Integrated — shared album per pullup |

---

## Test coverage (Final)

| Layer | Command | Cases |
| --- | --- | --- |
| API — Mocha/Chai/Supertest (in-memory Mongo) | `cd PullUp/api && npm test` | **69** |
| Frontend unit — Vitest | `cd PullUp/front-end && npm test` | **27** |
| Frontend E2E — Playwright (ephemeral Docker stack) | `cd PullUp/front-end && npm run test:e2e` | smoke + authenticated + mutating |
| API coverage — c8 (local, no CI gate) | `cd PullUp/api && npm run test:coverage` | ~81% lines |

Details: [test-plan.md](./test-plan.md).

## TA demo script (M5 Final)

1. **Docker** — place Canvas env files → `cd PullUp && docker compose up --build` → http://localhost:5173  
2. **Auth0** — log in as seed **David** (`alice@example.com` / `alice`); onboarding only if needed  
3. **Seeded Morning Run** — open hosted pullup; show RSVPs + plus-ones (`extendedBy` Heaton → Bobby, Diana → Avery)  
4. **Host controls** — Edit + **Delete** (or create a throwaway pullup first if you need to keep seed data)  
5. **Friends / circles** — David's Run Club / Study Buddies / Weekend Crew; accept Joey’s request if demoing requests  
6. **Plus-one** — as Heaton (RSVP’d) on a plus-ones-allowed pullup → Invite Plus-One → Confirm  
7. **Map** — `/map` upcoming located pullups (Morning Run, Movie Night; needs Maps API key)  
8. **Shared album** — upload JPEG/PNG; view / download / delete / react  
9. **Profile** — open Profile (display name **David**); logout  
10. **Automated tests** — `cd PullUp/api && npm install && npm test` (69); `cd PullUp/front-end && npm test` (27)  
11. **Docs** — Goals / Key Features / Non-Trivial / Milestone 5 in README; this scope file

---

## Explicitly removed from Final scope

| Feature | Notes |
| --- | --- |
| Notifications / notifications inbox | Dropped in M3 |
| Suggested Friends / mutual-friend suggestions | Dropped in M3 |
| Shared expenses / car pool / tentative events | Stretch — not started; not in Final |

---

## Document history

| Date | Author | Change |
| --- | --- | --- |
| 2026-08-07 | Team 10 (David) | Initial M5 Final Release scope from Canvas grading + carry-over from M4 |
| 2026-08-07 | Team 10 (David) | Documented updated Docker seed (David/Heaton, Morning Run plus-ones) |
