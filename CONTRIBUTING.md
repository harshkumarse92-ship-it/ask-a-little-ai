# Contributing

Keep each pull request small: one lesson, or one fix.

## What makes a lesson

1. **One idea.** If it needs two, make two lessons.
2. **A story** from everyday life, about 20 seconds to read.
3. **A game**, about 2 minutes, that works with a keyboard and a screen reader.
4. **A closing question** that uses the idea somewhere new, then **one takeaway sentence.**
5. **"What we simplified"**, a short note on what the lesson left out.

Follow the [lesson rules](docs/lesson-rules.md). They cover planning, questions, wording, pictures and colours.

Lessons are scripted: no AI API calls, no accounts and no personal data.

## Steps

1. Write the lesson plan in `docs/lessons/` and try it on paper with 3 people who don't work in tech. [Test a lesson](docs/test-a-lesson.md) has a script.
2. Create a branch from `main` and build it, with tests. Add it to `src/lessons/lessons.ts` so it shows on the homepage.
3. Add anything you learned to [what we've learned](docs/learnings.md).
4. Run the checks listed in the [README](README.md#check-it), then open a pull request.
