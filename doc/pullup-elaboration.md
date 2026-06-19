# PullUp Elaboration

## Pull-up Creation

### Content moderation

Pull-ups with concerning content in the title or description should not be allowed to be created.

- **Slurs** — blocked
- **Criminal activity** — may be difficult to enforce; depends on how the moderation library is implemented

### Fields

The only optional fields on a pull-up are **location** and **description**.

- If no description is provided, store an empty string (`""`).

### Required fields

To create a pull-up, the host must provide:

| Field | Type | Default | Validation / notes |
| --- | --- | --- | --- |
| **Title** | Text | `[Name]'s Pullup` | Required |
| **Date / Time** | Calendar + time | Now | Date cannot be in the past |
| **Invitees** | Friend / circle selection | All friends | Users can invite friends during creation |
| **Allow plus-ones** | Checkbox (toggle) | Unchecked | — |

### Notifications and feedback

- A **system notification** is sent to invitees when the pull-up is created.
- A **toast message** is displayed to the host indicating either success or rejection.

### Error handling

| Scenario | Behavior |
| --- | --- |
| **Form validation error** | Stay on pull-up creation; highlight the error section in red |
| **Server error during creation** | Show toast message; user must dismiss manually |
| **Successful creation** | Show toast message; dismiss automatically |

---

## Pull-up (General)

- **Invitees visibility** — Only the host can see the full list of invitees. Attendees see only other attendees who have RSVP'd.
- **Edit permissions** — Pull-up information is editable by the host only; no other user may edit it.

---

## Host View

The host sees the full pull-up experience.

### Layout and actions

- Separate lists for **invitees** and **attendees** (a unified view is also acceptable).
- **Invite friends** button sends invitations directly to friends and/or social circles.
- Invitees and attendees are split into two sections.
- **Pencil / Edit** button in the top-right corner opens a pull-up creation–style dialog pre-populated with existing pull-up information.

---

## Attendee View

Attendees have a limited view.

- Can see **other attendees** only; cannot see invitees.
- **Shared album** access (see [Shared Album](#shared-album)).

### Invite plus-one button

| State | Behavior |
| --- | --- |
| **Active** (host enabled “allow plus-ones”) | Clickable; pushes a system notification to the host. Host can reject or confirm. |
| **Inactive** (host disabled “allow plus-ones”) | Not clickable. Tooltip on hover: *“The host has disabled plus-ones for this pull-up!”* |

---

## My Pullup Dashboard

- Sort all pull-ups by date.
- **Future enhancement:** filters (e.g. recently created, date ascending, date descending).

---

## Plus Ones

When a friend invites a plus-one, the host receives a notification to approve or reject.

- If the host **approves**, the plus-one appears in the invitees list.

---

## Social Circles

A social circle is a collection of friends personal to each user.

### Creating circles

- A user can create a social circle from a subset of their friend list (including all friends, though that is not very useful).
- The UI only allows selecting friends when building a circle (only friends appear in the friends list). Consider whether MongoDB schema invariants enforce this or if it is UI-only.
- A social circle **must consist of two or more people**.

### Managing circles

- A user can **update** or **delete** a social circle.
- Deleting a circle requires an **“Are you sure?”** confirmation to prevent misclicks.

### Inviting via circles

- If multiple circles are selected and a user belongs to more than one, that user should **not** receive duplicate invites.

### Friend removal side effects

- If a user removes Friend X, circles containing Friend X should be updated to remove them.
- If a circle’s member count drops to one or fewer, the circle should be **deleted**.

---

## Friends

- Removing a friend requires an **“Are you sure?”** confirmation.
- If removing a friend would cause a social circle to be deleted (member count ≤ 1), the UI should show an **additional warning** about circles being updated before the user confirms removal.

---

## Shared Album

### Photo permissions

| Role | Permissions |
| --- | --- |
| **Uploader** | Full CRUD on photos they uploaded |
| **Non-owner attendee** | Cannot modify photos they do not own |
| **Host** | Can manage all photos in the shared album |

### Reactions and comments

- Any attendee may **react** and **comment** on any photo in the shared album.
- Reactions are limited to roughly **6 emojis** (unless supporting more is straightforward).
- Comments are limited to **280 characters** per comment.
- Show a **character count** next to the post button so users know how many characters remain.
- Apply **content moderation** to comments (post-MVP).

### Flagging inappropriate photos

Any attendee can flag a photo as inappropriate for host review.

1. Attendee provides a **reason** for the report.
2. Flagged photos are **temporarily hidden** from the shared album for attendees — removed from the UI entirely.
3. The photo poster receives a **notification** about the flag.
4. The host can **accept** or **reject** the report:
   - **Accept** → image is deleted
   - **Reject** → image is unhidden
