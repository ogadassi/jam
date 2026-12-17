# Stage 1: frontend with mock data

## Goal

A visitor moves between the Feed, a post and a profile in the browser, on a computer, a tablet or a phone. The data is mock data. The visitor can also write a post and like posts, and the browser keeps those changes.

## In scope

- Three screens: Feed, post and profile.
- A screen for an address that does not exist.
- Navigation, with a separate address for each screen.
- Light and dark mode.
- The interface in English and in Hebrew.
- A list of the musicians, with links to their profiles.
- Bonus: writing a post, and liking a post.

## Out of scope

- A server, a database, sign up and log in.
- Writing comments. Existing comments are shown.
- Editing or deleting posts, and editing the profile.
- Following, chat, notifications, search, groups and photos in posts.
- Automated tests. They belong to stage 5.

The app acts as one fixed user, אורי לב. This user is the author of new posts and likes. The users, posts and comments of the mock data are in Hebrew, and stay in Hebrew when the interface is in English.

## Screens and navigation

### Screen map

Solid boxes are built in this stage. Dashed boxes are built in later stages.

```mermaid
flowchart TD
    Feed["Feed /"]
    Post["Post /posts/:postId"]
    Profile["Profile /users/:userId"]
    NotFound["Not found, any other address"]

    Feed -- "post text or comment count" --> Post
    Feed -- "author name or photo" --> Profile
    Feed -- "my profile or list of musicians" --> Profile
    Post -- "author or commenter" --> Profile
    Post -- "back to Feed" --> Feed
    Profile -- "post text or comment count" --> Post
    Profile -- "logo or Feed" --> Feed
    NotFound -- "back to Feed" --> Feed

    Login["Log in /login"]:::later
    Signup["Sign up /signup"]:::later
    Edit["Edit profile /settings/profile"]:::later
    Notifications["Notifications /notifications"]:::later
    Chats["Chats /chat"]:::later
    Chat["Chat with a user /chat/:userId"]:::later
    Search["User search /search"]:::later
    Groups["Groups /groups"]:::later
    Group["Group /groups/:groupId"]:::later

    Login <--> Signup
    Login --> Feed
    Signup --> Feed
    Profile --> Edit
    Profile --> Chat
    Feed --> Notifications
    Notifications --> Post
    Notifications --> Profile
    Notifications --> Chat
    Feed --> Chats
    Chats --> Chat
    Feed --> Search
    Search --> Profile
    Feed --> Groups
    Groups --> Group
    Group --> Post

    classDef later stroke-dasharray: 5 5
```

### Layout

| Width | Layout |
| --- | --- |
| Computer, 1140 pixels or more | Three columns: the menu at the start, the screen in the middle (up to 600 pixels wide), and the list of musicians at the end. The menu and the list stay in place when the page scrolls. |
| Tablet, 720 to 1139 pixels | Two columns: a narrow menu that shows only icons, and the screen. The list of musicians is not shown. |
| Phone, less than 720 pixels | One column. The logo and the More button are in a bar at the top. The links to the Feed and to my profile are in a bar at the bottom. Both bars stay in place when the page scrolls. The list of musicians is not shown. |

- The start is the left side in English and the right side in Hebrew. The whole layout is mirrored when the language changes.
- Every button and navigation link is at least 44 pixels high.
- There is no horizontal scrolling at a width of 320 pixels or more.

### Language

- The app opens in English, whatever the language of the device is.
- The More menu has the choice of language: English or עברית, each written in its own language. The choice is kept in the browser.
- The language changes the text, the direction, the times and the dates. Nothing that the visitor wrote or opened is lost.
- What a user wrote keeps its own direction in both languages: right to left when it has any Hebrew or Arabic letter, left to right when it has only other letters. Text without letters follows the interface.

This document uses the English text of the interface. The Hebrew text is:

| English | Hebrew |
| --- | --- |
| Feed | פיד |
| My profile | הפרופיל שלי |
| More | עוד |
| Appearance | מראה |
| Light, Dark | בהיר, כהה |
| Language | שפה |
| Musicians on Jam | מוזיקאים ב־Jam |
| New post | פוסט חדש |
| Publish | פרסום |
| You can’t publish an empty post. | אי אפשר לפרסם פוסט ריק. |
| The post is too long: 501 characters, and the maximum is 500. | הפוסט ארוך מדי: 501 תווים, והמקסימום הוא 500. |
| No posts here yet. You can write the first one. | עדיין אין כאן פוסטים. אפשר להיות הראשונים. |
| 1 like, 2 likes | לייק אחד, 2 לייקים |
| 1 comment, 2 comments | תגובה אחת, 2 תגובות |
| 1 post, 2 posts | פוסט אחד, 2 פוסטים |
| Read more | המשך קריאה |
| Back to the Feed | חזרה לפיד |
| Comments | תגובות |
| No comments yet. | אין תגובות עדיין. |
| No posts on this profile yet. | עדיין אין פוסטים בפרופיל הזה. |
| Page not found | העמוד לא נמצא |

### Menu, on every screen

In this order: the logo (a link to the Feed), a link to the Feed, and a link to the current user's profile (My profile). Each link has an icon. The link of the current screen is marked. On a computer and a tablet, the More button is at the bottom of the menu. On a phone it is at the end of the top bar.

### More menu

- The More button opens a small glass panel with two choices: Appearance (Light or Dark) and Language (English or עברית). The current choice of each is marked.
- A choice takes effect at once. The panel stays open, so both can be changed.
- When the panel opens, focus moves to the current choice of Appearance. Tab and the arrow keys move between the choices.
- The panel closes when the More button is pressed again, on Esc, when Tab leaves it, and on a press outside it. After Esc or Tab, focus returns to the More button.
- The More button says whether the panel is open.

### List of musicians, on every screen of a computer

The heading Musicians on Jam, and all the users except the current user. Each one shows the photo, the name, what they play and their city, and is a link to the profile.

### Feed: `/`

In this order:

1. The form for a new post.
2. All posts, newest first.

The form has a field with the label New post and the button Publish. A post that cannot be published shows one of these messages next to the field:

- Empty, or only spaces and other characters that cannot be seen: You can’t publish an empty post.
- More than 500 characters, with the real count: The post is too long: 501 characters, and the maximum is 500.

Each post shows the author's photo and name, what they play and their city, the time, the text, the number of likes and the number of comments. The number of likes is a button that likes the post, and a second press takes the like back. Its heart is filled when the current user likes the post. The button works the same way on every screen that shows the post.

The author's photo, name and details are above the text.

In the Feed and on a profile, a text of more than 5 lines is cut after the fifth line, and the button Read more is shown below it. The button opens the rest of the text in the same place, and then it is not shown any more. The text stays open until the page is refreshed, so the back button returns to the same place.

Empty state: No posts here yet. You can write the first one.

### Post: `/posts/:postId`

In this order:

1. A link back to the Feed.
2. The post, with the same details as in the Feed and always with the full text.
3. The heading Comments, and the comments, oldest first. Each comment shows the author's photo and name, the time and the text.

Empty state: No comments yet.

### Profile: `/users/:userId`

In this order:

1. A cover with the first word of the name in very large type. It is decoration: the edge of the cover may cut it off, and screen readers skip it.
2. The photo, which overlaps the cover, the name, what they play and their city, and the short description.
3. The number of posts.
4. The user's posts, newest first.

Empty state: No posts on this profile yet.

A user without a photo is shown with the first letters of their name.

### Not found

Shown for an unknown address, an unknown post and an unknown user. It shows Page not found and a link back to the Feed.

## User scenarios

1. The visitor opens the Feed and presses the text of a post. The post opens with its comments. The browser's back button returns to the Feed.
2. The visitor presses the name of a commenter. That user's profile opens with their posts.
3. The visitor refreshes the page on a profile. The same profile is shown.
4. The visitor opens the address of a post that does not exist. The "not found" screen is shown, with a link to the Feed.
5. The visitor writes a post and presses Publish. The post is shown first in the Feed, and the form is empty again.
6. The visitor presses Publish when the form is empty or contains only characters that cannot be seen. A message is shown, and no post is created.
7. The visitor enters 501 characters and presses Publish. A message is shown, no post is created, and the text stays in the form.
8. The visitor likes a post. The number goes up by one. Pressing again brings it back.
9. The visitor chooses Dark in the More menu and refreshes the page. The page is still dark.
10. The visitor chooses עברית in the More menu. The interface is in Hebrew and mirrored, on every screen and after a refresh. Choosing English brings it back.

## Technical requirements

- React and TypeScript, set up with Vite. React Router for navigation.
- Plain CSS with CSS Modules. No component library.
- Fonts and images are part of the project. The app makes no requests to other sites.
- All mock data is in `src/data/`. Screens and components get data only through the functions that this folder exports, so that stage 2 can replace the mock data with the server.
- All interface text is in one file, `src/texts.ts`, in both languages.
- New posts, likes, the chosen language and the chosen mode are kept in the browser's `localStorage`. If `localStorage` is blocked or contains broken data, the app works with the original mock data, in English.
- User text is always shown as text, never as HTML.

### Entities

| Entity | Fields |
| --- | --- |
| User | `id`, `name`, `bio`, `instrument`, `city`, `avatarUrl` (optional) |
| Post | `id`, `authorId`, `content` (1 to 500 characters), `createdAt` |
| Comment | `id`, `postId`, `authorId`, `content` (1 to 300 characters), `createdAt` |
| Like | `userId`, `postId`, `createdAt`. One per user per post. |

- `createdAt` is a date and time in ISO 8601 format.
- Less than a minute ago is shown as Now (עכשיו). Up to 7 days is shown as relative time, for example 2 hours ago (לפני שעתיים). Anything older is shown as a date.
- The mock dates are calculated from the moment the app starts, so that the Feed always looks recent.
- The length of a post is counted after the spaces at its start and end are removed. It is counted in Unicode code points, so a simple emoji is one character.

### Mock data

8 users, 10 posts and 15 comments, with these edge cases:

| Case | Why |
| --- | --- |
| A user with a name of at least 40 characters | Long names must wrap |
| A user without a photo | The first letters are shown |
| A user without posts | Empty state of the profile |
| A post of exactly 500 characters | Longest allowed text. It is cut, and Read more opens it |
| A post with a long address that has no spaces | Must not cause horizontal scrolling |
| A post with Hebrew, English and numbers | Direction of mixed text |
| A post that starts with an English word and continues in Hebrew | Must be right to left in both languages |
| A post with line breaks | Line breaks are kept |
| A post without comments | Empty state of the post |
| A post without likes | Shows 0 |
| A post with at least 6 comments | Long list |

`npm run dev:empty` starts the app without any posts, to check the empty state of the Feed.

## Acceptance criteria and checks

Each check starts from the original mock data.

| # | Must be true | Check |
| --- | --- | --- |
| 1 | The Feed shows all 10 posts, newest first, with all the details of each post | Open `/`, count the posts, and compare the order of the times |
| 2 | The post screen shows the post and its comments, oldest first | Press the text of a post with comments |
| 3 | The profile shows the name, photo, description and only that user's posts | Press an author's name |
| 4 | Every screen can be reached by navigation alone | Start at `/` and reach every screen without typing an address |
| 5 | The browser's back button returns to the previous screen | Feed, post, profile, then back twice |
| 6 | Refreshing a post or a profile shows the same screen | Press F5 on both screens |
| 7 | An unknown address, post or user shows the "not found" screen | Open `/abc`, `/posts/none` and `/users/none` |
| 8 | There is no horizontal scrolling at 320, 390, 768, 1280 and 1920 pixels | Set each width in DevTools and compare `scrollWidth` with `clientWidth` on every screen |
| 9 | Long names, the 500-character post and the long address are fully readable | Open each one at 320 pixels |
| 10 | Every empty state shows its message | Run `npm run dev:empty`; open a user without posts and a post without comments |
| 11 | A user without a photo is shown with the first letters of their name | Open that user's profile |
| 12 | All screens run left to right in English and right to left in Hebrew. What users wrote is in the correct order in both | Read the mixed-language post, the details of a post and a profile in both languages |
| 13 | A valid post is shown first in the Feed, and is still there after a refresh | Publish a post, then press F5 |
| 14 | An empty post, or one with only characters that cannot be seen, is not created, and a message is shown | Press Publish with an empty form, then with spaces, then with the character U+200B |
| 15 | A post of 500 characters is created. A post of 501 characters is not, a message is shown, and the text stays | Paste each text and press Publish |
| 16 | A like raises the number by one, and a second press lowers it back. The state is the same on every screen and after a refresh | Like a post in the Feed, open it, then press F5 |
| 17 | The app starts in the device's mode. Light and Dark in the More menu switch it, and the choice is kept after a refresh | Change `prefers-color-scheme` in DevTools, then choose in the More menu and press F5 |
| 18 | Text has a contrast ratio of at least 4.5 to 1 in both modes | Measure the text and button colours in both modes |
| 19 | Every action works with the keyboard alone, and the focus is visible | Use only Tab, Enter and Space |
| 20 | The Console shows no errors or warnings | Open every screen with the Console open |
| 21 | No screen or component imports mock data directly | Search `src/` for imports of the mock data file from outside `src/data/` |
| 22 | `npm run build` and `npm run lint` finish without errors | Run both commands |
| 23 | The layout has three columns at 1280 pixels, two at 768 and one at 390, as described under "Layout", and is mirrored in Hebrew | Open the Feed, a post and a profile at each width, in both languages |
| 24 | The menu, and on a phone both bars, stay in place and never cover the end of the page | Scroll to the bottom of the Feed at 1280, 768 and 390 pixels |
| 25 | The list of musicians shows the 7 other users, and each one opens that user's profile | Press every name at 1280 pixels |
| 26 | Every button and navigation link is at least 44 pixels high | Measure them at 390 and 1280 pixels |
| 27 | When the device asks for less transparency, every panel is solid | Emulate `prefers-reduced-transparency` in DevTools, and open the Feed, a post, a profile and an empty state |
| 28 | In the Feed and on a profile, a text of more than 5 lines is cut, and Read more opens all of it. A shorter text has no button. The post screen shows the full text. After the back button, the text is still open and the page is at the same place | Press the button of the 500-character post at 1280 and 390 pixels, scroll down, open a post and go back |
| 29 | In Chrome and Edge, the edge of the menu bends the wall at 768 and 1280 pixels, and so does the edge of the list of musicians at 1280: the edge stays frosted, the wall is pushed outward, a thin blue and red fringe runs along the rim, and a thin light runs along the rim. The panels that scroll do not bend it, and at 390 pixels nothing does | Look at the edges at each width, and find the panels whose `backdrop-filter` has a `url()` |
| 30 | The app opens in English, also on a device in Hebrew. The language choice in the More menu switches all the interface text, and the choice is kept on every screen and after a refresh. Text in the form, and an error message, stay and are shown in the new language | Set the language of the browser to Hebrew, open the app, write in the form, choose עברית, move between the screens and press F5 |
| 31 | The More menu opens and closes with the button, and closes on Esc, when Tab leaves it and on a press outside it. After Esc and Tab, focus is on the button. It works by keyboard alone | At 1280, 768 and 390 pixels, open it with the mouse and with Enter, then close it each way |
| 32 | On a touch screen, pressing a button or a link shows the pressed look of the app, and no blue or grey highlight of the browser | Emulate a phone in DevTools and press a link, a like and the More button |

The results are recorded in `specs/stage-1-checks.md`.
