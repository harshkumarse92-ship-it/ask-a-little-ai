<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## What this is

A static Next.js site of small games that teach AI to adult beginners. No backend, no accounts, and no AI calls at run time. It is exported to `out/` and hosted on GitHub Pages under `/ask-a-little-ai`.

## Commands

You need Node.js 26. Run these from the repo root:

```bash
npm ci              # install
npm run dev         # http://localhost:3000
npm run lint
npm run typecheck
npm test            # one file: npm test -- src/lessons/lessons.test.ts
npm run build       # writes out/
```

Lint, typecheck, test and build must all pass before you say the work is done. CI runs the same four. A push to `main` publishes the site, so don't push there unless the user asks.

## Where things live

| Path | What it holds |
| --- | --- |
| `src/lessons/lessons.ts` | The list of lessons, in order. Slugs, titles and topics come from here |
| `src/lessons/<slug>/content.tsx` | Everything a player reads in one lesson |
| `src/lessons/games.tsx` | Connects each slug to its game |
| `src/lessons/answers.ts` | The written answer for each lesson |
| `src/components/LessonGame.tsx` | Runs any lesson from its content. Lesson 1 has its own game |
| `src/components/Picture.tsx` | Every drawing |
| `src/app/globals.css` | Every colour and text size |
| `src/site.ts` | The site address and page metadata |
| `docs/lessons/<slug>.md` | The plan and sources for each lesson |

To add a lesson, follow the steps in [CONTRIBUTING.md](CONTRIBUTING.md#add-a-lesson).

## Code style

- TypeScript, with `const` arrow functions and early returns. Name event handlers `handle...`.
- Style with Tailwind classes and the colours in `globals.css`.
- Pin exact versions in `package.json`. Ask before adding a dependency.
- Change wording and its test together.

## Don't

- Don't commit `*.local.md` files. They are private notes.
- Don't commit names or personal details of testers.
- Don't add analytics, tracking or anything that asks a player to type.
- Don't say real people tested a lesson unless they did.

## Lesson rules

Before you write or change a lesson, a screen, a picture, a colour or any wording, read [docs/lesson-rules.md](docs/lesson-rules.md) and follow it. Check your work against it before you say it is done.

Always read [docs/learnings.md](docs/learnings.md) before you start this work. If the work, a test or the user's feedback teaches you something new about design or learning, add it there without being asked, and update the rules if it should shape every lesson. Tell the user what you added.

For a new lesson, write the plan in `docs/lessons/` first, including the goal, the common wrong idea and the new example. To test or rehearse a lesson, follow [docs/test-a-lesson.md](docs/test-a-lesson.md).
