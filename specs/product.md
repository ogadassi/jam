# Jam: product spec

## Goal

Jam is a social network for musicians and bands everywhere. Members share what they play, find people to play with, and tell others about gigs.

## Community and users

- **Musician**: plays, sings, writes or produces. Looks for bandmates, advice and listeners.
- **Band**: a shared account with the band's name. It has the same abilities as a musician's account.

There is one type of account. A band is a user whose name is the band's name. There are no moderators or administrators.

The name is Jam in every language. The interface is in English, from left to right, and the user can switch it to Hebrew, from right to left. What users write is never translated. It keeps the direction of its own language, and one text can contain Hebrew, English and numbers together.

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
| Posts | Text of 1 to 500 characters. A user edits and deletes only their own posts. |
| Feed | All posts, newest first. Once following is built, a second view shows only posts from followed users. |
| Comments | Text of 1 to 300 characters, oldest first. A user deletes only their own comments. |
| Likes | One like per user per post. Pressing again removes the like. |
| Follow | One direction. No approval is needed. A user cannot follow themselves. |
| Chat | Between two users, text only. |
| Notifications | For a new like, comment, follower or chat message. A user's own actions do not notify them. |
| Photos in posts | Extension. One photo per post. |
| Audio clips in posts | Extension. One clip per post, up to 3 minutes. |
| User search | Extension. By name, instrument or city. |
| Groups | Extension. Any user opens a group, and any user joins it. A post belongs to one group or to no group. |

The spec of each stage says which capabilities are built in it.

## Out of scope

- Video upload, and music streaming.
- Group chat, calls and voice messages.
- Reposts, hashtags and mentions.
- Ticket sales, payments and advertising.
- Private profiles and follow requests.
- Roles inside a band account.
- A native mobile app.
- Interface languages other than English and Hebrew, and translation of what users write.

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

The app has the layout and the sizes of a familiar social network. Its character comes from what is behind the content: a wall printed like a gig poster, with the content on glass panels in front of it.

- **Wall:** the letters of Jam, very large, each in a different typeface, printed in violet, pink and green dots. On a computer there is also a microphone, beside the posts and never behind them. The wall does not move when the page scrolls.
- **Logo:** the word jam in heavy lowercase letters, where the dot of the j is a guitar pick. The tab icon is the j with its pick.
- **Panels:** the content is on panels of frosted glass, through which the wall is seen blurred. On a computer and a tablet, the menu and the list of musicians also bend the wall at their edge, as thick glass does: near the edge the frosted wall is pushed outward, a thin blue and red fringe runs along the rim, as through a prism, and a thin light runs along the rim. The panels that scroll do not, because it makes scrolling slow. Only browsers based on Chromium, such as Chrome and Edge, can draw the bent edge. Other browsers show the blur alone. When the device asks for less transparency, all panels are solid.
- **The accent green** marks only the current screen, a like, the main button, links back and the focused element.
- **Photos** are round.
- **Typefaces:** all text uses Geist for English and numbers, and IBM Plex Sans Hebrew for Hebrew. Only the logo, the wall, the first letters that replace a missing photo, and the name and cover of a profile use display typefaces. The name on a profile is in one of six display typefaces, and it is always the same one for the same user.
- The app starts in English and in the device's mode. The More menu switches the language and the mode, and the browser remembers both choices.
- Pressing a button or a link on a touch screen shows a short pressed look in the colours of the app, never the browser's own highlight.
- Text has a contrast ratio of at least 4.5 to 1 in both modes.
- Every action works with the keyboard, and the focused element is visible.
