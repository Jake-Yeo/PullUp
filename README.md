# Pullup | Team Pullup |Team 10
# Index
- [Team Members](#team-members)
- [Project Description](#project-description)
- [Docker Instructions](#docker-instructions)
- [Milestone 2 Functionality](#milestone-2-functionality)
- [Test Plan](#test-plan)

## Team Members:  
- Daniel
- Heaton
- Jake
- David
- Molly

## Project Description 
PullUp is a social hangout app designed for the fast moving and spontaneous generation of gen-z and millennials. Existing event planning apps like Facebook Events, Bounce, etc. have heavyweight processes for creating events that are public facing and end up getting lost in peoples feeds. Due to this when people want to create plans & events with friends they are forced to individually DM friends or text across different groupchats/apps to share their plans. PullUp changes this by allowing users to quickly share plans as simple as studying at the library from 2pm-6pm to birthday parties involving multiple friend groups.

## Docker Instructions
Start: `docker compose up --build`\
Stop: `docker compose down [-v --remove-orphans]`

- front-end: http://localhost:5173/
- mongo-express: http://localhost:8081/ (GUI for verifying backend + database. Please use credentials: `username`: user, `password`: password)
- api: http://localhost:4000/

## .env Files
- [] env files emailed to TA via zip-file
- Please move the `.env` file located in `frontend env` in the e-mail zip to `PullUp/front-end/.env`
- Please move the `.env` file located in the root of the e-mail zip to `PullUp/api/.env`
- Please move the `.env-mongo` file located in the root of the e-mail zip to `PullUp/mongo/.env-mongo`
- Please move the `.env-mongo-express` file located in the root of the e-mail zip to `PullUp/mongo/.env-mongo-express`

### Google Maps API key

The map view and location picker require a Google Maps Platform API key in `PullUp/front-end/.env`:

```
VITE_GOOGLE_MAPS_API_KEY=your_key_here
```

1. Create a project in [Google Cloud Console](https://console.cloud.google.com/).
2. Enable **Maps JavaScript API** and **Places API (New)**.
3. Create an API key and restrict it by HTTP referrer (e.g. `http://localhost:5173/*`).
4. Add the key to `PullUp/front-end/.env` — never commit this file to GitHub.

Location search uses Google's `PlaceAutocompleteElement` widget (Places API New), not the legacy Autocomplete class.

Without the key, pull-ups can still be created; location search and map features are disabled gracefully.

## Milestone 2 Functionality
#### Create Pullup Flow – Core functionality
- Entire flow is implemented to work with DB
- Creates real DB entries for pullup 

#### Dashboard Page – Core functionality


#### Friends Page – Core functionality
- Circles, friends, and friend requests are pulled from api/db
- Suggested friends is mocked – to implement once backend is ready
- Create circle flow is working with DB
- Add friend is working with DB (see issues for bug relating to this)
- Managing friends and circles is not yet implemented

#### Pullups Page – Core functionality 

#### Maps Page – Non-Trivial
- Google Maps view with location search and opt-in geolocation
- Plots upcoming invited pull-ups with locations on the map
- Today / This Week / This Month filters
- Location picker on create/edit pull-up forms (PlaceAutocompleteElement / Places API New)
- Detail view shows embedded map and "Open in Google Maps" link

#### Notifications – Standard
- Not implemented yet, button is disabled on sidebar

#### Profile Page – Standard
- Not implemented yet, button is disabled on sidebar

#### Login Page – Standard
- Not implemented yet

#### Auth0 – Non-Trivial
- Not implemented yet

## Test Plan
[See test plan here](/doc/test-plan.md)

## M2 MVP Scope
[See M2 mvp scope here](/doc/m2-mvp-scope.md)

## Bug List 
See issues page

