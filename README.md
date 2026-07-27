# Pullup | Team Pullup | Team 10

# Index
- [Team Members](#team-members)
- [Project Description](#project-description)
- [Docker Instructions](#docker-instructions)
- [.env Files](#env-files)
- [Milestone 4 Functionality](#milestone-4-functionality)
- [XSS Security Assessment](#xss-security-assessment)
- [Standard Features (M1 → M4)](#standard-features-m1--m4)
- [Milestone 3 Functionality](#milestone-3-functionality)
- [Milestone 2 Functionality](#milestone-2-functionality)
- [Test Plan](#test-plan)
- [M4 Scope](#m4-scope)
- [M3 Alpha Scope](#m3-alpha-scope)
- [Bug List](#bug-list)

## Team Members
- Daniel
- Heaton
- Jake
- David
- Molly

## Project Description
PullUp is a social hangout app designed for the fast moving and spontaneous generation of gen-z and millennials. Existing event planning apps like Facebook Events, Bounce, etc. have heavyweight processes for creating events that are public facing and end up getting lost in peoples feeds. Due to this when people want to create plans & events with friends they are forced to individually DM friends or text across different groupchats/apps to share their plans. PullUp changes this by allowing users to quickly share plans as simple as studying at the library from 2pm-6pm to birthday parties involving multiple friend groups.

## Docker Instructions

**Do not install Node, MongoDB, or other runtimes on the host.** Docker Desktop is enough.

1. Place the Canvas `.env` files in the paths under [.env Files](#env-files).
2. From the repository root:

```bash
cd PullUp
docker compose up --build
```

3. Open the app:
   - **Front-end:** http://localhost:5173/
   - **API:** http://localhost:4000/
   - **Mongo Express (optional):** http://localhost:8081/ — username `user`, password `password`

4. Stop:

```bash
cd PullUp
docker compose down
```

To reset the seeded database:

```bash
cd PullUp
docker compose down -v
docker compose up --build
```

### How to use the app (TA quick start)

1. Open http://localhost:5173/ — you will be redirected to **Auth** if not logged in.
2. Sign in with Auth0 (credentials / tenant details are in the Canvas `.env` zip).
3. Complete **onboarding** if prompted (first-time Auth0 users).
4. Use the sidebar: **Home** (dashboard), **Friends**, **Pullups**, **Map**, **Profile**.
5. Create a pullup via the **Create** button; open a card for details, RSVP, edit (host), or invite.

## .env Files

Env files are submitted on **Canvas** (zip). Do not commit secrets to GitHub.

| File in Canvas zip | Place at |
| --- | --- |
| `frontend env` / front-end `.env` | `PullUp/front-end/.env` |
| Root `.env` (API) | `PullUp/api/.env` |
| `.env-mongo` | `PullUp/mongo/.env-mongo` |
| `.env-mongo-express` | `PullUp/mongo/.env-mongo-express` |

`docker compose` loads `PullUp/api/.env` and the mongo env files automatically. The front-end container also receives compose `environment` overrides (`VITE_USE_MOCK_API=false`, `VITE_API_URL=http://localhost:4000`).

### Required front-end secrets (in `PullUp/front-end/.env`)

```
VITE_GOOGLE_MAPS_API_KEY=your_key_here
VITE_AUTH0_DOMAIN=your_tenant.auth0.com
VITE_AUTH0_CLIENT_ID=your_spa_client_id
```

### Google Maps API key

The map view and location picker require a Google Maps Platform API key:

1. Create a project in [Google Cloud Console](https://console.cloud.google.com/).
2. Enable **Maps JavaScript API** and **Places API (New)**.
3. Create an API key and restrict it by HTTP referrer (e.g. `http://localhost:5173/*`).
4. Add the key to `PullUp/front-end/.env` — never commit this file.

Location search uses Google's `PlaceAutocompleteElement` widget (Places API New). Without the key, pullups can still be created; map/location search degrade gracefully.

### Required API secrets (in `PullUp/api/.env`)

Typical keys (exact values in Canvas zip):

```
MONGO_URI=...
AUTH0_CLIENT_ID=...
AUTH0_ISSUER_BASE_URL=...
AWS_REGION=...
PULLUP_BUCKET_NAME=...
```

---

## Milestone 4 Functionality

M4 is the **beta** release (second-to-last; **M5** is Final). Core / main functionality is **feature-complete**; remaining work is stretch goals, bug fixes, polishing, and the XSS security assessment. Full detail: [M4 scope](doc/m4-scope.md).

### Scope changes vs M1 / M3
- **Removed from scope** (unchanged): Notifications inbox; Suggested Friends / mutual-friend suggestions.
- **Not met (decide for M5):** Parse photo metadata for timeline.
- **Stretch (not started):** Shared expenses, car pool, tentative events — only if core + bugs allow before Final.
- **New / polished in M4:** Host pullup **delete** UI; plus-one **`extendedBy`** attribution; `NotFoundPage`; username/display-name validation; album stale-photo fix; ReDoS fix on friend username lookup; expanded automated tests (Mocha / Vitest / Playwright); large bug burn-down (see [Bug List](#bug-list)).

### Pullup delete — Standard (CRUD)
- **State:** Implemented (API **and** UI)
- **How to use:** Open a pullup you host → detail drawer → **Delete**.

### Plus-one attribution — Non-trivial
- **State:** Implemented
- Invitations carry `extendedBy`, so a plus-one records which attendee invited them.
- **How to use:** As an RSVP'd attendee on a plus-ones-allowed pullup → **Invite Plus-One** → Confirm.

### Not Found route — Standard
- **State:** Implemented
- Unknown URLs render a `NotFoundPage` instead of a blank screen.

### Core flows (carried from M3 — how to use)
Same as [Milestone 3 Functionality](#milestone-3-functionality): Auth0 login/onboarding, create/edit pullups, RSVP, friends/circles, map, profile, shared album. All remain Working for the beta release.

### Automated tests — expanded since M3
- **API:** 69 Mocha/Chai cases — `cd PullUp/api && npm test`
- **Frontend unit:** 27 Vitest cases — `cd PullUp/front-end && npm test`
- **Frontend E2E:** Playwright smoke + mutating suites on an ephemeral Docker stack — `npm run test:e2e`
- See [test plan](doc/test-plan.md).

---

## XSS Security Assessment

Per M4 Canvas: document input points, probes, results, and mitigations. Full write-up with backend testing: [doc/XSS Vulnerability Assessment.pdf](doc/XSS%20Vulnerability%20Assessment.pdf). Tracker: [CPS-83](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-83/xss-security-assessment-document).

### Summary
- No XSS script-execution vulnerabilities detected via automated ZAP scan or manual form probes.
- Related non-XSS findings addressed or deferred (see below and Bug List).

### Manual probes (frontend inputs)

Against the running Docker app (`http://localhost:5173`), each text input below was submitted with `<script>alert(123)</script>` and `<img src=x onerror=alert('hello!')>">`.

| Input point | Test | Changes |
| --- | --- | --- |
| Signup page (Auth0) | Both payloads | None |
| Login page (Auth0) | Both payloads | None |
| Create Pullup form (title, description, location) | Both payloads | None |
| Create Circle | Both payloads | None |
| Maps location input | Both payloads | None |
| Profile (display name, username) | Both payloads | None |

**Outcome:** payloads were not executed as JavaScript (React escaping and/or Auth0-hosted login). No XSS-specific code changes required on these fields.

### Related mitigations from assessment / hardening
- **ReDoS** on friend username lookup — backend used user input in a regex; **resolved** by using collation instead of regex.
- **Input validation** on profile display name / username — special characters restricted.
- **ZAP / scanner:** `.DS_Store` (#152) and API header leakage (#153) **resolved during M4**. CSP (#154) and `robots.txt` (#151) remain open for **M5**.

---

## Standard Features (M1 → M4)

Mapped from the [M1 proposal](doc/team-10-proposal.md) standard-feature list:

| M1 standard feature | M4 status | Where / how |
| --- | --- | --- |
| User signup and login | **Met** | Auth0 + onboarding + protected routes |
| Dashboard view of events | **Met** | Dashboard + Pullups pages (live RSVP lists) |
| Friend requests | **Met** | Friends page + friend request API |
| Creating and publishing events | **Met** | Create pullup modal → `POST /pullups` |
| Geolocation support for events | **Met** | Maps page + location on create/edit (Google Maps) |
| Photo upload | **Met** | Dashboard album → `/album/:id` → S3 presigned upload |
| Parse photo metadata for timeline | **Not met** | Decide cut vs ship for M5 |
| Notifications | **Removed from scope** | Do not grade as missing |

---

## Milestone 3 Functionality

M3 is the **alpha** release: core hangout flows work end-to-end with real API + DB, Auth0 login, Maps, and friends/circles. Mockups that blocked M2 demos are largely replaced by live data.

### Auth0 login & onboarding — Non-trivial
- **State:** Implemented
- **How to use:** Visit http://localhost:5173/ → Auth page → Auth0 login. New users complete onboarding (`/onboarding`) to create a profile tied to their Auth0 `sub`.
- Protected routes redirect unauthenticated users to `/auth`. API calls send Bearer tokens via `secureFetch`.

### Create Pullup Flow — Non-trivial / Core
- **State:** Implemented (live DB)
- **How to use:** Dashboard or Pullups → **Create** → title, date, time, optional location (Places autocomplete), description, plus-ones toggle, invite friends/circles → submit.
- Creator is the **logged-in user** (Redux `currentUser._id`), not a hardcoded mock ID.
- Client validation + `bad-words` moderation; success/error toasts.

### Pullup detail (host / attendee) — Non-trivial / Core
- **State:** Implemented
- **How to use:** Click a pullup card → drawer with details, map (if location), RSVP, host **Edit** (title/date/description/location/invitees).
- Host detection uses the real logged-in user ID (`isHost` compares creator to `currentUser._id`).
- Pullup **delete** was API-only at M3; the UI delete control shipped in M4.

### Plus-ones — Non-trivial / Core
- **State:** Implemented (toggle + invite UI); host approve/reject flow **removed from scope** (no notifications inbox)
- **How to use:** Enable **Allow plus-ones** on create; RSVP’d attendees can **Invite Plus-One** → Confirm posts invitations. Hosts change invitees via **Edit**.

### Dashboard — Core
- **State:** Implemented
- **How to use:** Home (`/`) shows upcoming pullups, friends, and circles from the API for the logged-in user.

### Pullups Page — Core
- **State:** Implemented
- **How to use:** `/pullups` lists **My Pullups** (hosted) and **Upcoming** via `GET /users/:id/rsvps`.

### Friends & social circles — Non-trivial / Core
- **State:** Implemented
- **How to use:** `/friends` — list friends, send/manage friend requests, create/edit/delete circles, manage circle membership. Data from API/DB.

### Maps Page — Non-trivial
- **State:** Implemented
- **How to use:** `/map` — plots the logged-in user's upcoming pullups with locations; Today / This Week / This Month filters; place search; My Location.
- RSVP fetch uses the real user ID (not the mock Alice ID).

### Profile Page — Standard
- **State:** Implemented
- **How to use:** Sidebar **Profile** — view/edit profile fields; Auth0 logout.

### Shared album / photos — Non-trivial
- **State:** Implemented (dashboard albums + `/album/:id` UI + S3 upload/view/download/delete + reactions)
- **How to use:** Home → **Pullup Albums** card → album page → **Upload Photo** (JPEG/PNG, ≤5 MB). Hover a photo for download/delete/react; click to expand.

### Stretch (proposal) — Not in M3
- Shared expenses add-on, car pool add-on, tentative events — not built.

### Removed from scope
- **Notifications** / notifications inbox — not part of M3 (or later) unless reintroduced. Includes invitee-on-create and host plus-one approval notifications.
- **Suggested Friends** / mutual-friend suggestions — not part of M3 (or later) unless reintroduced. Friends are added by username / friend requests only.

---

## Milestone 2 Functionality

Historical M2 notes (superseded by M3 where marked Implemented above):

#### Create Pullup Flow – Core functionality
- Entire flow works with DB; creates real pullup entries

#### Dashboard Page – Core functionality
- Live upcoming lists (see M3)

#### Friends Page – Core functionality
- Circles, friends, and friend requests from API/DB
- Create circle, add friend, manage friends/circles (expanded since M2)

#### Pullups Page – Core functionality
- Hosted + upcoming lists from API

#### Maps Page – Non-Trivial
- Google Maps, filters, location picker, detail map link

#### Notifications – Standard
- **Removed from scope** (see M3)

#### Profile / Login / Auth0
- **M2:** not implemented · **M3:** Auth0, Auth page, Profile, onboarding implemented

## Test Plan
[See test plan](doc/test-plan.md) — Mocha/Chai API tests, Vitest frontend unit tests, Playwright E2E, and manual TA procedures.

## M4 Scope
[See M4 scope](doc/m4-scope.md)

## M3 Alpha Scope
[See M3 alpha scope](doc/m3-alpha-scope.md) (historical)

## M2 MVP Scope
[See M2 MVP scope](doc/m2-mvp-scope.md) (historical)

## Bug List
All bugs are tracked as **GitHub Issues** on this repository (Bug Report template).

Each issue should include: date created, author, expected vs actual behavior, reproduction steps, severity (`P0`–`P5`), and state (`New` / `Open` / `Closed` / `Won't-Fix`).

**M4 → M5:** Outstanding bugs below are planned for resolution or Won't-Fix by Final (M5 hard deadline).

Severity guide:
- **P0** — crash, must fix
- **P1** — intermittent crash/glitch
- **P2** — reproducible, should fix
- **P3** — should fix, shippable if needed
- **P4** — annoying, shippable
- **P5** — future idea

See also [`.github/BUG_TRACKING.md`](.github/BUG_TRACKING.md) if present.

### Resolved Bugs during M4
- [Backend updatePullup does not reject a past pullupDate (createPullup does)](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/47)
- [[Bug]: No maximum length for Pullup description](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/77)
- [[Bug]: No maximum length for circle name](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/79)
- [[Bug]: User is able to remove a friend that will bring a circle's member count to less than 2](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/81)
- [[Bug]: Changing plus-one for one pullup also changes plus-one for other pullups](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/87)
- [[Bug]: Friends page requires refresh to update list of friends in a circle in onHover after removing a friend](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/96)
- [[Bug]: inviting a second plus-one does not remove the first invite](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/99)
- [[Bug]: user is able to send friend request to user they are already friends with](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/102)
- [[Bug]: user is able to remove friend from circle in ManageFriendForm when there are only two members](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/103)
- [[Bug]: Raw backend/Mongoose validation error strings are shown directly to users in toasts](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/109)
- [[Bug]: Username field has no format validation - accepts spaces and special characters](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/110)
- [[Bug]: No way for a user to delete their own pullup - Delete API/redux exists but no UI wires it up](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/117)
- [[Bug]: No permission check on photo delete - any attendee can delete any photo in a shared album](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/121)
- [[Bug]: "Encountered two children with the same key"](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/131)
- [[Bug]: Create circle button should be disabled if user doesn't have any friends](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/132)
- [[Bug]: Duplicate profile icons](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/134)
- [[Bug]: Profile name should not be reactive](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/135)
- [[Bug]: Pullups are duplicated on the frontend](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/136)
- [[Bug]: Onboarding input fields disallow blank inputs but does not tell user why they can't proceed through onboarding](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/137)
- [[Bug]: Missing tooltip for RSVP button on PullupCard](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/138)
- [[Bug]: Missing tooltip for edit pullup button](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/141)
- [[Bug]: Hidden .DS_store file found by ZAP scan](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/152)
- [[Bug]: API server leaks information through HTTP headers](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/153)
- [[Bug]: Using friend username directly in Regex is susceptible to ReDoS attack](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/157)
- [[Bug]: Not all toasts are auto-dismissed](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/170)
- [[Bug]: Missing 404 not found for shared album page when given an invalid value for dynamic URL segment](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/171)
- [[Bug]: Unnecessary backend calls on NotFoundPage load](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/182)
- [[Bug]: Cover photos for AlbumCard and PullupCard are placeholders](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/198)

### TODO for M5
- [[Bug]: Profile page shows full display name as preview instead of first letter](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/199)
- [[Bug]: Limit album capacity to 50 images](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/197)
- [[Bug]: Token stored in local storage can be stolen via a successful XSS attack](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/195)
- [[Bug]: Missing overflow logic for AlbumCard component and Album page](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/194)
- [[Bug]: Circles can have duplicate names ](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/193)
- [[Bug]: Host can't remove all invitees on edit](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/186)
- [[Bug]: Unnecessary toast for Profile page](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/185)
- [[Bug]: Server errors displayed directly in toast messages for Create and Edit Pullup workflow](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/184)
- [[Bug]: aria-hidden warnings onHover of Circle preview](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/183)
- [[Bug]: No CSP defined for GET request to localhost:5173](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/154)
- [[Bug]: No robots.txt is defined](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/151)
- [[Bug]: Clicking a place (e.g.) restaurant on the embedded Google Map in Pullup Details Drawer opens a undismissible popup ](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/142)
- [[Bug]: Friends management not possible from dashboard](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/140)
- [[Bug]: Photo upload/delete use window.location.reload() + sessionStorage flag instead of updating state in place](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/122)
- [[Bug]: Map date filters (Today/This Week/This Month) recenter the map, discarding the user's location search](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/111)
- [[Bug]: Profanity/Concerning keyword filter needs to be added to backend for API endpoint for PATCH /pullups/:pullup_id](https://github.students.cs.ubc.ca/CPSC455-2026S/team10/issues/56)

Bugs not mentioned in the TODO but are open are stale and will be removed from our issues list once we confirm it cannot be reproduced.
