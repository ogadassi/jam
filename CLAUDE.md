# Jam

A social network for musicians and bands. The interface is in English, left to right, with a Hebrew version, right to left. It is built in five stages. `specs/product.md` describes the whole product, and each stage has its own spec, such as `specs/stage-1.md`.

Current stage: 1 (frontend with mock data, no server and no database).

## Run

Requires Node.js 22.22 or newer.

- `npm install`: once, after downloading the project
- `npm run dev`: start the app, then open the address it prints
- `npm run dev:empty`: start the app without posts
- `npm run build`: check the types and build
- `npm run lint`: check the code style

## Work cycle

Every feature and every fix goes through all of these steps, in this order. Do not skip a step because the change is small.

1. **Branch.** Open a separate branch from an up-to-date `main`. Name it after the change: `feature/create-post`, `fix/long-name`, `docs/stage-2-spec`.
2. **Spec.** Check that the spec covers the change and has acceptance criteria that can be answered with yes or no. If something is missing or unclear, ask me, and update the spec before the code.
3. **Plan.** Show me the files you will change, what changes in each one, and which acceptance criteria the change covers.
4. **Approval.** Stop and wait until I approve the plan. This applies to every feature, not only to the large ones.
5. **Build.** Write only what the approved plan says. If the plan turns out to be wrong, stop and tell me.
6. **Check.** Test every relevant acceptance criterion in the running app and tell me what you saw, including what failed.
7. **Review.** Run the `code-reviewer` subagent on the changes in the branch.
8. **Fix.** Findings about the spec, bugs and security block the merge until they are fixed. A readability finding may be declined, with a written reason. After a significant fix, run the review again.
9. **Confirm.** Tell me how to try the feature myself, then wait for my confirmation. I check the acceptance criteria too.
10. **Merge.** Commit with a message that says what changed, merge into `main` with `--no-ff`, and push.

## Rules

- When a requirement changes, update the spec first and only then the code.
- Do not add anything that the spec does not ask for. Suggest it to me instead.
- Screens and components get data only through `src/data/`. Never import the mock data anywhere else, because stage 2 replaces it with the server.
- Interface text is in English and in Hebrew, both in `src/texts.ts`. Code, comments, specs and commit messages are in English.
- Use logical CSS properties (`margin-inline-start`, not `margin-left`), so that the layout follows the text direction.
- Use the colours defined in the theme, and check every change in both languages and in both light and dark mode.
- The repository is public. Never commit passwords, keys or personal details.
