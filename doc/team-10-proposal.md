# PullUp — Team 10 Proposal

**Team:** Molly, Heaton, Daniel, Jake, David

> **M1 technical design:** [technical-design.md](./technical-design.md) · **M2 MVP scope (CPS-20):** [m2-mvp-scope.md](./m2-mvp-scope.md) · **M3 alpha scope:** [m3-alpha-scope.md](./m3-alpha-scope.md) · **M4 beta scope:** [m4-scope.md](./m4-scope.md) · **M5 Final scope:** [m5-scope.md](./m5-scope.md) · **TA test runbook:** [test-plan.md](./test-plan.md)

---

## Project Summary

### Project description

PullUp is a social hangout app designed for the fast-moving, spontaneous generation of Gen-Z and millennials. Existing event planning apps like Facebook Events, Bounce, etc. have heavyweight processes for creating events that are public-facing and end up getting lost in people's feeds. When people want to create plans and events with friends, they are forced to individually DM friends or text across different group chats and apps to share their plans.

PullUp changes this by allowing users to quickly share plans — as simple as studying at the library from 2pm–6pm to birthday parties involving multiple friend groups.

### Inspirations

| Source | Takeaway |
| --- | --- |
| **Bounce** | Popular event platform for university students, primarily used for public ticketed events. Elements borrowed: RSVP list and photo album for events. |
| **Find My Friends / Life360 / Snap Maps** | Many Gen-Z and millennials use these apps to track friends' whereabouts. PullUp takes inspiration via a map view — instead of constantly sharing each user's location, users share their current whereabouts through an event / PullUp. |
| **Facebook Events** | Showed what to avoid: public-facing events that get lost in feeds and require heavyweight setup. PullUp targets small private groups instead of broad audiences. |
| **Partiful** | Makes it fast to spin up visually appealing events and share via link. PullUp also aims for low-friction event creation. |

### Target users

Gen-Z and millennials who want to quickly coordinate casual hangouts or parties without the overhead of current public event platforms. **Minimum age: 16+.**

### Data

PullUp will collect, use, and store:

- **User data** — name, email, hashed password, and profile information created at signup
- **Event data** — event name, type, date, time, location, list of attendees, and who the event was shared with
- **Social circles and friends** — social circle names, list of users in each circle, and friend connections between users
- **Photos** — images uploaded by event attendees, plus metadata (uploader, timestamp) for timeline ordering
- **Location data** — users can opt in to share location to center the map view and display nearby events they are invited to

### Non-trivial features (summary)

Event creation, social circles, photo timeline, map view of events, and allowing a plus-one to an event. See [Non-trivial features](#non-trivial-features) below.

### Standard features (summary)

User signup and login, notifications, friend requests, creating and publishing events, photo upload, parsing photo metadata, and geolocation. See [Standard features](#standard-features) below.

### Risks

| Risk | Mitigation / notes |
| --- | --- |
| **Location data** | User and event location is sensitive PII. Location is opt-in only and never shared outside the user's chosen circles. |
| **Photos of people** | Uploaded photos may contain private or sensitive information and may be inappropriate or contain illegal material. |
| **Minors on the platform** | Ages 16+ are allowed, so minor users' information may be present. Minimize personal data collection and comply with necessary privacy regulations. |

---

## Non-trivial features

### Creating events

Examples: repeating events (weekly badminton), special events (birthday parties), casual events (studying at the library).

- Event creation interface with: name, date and time, location, capacity, and repeating schedule

### Social circles

- Interface to create social circles and add or remove friends
- Share events within one or more social circles, or any combination of circles and individual friends

### Photo timeline

- All event users can upload photos to that event
- Attendees can view photos uploaded by other attendees
- Photos organized into a timeline ordered by date and time taken
- Attendees can react with emojis or comment on photos

### Map view of events

- Map interface plots event locations so users can see where invited events are taking place
- Filters: today's events, this week's events, this month's events (to reduce map clutter)

### Plus-one to an event

- An attendee can invite a friend (not already in the social circle) as a plus-one
- Plus-ones are visible to all other attendees (including other plus-ones) and count toward event capacity — makes it easier to meet new friends

---

## Standard features

| Feature | Purpose |
| --- | --- |
| **User signup and login** | Identify who created events, uploaded photos, created social circles, etc. |
| **Dashboard view of events** | All events a user has been invited to; primary surface for interacting with events |
| **Notifications** | Keep users informed about occurring events |
| **Friend requests** | Enable sharing events with other users |
| **Creating and publishing events** | Core mechanism for sharing events |
| **Photo upload** | Required for the timeline photo feature |
| **Parse photo metadata for timeline** | Order photos by date and time |
| **Geolocation support for events** | Plot events on the map |

---

## Stretch goals

### Shared expenses add-on

An **add-on** is a modular class of features attachable to any event during creation or when editing.

- Optional add-on to track shared expenses and calculate payments to settle group costs (inspired by [Splitwise](https://www.splitwise.com))
- Example: Alice, Bob, and Trudy spent $5, $3, and $1 respectively → shared expense per person is $3 → the add-on shows Alice must receive $2 from Trudy to settle

### Car pool add-on

See shared expenses add-on for the add-on concept.

- Optional add-on to coordinate car-pooling
- **Offer to drive:** create a car-pool with driver name, vehicle make, colour, available capacity, pick-up point, etc.
- **Join a car-pool:** click a button to join an existing car-pool

### Tentative events

- Host creates a tentative event like a regular event, but **without** a fixed date/time — invitees supply availability instead
- Host sets a deadline and event duration
- Once all invitees submit availability, the system finds the best time (maximum overlap between host and invitees) and notifies the host to either:
  - **Accept** — converts tentative event to a regular event
  - **Reject** — deletes the tentative event

---

## Project team and task assignment

| Team member | Primary role | Responsibilities |
| --- | --- | --- |
| **Heaton** | Project manager | Coordinate planning and timelines; organize milestone tasks; assist other development leads as needed |
| **Molly** | Frontend lead | Lead frontend development; design and implement UI; support UX improvements |
| **Jake** | Backend lead | Lead backend development; server-side functionality and APIs; database integration |
| **David** | QA / Test lead | Lead testing and QA; create and execute test plans; identify bugs |
| **Daniel** | DevOps lead | Deployment and dev environments; CI/CD pipelines; support database integration |

All team members also contribute outside their primary role to gain experience in other areas. Specific tasks are assigned per milestone.

---

## Tech stack and architecture

### Frontend

| Technology | Role |
| --- | --- |
| **React** | JavaScript library for building UIs |
| **Redux** | Global state management (e.g. user object) |
| **Material UI** | React component library |
| **Tailwind CSS** | Utility-first styling |

### Auth API

One of the following (likely **Auth0**):

| Option | Type | Notes |
| --- | --- | --- |
| **Google Auth** | Cloud | Google accounts only; 50,000 active users free |
| **BetterAuth** | Local | Email signup; configurable OAuth (Google, Microsoft, etc.); credentials stored in own database; unlimited users; does not work well with NoSQL |
| **Auth0** | Cloud | Email signup; configurable OAuth; 25,000 active users free |

### Backend

| Technology | Role |
| --- | --- |
| **Node.js** | Backend JavaScript runtime |
| **Express** | API endpoints connecting auth and database |
| **Docker** | Containerization for consistent local dev (Windows, Mac, Linux) |

### Database

| Technology | Role |
| --- | --- |
| **MongoDB** | NoSQL storage for user and app data |

### Map

One of the following:

| Option | Notes |
| --- | --- |
| **Google Maps API** | Plot events on map UI; $200 free credit/month; well-maintained, feature-rich |
| **React Leaflet** | Free, open-source React mapping library; easy setup; requires translating location to coordinates |

### Architecture

- **Git monorepo** on GitHub — `frontend/` and `backend/` folders
- **Multi-container setup** — Docker runs React frontend, Node.js backend, local MongoDB, and one container per service

### Testing (tooling)

| Tool | Use |
| --- | --- |
| **Mocha / Chai** | Backend unit and integration tests |
| **Selenium** | Headless browser automation for frontend interaction tests |

---

## Wireframes

Initial wireframe sketches for non-trivial and critical flows. These show main functionality, not pixel-perfect design — to be refined in the design milestone after feedback.

> Original proposal includes visual wireframe sketches; narratives below describe each screen.

### Creating social circles

A user can add existing friends to different “circles” to reflect different friend groups, events, etc.

### Post events to different friend circles

A user can create an event with options to add a description, location, allow plus-ones, and choose who to share the event with.

### Invitees RSVP and can bring plus-one if allowed

A user can RSVP to events they plan to attend and notify the event creator. If plus-ones are allowed, the event can be shared to the user's friends.

### Shared albums — react or comment on photos/videos

An event has a shared album all attendees can access. Attendees add photos/videos; time metadata orders them into an event timeline recap. The album can be downloaded easily. Users can react with emojis or comment on photos for an interactive experience.

### Map view of events on the user's dashboard

Alternate map view showing all events by location. Event tags on the map show required information at a glance; tags can be enlarged for full detail. With opt-in location data, the map centers on the user's location.

---

## Testing

### Backend test plan

- Automated unit and integration tests with **Mocha/Chai**
- **Minimum 70% coverage** on backend code, enforced in CI/CD
- Do not test third-party services/APIs directly — use mocks
- Unit tests: mock data; integration tests: local test DB

**Critical areas:** CRUD for events, social circles, users, friends, photo timeline; authentication flows; geolocation; notifications.

### Frontend test plan

- Primarily **manual QA** and **UAT** for E2E flows
- Rationale: E2E automation (Playwright, Selenium) is costly to set up and maintain while the UI is still iterating; manual testing allows faster UI changes from feedback
- May add Selenium E2E tests when flows stabilize
- **Peer testing** for unexpected usage patterns

**Critical flows:** user registration and login; creating an event and sharing with circles; uploading a photo to a timeline; sending and accepting/declining friend requests; and related core paths.
