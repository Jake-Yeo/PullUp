# PullUp — Technical Design (M1)

**Team PullUp:** Molly, Heaton, Daniel, Jake, David  
**Related docs:** [Team proposal](./team-10-proposal.md) · [M2 MVP scope (CPS-20)](./m2-mvp-scope.md) · [M3 alpha scope](./m3-alpha-scope.md) · [Pull-up elaboration](./pullup-elaboration.md) · [Test plan](./test-plan.md)

This document is the M1 technical design. **M2 delivery scope** is defined in [m2-mvp-scope.md](./m2-mvp-scope.md). **M3 alpha status** is defined in [m3-alpha-scope.md](./m3-alpha-scope.md). Sections marked **Implemented** reflect the codebase at the time of writing; prefer M3 scope/README for current TA-facing status.

---

## M2 MVP scope summary

See [m2-mvp-scope.md](./m2-mvp-scope.md) for full detail, grading breakdown, and Linear issue links.

| Category | M2 includes | Post-M2 |
| --- | --- | --- |
| **Non-trivial MVP** | Pull-up creation ([CPS-21](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-21/pull-up-creation-flow)), detail view ([CPS-22](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-22/pull-up-detail-view-host-attendee)), plus-one toggle/button ([CPS-23](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-23/plus-ones-invite-and-approval-flow)), dashboard ([CPS-24](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-24/my-pullup-dashboard)), social circles & friends ([CPS-25](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-25/social-circles-management), [CPS-26](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-26/friends-management)) | Shared album ([CPS-27](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-27/shared-album-upload-reactions-comments-moderation)), map ([CPS-40](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-40/map-stuff) stretch) |
| **Standard features (×3)** | Friend requests, pull-up CRUD, dashboard | Auth0 login, notifications, photo upload |
| **Explicitly cut from M2** | — | Invitee notifications on create; host plus-one approval; JWT/403 enforcement on API |

---

## Project summary

### Project description

PullUp is a social hangout app for Gen-Z and millennials who want to coordinate casual plans without the overhead of public event platforms. Users quickly share pullups — from studying at the library to birthday parties — with selected friends and social circles instead of broadcasting to a large feed.

### Inspirations

| Source | Borrowed elements |
| --- | --- |
| **Bounce** | RSVP lists and event photo albums |
| **Find My Friends / Life360 / Snap Maps** | Map view of where events are happening (via event location, not continuous location sharing) |
| **Facebook Events** | Deliberately avoided: heavyweight public events lost in feeds |
| **Partiful** | Low-friction event creation and sharing |

### Target users

Gen-Z and millennials coordinating spontaneous or small-group hangouts. **Minimum age: 16+.**

### Data collected, used, and stored

| Data type | Contents | Storage (target) |
| --- | --- | --- |
| **User** | Name, email, age, friends, social circles | MongoDB |
| **Pullup (event)** | Title, description, date/time, location, invitees, RSVP state, creator, album reference | MongoDB |
| **Social graph** | Friend connections, friend requests | MongoDB |
| **Photos** | Image files, uploader, timestamps, metadata | Amazon S3 (files) + MongoDB (references) — **Planned** |
| **Location** | Event coordinates; optional client geolocation to center map | Event location in MongoDB; user location not persisted |

### Non-trivial features

| Feature | Why non-trivial |
| --- | --- |
| Pullup creation & sharing | Core workflow; validation, moderation, invitee selection |
| Social circles | Group management, deduplicated invites, friend-removal side effects |
| Photo timeline | Upload, ordering, reactions, comments — **Post-M2** ([CPS-27](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-27/shared-album-upload-reactions-comments-moderation)) |
| Map view | Plot events, filters — **Stretch M2** ([CPS-40](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-40/map-stuff)) |
| Plus-one | Toggle + button states in M2; host approval — **Post-M2** ([CPS-23](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-23/plus-ones-invite-and-approval-flow)) |

### Standard features

User signup/login, dashboard, notifications, friend requests, creating/publishing pullups, photo upload, photo metadata parsing, and geolocation for events. See [team proposal — standard features](./team-10-proposal.md#standard-features).

### Risks

| Risk | Mitigation |
| --- | --- |
| **PII / minors (16+)** | Age acknowledged at signup (checkbox + terms); minimize collected data; no ID verification |
| **Inappropriate photos** | Flag/report flow; uploader attribution; album limited to invitees/attendees; host moderation — see [peer feedback](#peer-feedback) |
| **Location privacy** | Opt-in only; used to center map, not stored server-side; manual location search fallback |
| **Sensitive event data** | Pullups shared only with selected friends/circles, not platform-wide |

---

## Peer feedback

Responses from M1 design review (incorporated into this design and [pullup elaboration](./pullup-elaboration.md)).

### How will we verify that a user is 16+? — Will Chen

Age verification is limited to **terms of service** and a **signup checkbox** acknowledging the user is 16 or older. We do not collect date of birth or government ID — those approaches increase privacy risk and sensitive-data handling obligations.

### How will we handle inappropriate photos? — Kevin Shiao

1. **Flag image** — notifies the pullup host; host can remove the photo.
2. **Uploader attribution** — every photo is tagged with its uploader (not anonymous).
3. **Access control** — albums are visible only to invitees and attendees, not all platform users.

**Future extension:** a **report image** flow that opens a support ticket and temporarily hides the image pending manual review.

### What if the user doesn't want to share their location? — Ayush Srihari

Location is **opt-in only**. The map includes **search for a location** so the app works without device geolocation. Location data centers the map view only and is **not stored** on the server.

### Deleting and downloading photos — Kevin Shiao

- Uploaders can **delete their own** photos; they cannot delete others' photos.
- To remove someone else's photo, use **flag image** and ask the host to delete it.
- **Hosts** can delete any photo in their pullup album.
- All attendees can **download** individual photos or the full album.
- All attendees can **upload** photos.

### Integration with external social networks? — Andrew Black

**Removed from scope:** mutual-friend **suggested friends** (previously planned to speed onboarding). Friends are added via username search / friend requests only.

**Future extension (optional, not committed):** import contacts from OAuth providers if the user signed up with those credentials.

---

## Tech stack and architecture

### Current repository layout

```
team10/
├── doc/                    # Design and test documentation
├── PullUp/
│   ├── front-end/          # React + Vite SPA
│   ├── api/                # Node.js + Express REST API
│   ├── mongo/              # Seed scripts and DB config
│   └── compose.yml         # Docker Compose (frontend, api, mongo, mongo-express)
```

> Original design referenced `frontend/` and `backend/` folders. The implemented monorepo uses `PullUp/front-end` and `PullUp/api`.

### Frontend — **Implemented**

| Technology | Role |
| --- | --- |
| **React 19** | UI components |
| **Redux Toolkit** | Global state (user, friends) |
| **React Router** | `/`, `/friends`, `/pullups` |
| **Vite** | Dev server and build |
| **Custom CSS** | Component styling |

**Planned (per proposal):** Material UI, Tailwind CSS.

### Auth — **Planned**

Target: **Auth0** (or equivalent) with JWT in the `Authorization` header on API requests. Non-owners will receive **403** when attempting owner-only operations (e.g. deleting another user's pullup).

**Current dev workaround:** frontend loads a fixed seed user (`VITE_DEV_USER_ID=000000000000000000000001`) without login UI.

### Backend — **Implemented**

| Technology | Role |
| --- | --- |
| **Node.js + Express 5** | REST API on port **4000** |
| **Mongoose** | MongoDB ODM |
| **bad-words** | Pullup title/description moderation |
| **Docker** | Local multi-container dev |

### Database — **Implemented / Planned**

| Technology | Role | Status |
| --- | --- | --- |
| **MongoDB** (Atlas Local in Docker) | Users, pullups, friend requests, embedded albums | **Implemented** |
| **Amazon S3** | Photo object storage; MongoDB stores references | **Implemented** (presigned upload/download used by album UI) |

### Map — **Planned**

**Google Maps API** (or React Leaflet) for plotting invited pullups with Today / This Week / This Month filters.

### DevOps — **Planned**

| Tool | Intended use |
| --- | --- |
| **Jenkins** | Nightly builds, test orchestration, Discord notifications, QA deploy |
| **CI/CD** | ≥ 70% backend coverage gate (Mocha/Chai) |

### LLM use

| Use | Policy |
| --- | --- |
| **Boilerplate & mocking** | Speed up test scaffolding and mock data |
| **Known patterns** | Prompt + review for repetitive UI (e.g. counter button); PR review required |
| **Research** | Library discovery only — prompter must verify via independent search |

---

## Architecture diagram

```mermaid
flowchart LR
  subgraph client [Browser]
    FE[React front-end\n:5173]
  end
  subgraph docker [Docker Compose]
    API[Express API\n:4000]
    MDB[(MongoDB\nAtlas Local)]
    MEX[mongo-express\n:8081]
  end
  subgraph planned [Planned services]
    S3[Amazon S3]
    AUTH[Auth0]
    MAP[Google Maps API]
  end
  FE -->|REST JSON| API
  API --> MDB
  MEX --> MDB
  API -.-> S3
  FE -.-> AUTH
  FE -.-> MAP
```

### Docker services (`PullUp/compose.yml`)

| Service | Port | Purpose |
| --- | --- | --- |
| `frontend` | 5173 | Vite dev server |
| `api` | 4000 | Express API |
| `mongo` | (internal) | MongoDB with seed data |
| `mongo-express` | 8081 | Dev DB browser |

Start: `cd PullUp && docker compose up --build`

---

## RESTful API

### Authentication — **Planned**

All protected routes will require a JWT in the `Authorization` header. The server derives the caller's user ID and enforces ownership (e.g. only the pullup creator may `DELETE /pullups/:pullup_id`).

**Current milestone:** no JWT middleware; tests use explicit user IDs in URLs and bodies.

### Implemented routes

Base URL: `http://localhost:4000`

#### Pullups

| Method | Route | Description |
| --- | --- | --- |
| `POST` | `/pullups` | Create pullup. Body: `title`, `allowPlusOnes`, `creator`, `invitees[]`, `pullupDate`; optional `description`, `location` |
| `GET` | `/pullups/:pullup_id` | Get pullup document |
| `PATCH` | `/pullups/:pullup_id` | Update fields (`title`, `allowPlusOnes`, `description`, `location`) |
| `DELETE` | `/pullups/:pullup_id` | Delete pullup and invitee subdocuments |
| `GET` | `/pullups/:pullup_id/invitations` | List invitee user IDs |
| `POST` | `/pullups/:pullup_id/invitations` | Add invitees. Body: `{ "invitee_ids": ["..."] }` |
| `PATCH` | `/pullups/:pullup_id/invitations` | Remove invitees. Body: `{ "user_ids": ["..."] }` |
| `PATCH` | `/pullups/:pullup_id/invitations/:invitation_id` | Update RSVP. Body: `{ "rsvp": true \| false }` |
| `GET` | `/pullups/:pullup_id/rsvps` | List user IDs who RSVP'd |

#### Users

| Method | Route | Description |
| --- | --- | --- |
| `POST` | `/users` | Create user |
| `GET` | `/users/:user_id` | Get profile |
| `PATCH` | `/users/:user_id` | Update profile |
| `DELETE` | `/users/:user_id` | Delete user |
| `GET` | `/users/:user_id/friends` | List friend IDs |
| `POST` | `/users/:user_id/friends/:friend_id` | Send friend request |
| `DELETE` | `/users/:user_id/friends/:friend_id` | Remove friend |
| `GET` | `/users/:user_id/friend_requests?type=incoming\|outgoing` | List friend requests |
| `DELETE` | `/users/:user_id/friend_requests/:request_id?action=accept\|reject\|rescind` | Handle request |
| `GET` | `/users/:user_id/social_circles` | List circles |
| `POST` | `/users/:user_id/social_circles` | Create circle |
| `GET` | `/users/:user_id/social_circles/:social_circle_id` | Circle members |
| `PATCH` | `/users/:user_id/social_circles/:social_circle_id` | Update name or `{ "action": "add"\|"remove", "member_id" }` |
| `DELETE` | `/users/:user_id/social_circles/:social_circle_id` | Delete circle |
| `GET` | `/users/:user_id/rsvps?type=invitation\|rsvp` | Pullups invited to vs RSVP'd |
| `PATCH` | `/users/:user_id/rsvps/:pullup_id` | Accept invitation. Body: `{ "action": "accept" }` |

Manual examples: `PullUp/api/test/user-manual-tests.http`, `PullUp/api/test/pullup-manual-tests.http`.

### Planned routes

These were in the original API design and remain targets for later milestones:

| Area | Routes (summary) |
| --- | --- |
| **Photos** | `/pullups/:pullup_id/photos`, `/photos/:photo_id` — S3 presigned upload/download |
| **Comments** | `/photos/:photo_id/comments`, `/comments/:comment_id` |
| **Reactions** | `/photos/:photo_id/reactions`, `/reactions/:reaction_id` |
| **Reports** | `/photos/:photo_id/reports`, `/reports/:report_id` |
| **Notifications** | ~~`/users/:user_id/notifications`~~ — **removed from scope** |
| **Suggestions** | ~~`/users/:user_id/suggestions`~~ — **removed from scope** |
| **User pullups list** | `GET /users/:user_id/pullups` |

> **Naming note:** Social circles use `/social_circles` (not `/circles`). Friend requests use `/friend_requests` with `DELETE` + `action` query param (not `PATCH /friend_requests/:id`).

---

## Data model (MongoDB)

### Implemented schemas

#### User (`PullUp/api/models/User.js`)

| Field | Type | Notes |
| --- | --- | --- |
| `_id` | ObjectId | |
| `name` | String | Required |
| `email` | String | Required, unique |
| `age` | Number | Optional |
| `friends` | ObjectId[] | References to User |
| `socialCircles` | Embedded[] | `{ name, members[] }` — min 2 members enforced in controller |

#### FriendRequest (`PullUp/api/models/FriendRequest.js`)

| Field | Type |
| --- | --- |
| `requesterId` | ObjectId |
| `requesteeId` | ObjectId |

#### Pullup (`PullUp/api/models/Pullup.js`)

| Field | Type | Notes |
| --- | --- | --- |
| `title` | String | Required; moderated |
| `description` | String | Optional; moderated |
| `pullupDate` | Date | Required; cannot be in past |
| `allowPlusOnes` | Boolean | Required |
| `location` | `{ lat, lng }` | Optional |
| `creator` | ObjectId | Host |
| `invitees` | `{ inviteeId, rsvp }[]` | Embedded subdocuments |
| `album` | `{ photos[] }` | Stub for MVP |

#### Photo (stub — `PullUp/api/models/Photo.js`)

| Field | Type | Notes |
| --- | --- | --- |
| `creator` | ObjectId | Uploader |
| `s3FilePath` | String | S3 key — **Planned** wiring |

### Planned collections / fields

Comment, Reaction, Report, and Notification documents as described in the original design; stored in MongoDB with photos referenced via S3 URLs.

### Amazon S3 — **Planned**

Store JPEG/PNG objects; API returns presigned URLs for upload/download. MongoDB holds metadata and S3 path references only (avoids 16 MB document limit).

---

## Test coverage plan

Full TA runbook: **[test-plan.md](./test-plan.md)**. **M2 scope:** [m2-mvp-scope.md](./m2-mvp-scope.md) ([CPS-20](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-20/m2-mvp-prototype)). Summary below aligns with [CPS-18](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-18/technical-design-test-coverage-plan).

### Strategy

| Layer | Tooling | Coverage target |
| --- | --- | --- |
| Backend unit/integration | Mocha + Chai | ≥ 70% (CI gate — **Planned**) |
| Backend regression (interim) | `.http` REST Client suites | Key implemented routes |
| Frontend E2E | Manual QA + UAT; Selenium when stable | Core user flows |
| Third-party services | Mocked in tests | Auth0, S3, Maps not hit directly |

### Backend test plan

#### Implemented — test now (manual `.http` or future Mocha)

| Area | Cases |
| --- | --- |
| **Pullups** | Create (valid/invalid/past date/moderation), GET, PATCH, DELETE |
| **Invitations** | List, add, remove, RSVP via invitation ID |
| **RSVPs** | Host list; user accept via `/users/:id/rsvps/:pullup_id` |
| **Users** | CRUD profile |
| **Social circles** | CRUD, add/remove members |
| **Friends** | List, send request, accept/reject/rescind, remove |
| **Validation** | Missing fields → 400; invalid ObjectId → 400; not found → 404 |

#### Planned — when auth & media land

| Area | Cases |
| --- | --- |
| **Authentication** | Valid JWT → access; missing/invalid → 401 |
| **Authorization** | Non-owner DELETE/PATCH → 403 |
| **Photos** | Presigned URLs; uploader delete; host delete any |
| **Comments / reactions / reports** | CRUD + permission checks per [pullup elaboration](./pullup-elaboration.md) |
| **Notifications** | **Removed from scope** — do not implement / test |
| **Suggestions** | **Removed from scope** — do not implement / test |
| **Data validation** | XSS/injection sanitization on all string inputs |

### Frontend E2E flows

**M2 (test for grading):** see [test-plan.md §3](./test-plan.md#3-m2-feature-coverage-matrix) and [m2-mvp-scope.md](./m2-mvp-scope.md).

| # | Flow | M2 ([CPS-20](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-20/m2-mvp-prototype)) | Post-M2 |
| --- | --- | --- | --- |
| 1 | Registration & login (16+ checkbox) | Mock dev user only | Auth0 |
| 2 | Friend management | API + placeholder UI ([CPS-26](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-26/friends-management)) | — (Suggested Friends removed) |
| 3 | Social circles | API + placeholder UI ([CPS-25](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-25/social-circles-management)) | — |
| 4 | Pullup creation & sharing | **Required** ([CPS-21](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-21/pull-up-creation-flow)) | — |
| 5 | Detail view + RSVP | **Required** partial ([CPS-22](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-22/pull-up-detail-view-host-attendee)) | Backend 403 enforcement |
| 6 | Plus-ones | Toggle + button only ([CPS-23](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-23/plus-ones-invite-and-approval-flow)) | Host approval |
| 7 | Dashboard by date | **Required** partial ([CPS-24](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-24/my-pullup-dashboard)) | Filters |
| 8 | Photo timeline | — | [CPS-27](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-27/shared-album-upload-reactions-comments-moderation) |
| 9 | Map view | Stretch ([CPS-40](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-40/map-stuff)) | Filters |
| 10 | Notifications | **Removed from scope** | — |

Detailed step-by-step procedures for implemented flows are in [test-plan.md](./test-plan.md) §5–§6.

---

## Task assignment

| Team member | Role | Responsibilities |
| --- | --- | --- |
| **Heaton** | Full-stack developer | Assist frontend/backend leads; own end-to-end workflows once design stabilizes; support other leads as needed |
| **Molly** | Frontend lead | Lead UI implementation and UX improvements |
| **Jake** | Backend lead | APIs, server logic, database integration |
| **David** | QA / Test lead | Test plans, execution, bug tracking ([CPS-31](../.github/BUG_TRACKING.md)) |
| **Daniel** | DevOps lead | Deployment, Docker, CI/CD, database ops support |

All members contribute across the stack. Sprint tasks come from the Linear backlog per milestone.

---

## Document history

| Date | Change |
| --- | --- |
| 2026-06-18 | M1 technical design added to `/doc`; API and schema aligned with codebase; test coverage cross-linked to [test-plan.md](./test-plan.md) |
| 2026-06-18 | M2 MVP scope cross-linked via [m2-mvp-scope.md](./m2-mvp-scope.md) ([CPS-20](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-20/m2-mvp-prototype)) |
