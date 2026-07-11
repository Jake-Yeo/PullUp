# PullUp — Test Plan

**Team 10 · CPSC 455 · Milestone deliverable (CPS-30)**  
**Parent epic:** [CPS-20 — M2 MVP Prototype](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-20/m2-mvp-prototype)  
**Aligned with:** [CPS-18 — Test Coverage Plan](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-18/technical-design-test-coverage-plan) · [M2 MVP scope](./m2-mvp-scope.md) · [Technical design](./technical-design.md)

This document is the TA-facing test plan for **Milestone 2**. It covers automated checks and manual steps for each [M2 MVP feature](./m2-mvp-scope.md#mvp-features--non-trivial-20) and the [three chosen standard features](./m2-mvp-scope.md#chosen-standard-features-m2). Post-M2 product flows are listed for context only.

---

## 1. Scope and goals

M2 grading ([CPS-20](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-20/m2-mvp-prototype)) expects this plan to cover **MVP non-trivial features** and **2–3 standard features**. Scope is defined in [m2-mvp-scope.md](./m2-mvp-scope.md).

| Layer | Approach (per CPS-18) | M2 status |
| --- | --- | --- |
| **Backend / API** | Mocha + Chai unit and integration tests; mock third-party services | `.http` suites + Mocha core suite (§4.2); full route port in progress |
| **Frontend / UI** | Manual QA for M2 MVP + standard features | Checklists in §6 mapped to Linear issues |
| **Data / business logic** | Validation, storage, invariants at API layer | Pullup moderation, RSVPs, friends/circles (§5) |

**What to test for M2**

| CPS-20 component | Test focus in this doc |
| --- | --- |
| MVP (/20) | §3 MVP table, §5–§6 for CPS-21–24, CPS-25–26 |
| Standard (/10) | §3 SF-1–SF-3, §5.1–§5.3, §6 |
| Test plan (/5) | §4 automated + §5–§6 manual |
| Bug list (/5) | §8 — [CPS-31](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-31/bug-tracking-via-github-issues) |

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

| Service | URL | Purpose |
| --- | --- | --- |
| Frontend | http://localhost:5173 | React UI |
| API | http://localhost:4000 | Express REST API |
| Mongo Express | http://localhost:8081 | Dev DB browser (optional) |

### Seed data

MongoDB is seeded on first startup (`PullUp/mongo/init.js`). Use these IDs in API tests:

| Entity | ID | Notes |
| --- | --- | --- |
| Alice | `000000000000000000000001` | Friends: Charlie, Diana, Eve; 3 circles; hosts "Morning Run" |
| Bob | `000000000000000000000002` | Invited to Morning Run (not RSVP'd) |
| Charlie | `000000000000000000000003` | Friend of Alice; RSVP'd to Morning Run |
| Joe | `000000000000000000000004` | Sent friend request to Alice |
| Diana | `000000000000000000000005` | Friend of Alice |
| Eve | `000000000000000000000006` | Friend of Alice |
| Alice's Run Club | `000000000000000000000011` | Circle with Charlie |
| Study Buddies | `000000000000000000000012` | Circle with Charlie and Diana |
| Weekend Crew | `000000000000000000000013` | Circle with Charlie and Eve |
| Friend req. Alice → Bob | `000000000000000000000021` | Outgoing for Alice |
| Friend req. Joe → Alice | `000000000000000000000022` | Incoming for Alice |
| Pullup "Morning Run" | `000000000000000000000031` | Alice hosts; Charlie RSVP'd |
| Pullup "Movie Night" | `000000000000000000000032` | Bob hosts; Alice invited (not RSVP'd) |
| Pullup "Study Session" | `000000000000000000000033` | Charlie hosts; Alice RSVP'd |

### Dev user (UI)

The frontend loads Alice (`000000000000000000000001`) as the mock logged-in user via `VITE_DEV_USER_ID` in `PullUp/front-end/.env.development`. **This is intentional for M2** — full Auth0 login is post-M2 ([m2-mvp-scope.md](./m2-mvp-scope.md)).

### Resetting state

To get a clean database, tear down volumes and restart:

```bash
cd PullUp
docker compose down -v
docker compose up --build
```

---

## 3. M2 feature coverage matrix

Scoped from [CPS-20](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-20/m2-mvp-prototype) and [m2-mvp-scope.md](./m2-mvp-scope.md). **Post-M2** items are omitted here; see [technical design](./technical-design.md).

### MVP — non-trivial (/20)

| Issue | Feature | API | UI | Manual tests |
| --- | --- | --- | --- | --- |
| [CPS-21](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-21/pull-up-creation-flow) | Pull-up creation | ✓ | ✓ | §5.4, §5.6–§5.7, §6.2–§6.3 |
| [CPS-22](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-22/pull-up-detail-view-host-attendee) | Detail view (host / attendee) | ✓ | Partial | §5.4, §6.5 — modal wired; edit saves title/date/description; location + invite Confirm not wired |
| [CPS-23](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-23/plus-ones-invite-and-approval-flow) | Plus-ones (toggle + button) | ✓ | Partial | §6.2 #UI-7, §6.6 — button state/tooltip wired; invite Confirm does not POST; **no** host approval in M2 |
| [CPS-24](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-24/my-pullup-dashboard) | Dashboard sorted by date | ✓ | ✓ | §5.5 #29–32, §6.7 |
| [CPS-25](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-25/social-circles-management) | Social circles | ✓ | Partial | §5.2, §6.4 — list + create wired; edit/delete UI pending |
| [CPS-26](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-26/friends-management) | Friends management | ✓ | Partial | §5.3, §6.4 — list + send request wired; accept/decline UI pending |

### Standard features — chosen for M2 (/10)

| ID | Feature | API | UI | Manual tests |
| --- | --- | --- | --- | --- |
| SF-1 | Friend requests & friends list | ✓ | Partial | §5.3, §6.4 |
| SF-2 | Pull-up CRUD | ✓ | Partial | §5.4, §6.2, §6.5 — create + read wired; partial update via detail edit; delete via API only |
| SF-3 | Dashboard view of pullups | ✓ | ✓ | §5.5 #29–32, §6.7 |

### Out of M2 scope (do not grade as missing)

| Item | Reason |
| --- | --- |
| Auth0 login / JWT | M2 uses dev mock user ([m2-mvp-scope.md](./m2-mvp-scope.md)) |
| Invitee notifications on create | Cut from [CPS-21](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-21/pull-up-creation-flow) |
| Host plus-one approval | Cut from [CPS-23](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-23/plus-ones-invite-and-approval-flow) |
| Shared album ([CPS-27](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-27/shared-album-upload-reactions-comments-moderation)) | Post-M2 |
| Map view ([CPS-40](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-40/map-stuff)) | Route exists at `/map` (stretch); not required for M2 grading |

---

## 4. Automated tests

### 4.1 Current: API request suites (REST Client)

Two `.http` files document repeatable API scenarios. They are the primary automated-adjacent tests at this milestone.

| File | Covers |
| --- | --- |
| `PullUp/api/test/user-manual-tests.http` | Users, social circles, friends, friend requests, user RSVPs (`invitation`, `rsvp`, `upcoming`, `hosted`) |
| `PullUp/api/test/pullup-manual-tests.http` | Pullup CRUD, invitations, RSVP by invitation |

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

Expected: JSON profile for Alice (`name: "Alice"`, etc.).

### 4.2 Mocha + Chai (backend)

Per [technical design § Test coverage](./technical-design.md#test-coverage-plan) and [CPS-53](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-53/set-up-mochachai-tests), backend unit and integration tests use **Mocha**, **Chai**, and **Supertest**, with **mongodb-memory-server** for an isolated test database (no Docker required). Target **≥ 70% coverage** enforced in CI ([CPS-54](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-54/set-up-jenkins-pipeline)) once the full route suite lands.

#### Automated suite (CPS-53 core)

| File | Type | Covers |
| --- | --- | --- |
| `PullUp/api/test/unit/moderateContent.test.js` | Unit | Content moderation (§5.7) |
| `PullUp/api/test/unit/validators.test.js` | Unit | ObjectId validation middleware |
| `PullUp/api/test/integration/users.test.js` | Integration | User profile GET/PATCH (§5.1) |
| `PullUp/api/test/integration/pullups.test.js` | Integration | Pullup CRUD, validation, moderation (§5.4, §5.6–§5.7) |
| `PullUp/api/test/integration/validation.test.js` | Integration | Invalid ObjectId → 400; not found → 404 (§5.6 #36–37) |

Shared helpers: `test/helpers/setup.js` (in-memory Mongo + Express app), `test/helpers/seed.js` (same seed IDs as §2).

#### Implemented routes — target first

| Area | Key cases | Manual coverage today |
| --- | --- | --- |
| `/pullups` | Valid create → 201; missing fields → 400; past date → 400; profanity → 400; GET/PATCH/DELETE | §5.4, §5.6–§5.7 |
| `/pullups/:id/invitations` | List, POST add, PATCH remove, PATCH RSVP | §5.4 #20–24 |
| `/pullups/:id/rsvps` | GET RSVP'd user ids | §5.4 #23 |
| `/users/:id` | Profile CRUD | §5.1 |
| `/users/:id/social_circles` | CRUD, add/remove members | §5.2 |
| `/users/:id/friends`, `/friend_requests` | Send, accept, reject, rescind, remove | §5.3 |
| `/users/:id/rsvps` | List invitations, RSVPs, upcoming, hosted; accept/reject | §5.5 |
| Validators | Invalid ObjectId → 400; missing resource → 404 | §5.6 #36–37 |

#### Planned routes — add when endpoints ship

| Area | Key cases (from design) |
| --- | --- |
| **Authentication** | Valid JWT → access; missing/invalid → 401; Auth0 login success/failure |
| **Authorization** | Non-owner DELETE/PATCH pullup → 403 |
| `/pullups/:id/photos` | Presigned upload/download; non-attendee → 403 |
| `/photos/:id`, comments, reactions | Uploader CRUD; attendee read/react; owner moderation |
| `/photos/:id/reports` | Attendee report; host resolve/dismiss |
| `/users/:id/notifications` | Create, list, mark read, delete |
| `/users/:id/suggestions` | List mutual-friend suggestions; dismiss |
| **Sanitization** | XSS/injection rejected on all string inputs |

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

**Current status:** `npm test` runs 17 automated cases (unit + integration). Circles, friends, RSVPs, and invitations remain in the manual suites until follow-up issues port test-plan §5.2–§5.5.

### 4.3 Frontend automation (deferred)

Selenium (or Playwright) E2E tests are planned after UI flows stabilize (CPS-18). Frontend linting is available now:

```bash
cd PullUp/front-end
npm install
npm run lint
```

Expected: ESLint completes with no errors.

---

## 5. Manual API test procedures

Detailed steps mirror `PullUp/api/test/*.http`. Each case lists **action**, **expected result**, and **seed dependency**.

### 5.1 User profile

| # | Action | Expected |
| --- | --- | --- |
| 1 | `GET /users/000000000000000000000001` | 200; Alice's profile |
| 2 | `PATCH /users/000000000000000000000001` with `{ "name": "Alice Updated", "age": 26 }` | 200; fields updated |
| 3 | `GET` same user | 200; reflects update |

### 5.2 Social circles

| # | Action | Expected |
| --- | --- | --- |
| 4 | `GET /users/000000000000000000000001/social_circles` | 200; includes Run Club |
| 5 | `POST .../social_circles` with `{ "name": "New Gaming Group", "circleMembers": ["000000000000000000000003"] }` | 201; new circle id returned |
| 6 | `GET .../social_circles/000000000000000000000011` | 200; member list includes Charlie |
| 7 | `PATCH` circle with `{ "action": "add", "member_id": "000000000000000000000002" }` | 200; Bob added |
| 8 | `PATCH` with `{ "action": "remove", "member_id": "000000000000000000000003" }` | 200; Charlie removed |
| 9 | `DELETE .../social_circles/000000000000000000000011` | 200; circle removed |

### 5.3 Friends and friend requests

| # | Action | Expected |
| --- | --- | --- |
| 10 | `GET /users/000000000000000000000001/friends` | 200; includes Charlie, Diana, and Eve |
| 11 | `POST /users/000000000000000000000003/friends/000000000000000000000002` | 201; Charlie → Bob request |
| 12 | `GET .../friend_requests?type=incoming` (Alice) | 200; includes Joe's request |
| 13 | `GET .../friend_requests?type=outgoing` (Alice) | 200; includes request to Bob |
| 14 | `DELETE .../friend_requests/000000000000000000000022?action=accept` | 200; Joe becomes friend |
| 15 | `DELETE .../friend_requests/000000000000000000000021?action=rescind` | 200; Alice's request to Bob withdrawn |
| 16 | `DELETE /users/000000000000000000000001/friends/000000000000000000000003` | 200; Charlie removed |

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

| # | Action | Expected |
| --- | --- | --- |
| 17 | `POST /pullups` (body above) | 201; `{ "id": "<newId>" }` |
| 18 | `GET /pullups/<newId>` | 200; matches created fields |
| 19 | `PATCH /pullups/<newId>` (update title, `pullupDate`, `allowPlusOnes: true`) | 200; fields updated |
| 20 | `GET /pullups/000000000000000000000031/invitations` | 200; Bob and Charlie ids |
| 21 | `POST /pullups/<newId>/invitations` with `{ "invitee_ids": ["000000000000000000000004"] }` | 201; Joe invited |
| 22 | `PATCH .../invitations/<invitationId>` with `{ "rsvp": true }` | 200; RSVP updated |
| 23 | `GET /pullups/<newId>/rsvps` | 200; includes RSVP'd user ids |
| 24 | `PATCH /pullups/<newId>/invitations` with `{ "user_ids": ["..."] }` | 200; invitations removed |
| 25 | `DELETE /pullups/<newId>` | 200; pullup deleted |

### 5.5 User RSVPs (invitee perspective)

| # | Action | Expected |
| --- | --- | --- |
| 26 | `GET /users/000000000000000000000002/rsvps?type=invitation` | 200; includes Morning Run (Bob not RSVP'd) |
| 27 | `PATCH /users/000000000000000000000002/rsvps/000000000000000000000031` with `{ "action": "accept" }` | 200; updated pullup returned |
| 28 | `GET .../rsvps?type=rsvp` | 200; Morning Run listed as accepted |
| 29 | `GET /users/000000000000000000000001/rsvps?type=upcoming` | 200; Morning Run, Movie Night, Study Session (Alice host/invitee/RSVP'd); `invitees.inviteeId` populated with `name` |
| 30 | `GET /users/000000000000000000000001/rsvps?type=hosted` | 200; Morning Run only |
| 31 | `GET /users/000000000000000000000002/rsvps?type=upcoming` | 200; includes Morning Run and Movie Night |
| 32 | `PATCH /users/000000000000000000000002/rsvps/000000000000000000000032` with `{ "action": "reject" }` | 200; Bob's RSVP on Movie Night set to `false` |

### 5.6 Validation and error handling (API)

| # | Action | Expected |
| --- | --- | --- |
| 33 | `POST /pullups` with past `pullupDate` | 400; `"Date and time cannot be in the past."` |
| 34 | `POST /pullups` with profane title | 400; moderation error on `title` |
| 35 | `POST /pullups` missing `invitees` | 400; at least one invitee required |
| 36 | `GET /users/invalid-id` | 400; invalid ObjectId |
| 37 | `GET /pullups/000000000000000000000099` | 404; not found |

### 5.7 Content moderation (API)

Per [pullup elaboration](./pullup-elaboration.md):

| # | Action | Expected |
| --- | --- | --- |
| 38 | Create pullup with slur in **title** | 400; title moderation message |
| 39 | Create pullup with slur in **description** | 400; description moderation message |
| 40 | Create pullup with clean title/description | 201 |

---

## 6. Manual UI test procedures

Open http://localhost:5173 after starting Docker. The app loads Alice as the current user.

### 6.1 Navigation and layout

| # | Steps | Expected |
| --- | --- | --- |
| UI-1 | Load `/` | Dashboard with sidebar, upcoming pullups section, albums section, friends section |
| UI-2 | Click **Friends** in sidebar | Navigate to `/friends` |
| UI-3 | Click **Pullups** in sidebar | Navigate to `/pullups` |
| UI-4 | Click **Home** / logo | Return to dashboard |
| UI-4a | Click **Map** in sidebar | Navigate to `/map` (stretch; requires `VITE_GOOGLE_MAPS_API_KEY` in front-end env) |

### 6.2 Create pullup — happy path

| # | Steps | Expected |
| --- | --- | --- |
| UI-5 | Open create pullup (sidebar **+** or create action) | Modal opens with title prefilled `[Name]'s Pullup` |
| UI-6 | Set title, future date/time, optional location and description, leave invitees selected | Form accepts input |
| UI-7 | Toggle **Allow plus-ones** on/off | Checkbox toggles |
| UI-8 | Submit valid form | Success toast; modal closes |
| UI-9 | Submit with mock API (`VITE_USE_MOCK_API=true`) | Simulated success after brief delay |

> **Note:** With `VITE_USE_MOCK_API=false`, confirm the request reaches `POST /pullups` (browser Network tab). Payload field names must match the API (`pullupDate`, `allowPlusOnes`, invitee ids). File a bug if the UI returns 400/500 for a valid form.

### 6.3 Create pullup — validation and errors

| # | Steps | Expected |
| --- | --- | --- |
| UI-10 | Clear title and submit | Inline error: title required |
| UI-11 | Set date/time in the past and submit | Inline error: cannot be in the past |
| UI-12 | Deselect all invitees and submit | Inline error: select at least one attendee |
| UI-13 | Submit with title containing `SERVER_ERROR` (mock mode only) | Error toast; stays open until dismissed |

### 6.4 Friends and circles — SF-1 / CPS-25 / CPS-26

The Friends page and dashboard load **live data** from Redux (`AppDataLoader` + `getFriends` / `getSocialCircles` / `getFriendRequests`). Create flows are wired; accept/decline friend requests are still API-only (§5.3).

| # | Steps | Expected |
| --- | --- | --- |
| UI-14 | Open `/friends` as Alice | Charlie, Diana, Eve in friends list; Alice's Run Club, Study Buddies, Weekend Crew render from API |
| UI-15 | Click **+ Create Circle**, name circle, select members, submit | Circle appears in list (verify via `GET .../social_circles` §5.2 #4) |
| UI-16 | Click **+ Add Friend**, enter a username, submit | Request sent (verify via outgoing friend requests API §5.3 #13) |
| UI-17 | View incoming friend requests (e.g. Joe → Alice) | Accept/decline buttons visible on Joe's request |
| UI-18 | Click **Accept** or **Reject** on a request | **Not yet wired** — use API §5.3 #14–15 to validate SF-1 until CPS-26 lands |
| UI-18a | Scroll to **Suggested Friends** | Placeholder cards only (mock UI; not API-backed) |

Until CPS-26 UI lands, **API tests §5.3 satisfy SF-1** for TA validation.

### 6.5 Pull-up detail view — CPS-22

Click any pullup card on the dashboard or Pullups page to open the detail modal. Host = pullup creator; attendee = invited user.

| # | Steps | Expected |
| --- | --- | --- |
| UI-19 | Click **Morning Run** as Alice (host) | Modal shows all invitees with RSVP status |
| UI-20 | Host clicks **Edit** (pencil), change title/date/description, click checkmark | `PATCH /pullups/:id` saves title, `pullupDate`, and description; location field is shown but not sent |
| UI-21 | Host or RSVP'd attendee clicks **Invite Friends** / **Invite Plus Ones** | Invite modal opens with `InviteePicker`; **Confirm closes modal only** — does not POST invitations yet (verify send via API §5.4 #21) |
| UI-22 | Open **Study Session** as Alice (RSVP'd attendee) | Attendees section shows RSVP'd users only |
| UI-23 | Non-host uses **I'm Going** / RSVP in modal | RSVP toggles without closing modal |
| UI-24 | Shared album section in modal | Placeholder or empty until CPS-27 |

**API fallback:** `GET /pullups/000000000000000000000031` — verify `invitees` array and `rsvp` flags match seed data.

### 6.6 Plus-ones — CPS-23 (M2 scope)

| # | Steps | Expected |
| --- | --- | --- |
| UI-25 | Open detail for pullup with **Allow plus-ones** off as non-host who has **not** RSVP'd | **Invite Plus Ones** disabled |
| UI-26 | Hover disabled plus-one button | Tooltip: `The host has disabled inviting plus ones for this pullup` |
| UI-27 | Open **Study Session** as Alice (RSVP'd, plus-ones on) | **Invite Plus Ones** enabled; modal opens on click |
| UI-27a | Open detail as invitee who has **not** RSVP'd (e.g. Movie Night for Alice) | Invite button disabled; tooltip: `You must RSVP before you can invite plus ones` |
| UI-27b | Open **Morning Run** as Alice (host, seed RSVP `false`) | **Invite Friends** disabled until host RSVPs (current behavior) |

**Out of M2:** host approve/reject notification — do not fail testing if absent.

### 6.7 Dashboard and pullup lists — SF-3 / CPS-24

Dashboard (`/`) and Pullups (`/pullups`) load **live** upcoming and hosted lists via `GET /users/:id/rsvps?type=upcoming` and `type=hosted`.

| # | Steps | Expected |
| --- | --- | --- |
| UI-28 | Load `/` as Alice | Upcoming pullups section lists Morning Run, Movie Night, Study Session |
| UI-29 | Load `/pullups` as Alice | Hosted section shows Morning Run; upcoming section matches dashboard |
| UI-30 | Verify sort order on both pages | Sorted by `pullupDate` ascending (soonest first) |
| UI-31 | After creating a new pullup (§6.2) | New pullup appears in lists without full page reload |
| UI-32 | Inspect pullup cards | Title, date/time, location; invitee initials (up to 3) with `+N` overflow; accent = RSVP'd |

**API fallback:** §5.5 #29–31.

### 6.8 Pullup card RSVP — SF-2

| # | Steps | Expected |
| --- | --- | --- |
| UI-33 | On an invited pullup (e.g. Movie Night for Alice), click **RSVP** on the card | Button toggles to **I'm Going**; list does **not** flash a full-page loading state |
| UI-34 | Refresh or revisit `/pullups` | RSVP state persists (matches `GET .../rsvps?type=upcoming`) |
| UI-35 | On a hosted pullup (Morning Run for Alice) | **Going** button hidden (host view) |

### 6.9 Post-M2 E2E flows (reference only)

These are **not** required for M2 grading ([m2-mvp-scope.md § Post-M2](./m2-mvp-scope.md#post-m2-full-product-not-m2-mvp)). Full steps will be added when [CPS-27](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-27/shared-album-upload-reactions-comments-moderation), Auth0, and notifications ship.

| # | Flow | M2 status |
| --- | --- | --- |
| E2E-1 | Registration & login (16+ checkbox) | Post-M2 |
| E2E-6 | Photo timeline ([CPS-27](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-27/shared-album-upload-reactions-comments-moderation)) | Post-M2 |
| E2E-7 | Map view ([CPS-40](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-40/map-stuff) stretch) | Stretch / post-M2 |
| E2E-8 | Notifications | Post-M2 (cut from CPS-21/CPS-23) |

## 7. M2 demo checklist (CPS-20 / CPS-32)

Use this for WS4 demo and TA walkthrough. Matches [m2-mvp-scope.md § WS4 demo script](./m2-mvp-scope.md#ws4-demo-script-cps-32).

| # | What to show | Type | Test ref | API | UI |
| --- | --- | --- | --- | --- | --- |
| 1 | Docker `compose up` → app loads | Deliverable | §2 | — | ✓ |
| 2 | Create pullup (valid + validation + moderation) | MVP [CPS-21](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-21/pull-up-creation-flow) | §5.4, §6.2–§6.3 | ✓ | ✓ |
| 3 | Pullup detail host vs attendee view | MVP [CPS-22](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-22/pull-up-detail-view-host-attendee) | §6.5 | ✓ | Partial (edit partial; invite Confirm not wired) |
| 4 | Dashboard pullups by date | MVP [CPS-24](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-24/my-pullup-dashboard) + SF-3 | §6.7 | ✓ | ✓ |
| 5 | Friend requests (send/accept/remove) | Standard SF-1 | §5.3, §6.4 | ✓ | Partial |
| 6 | Pullup CRUD (create/read/update/delete) | Standard SF-2 | §5.4, §6.2, §6.5 | ✓ | Partial (UI update via edit; delete API-only) |
| 7 | Plus-ones toggle + button state | MVP [CPS-23](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-23/plus-ones-invite-and-approval-flow) | §6.6 | ✓ | Partial (state/tooltip; invite Confirm not wired) |
| 8 | Social circles CRUD | MVP [CPS-25](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-25/social-circles-management) | §5.2, §6.4 | ✓ | Partial |
| 9 | RSVP accept / toggle on card | MVP / SF-2 | §5.5, §6.8 | ✓ | ✓ |
| 10 | Invitee avatars on pullup cards | MVP [CPS-24](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-24/my-pullup-dashboard) | §6.7 #UI-32 | ✓ | ✓ |

---

## 8. Reporting issues

1. Use the **Bug Report** template: GitHub → Issues → New issue → Bug Report.
2. Include severity (`P0`–`P5`) and state (`New`, `Open`, `Won't-Fix`) labels.
3. Reference the test case id from this document (e.g. `5.6 #33`, `UI-11`).

See [`.github/BUG_TRACKING.md`](../.github/BUG_TRACKING.md) for the full workflow.

---

## 9. Document history

| Date | Author | Change |
| --- | --- | --- |
| 2026-06-18 | Team 10 (David) | Initial test plan for CPS-30; aligned with CPS-18 and current codebase |
| 2026-06-18 | Team 10 (David) | Cross-linked [technical-design.md](./technical-design.md); expanded E2E and planned backend coverage |
| 2026-06-18 | Team 10 (David) | Aligned to [CPS-20 M2 MVP scope](./m2-mvp-scope.md); MVP/standard matrices, CPS-22/23/24 UI tests |
| 2026-06-19 | Team 10 (David) | Updated for live dashboard/pullup lists, Redux friends/circles, detail modal, card RSVP, attendee icons, `upcoming`/`hosted` API tests |
| 2026-06-19 | Team 10 (David) | Expanded Alice seed: Diana, Eve friends; Study Buddies and Weekend Crew circles |
| 2026-06-28 | Team 10 (David) | CPS-53: Mocha/Chai/Supertest harness + core automated suite in `PullUp/api/test/` |
