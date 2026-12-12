# Jam: product spec

## Goal

Jam (ג׳אם) is a social network for musicians and bands in Israel. Members share what they play, find people to play with, and tell others about gigs.

## Community and users

- **Musician**: plays, sings, writes or produces. Looks for bandmates, advice and listeners.
- **Band**: a shared account with the band's name. It has the same abilities as a musician's account.

There is one type of account. A band is a user whose name is the band's name. There are no moderators or administrators.

The interface is in Hebrew, and every screen runs right to left. Posts can contain Hebrew, English and numbers together.

## What a user does

1. Signs up with email and password, or with a Google account.
2. Fills in a profile: name, photo, short description, what they play, and city.
3. Writes posts, and reads other people's posts in the Feed.
4. Comments on posts and likes them.
5. Follows other users.
6. Chats privately with another user, in real time.
7. Gets notifications in real time.

## In scope

| Capability | Rules |
| --- | --- |
| Sign up and log in | Email and password, or Google. From stage 3, every screen except sign up and log in requires a logged-in user. |
| Profile | A user edits only their own profile. |
| Posts | Text of 1 to 500 characters. A user deletes only their own posts. Posts are not edited after publishing. |
| Feed | All posts, newest first. Once following is built, a second view shows only posts from followed users. |
| Comments | Text of 1 to 300 characters, oldest first. A user deletes only their own comments. |
| Likes | One like per user per post. Pressing again removes the like. |
| Follow | One direction. No approval is needed. A user cannot follow themselves. |
| Chat | Between two users, text only. |
| Notifications | For a new like, comment, follower or chat message. A user's own actions do not notify them. |
| Photos in posts | Extension. One photo per post. |
| User search | Extension. By name, instrument or city. |
| Groups | Extension. Any user opens a group, and any user joins it. A post belongs to one group or to no group. |

The spec of each stage says which capabilities are built in it.

## Out of scope

- Audio and video upload, and music streaming.
- Group chat, calls and voice messages.
- Reposts, hashtags and mentions.
- Ticket sales, payments and advertising.
- Private profiles and follow requests.
- Roles inside a band account.
- A native mobile app.
- Interface languages other than Hebrew.

## Entities

| Entity | Meaning |
| --- | --- |
| User | A musician or a band |
| Post | Text that a user published |
| Comment | A user's reply to a post |
| Like | The fact that a user liked a post |
| Follow | The fact that one user follows another |
| Message | Chat text from one user to another |
| Notification | News for one user about another user's action |
| Group | A space with its own posts |
| GroupMember | The fact that a user belongs to a group |

```mermaid
erDiagram
    User ||--o{ Post : writes
    User ||--o{ Comment : writes
    User ||--o{ Like : gives
    Post ||--o{ Comment : has
    Post ||--o{ Like : has
    User ||--o{ Follow : "follows / is followed"
    User ||--o{ Message : "sends / receives"
    User ||--o{ Notification : receives
    User ||--o{ GroupMember : "joins as"
    Group ||--o{ GroupMember : has
    Group |o--o{ Post : contains
```

The number of likes and the number of comments are always counted from the Like and Comment records. They are never stored as separate numbers.

## System

```mermaid
flowchart LR
    Browser["Browser: React"] -- "REST API and WebSocket" --> Server["Server: Node.js"]
    Server --> DB[("Database: PostgreSQL")]
```

The browser never accesses the database directly.

| Part | Technology | From stage |
| --- | --- | --- |
| Frontend | React, TypeScript, Vite, React Router | 1 |
| Backend | Node.js with a REST API | 2 |
| Database | PostgreSQL (SQL) | 2 |
| Real time | WebSocket | 4 |

These are the technologies that the course recommends. A SQL database also fits the data: most entities are links between users and posts, and rules such as one like per user per post can be enforced by the database itself.

## Design

The look is a gig poster printed in one ink. The light mode is blue ink on cool white paper. The dark mode is pale ink on midnight blue.

- The app starts in the device's mode. A button in the header switches it, and the browser remembers the choice.
- Headlines, names, the first letters that replace a missing photo, the links in the header, the label and button of the post form, and the empty message of a list of posts use the Karantina typeface. All other text uses Assistant.
- Text has a contrast ratio of at least 4.5 to 1 in both modes.
- Every action works with the keyboard, and the focused element is visible.
