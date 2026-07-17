# Pullup | Team Pullup | Team 10

# Index
- [Team Members](#team-members)
- [Project Description](#project-description)
- [Docker Instructions](#docker-instructions)
- [.env Files](#env-files)
- [Milestone 3 Functionality](#milestone-3-functionality)
- [Standard Features (M1 → M3)](#standard-features-m1--m3)
- [Milestone 2 Functionality](#milestone-2-functionality)
- [Test Plan](#test-plan)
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
- Pullup **delete** exists on the API only — no delete button in the UI yet.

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

## Standard Features (M1 → M3)

Mapped from the [M1 proposal](doc/team-10-proposal.md) standard-feature list:

| M1 standard feature | M3 status | Where / how |
| --- | --- | --- |
| User signup and login | **Met** | Auth0 + onboarding + protected routes |
| Dashboard view of events | **Met** | Dashboard + Pullups pages (live RSVP lists) |
| Friend requests | **Met** | Friends page + friend request API |
| Creating and publishing events | **Met** | Create pullup modal → `POST /pullups` |
| Geolocation support for events | **Met** | Maps page + location on create/edit (Google Maps) |
| Photo upload | **Met** | Dashboard album → `/album/:id` → S3 presigned upload |
| Parse photo metadata for timeline | **Not met** | |
| Notifications | **Removed from scope** | Do not grade as missing |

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
[See test plan](doc/test-plan.md) — includes Mocha/Chai automated API tests and manual TA procedures for M3.

## M3 Alpha Scope
[See M3 alpha scope](doc/m3-alpha-scope.md)

## M2 MVP Scope
[See M2 MVP scope](doc/m2-mvp-scope.md) (historical)

## Bug List
All bugs are tracked as **GitHub Issues** on this repository (Bug Report template).

Each issue should include: date created, author, expected vs actual behavior, reproduction steps, severity (`P0`–`P5`), and state (`New` / `Open` / `Closed` / `Won't-Fix`).

Severity guide:
- **P0** — crash, must fix
- **P1** — intermittent crash/glitch
- **P2** — reproducible, should fix
- **P3** — should fix, shippable if needed
- **P4** — annoying, shippable
- **P5** — future idea

See also [`.github/BUG_TRACKING.md`](.github/BUG_TRACKING.md) if present.
