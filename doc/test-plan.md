# PullUp — Test Plan

**Team 10 · CPSC 455 · Milestone deliverable**  
**Current milestone:** **Milestone 5 (Final Release)** — see [m5-scope.md](./m5-scope.md) · [README Milestone 5](../README.md#milestone-5--final-release)  
**Previous:** [M4 beta scope](./m4-scope.md) · [M3 alpha scope](./m3-alpha-scope.md) · [CPS-20 — M2 MVP Prototype](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-20/m2-mvp-prototype)  
**Branch:** `FinalRelease` · **No Team Grace Days**  
**Aligned with:** [CPS-18 — Test Coverage Plan](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-18/technical-design-test-coverage-plan) · [Technical design](./technical-design.md)

This document is the TA-facing test plan. **§0** is the Milestone 5 (Final) runbook (coverage matrix, smoke tests, demo). Sections **§1–§9** keep detailed API/UI procedures. Feature-level wording describes the M3+ baseline that Final inherits; M4/M5 deltas are noted where relevant.

---



## 0. Milestone 5 (Final) — TA quick runbook



### 0.1 Goals


| Layer             | Approach                                                                                       | M5 (Final) status                                                         |
| ----------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| **Backend / API** | Mocha + Chai + Supertest + mongodb-memory-server                                               | `npm test` in `PullUp/api` (69 cases)                                     |
| **Frontend / UI** | Vitest (unit) + Playwright (smoke + Auth0 storageState + mutating on ephemeral DB) + Manual QA | `npm test` / `npm run test:e2e` in `PullUp/front-end`; UI smoke §0.4 + §6 |
| **Bugs**          | GitHub Issues                                                                                  | P0–P1 Closed; P2–P3 Closed or Won't-Fix; others Closed or noted           |




### 0.2 Environment (Docker only)

1. Place Canvas `.env` files per [README](../README.md#env-files).
2. Start:

```bash
cd PullUp
docker compose up --build
```


| Service       | URL                                            |
| ------------- | ---------------------------------------------- |
| Frontend      | [http://localhost:5173](http://localhost:5173) |
| API           | [http://localhost:4000](http://localhost:4000) |
| Mongo Express | [http://localhost:8081](http://localhost:8081) |




### 0.2.1 Seeded Auth0 test users (UI login)

Seeded Mongo users (`PullUp/mongo/init.js`) are also Auth0 accounts. **Display names** were updated for the Final demo; **Auth0 email + password are unchanged**.

- **Email:** the address below  
- **Password:** Auth0 password (original account name in lowercase — e.g. still `alice` / `charlie`, not `david` / `heaton`)


| Display name | Email                 | Auth0 password | Mongo `_id`                | Username      |
| ------------ | --------------------- | -------------- | -------------------------- | ------------- |
| David        | `alice@example.com`   | `alice`        | `000000000000000000000001` | BorderAlice   |
| Bobby        | `bobby@example.com`   | `bobby`        | `000000000000000000000002` | PainterBob    |
| Heaton       | `charlie@example.com` | `charlie`      | `000000000000000000000003` | SingerCharlie |
| Joey         | `joey@example.com`    | `joey`         | `000000000000000000000004` | HungryJoey    |
| Diana        | `diana@example.com`   | `diana`        | `000000000000000000000005` | PrincessDiana |
| Avery        | `avery@example.com`   | `avery`        | `000000000000000000000006` | IvyAvery      |


**Recommended for demos:** start as **David** (`alice@example.com` / `alice`) — richest seed (friends, circles, hosted Morning Run with plus-ones). Use **Heaton** (`charlie@example.com` / `charlie`) as a second account for invitee / RSVP behavior.

### 0.3 Automated tests — required for Final (M5)



#### Backend (Mocha / Chai)

Docker is **not** required for unit/integration tests (in-memory Mongo).

```bash
cd PullUp/api
npm install
npm test
```

**Expected:** Mocha summary with all tests passing (zero failures). 69 cases across unit + integration.

Coverage report (local; CI gate deferred — CPS-54):

```bash
npm run test:coverage
```


| Suite                            | Path                                   |
| -------------------------------- | -------------------------------------- |
| Unit — moderation                | `test/unit/moderateContent.test.js`    |
| Unit — validators                | `test/unit/validators.test.js`         |
| Integration — users              | `test/integration/users.test.js`       |
| Integration — pullups            | `test/integration/pullups.test.js`     |
| Integration — friends            | `test/integration/friends.test.js`     |
| Integration — circles            | `test/integration/circles.test.js`     |
| Integration — user RSVPs         | `test/integration/rsvps.test.js`       |
| Integration — invitations        | `test/integration/invitations.test.js` |
| Integration — photos (mocked S3) | `test/integration/photos.test.js`      |
| Integration — validation         | `test/integration/validation.test.js`  |


In `NODE_ENV=test`, Auth0 JWT middleware is bypassed; use `x-test-auth-id` (see `test/helpers/auth.js` + `middleware/validators.js`) so tests do not need a live Auth0 tenant. Ownership **403** cases are covered for friends, circles, RSVPs, and pullup delete.

Optional full Docker API regression:

```bash
cd PullUp/api
npm run test:api
```

Or open `test/user-manual-tests.http` and `test/pullup-manual-tests.http` with VS Code REST Client against a running stack (§4.1).

#### Frontend (Vitest)

```bash
cd PullUp/front-end
npm install
npm test
```

**Expected:** Vitest summary with all tests passing. Covers pure libs (`validatePullupForm`, `filterPullupsByDate`, `formatPullup`, `moderatePullupContent`), `friend` / `pullup` Redux reducers, and the `friends` API client (mocked `secureFetch`).

#### Frontend (Playwright smoke)

**Default:** `npm run test:e2e` brings up an **ephemeral** Docker Compose stack (`[PullUp/compose.e2e.yml](../PullUp/compose.e2e.yml)`), reseeds Mongo from `init.js` (no persistent volumes), runs Playwright, then tears the stack down. Ports **5173 / 4000** are reused — stop the normal dev stack first (`cd PullUp && docker compose down`) if those ports are busy.

Set Auth0 e2e credentials (seed David / `alice@example.com` — §0.2.1) in `PullUp/front-end/.env` (see `.env.example`):

```
E2E_AUTH0_EMAIL=alice@example.com
E2E_AUTH0_PASSWORD=alice
```

Then:

```bash
cd PullUp/front-end
npm install
npx playwright install chromium   # first time only / after Playwright upgrades
npm run test:e2e
```

**Fast iteration** (no reseed; against whatever stack is already on `:5173`):

```bash
npm run test:e2e:dev
```

**Expected:** Chromium suite passes:

- **setup** — one-time Auth0 Universal Login; writes `e2e/.auth/user.json` (gitignored)
- **chromium** — logged-out smoke (M3-UI-1): `/` and `/friends` redirect to `/auth`; auth page shows Log In / Sign Up
- **chromium-authenticated** — reuses `storageState`: dashboard loads, sidebar nav (Home / Friends / Pullups / Map / Profile), logout → `/auth` (M3-UI-2 / M3-UI-10)
- **chromium-mutating** — fresh seed assumed: create pullup with invitee (M3-UI-3); accept Joey’s friend request; create + delete a circle (M3-UI-8)

If Auth0 Universal Login UI differs from the tenant default, tweak selectors in `e2e/auth.setup.ts`. Map markers and album/photo (S3) flows stay manual (§0.4, §6); see §4.3.

### 0.4 Final (M5) feature coverage (current codebase)


| Feature                                       | API | UI  | Notes                                                                  |
| --------------------------------------------- | --- | --- | ---------------------------------------------------------------------- |
| Auth0 login + onboarding                      | ✓   | ✓   | Protected routes; Bearer via `secureFetch`                             |
| Create pullup                                 | ✓   | ✓   | Creator = Redux `currentUser._id`                                      |
| Detail view (host / attendee)                 | ✓   | ✓   | `isHost` vs logged-in user; location map + label                       |
| Host Edit (title/date/desc/location/invitees) | ✓   | ✓   | `updatePullup` + `updateInvitations`                                   |
| Plus-one invite (attendee)                    | ✓   | ✓   | Confirm → `POST .../invitations`; host approval **removed from scope** |
| Dashboard / Pullups lists                     | ✓   | ✓   | `upcoming` + `hosted` RSVP lists                                       |
| Friends (send / accept / reject / remove)     | ✓   | ✓   | Friends page                                                           |
| Social circles (create / edit / delete)       | ✓   | ✓   | Friends page                                                           |
| Maps page                                     | ✓   | ✓   | Real user RSVPs; date filters                                          |
| Profile + logout                              | ✓   | ✓   | Sidebar Profile                                                        |
| Pullup delete                                 | ✓   | ✓   | Host detail drawer → Delete (UI shipped in M4)                         |
| Shared album / photos                         | ✓   | ✓   | Dashboard → `/album/:id`; upload/view/download/delete/react (S3)       |
| Notifications                                 | —   | —   | **Dropped for Final**                                                  |
| Suggested Friends                             | —   | —   | **Dropped for Final**                                                  |




### 0.5 Manual UI smoke tests (Final)

Log in via Auth0 as a seed user (§0.2.1) before UI steps that need an account. IDs keep the M3-UI prefix for continuity with automated E2E names.


| #        | Steps                                                                                      | Expected                                                                              |
| -------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| M3-UI-1  | Open [http://localhost:5173](http://localhost:5173) while logged out                       | Redirect to `/auth`                                                                   |
| M3-UI-2  | Log in as e.g. `alice@example.com` / `alice`                                               | Dashboard as **David** (seed profiles skip onboarding)                        |
| M3-UI-3  | Create a pullup with title/date/time + ≥1 invitee                                          | Success toast; appears on Home / Pullups; creator is logged-in user                   |
| M3-UI-4  | Open that pullup as host                                                                   | **Edit** and **Delete** visible; location shows map + “Open in Google Maps” when coords exist |
| M3-UI-5  | Host **Edit** → change title/location/invitees → save                                      | `PATCH` succeeds; detail reflects changes                                             |
| M3-UI-6  | As RSVP’d attendee on a plus-ones-allowed pullup → **Invite Plus-One** → Confirm           | `POST /pullups/:id/invitations`; invitees update (`extendedBy` set)                   |
| M3-UI-7  | Open `/map` (with Maps API key)                                                            | No 403 on `/users/<yourId>/rsvps?type=upcoming`; markers for located upcoming pullups |
| M3-UI-8  | Friends → accept/reject a request; create/edit/delete a circle                             | Changes persist after refresh                                                         |
| M3-UI-9  | Home → open a **Pullup Albums** card → **Upload Photo** (JPEG/PNG ≤5 MB); react on a photo | Photo appears on `/album/:id`; download/delete/react work                             |
| M3-UI-10 | Profile → logout                                                                           | Return to auth; protected routes blocked                                              |
| M5-UI-11 | Host **Delete** on a pullup you created                                                    | Pullup removed from lists                                                             |


Detailed procedures: §6 (use Auth0 identity, not the old mock Alice auto-login).

### 0.6 Final demo checklist (TA / WS7 practice)


| #   | What to show                                                                       | Type               |
| --- | ---------------------------------------------------------------------------------- | ------------------ |
| 1   | `docker compose up --build` → app loads                                            | Docker             |
| 2   | Auth0 login (seed David — `alice@example.com` / `alice`)                                   | Non-trivial        |
| 3   | Create pullup (validation + moderation)                                            | Non-trivial / Core |
| 4   | Host detail + Edit + Delete (incl. location)                                       | Non-trivial        |
| 5   | Dashboard / My Pullups lists                                                       | Standard           |
| 6   | Friends (send/accept) + circles CRUD                                               | Non-trivial        |
| 7   | Plus-one invite Confirm (attendee)                                                 | Non-trivial        |
| 8   | Map with filters                                                                   | Non-trivial        |
| 9   | Shared album upload / view / delete / react                                        | Non-trivial        |
| 10  | `npm test` green in `PullUp/api` (69 cases) + `PullUp/front-end` Vitest (27 cases) | Test plan          |
| 11  | README Goals / Key Features / Non-Trivial / Milestone 5                            | Documentation      |




### 0.7 Known gaps (not missing bugs if documented)


| Item                                          | Notes                                            |
| --------------------------------------------- | ------------------------------------------------ |
| Notifications / notifications inbox           | **Dropped for Final** — do not grade as missing  |
| Host plus-one approval (notification-based)   | **Dropped** with notifications                   |
| Suggested Friends / mutual-friend suggestions | **Dropped for Final** — do not grade as missing  |
| Parse photo metadata for timeline             | **Dropped for Final** — album by upload order    |
| M0 stretch (expenses / car pool / tentative)  | **Not completed** — out of Final scope           |


---



## 1. Scope and goals

M2 grading ([CPS-20](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-20/m2-mvp-prototype)) expects this plan to cover **MVP non-trivial features** and **2–3 standard features**. Scope is defined in [m2-mvp-scope.md](./m2-mvp-scope.md).


| Layer                     | Approach (per CPS-18)                                              | M2 status                                                             |
| ------------------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------- |
| **Backend / API**         | Mocha + Chai unit and integration tests; mock third-party services | `.http` suites + Mocha core suite (§4.2); full route port in progress |
| **Frontend / UI**         | Manual QA for M2 MVP + standard features                           | Checklists in §6 mapped to Linear issues                              |
| **Data / business logic** | Validation, storage, invariants at API layer                       | Pullup moderation, RSVPs, friends/circles (§5)                        |


**What to test for M2**


| CPS-20 component | Test focus in this doc                                                                                   |
| ---------------- | -------------------------------------------------------------------------------------------------------- |
| MVP (/20)        | §3 MVP table, §5–§6 for CPS-21–24, CPS-25–26                                                             |
| Standard (/10)   | §3 SF-1–SF-3, §5.1–§5.3, §6                                                                              |
| Test plan (/5)   | §4 automated + §5–§6 manual                                                                              |
| Bug list (/5)    | §8 — [CPS-31](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-31/bug-tracking-via-github-issues) |


Every bug should be filed via the [Bug Report](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/new/choose) GitHub template.

---



## 2. Test environment setup



### Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (Windows, macOS, or Linux)
- A REST client for API tests: [VS Code REST Client](https://marketplace.visualstudio.com/items?itemName=humao.rest-client) (recommended) or `curl`
- A modern browser (Chrome, Firefox, or Edge)



### Start the application

From the repository root:

```bash
cd PullUp
docker compose up --build
```

Wait until all services are healthy. Expected endpoints:


| Service       | URL                                            | Purpose                   |
| ------------- | ---------------------------------------------- | ------------------------- |
| Frontend      | [http://localhost:5173](http://localhost:5173) | React UI                  |
| API           | [http://localhost:4000](http://localhost:4000) | Express REST API          |
| Mongo Express | [http://localhost:8081](http://localhost:8081) | Dev DB browser (optional) |




### Seed data

MongoDB is seeded on first startup (`PullUp/mongo/init.js` — **Docker / TA source of truth**). Use these IDs in API/manual tests. (Mocha in-memory seed in `PullUp/api/test/helpers/seed.js` shares the same ObjectIds but may differ on display names / graph — prefer `init.js` for UI demos.)


| Entity                     | ID                         | Notes |
| -------------------------- | -------------------------- | ----- |
| David (`BorderAlice`)      | `000000000000000000000001` | Friends: Bobby, Heaton, Diana, Avery; 3 circles; hosts "Morning Run" |
| Bobby (`PainterBob`)       | `000000000000000000000002` | Friend of David; plus-one on Morning Run (`extendedBy` Heaton); hosts "Movie Night" |
| Heaton (`SingerCharlie`)   | `000000000000000000000003` | Friend of David (+ Bobby, Joey, Diana, Avery); RSVP'd to Morning Run; hosts "Study Session" |
| Joey (`HungryJoey`)        | `000000000000000000000004` | Friend of Heaton; sent friend request to David |
| Diana (`PrincessDiana`)    | `000000000000000000000005` | Friend of David (+ Avery); RSVP'd to Morning Run; extended Avery as plus-one |
| Avery (`IvyAvery`)         | `000000000000000000000006` | Friend of David; plus-one on Morning Run (`extendedBy` Diana) |
| David's Run Club           | `000000000000000000000011` | Circle with Bobby and Heaton |
| Study Buddies              | `000000000000000000000012` | Circle with Heaton and Diana |
| Weekend Crew               | `000000000000000000000013` | Circle with Heaton and Avery |
| Friend req. David → Bobby  | `000000000000000000000021` | Outgoing for David |
| Friend req. Joey → David   | `000000000000000000000022` | Incoming for David |
| Pullup "Morning Run"       | `000000000000000000000031` | David hosts (2026-09-09); Heaton + Diana RSVP'd; Bobby + Avery plus-ones; UBC Bookstore location |
| Pullup "Movie Night"       | `000000000000000000000032` | Bobby hosts (2026-08-23); David invited (not RSVP'd); Cineplex Fifth Avenue |
| Pullup "Study Session"     | `000000000000000000000033` | Heaton hosts (2026-09-23); David RSVP'd; no location |




### Dev user (UI)

**M3+:** The app uses **Auth0**. Log in as a seeded test user — see §0.2.1 (display name may differ from Auth0 password, e.g. David / `alice`). The logged-in user’s Mongo `_id` comes from Redux after Auth0 + profile load.

**M2 historical note:** Previously the frontend could load user `000000000000000000000001` via `VITE_DEV_USER_ID`. Compose still sets that env for local tooling, but identity-sensitive flows (create creator, map RSVPs, `isHost`) use Redux `currentUser._id`.

### Resetting state

To get a clean database, tear down volumes and restart:

```bash
cd PullUp
docker compose down -v
docker compose up --build
```

---



## 3. Feature coverage matrix (M2 issues → M3 status)

Originally scoped from [CPS-20](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-20/m2-mvp-prototype). **UI column reflects the current Milestone 3 codebase** (see also §0.4). Prefer §0 for TA alpha grading.

### MVP — non-trivial


| Issue                                                                                                   | Feature                       | API | UI  | Manual tests                                                                       |
| ------------------------------------------------------------------------------------------------------- | ----------------------------- | --- | --- | ---------------------------------------------------------------------------------- |
| [CPS-21](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-21/pull-up-creation-flow)              | Pull-up creation              | ✓   | ✓   | §5.4, §5.6–§5.7, §6.2–§6.3                                                         |
| [CPS-22](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-22/pull-up-detail-view-host-attendee)  | Detail view (host / attendee) | ✓   | ✓   | §5.4, §6.5 — host Edit; location display + PATCH; host invitee changes via Edit    |
| [CPS-23](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-23/plus-ones-invite-and-approval-flow) | Plus-ones (toggle + invite)   | ✓   | ✓   | §6.2 #UI-7, §6.6 — Confirm POSTs invitations; host approval **removed from scope** |
| [CPS-24](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-24/my-pullup-dashboard)                | Dashboard sorted by date      | ✓   | ✓   | §5.5 #29–32, §6.7                                                                  |
| [CPS-25](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-25/social-circles-management)          | Social circles                | ✓   | ✓   | §5.2, §6.4 — create / edit / delete wired                                          |
| [CPS-26](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-26/friends-management)                 | Friends management            | ✓   | ✓   | §5.3, §6.4 — send / accept / reject / remove wired                                 |




### Standard features


| ID   | Feature                        | API | UI      | Manual tests                                                                        |
| ---- | ------------------------------ | --- | ------- | ----------------------------------------------------------------------------------- |
| SF-1 | Friend requests & friends list | ✓   | ✓       | §5.3, §6.4                                                                          |
| SF-2 | Pull-up CRUD                   | ✓   | Partial | §5.4, §6.2, §6.5 — create / read / update in UI; **delete API-only** (no UI button) |
| SF-3 | Dashboard view of pullups      | ✓   | ✓       | §5.5 #29–32, §6.7                                                                   |




### Out of M2 scope (do not grade as missing)


| Item                                                                                                                                  | Reason                                                       |
| ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Auth0 login / JWT                                                                                                                     | **M3:** implemented — see §0. M2 used a mock/dev user        |
| Notifications (inbox, invitee-on-create, host plus-one approval)                                                                      | **Removed from scope** — do not grade as missing             |
| Shared album ([CPS-27](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-27/shared-album-upload-reactions-comments-moderation)) | **M3:** album UI Working (upload/view/download/delete/react) |
| Map view ([CPS-40](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-40/map-stuff))                                             | **M3:** in scope for alpha demo (`/map`)                     |


---



## 4. Automated tests



### 4.1 Current: API request suites (REST Client)

Two `.http` files document repeatable API scenarios. They are the primary automated-adjacent tests at this milestone.


| File                                       | Covers                                                                                                   |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| `PullUp/api/test/user-manual-tests.http`   | Users, social circles, friends, friend requests, user RSVPs (`invitation`, `rsvp`, `upcoming`, `hosted`) |
| `PullUp/api/test/pullup-manual-tests.http` | Pullup CRUD, invitations, RSVP by invitation                                                             |




#### How the TA runs them

1. Start the stack (§2).
2. Open either `.http` file in VS Code with the REST Client extension installed.
3. Click **Send Request** above each `###` block (or use the shortcut shown in the editor).
4. Inspect the response panel:
  - **2xx** — pass for happy-path cases
  - **4xx** — pass for validation / not-found cases where documented
  - **5xx** — fail; file a bug (CPS-31)

**Suggested order:** Run `user-manual-tests.http` first (uses stable seed IDs), then `pullup-manual-tests.http`. Some pullup tests create and delete data; re-seed (§2) if IDs drift.

#### Example (curl)

```bash
curl -s http://localhost:4000/users/000000000000000000000001 | jq .
```

Expected: JSON profile for David (`name: "David"`, username `BorderAlice`, etc.).

### 4.2 Mocha + Chai (backend)

Per [technical design § Test coverage](./technical-design.md#test-coverage-plan) and [CPS-53](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-53/set-up-mochachai-tests), backend unit and integration tests use **Mocha**, **Chai**, and **Supertest**, with **mongodb-memory-server** for an isolated test database (no Docker required). Target **≥ 70% coverage** via local `npm run test:coverage`; CI enforcement ([CPS-54](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-54/set-up-jenkins-pipeline)) remains future work.

#### Automated suite


| File                                              | Type        | Covers                                                            |
| ------------------------------------------------- | ----------- | ----------------------------------------------------------------- |
| `PullUp/api/test/unit/moderateContent.test.js`    | Unit        | Content moderation (§5.7)                                         |
| `PullUp/api/test/unit/validators.test.js`         | Unit        | ObjectId / photo upload / reaction validators                     |
| `PullUp/api/test/integration/users.test.js`       | Integration | User profile GET/PATCH (§5.1)                                     |
| `PullUp/api/test/integration/pullups.test.js`     | Integration | Pullup CRUD, validation, moderation (§5.4, §5.6–§5.7)             |
| `PullUp/api/test/integration/friends.test.js`     | Integration | Friends list, send/accept/reject/rescind/remove + 403 (§5.3)      |
| `PullUp/api/test/integration/circles.test.js`     | Integration | Social circle CRUD + 403 (§5.2)                                   |
| `PullUp/api/test/integration/rsvps.test.js`       | Integration | User RSVP list types + accept/reject + 403 (§5.5)                 |
| `PullUp/api/test/integration/invitations.test.js` | Integration | Pullup invitations + RSVP list + ownership 403 (§5.4)             |
| `PullUp/api/test/integration/photos.test.js`      | Integration | Upload/list/get/react/delete with mocked S3; mime/size validation |
| `PullUp/api/test/integration/validation.test.js`  | Integration | Invalid ObjectId → 400; not found → 404 (§5.6 #36–37)             |


Shared helpers: `test/helpers/setup.js` (in-memory Mongo + Express app), `test/helpers/seed.js` (same seed IDs as §2), `test/helpers/auth.js` (`x-test-auth-id` headers).

#### Implemented routes


| Area                                     | Key cases                                                                                    | Automated |
| ---------------------------------------- | -------------------------------------------------------------------------------------------- | --------- |
| `/pullups`                               | Valid create → 201; missing fields → 400; past date → 400; profanity → 400; GET/PATCH/DELETE | ✓ Mocha   |
| `/pullups/:id/invitations`               | List, POST add, PATCH remove, PATCH RSVP                                                     | ✓ Mocha   |
| `/pullups/:id/rsvps`                     | GET RSVP'd user ids                                                                          | ✓ Mocha   |
| `/users/:id`                             | Profile GET/PATCH                                                                            | ✓ Mocha   |
| `/users/:id/social_circles`              | CRUD, replace members                                                                        | ✓ Mocha   |
| `/users/:id/friends`, `/friend_requests` | Send, accept, reject, rescind, remove                                                        | ✓ Mocha   |
| `/users/:id/rsvps`                       | List invitations, RSVPs, upcoming, hosted; accept/reject                                     | ✓ Mocha   |
| `/pullups/:id/photos`, `/photos/:id`     | Presigned upload/download (mocked S3); delete; reactions; mime/size                          | ✓ Mocha   |
| Validators                               | Invalid ObjectId → 400; missing resource → 404                                               | ✓ Mocha   |
| Authorization                            | Non-owner mutate friends/circles/RSVPs/pullup → 403                                          | ✓ Mocha   |




#### Planned routes — still open


| Area                  | Key cases (from design)                                           |
| --------------------- | ----------------------------------------------------------------- |
| **Authentication**    | Valid JWT → access; missing/invalid → 401 outside `NODE_ENV=test` |
| `/photos/:id/reports` | Attendee report; host resolve/dismiss (if/when shipped)           |
| **Sanitization**      | XSS/injection rejected on all string inputs                       |


**Removed from scope:** `/users/:id/notifications` (system notifications) and `/users/:id/suggestions` (mutual-friend / Suggested Friends) — not planned for M3 or later milestones unless reintroduced.

#### How the TA runs them

```bash
cd PullUp/api
npm install
npm test
```

Expected output: Mocha reporter summary with passing tests and zero failures. Coverage report:

```bash
npm run test:coverage
```

Tests run against an in-memory MongoDB — **Docker is not required** for `npm test`. For full 40-case API regression against a running Docker stack:

```bash
npm run test:api
```

Or continue using the `.http` suites (§4.1) or `test/run-api-test.ps1` directly.

**Current status:** `npm test` runs **69** automated cases (unit + integration), including friends, circles, RSVPs, invitations (incl. plus-one `extendedBy`), photos (mocked S3), and ownership 403s. Manual `.http` / `test:api` suites remain useful for Docker stack smoke.

### 4.3 Frontend automation



#### Vitest (unit) — local

```bash
cd PullUp/front-end
npm install
npm test
```


| Area                | Path                                    |
| ------------------- | --------------------------------------- |
| Form / date helpers | `src/lib/validatePullupForm.test.ts`    |
| Map date filters    | `src/lib/filterPullupsByDate.test.ts`   |
| Card formatting     | `src/lib/formatPullup.test.ts`          |
| Content moderation  | `src/lib/moderatePullupContent.test.js` |
| Friend Redux slice  | `src/redux/friend/friendSlice.test.js`  |
| Pullup Redux slice  | `src/redux/pullup/pullupSlice.test.js`  |
| Friends API client  | `src/api/friends.test.js`               |


Optional local coverage: `npm run test:coverage`.

#### Playwright E2E (environment-heavy flows deferred)

Logged-out, Auth0 `storageState`, and mutating smoke live in `PullUp/front-end/e2e/` (`npm run test:e2e` uses ephemeral Compose — see §0.3). Map markers and S3 album flows remain manual (§0.4, §6).

### 4.4 Security testing (carried from M4 Beta)

XSS assessment was a graded M4 deliverable — see [README § XSS Security Assessment](../README.md#xss-security-assessment) and [XSS Vulnerability Assessment.pdf](./XSS%20Vulnerability%20Assessment.pdf). Still valid for Final; re-probe if major input surfaces change.

**Manual probes:** `<script>alert(123)</script>` and `<img src=x onerror=alert('hello!')>">` on signup/login (Auth0), create pullup (title/description/location), create circle, maps location, and profile (display name/username). **No script execution; no XSS-specific form changes.**

**Also covered in assessment / M4 hardening:** ReDoS on username regex (fixed via collation); profile character validation; ZAP findings #152/#153 resolved; #151 (`robots.txt`) / #154 (CSP) must be Closed or Won't-Fix for Final.

There is still **no automated sanitization suite** — `bad-words` covers profanity only.

---



## 5. Manual API test procedures

Detailed steps mirror `PullUp/api/test/*.http`. Each case lists **action**, **expected result**, and **seed dependency**.

### 5.1 User profile


| #   | Action                                                                                | Expected             |
| --- | ------------------------------------------------------------------------------------- | -------------------- |
| 1   | `GET /users/000000000000000000000001`                                                 | 200; David's profile |
| 2   | `PATCH /users/000000000000000000000001` with `{ "name": "David Updated", "age": 26 }` | 200; fields updated  |
| 3   | `GET` same user                                                                       | 200; reflects update |




### 5.2 Social circles


| #   | Action                                                                                                         | Expected                          |
| --- | -------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| 4   | `GET /users/000000000000000000000001/social_circles`                                                           | 200; includes Run Club            |
| 5   | `POST .../social_circles` with `{ "name": "New Gaming Group", "circleMembers": ["000000000000000000000003"] }` | 201; new circle id returned       |
| 6   | `GET .../social_circles/000000000000000000000011`                                                              | 200; member list includes Charlie |
| 7   | `PATCH` circle with `{ "action": "add", "member_id": "000000000000000000000002" }`                             | 200; Bobby added                  |
| 8   | `PATCH` with `{ "action": "remove", "member_id": "000000000000000000000003" }`                                 | 200; Charlie removed              |
| 9   | `DELETE .../social_circles/000000000000000000000011`                                                           | 200; circle removed               |




### 5.3 Friends and friend requests


| #   | Action                                                                    | Expected                                |
| --- | ------------------------------------------------------------------------- | --------------------------------------- |
| 10  | `GET /users/000000000000000000000001/friends`                             | 200; includes Bobby, Heaton, Diana, and Avery |
| 11  | `POST /users/000000000000000000000003/friends/000000000000000000000002`   | 201; Heaton → Bobby request (or 4xx if already friends — Heaton's seed friends include Bobby) |
| 12  | `GET .../friend_requests?type=incoming` (David)                           | 200; includes Joey's request            |
| 13  | `GET .../friend_requests?type=outgoing` (David)                           | 200; includes request to Bobby          |
| 14  | `DELETE .../friend_requests/000000000000000000000022?action=accept`       | 200; Joey becomes friend                |
| 15  | `DELETE .../friend_requests/000000000000000000000021?action=rescind`      | 200; David's request to Bobby withdrawn |
| 16  | `DELETE /users/000000000000000000000001/friends/000000000000000000000003` | 200; Charlie removed                    |




### 5.4 Pullups

Use a future `pullupDate` (ISO 8601). Example body for create:

```json
{
  "title": "Library Study Session",
  "description": "Quiet study at IKB",
  "allowPlusOnes": false,
  "location": { "lat": 49.26, "lng": -123.25 },
  "creator": "000000000000000000000001",
  "invitees": ["000000000000000000000002", "000000000000000000000003"],
  "pullupDate": "2026-12-01T18:00:00.000Z"
}
```


| #   | Action                                                                                     | Expected                      |
| --- | ------------------------------------------------------------------------------------------ | ----------------------------- |
| 17  | `POST /pullups` (body above)                                                               | 201; `{ "id": "<newId>" }`    |
| 18  | `GET /pullups/<newId>`                                                                     | 200; matches created fields   |
| 19  | `PATCH /pullups/<newId>` (update title, `pullupDate`, `allowPlusOnes: true`)               | 200; fields updated           |
| 20  | `GET /pullups/000000000000000000000031/invitations`                                        | 200; Bobby, Avery, David, Heaton, Diana ids |
| 21  | `POST /pullups/<newId>/invitations` with `{ "invitee_ids": ["000000000000000000000004"] }` | 201; Joey invited             |
| 22  | `PATCH .../invitations/<invitationId>` with `{ "rsvp": true }`                             | 200; RSVP updated             |
| 23  | `GET /pullups/<newId>/rsvps`                                                               | 200; includes RSVP'd user ids |
| 24  | `PATCH /pullups/<newId>/invitations` with `{ "user_ids": ["..."] }`                        | 200; invitations removed      |
| 25  | `DELETE /pullups/<newId>`                                                                  | 200; pullup deleted           |




### 5.5 User RSVPs (invitee perspective)


| #   | Action                                                                                               | Expected                                                                                                             |
| --- | ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| 26  | `GET /users/000000000000000000000002/rsvps?type=invitation`                                          | 200; includes Morning Run (Bobby is invitee / plus-one, already RSVP'd in seed)                          |
| 27  | `PATCH /users/000000000000000000000002/rsvps/000000000000000000000031` with `{ "action": "accept" }` | 200; updated pullup returned (idempotent if already RSVP'd)                                              |
| 28  | `GET .../rsvps?type=rsvp`                                                                            | 200; Morning Run listed as accepted                                                                                  |
| 29  | `GET /users/000000000000000000000001/rsvps?type=upcoming`                                            | 200; Morning Run, Movie Night, Study Session (David host/invitee/RSVP'd); `invitees.inviteeId` populated with `name` |
| 30  | `GET /users/000000000000000000000001/rsvps?type=hosted`                                              | 200; Morning Run only                                                                                                |
| 31  | `GET /users/000000000000000000000002/rsvps?type=upcoming`                                            | 200; includes Morning Run and Movie Night                                                                            |
| 32  | `PATCH /users/000000000000000000000002/rsvps/000000000000000000000032` with `{ "action": "reject" }` | 200; Bobby's RSVP on Movie Night set to `false`                                                                      |




### 5.6 Validation and error handling (API)


| #   | Action                                  | Expected                                      |
| --- | --------------------------------------- | --------------------------------------------- |
| 33  | `POST /pullups` with past `pullupDate`  | 400; `"Date and time cannot be in the past."` |
| 34  | `POST /pullups` with profane title      | 400; moderation error on `title`              |
| 35  | `POST /pullups` missing `invitees`      | 400; at least one invitee required            |
| 36  | `GET /users/invalid-id`                 | 400; invalid ObjectId                         |
| 37  | `GET /pullups/000000000000000000000099` | 404; not found                                |




### 5.7 Content moderation (API)

Per [pullup elaboration](./pullup-elaboration.md):


| #   | Action                                     | Expected                            |
| --- | ------------------------------------------ | ----------------------------------- |
| 38  | Create pullup with slur in **title**       | 400; title moderation message       |
| 39  | Create pullup with slur in **description** | 400; description moderation message |
| 40  | Create pullup with clean title/description | 201                                 |


---



## 6. Manual UI test procedures

Open [http://localhost:5173](http://localhost:5173) after starting Docker. **Final:** log in via Auth0 as a seed user (§0.2.1). Examples below use **David’s** seed data after signing in as `alice@example.com` / `alice`.

### 6.1 Navigation and layout


| #     | Steps                        | Expected                                                                              |
| ----- | ---------------------------- | ------------------------------------------------------------------------------------- |
| UI-1  | Load `/` while logged in     | Dashboard with sidebar, upcoming pullups, **Pullup Albums**, friends/circles sections |
| UI-2  | Click **Friends** in sidebar | Navigate to `/friends`                                                                |
| UI-3  | Click **Pullups** in sidebar | Navigate to `/pullups`                                                                |
| UI-4  | Click **Home** / logo        | Return to dashboard                                                                   |
| UI-4a | Click **Map** in sidebar     | Navigate to `/map` (requires `VITE_GOOGLE_MAPS_API_KEY`)                              |
| UI-4b | Click **Profile** in sidebar | Profile page; logout available                                                        |




### 6.2 Create pullup — happy path


| #    | Steps                                                                                   | Expected                                           |
| ---- | --------------------------------------------------------------------------------------- | -------------------------------------------------- |
| UI-5 | Open create pullup (sidebar **+** or create action)                                     | Modal opens with title prefilled `[Name]'s Pullup` |
| UI-6 | Set title, future date/time, optional location and description, leave invitees selected | Form accepts input                                 |
| UI-7 | Toggle **Allow plus-ones** on/off                                                       | Checkbox toggles                                   |
| UI-8 | Submit valid form                                                                       | Success toast; modal closes                        |
| UI-9 | Submit with mock API (`VITE_USE_MOCK_API=true`)                                         | Simulated success after brief delay                |


> **Note:** With Docker / `VITE_USE_MOCK_API=false`, confirm the request reaches `POST /pullups` (browser Network tab). Payload must include `creator` = logged-in user’s Mongo `_id` (not a hardcoded mock id), plus `pullupDate`, `allowPlusOnes`, and invitee ids. File a bug if the UI returns 400/500 for a valid form.



### 6.3 Create pullup — validation and errors


| #       | Steps                                                        | Expected                                   |
| ------- | ------------------------------------------------------------ | ------------------------------------------ |
| UI-10   | Clear title and submit                                       | Inline error: title required               |
| UI-11bo | Set date/time in the past and submit                         | Inline error: cannot be in the past        |
| UI-12   | Deselect all invitees and submit                             | Inline error: select at least one attendee |
| UI-13   | Submit with title containing `SERVER_ERROR` (mock mode only) | Error toast; stays open until dismissed    |




### 6.4 Friends and circles — SF-1 / CPS-25 / CPS-26

The Friends page loads **live data** from Redux (`AppDataLoader` + `getFriends` / `getSocialCircles` / `getFriendRequests`). Send, accept, reject, remove friend, and circle create/edit/delete are all UI-wired.


| #      | Steps                                                          | Expected                                                                                      |
| ------ | -------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| UI-14  | Open `/friends` as David                                       | Bobby, Heaton, Diana, Avery in friends list; David's Run Club, Study Buddies, Weekend Crew from API |
| UI-15  | Click **+ Create Circle**, name circle, select members, submit | Circle appears in list (verify via `GET .../social_circles` §5.2)                             |
| UI-15a | Edit an existing circle (name / members) and save              | Circle updates; persists after refresh                                                        |
| UI-15b | Delete a circle and confirm                                    | Circle removed from list                                                                      |
| UI-16  | Click **+ Add Friend**, enter a username, submit               | Request sent (outgoing list / §5.3 #13)                                                       |
| UI-17  | View incoming friend requests (e.g. Joey → David)              | Accept / Reject controls visible                                                              |
| UI-18  | Click **Accept** or **Reject** on a request                    | Request resolved in UI; friends list updates (Accept) or request dismissed (Reject)           |
| UI-18b | Manage friend → remove                                         | Friend removed from list                                                                      |


**Out of scope:** Suggested Friends / mutual-friend suggestions — removed from product scope; do not expect a Suggested Friends section on `/friends`.

### 6.5 Pull-up detail view — CPS-22

Click any pullup card on the dashboard or Pullups page to open the detail drawer. Host = pullup creator matching logged-in `currentUser._id`; attendee = invited user.


| #      | Steps                                                                                | Expected                                                                       |
| ------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| UI-19  | Click **Morning Run** as David (host)                                                | Drawer shows invitees with RSVP / plus-one (`extendedBy`); **Edit** (pencil) visible |
| UI-19a | Open a pullup with coordinates (e.g. seeded Morning Run or Movie Night)              | Map + location label + “Open in Google Maps” link                              |
| UI-20  | Host **Edit** → change title/date/description/location → save                        | `PATCH /pullups/:id` includes updated fields **and location** when set/cleared |
| UI-20a | Host **Edit** → change invitees → save                                               | `updateInvitations` / invitation PATCH applied                                 |
| UI-21  | As RSVP'd **non-host** on a plus-ones-allowed pullup → **Invite Plus-One** → Confirm | Modal with `InviteePicker`; Confirm → `POST /pullups/:id/invitations`          |
| UI-22  | Open **Study Session** as David (RSVP'd attendee)                                    | Attendees section shows RSVP'd users only; **Edit** hidden                     |
| UI-23  | Non-host uses **I'm Going** / RSVP in drawer                                         | RSVP toggles without closing drawer                                            |
| UI-24  | Home → **Pullup Albums** → open album → upload / view / download / delete / react    | See §6.11                                                                      |


**API fallback:** `GET /pullups/000000000000000000000031` — verify `invitees` array and `rsvp` flags match seed data.

**Note:** Hosts do **not** get a separate “Invite Friends” button on detail; add/remove invitees via **Edit**. Plus-one invite is attendee-only (`!isHost`).

### 6.6 Plus-ones — CPS-23


| #      | Steps                                                                      | Expected                                                                                                |
| ------ | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| UI-25  | Open detail as non-host with **Allow plus-ones** off and **not** RSVP'd    | **Invite Plus-One** disabled                                                                            |
| UI-26  | Hover when disabled because not RSVP'd                                     | Tooltip: `You must RSVP before you can invite a plus-one`                                               |
| UI-26a | RSVP on, but host disabled plus-ones                                       | Button still disabled; tooltip may still say “Forward this invite…” (title only branches on `!isGoing`) |
| UI-27  | Open **Study Session** as David (RSVP'd, plus-ones on)                     | **Invite Plus-One** enabled; modal opens; Confirm POSTs                                                 |
| UI-27a | Open detail as invitee who has **not** RSVP'd (e.g. Movie Night for David) | Invite button disabled; RSVP tooltip as in UI-26                                                        |
| UI-27b | Open **Morning Run** as Alice (host)                                       | No **Invite Plus-One** row — host uses **Edit** for invitees                                            |


**Out of scope:** host approve/reject plus-one flow — **removed from scope** with notifications; do not fail testing if absent.

### 6.7 Dashboard and pullup lists — SF-3 / CPS-24

Dashboard (`/`) and Pullups (`/pullups`) load **live** upcoming and hosted lists via `GET /users/:id/rsvps?type=upcoming` and `type=hosted`.


| #     | Steps                              | Expected                                                                                   |
| ----- | ---------------------------------- | ------------------------------------------------------------------------------------------ |
| UI-28 | Load `/` as Alice                  | Upcoming pullups section lists Morning Run, Movie Night, Study Session                     |
| UI-29 | Load `/pullups` as Alice           | Hosted section shows Morning Run; upcoming section matches dashboard                       |
| UI-30 | Verify sort order on both pages    | Sorted by `pullupDate` ascending (soonest first)                                           |
| UI-31 | After creating a new pullup (§6.2) | New pullup appears in lists without full page reload                                       |
| UI-32 | Inspect pullup cards               | Title, date/time, location; invitee initials (up to 3) with `+N` overflow; accent = RSVP'd |


**API fallback:** §5.5 #29–31.

### 6.8 Pullup card RSVP — SF-2


| #     | Steps                                                                         | Expected                                                                           |
| ----- | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| UI-33 | On an invited pullup (e.g. Movie Night for Alice), click **RSVP** on the card | Button toggles to **I'm Going**; list does **not** flash a full-page loading state |
| UI-34 | Refresh or revisit `/pullups`                                                 | RSVP state persists (matches `GET .../rsvps?type=upcoming`)                        |
| UI-35 | On a hosted pullup (Morning Run for Alice)                                    | **Going** button hidden (host view)                                                |




### 6.9 Deferred / out-of-scope E2E (reference)

Not required for M3 alpha grading if listed in §0.7. Auth0 and Map are **in scope** for M3 — covered in §0.5 and §6.1 / §6.10.


| #     | Flow                                                                                                                                                   | M3 status                     |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------- |
| E2E-1 | Registration & login (Auth0 + onboarding)                                                                                                              | **In scope** — §0.5 M3-UI-1–2 |
| E2E-6 | Photo timeline / shared album ([CPS-27](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-27/shared-album-upload-reactions-comments-moderation)) | **In scope** — §6.11          |
| E2E-7 | Map view ([CPS-40](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-40/map-stuff))                                                              | **In scope** — §6.10          |
| E2E-8 | Notifications                                                                                                                                          | **Removed from scope**        |




### 6.10 Maps page — M3

Requires `VITE_GOOGLE_MAPS_API_KEY`. RSVP fetch uses the **logged-in** user id.


| #     | Steps                                       | Expected                                                                                                      |
| ----- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| UI-36 | Open `/map` as Alice                        | Upcoming located pullups plot; Network shows `/users/<AliceId>/rsvps?type=upcoming` (not a hardcoded mock id) |
| UI-37 | Switch Today / This Week / This Month / All | Markers filter by date                                                                                        |
| UI-38 | Click a marker                              | Popup / open detail for that pullup                                                                           |




### 6.11 Shared album / photos — M3 (CPS-27)

Requires API S3 config (`AWS_REGION`, `PULLUP_BUCKET_NAME`, etc. in Canvas `PullUp/api/.env`).


| #     | Steps                                         | Expected                                                   |
| ----- | --------------------------------------------- | ---------------------------------------------------------- |
| UI-39 | Load `/` as Alice                             | **Pullup Albums** lists hosted + upcoming pullups as cards |
| UI-40 | Click an album card                           | Navigate to `/album/<pullupId>`; title matches pullup      |
| UI-41 | Click **Upload Photo** with JPEG or PNG ≤5 MB | Success toast after reload; photo appears in album         |
| UI-42 | Upload with file >5 MB or non-image           | Error toast; no upload                                     |
| UI-43 | Click a photo                                 | Expanded view modal                                        |
| UI-44 | Hover photo → download                        | File downloads via presigned URL                           |
| UI-45 | Hover photo → trash → confirm **Remove**      | Photo removed from album                                   |
| UI-46 | Hover photo → select a reaction               | Reaction updates on the photo                              |




## 7. Demo checklists



### 7.1 M3 alpha demo (§0.6)

Prefer [§0.6](#06-m3-demo-checklist) and [m3-alpha-scope.md](./m3-alpha-scope.md) for the Milestone 3 walkthrough.

### 7.2 Historical M2 demo checklist (CPS-20 / CPS-32)

Status column updated to **current M3 codebase** for regression demos.


| #   | What to show                                    | Type                                                                                                        | Test ref         | API | UI                                           |
| --- | ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ---------------- | --- | -------------------------------------------- |
| 1   | Docker `compose up` → app loads                 | Deliverable                                                                                                 | §2               | —   | ✓                                            |
| 2   | Create pullup (valid + validation + moderation) | MVP [CPS-21](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-21/pull-up-creation-flow)              | §5.4, §6.2–§6.3  | ✓   | ✓                                            |
| 3   | Pullup detail host vs attendee view             | MVP [CPS-22](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-22/pull-up-detail-view-host-attendee)  | §6.5             | ✓   | ✓ (Edit + location + host invitees via Edit) |
| 4   | Dashboard pullups by date                       | MVP [CPS-24](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-24/my-pullup-dashboard) + SF-3         | §6.7             | ✓   | ✓                                            |
| 5   | Friend requests (send/accept/remove)            | Standard SF-1                                                                                               | §5.3, §6.4       | ✓   | ✓                                            |
| 6   | Pullup CRUD (create/read/update/delete)         | Standard SF-2                                                                                               | §5.4, §6.2, §6.5 | ✓   | Partial (delete API-only)                    |
| 7   | Plus-ones toggle + invite Confirm               | MVP [CPS-23](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-23/plus-ones-invite-and-approval-flow) | §6.6             | ✓   | ✓ (host approval removed from scope)         |
| 8   | Social circles CRUD                             | MVP [CPS-25](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-25/social-circles-management)          | §5.2, §6.4       | ✓   | ✓                                            |
| 9   | RSVP accept / toggle on card                    | MVP / SF-2                                                                                                  | §5.5, §6.8       | ✓   | ✓                                            |
| 10  | Invitee avatars on pullup cards                 | MVP [CPS-24](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-24/my-pullup-dashboard)                | §6.7 #UI-32      | ✓   | ✓                                            |
| 11  | Auth0 login                                     | M3                                                                                                          | §0.5             | ✓   | ✓                                            |
| 12  | Maps page                                       | M3                                                                                                          | §6.10            | ✓   | ✓                                            |
| 13  | Shared album upload/view/delete/react           | M3 / CPS-27                                                                                                 | §6.11            | ✓   | ✓                                            |


---



## 8. Reporting issues

1. Use the **Bug Report** template: GitHub → Issues → New issue → Bug Report.
2. Include severity (`P0`–`P5`) and state (`New`, `Open`, `Won't-Fix`) labels.
3. Reference the test case id from this document (e.g. `5.6 #33`, `UI-11`).

See `[.github/BUG_TRACKING.md](../.github/BUG_TRACKING.md)` for the full workflow.

---



## 9. Document history


| Date       | Author          | Change                                                                                                                                                                                                                   |
| ---------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 2026-06-18 | Team 10 (David) | Initial test plan for CPS-30; aligned with CPS-18 and current codebase                                                                                                                                                   |
| 2026-06-18 | Team 10 (David) | Cross-linked [technical-design.md](./technical-design.md); expanded E2E and planned backend coverage                                                                                                                     |
| 2026-06-18 | Team 10 (David) | Aligned to [CPS-20 M2 MVP scope](./m2-mvp-scope.md); MVP/standard matrices, CPS-22/23/24 UI tests                                                                                                                        |
| 2026-06-19 | Team 10 (David) | Updated for live dashboard/pullup lists, Redux friends/circles, detail modal, card RSVP, attendee icons, `upcoming`/`hosted` API tests                                                                                   |
| 2026-06-19 | Team 10 (David) | Expanded Alice seed: Diana, Eve friends; Study Buddies and Weekend Crew circles                                                                                                                                          |
| 2026-06-28 | Team 10 (David) | CPS-53: Mocha/Chai/Supertest harness + core automated suite in `PullUp/api/test/`                                                                                                                                        |
| 2026-07-12 | Team 10 (David) | M3 alpha: §0 TA runbook (Auth0, Mocha, UI smoke); Auth0/Maps status updates; link [m3-alpha-scope.md](./m3-alpha-scope.md)                                                                                               |
| 2026-07-12 | Team 10 (David) | Documented Auth0 seed logins: email + lowercase first name as password (§0.2.1)                                                                                                                                          |
| 2026-07-12 | Team 10 (David) | Marked Suggested Friends / mutual-friend suggestions as removed from scope                                                                                                                                               |
| 2026-07-12 | Team 10 (David) | Full M3 audit: §0.4 coverage matrix; CPS-22/23/25/26 + SF-1 marked Implemented; invite Confirm / circle edit-delete / friend accept wired; location display+edit; Maps §6.10; Mocha count 21; SF-2 delete still API-only |
| 2026-07-12 | Team 10 (David) | Notifications marked **removed from scope** (not deferred)                                                                                                                                                               |
| 2026-07-12 | Team 10 (David) | Seed display names aligned with Mongo/Auth0: Bobby, Joey, Avery (was Bob/Joe/Eve)                                                                                                                                        |
| 2026-07-12 | Team 10 (David) | Shared album Working: §0/§6.11 upload/view/download/delete/react                                                                                                                                                         |
| 2026-08-07 | Team 10 (David) | M5 Final: §0 retargeted; Docker seed (`init.js`) — David/Heaton display names, Morning Run plus-ones, updated friends/circles/dates                                                                                      |


