# Stage 1: check results

- **Date:** 12 December 2026
- **Version:** commit `c2d778f` on `main`
- **How:** a new clone from GitHub, run only with the steps in `CLAUDE.md`, on Windows 11 with Node 24.20. The checks ran in the Chromium browser of the Claude desktop app, starting from the original mock data.
- **Who:** the coding agent ran all the checks below. The project owner was asked to try each feature, and confirmed it, before its branch was merged.

All 22 acceptance criteria of `specs/stage-1.md` passed. Criterion 8 passed fully only after a fix, described in its note.

## Acceptance criteria

| # | Must be true | Result | What was seen |
| --- | --- | --- | --- |
| 1 | The Feed shows all 10 posts, newest first, with all the details | Passed | 10 posts, from 20 minutes ago to 26 November. Each has a photo or first letters, name, instrument, city, time, text, likes and comments |
| 2 | The post screen shows the post and its comments, oldest first | Passed | The first post shows its 7 comments in order |
| 3 | The profile shows the name, photo, description and only that user's posts | Passed | מאיה אלון shows her 2 posts and no others |
| 4 | Every screen can be reached by navigation alone | Passed | Feed, post, another user's profile and my profile, from links only |
| 5 | The back button returns to the previous screen | Passed | Feed, post, profile, then back twice to the Feed |
| 6 | Refreshing a post or a profile shows the same screen | Passed | Reloaded `/posts/p3` and `/users/u5` |
| 7 | An unknown address, post or user shows the "not found" screen | Passed | `/abc`, `/posts/none` and `/users/none` |
| 8 | There is no horizontal scrolling at 320, 390, 768 and 1280 pixels | Passed after a fix | 20 addresses at each width: the Feed, all 10 posts, all 8 profiles and "not found". See the note below |
| 9 | Long names, the 500-character post and the long address are fully readable | Passed | At 320 pixels they wrap, and nothing goes outside the screen |
| 10 | Every empty state shows its message | Passed | The Feed with `npm run dev:empty`, the profile of תמר גל, and a post without comments |
| 11 | A user without a photo is shown with the first letters of their name | Passed | מאיה אלון is shown as מא |
| 12 | All screens run right to left, and mixed text is in the correct order | Passed | Read the mixed-language post, and the post that starts with an English word |
| 13 | A valid post is shown first in the Feed, and is still there after a refresh | Passed | Published, then reloaded |
| 14 | An empty post, or one with only spaces, is not created, and a message is shown | Passed | The same message in both cases, and no new post |
| 15 | 500 characters are accepted. 501 are not, a message is shown, and the text stays | Passed | A post of 500 characters was published. With 501, the message showed the number, no post was created, and all 501 characters stayed in the field |
| 16 | A like raises the number by one, and a second press lowers it. The state is the same everywhere | Passed | 4 to 5, back to 4, then 5 on the Feed, the post and the profile, and after a reload |
| 17 | The app starts in the device's mode. The button switches it, and the choice is kept | Passed | Started light and dark with the device. After switching to light on a dark device, it stayed light after a reload |
| 18 | Text has a contrast ratio of at least 4.5 to 1 in both modes | Passed | The lowest is 8.38 in light mode and 7.38 in dark mode |
| 19 | Every action works with the keyboard alone, and the focus is visible | Passed | Wrote, published, liked and opened a post, and switched the mode, with Tab, Enter and Space. Every stop had a 3 pixel outline |
| 20 | The Console shows no errors or warnings | Passed | None on any screen |
| 21 | No screen or component imports mock data directly | Passed | No import of the mock data file from outside `src/data/` |
| 22 | `npm run build` and `npm run lint` finish without errors | Passed | Both, in the new clone |

### Note on criterion 8

The first check found that the Feed could scroll sideways at widths below about 1000 pixels until the display font had loaded, because the large logo was shown in a wider font. This was fixed in the branch `fix/logo-before-font` on 13 December 2026.

It was checked again after the fix, with the display font and with the wider font in its place: the Feed, a post, the profile with the long name and "not found", at 11 widths from 320 to 1920 pixels. There was no horizontal scrolling.

## Course checklist

| Must be true | Result |
| --- | --- |
| Both specs exist and match what was built | Passed |
| Every acceptance criterion was checked and its result recorded | Passed, in the table above |
| Every screen opens and can be reached by navigation | Passed, criterion 4 |
| The back button works | Passed, criterion 5 |
| A refresh on an inner screen shows the same screen | Passed, criterion 6 |
| There are no errors in the Console | Passed, criterion 20 |
| The screens are readable at the width of a computer and of a phone | Passed, criteria 8 and 9 |
| A long name, a long post and an empty state are shown properly | Passed, criteria 9 and 10 |
| `CLAUDE.md` contains the work cycle | Passed |
| Every feature and fix was built in its own branch, reviewed by the subagent and merged | Passed for the 6 feature branches and the fix. The README and the line endings were committed directly to `main`, and the specs were added together with the reviewer, so it did not review them |
| The repository on GitHub is up to date | Passed |
| `node_modules` is not in the repository | Passed |
| A new clone runs with the steps in `CLAUDE.md` | Passed |

## Not checked

- A real screen reader. The labels, roles and states were checked in the page only.
- A real phone, and browsers that are not based on Chromium, such as Safari and Firefox.
