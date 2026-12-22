# Contributing

Thank you for helping! You don't need to code, and there are no silly questions. Please be kind: see the [code of conduct](CODE_OF_CONDUCT.md).

## Help without code

- [Tell us what confused you](https://github.com/harshkumarse92-ship-it/ask-a-little-ai/issues/new/choose). This is the most useful thing you can do.
- Suggest a question for a new lesson, in the same place.
- [Test a lesson](docs/test-a-lesson.md) with someone who doesn't work in tech.

## Change some code or wording

1. Fork the repo and create a branch from `main`.
2. Follow [Run it](README.md#run-it) to start the site.
3. Make one small change: one lesson, or one fix. For anything bigger, open an issue first.
4. Run the checks in [Check it](README.md#check-it).
5. Open a pull request and fill in the checklist.

## What makes a lesson

1. **One idea.** If it needs two, make two lessons.
2. **A quick question** from an earlier lesson.
3. **A story** from everyday life, about 20 seconds to read.
4. **A game** of three cards. The whole lesson takes about 3 minutes and works with a keyboard and a screen reader.
5. **A last question** that uses the idea somewhere new, then **the big idea** in a few short sentences.
6. **"What we simplified"**, a short note on what the lesson left out.

Follow the [lesson rules](docs/lesson-rules.md). They cover planning, questions, wording, pictures and colours.

Lessons are scripted: no AI API calls, no accounts and no personal data.

## Add a lesson

1. Write the plan in `docs/lessons/<slug>.md`. Copy the shape of [an existing one](docs/lessons/why-ai-makes-things-up.md), and link a source for every fact.
2. Try it on paper with 3 people who don't work in tech. If you haven't, say so in the plan.
3. Write the lesson in `src/lessons/<slug>/content.tsx`. The shared game shows it, so you don't need to build any screens.
4. Add it to `src/lessons/lessons.ts` and `src/lessons/games.tsx`.
5. Add the written answer to `src/lessons/answers.ts`, and a row to the table in the [README](README.md).
6. Add anything you learned to [what we've learned](docs/learnings.md).

The homepage, the "next lesson" button, the answers page and the sitemap update themselves. The tests check that every lesson has its content, plan, answer and README row.

## Using an AI coding agent

That's fine. Point it at [AGENTS.md](AGENTS.md). Read and play what it makes before you open a pull request, because you are the one vouching for it.
