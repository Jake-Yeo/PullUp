# M2 MVP Scope (CPS-20)

**Linear epic:** [CPS-20 — M2 MVP Prototype](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-20/m2-mvp-prototype)  
**Due:** Fri Jun 19, 11:59pm · **Deliverable:** website URL via Docker Desktop only  
**Related:** [Technical design](./technical-design.md) · [Test plan](./test-plan.md) · [Pull-up elaboration](./pullup-elaboration.md)

This document is the source of truth for **what M2 includes**, scoped from Linear. The full M1 product vision lives in the proposal and technical design; items not listed here are **post-M2** unless noted as stretch.

---

## Grading alignment (CPS-20)

| Component | Points | Linear / doc reference |
| --- | --- | --- |
| Documentation | /5 | [CPS-29](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-29/milestone2-branch-readme-documentation) — `Milestone2` branch README |
| Docker | /5 | [CPS-28](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-28/dockerize-app-for-ta-deployment) — `docker compose up` |
| MVP | /20 | Non-trivial features below — real functionality scores higher than placeholders |
| Standard features | /10 | [CPS-32](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-32/document-and-demo-standard-features-for-ws4) — 2–3 chosen standard features |
| Test plan | /5 | [CPS-30](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-30/test-plan-in-doc) — [test-plan.md](./test-plan.md) |
| Bug list | /5 | [CPS-31](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-31/bug-tracking-via-github-issues) — GitHub Issues template |

---

## Chosen standard features (M2)

Per CPS-32, Team 10 documents **three** standard features for M2 demo and grading:

| # | Standard feature | Linear / issue | M2 demonstration |
| --- | --- | --- | --- |
| SF-1 | **Friend requests & friends list** | [CPS-26](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-26/friends-management) (UI); API shipped | Send, accept, rescind, remove via API; Friends page UI (partial) |
| SF-2 | **Pull-up CRUD** | [CPS-21](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-21/pull-up-creation-flow), [CPS-22](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-22/pull-up-detail-view-host-attendee) | Create via modal; read/update/delete via API; detail view (in progress) |
| SF-3 | **Dashboard view of pullups** | [CPS-24](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-24/my-pullup-dashboard) | User's pullups sorted by date (in progress; placeholder UI today) |

**Not chosen for M2 standard-feature credit:** full Auth0 login (dev mock user instead), notifications, photo upload, map geolocation.

---

## MVP features — non-trivial (/20)

| Issue | Feature | In M2 scope | Explicitly out of M2 | Codebase status (Jun 2026) |
| --- | --- | --- | --- | --- |
| [CPS-21](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-21/pull-up-creation-flow) | **Pull-up creation** | Form fields, client validation, toast feedback, content moderation, `POST /pullups` | Invitee system notifications on create | **Done** — modal + API + `bad-words` moderation |
| [CPS-22](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-22/pull-up-detail-view-host-attendee) | **Pull-up detail view** | Host: full invitee + attendee lists, edit, invite friends. Attendee: attendees only, shared album access placeholder | Backend auth enforcement (403 by role) | **In progress** — API supports GET/PATCH; UI pending |
| [CPS-23](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-23/plus-ones-invite-and-approval-flow) | **Plus-ones** | `allowPlusOnes` toggle on create; invite-plus-one button active/inactive + tooltip | Host approve/reject notifications | **Partial** — toggle on create; button UI tied to CPS-22 |
| [CPS-24](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-24/my-pullup-dashboard) | **My pullup dashboard** | All user's pullups sorted by date | Date/filter controls | **In progress** — layout exists; API wiring pending |
| [CPS-25](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-25/social-circles-management) | **Social circles** | Create/update/delete (2+ members), dedupe invites, friend-removal cascade | — | **Partial** — API complete; UI backlog |
| [CPS-26](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-26/friends-management) | **Friends management** | Add/remove with confirmations; circle-deletion warning | — | **Partial** — API complete; UI backlog |

### Stretch / if time (not required for MVP credit)

| Issue | Feature | Notes |
| --- | --- | --- |
| [CPS-40](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-40/map-stuff) | Map view | Low priority; investigate Google Maps API |

---

## Post-M2 (full product, not M2 MVP)

Tracked in Linear but **not** required for CPS-20 MVP grading:

| Issue | Feature | Why post-M2 |
| --- | --- | --- |
| [CPS-27](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-27/shared-album-upload-reactions-comments-moderation) | Shared album (S3, reactions, comments, flagging) | **M3:** upload/view/download/delete/react Working |
| — | Auth0 / JWT on all routes | M2 uses dev mock user |
| — | System notifications | **Removed from scope** (was struck from CPS-21/CPS-23; not planned) |
| — | Mutual-friend suggestions | **Removed from scope** (was future onboarding; not planned) |
| — | Map filters (today / week / month) | CPS-40 stretch only |

---

## M2 deliverables (engineering)

| Issue | Deliverable | Status |
| --- | --- | --- |
| [CPS-28](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-28/dockerize-app-for-ta-deployment) | Docker Compose full stack | **Implemented** — `PullUp/compose.yml` |
| [CPS-29](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-29/milestone2-branch-readme-documentation) | `Milestone2` branch + README functionality table | Pending |
| [CPS-30](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-30/test-plan-in-doc) | `/doc/test-plan.md` | In progress |
| [CPS-31](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-31/bug-tracking-via-github-issues) | GitHub bug template + labels | In review |

---

## CPS-21 acceptance criteria (reference)

Pull-up creation is the primary **completed** non-trivial MVP flow. M2 expects:

| Requirement | Detail |
| --- | --- |
| Title | Default `[Name]'s Pullup`; required |
| Date/time | Default now; cannot be in the past |
| Invitees | Default all friends; at least one required |
| Allow plus-ones | Checkbox; default off |
| Location, description | Optional (`""` if no description) |
| Moderation | Block slurs in title/description (`bad-words`) |
| Toasts | Validation → inline errors; server error → manual dismiss; success → auto-dismiss |
| API | Real `POST /pullups` when `VITE_USE_MOCK_API=false` |

**Out of scope:** invitee notifications on create ([CPS-21](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-21/pull-up-creation-flow)).

---

## CPS-22 / CPS-23 visibility rules (reference)

From [pullup elaboration](./pullup-elaboration.md) and Linear:

| Role | Sees invitees | Sees attendees | Can edit pullup | Plus-one button |
| --- | --- | --- | --- | --- |
| Host | Yes | Yes | Yes | N/A |
| Attendee | No | Yes (RSVP'd only) | No | Active if `allowPlusOnes`; else disabled + tooltip |

**M2 cut:** host approve/reject for plus-ones is **out of scope** ([CPS-23](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-23/plus-ones-invite-and-approval-flow)).

---

## WS4 demo script (CPS-32)

Suggested order for peer/guest feedback:

1. **Docker** — `cd PullUp && docker compose up --build` → http://localhost:5173  
2. **MVP — Create pullup** (CPS-21) — open modal, valid submit, moderation rejection, validation errors  
3. **MVP — Detail view** (CPS-22) — host vs attendee visibility (when UI lands)  
4. **MVP — Dashboard** (CPS-24) — pullups sorted by date  
5. **Standard — Friends** (SF-1) — API demo or Friends UI  
6. **Standard — Pull-up CRUD** (SF-2) — create + view/edit/delete  
7. **Plus-ones toggle** (CPS-23) — show enabled/disabled button state only  

---

## Document history

| Date | Change |
| --- | --- |
| 2026-06-18 | Initial M2 scope doc from [CPS-20](https://linear.app/cpsc-455-pullup-by-team-10/issue/CPS-20/m2-mvp-prototype) sub-issues |
