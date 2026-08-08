# M3 Alpha Scope

**Team 10 · CPSC 455 · Milestone 3 (Alpha Release)**  
**Branch:** `Milestone3`  
**Status:** Historical — superseded by [M4 scope](./m4-scope.md) · [M5 Final scope](./m5-scope.md)  
**Related:** [README](../README.md) · [Test plan](./test-plan.md) · [M1 proposal](./team-10-proposal.md) · [Technical design](./technical-design.md) · [M2 MVP scope](./m2-mvp-scope.md)

This document is the source of truth for **what M3 includes** relative to the M1 design and M2 MVP. M3 expects most core functionality working, external services integrated, Docker-only TA deploy, Mocha/Chai API tests, and bugs filed as GitHub Issues.

---

## Grading alignment (M3)

| Component | Points | Deliverable |
| --- | --- | --- |
| Documentation | /5 | `Milestone3` branch README — [Milestone 3 Functionality](../README.md#milestone-3-functionality) |
| Docker | /5 | `cd PullUp && docker compose up --build` + Canvas `.env` zip |
| Milestone release | /20 | Core / non-trivial flows demoable (create, detail, friends/circles, map, Auth0) |
| Standard features | /5 | M1 standards mapped in README + below |
| Test plan | /10 | [test-plan.md](./test-plan.md) — automated + manual |
| Bug list | /5 | GitHub Issues (P0–P5, New/Open/Closed/Won't-Fix) |

---

## External services (integrated)

| Service | Purpose | M3 status |
| --- | --- | --- |
| **Auth0** | Login / JWT for API | Integrated (SPA + API `validateToken`) |
| **Google Maps / Places (New)** | Map page, location picker | Integrated (`VITE_GOOGLE_MAPS_API_KEY`) |
| **MongoDB** | Primary data store | Integrated via Docker Compose |
| **AWS S3** | Photo storage (presigned) | Integrated — shared album per pullup: upload/view/download/delete/react |

---

## Non-trivial / core features (M3)

| Feature | Type | M3 status | Demo notes |
| --- | --- | --- | --- |
| Pullup creation & sharing | Non-trivial | **Working** | Create modal → live `POST /pullups`; creator = logged-in user |
| Pullup detail (host/attendee) | Non-trivial | **Working** | Drawer; host Edit (`isHost`); location map; RSVP |
| Host Edit (fields + invitees + location) | Non-trivial | **Working** | `updatePullup` + `updateInvitations` |
| Plus-ones | Non-trivial | **Working** (invite UI); host approval **removed from scope** | Attendee Confirm → `POST .../invitations` |
| Social circles | Non-trivial | **Working** | Create / edit / delete / members on Friends page |
| Friends management | Non-trivial | **Working** | Send / accept / reject / remove |
| Map view of events | Non-trivial | **Working** | `/map` with date filters; real user RSVPs |
| Auth0 login | Non-trivial | **Working** | Auth page, protected routes, Bearer tokens |
| Pullup delete | Standard (CRUD) | **Partial** at M3 | API yes; UI delete control shipped in M4 |
| Shared album / photos | Non-trivial | **Working** | Dashboard cards → `/album/:id`; upload/view/download/delete/react via S3 |

---

## Standard features (M1 list → M3)

| Feature | M3 status |
| --- | --- |
| User signup and login | **Met** (Auth0 + onboarding) |
| Dashboard view of events | **Met** |
| Friend requests | **Met** |
| Creating and publishing events | **Met** |
| Geolocation support for events | **Met** (Maps + location fields) |
| Photo upload | **Met** (album UI + S3) |
| Parse photo metadata for timeline | **Not met** |
| Notifications | **Removed from scope** |

---

## Stretch goals (proposal) — out of M3

| Feature | Status |
| --- | --- |
| Shared expenses add-on | Not started |
| Car pool add-on | Not started |
| Tentative events | Not started |

## Explicitly removed from scope

| Feature | Notes |
| --- | --- |
| Notifications / notifications inbox | Dropped — no system notifications, invitee-on-create alerts, or host plus-one approval notifications |
| Suggested Friends / mutual-friend suggestions | Dropped — Friends page covers add-by-username + friend requests only |

---

## Fixes carried into M3 (identity / mock cleanup)

Hardcoded `MOCK_USER` / `DEV_USER_ID` usage that broke real-user flows was cleaned up on the alpha branch:

- Create pullup payload uses Redux `currentUser._id` as `creator`
- Maps page loads RSVPs for the logged-in user (no 403 on mock Alice ID)
- Pullup details `isHost` compares creator to `currentUser._id`
- Dead `DEV_USER_ID` imports removed from Dashboard / Pullups pages

Mock friend/circle fixtures remain only behind `isMockApiEnabled()` for local mock-API mode.

---

## TA demo script (M3)

1. **Docker** — place Canvas env files → `cd PullUp && docker compose up --build` → http://localhost:5173  
2. **Auth0** — log in; complete onboarding if needed  
3. **Create pullup** — valid create; confirm creator is the logged-in user on detail  
4. **Host controls** — Edit visible for host; RSVP as invitee on another account if available  
5. **Friends / circles** — send/accept request; create/edit/delete circle  
6. **Plus-one** — as RSVP’d attendee, Invite Plus-One → Confirm  
7. **Map** — open `/map`; confirm upcoming pullups with locations plot (needs Maps API key)  
8. **Shared album** — Home → album card → upload JPEG/PNG; view / download / delete / react  
9. **Profile** — open Profile; logout  
10. **Automated tests** — `cd PullUp/api && npm install && npm test` (21 passing at M3; 69 as of M4 — see [test-plan.md](./test-plan.md))

---

## Document history

| Date | Author | Change |
| --- | --- | --- |
| 2026-07-12 | Team 10 (David) | Initial M3 alpha scope for Milestone 3 branch |
| 2026-07-12 | Team 10 (David) | Aligned with test-plan audit: friends/circles/invite Confirm/edit location Working; pullup delete + album Partial |
| 2026-07-12 | Team 10 (David) | Notifications marked **removed from scope** (not deferred) |
| 2026-07-12 | Team 10 (David) | Shared album marked Working (upload/view/download/delete/react) |
