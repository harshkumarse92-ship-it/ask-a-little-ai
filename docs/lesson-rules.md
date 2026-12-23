# Lesson rules

Follow these for every lesson and every screen. They apply to people and to AI coding agents.

If a rule gets in the way of understanding, say so in the pull request and change the rule here.

## Always write down what you learn

- **Before you start,** read [what we've learned](learnings.md), so we don't repeat a mistake.
- **When you learn something** about design, wording or how people learn, add it to that page in the same change. It can come from a test, feedback, research or a bug.
- **Say how you know.** Real people count most. AI agents count least.
- **If it should shape every lesson,** add or change a rule on this page too. Change the old rule instead of adding a second one that disagrees.
- **If you learned nothing new,** add nothing.

## Plan the learning first

Answer these in the lesson plan before you build:

1. **Goal:** "After this, they can ___." Choose something you can see them do.
2. **Common wrong idea:** what do beginners already believe? Ask a few people. Don't guess.
3. **New example:** which question, not used in the game, would show they understood?

Then build the lesson this way:

- **Keep it about AI, and keep it simple.** Every card must show something about AI. If a card would work just as well without AI, cut it.
- **Ask before you tell.** Start with a guess or a puzzle, not a definition.
- **One new idea per screen.** Show an example first, then give less help.
- **Give every card a new job.** If two cards teach the same thing, cut one.
- **Include one surprise** that makes people stop and think. It must teach the main idea.
- **Name the wrong idea and correct it** in plain words: "It's easy to think a chatbot looks up a ready-made answer. It doesn't."
- **End with a new example.** Ask people to use the idea somewhere new before you show the big idea.
- **Bring back an old idea.** From lesson 2 on, start with one quick question from an earlier lesson.
- **Say that Little AI is a cartoon.** Real AI doesn't have feelings like people do.
- **The game must be the thinking.** Don't add points, badges or fun facts that don't teach the idea.

## Questions

- **One obvious answer.** Never offer two choices that are both sensible. "I drink my morning ___" with coffee and tea confused people.
- **A trick question is the only exception.** "I don't know" must be a choice, and the explanation must say it was a trick.
- **Change one thing at a time.** To show that a clue matters, keep the sentence and choices the same and change one word: "It's raining" becomes "It's sunny".
- **Everyday life only.** Nobody should need to know a country, a job or a hobby to answer.

## Results

- **A pick never feels wrong.** Don't say "wrong", and don't show a sad or surprised face. Say "Fun pick! Little AI's guess was umbrella."
- **Never celebrate a wrong answer.** If the pick is false, the heading must say so kindly, even when Little AI picked it too: "Zubrov sounds right, but it's made up!"
- **Say why.** "Well done" teaches nothing. Every result explains the reason.
- **Say who picked what.** Use "Your pick" and "Little AI's guess".
- **Explain every chart** in one line above it, and write the number beside each bar.
- **Say when numbers are made up.**

## Words

- Use common words and short sentences. Aim for 15 words or fewer.
- Explain a new term where it first appears, and only add one if the lesson needs it.
- Explain a comparison: "A chatbot is a bit like that. It has read a LOT of words."
- Simple, but never wrong. If a plain sentence has an exception, put it in "What we simplified": "Some chatbots can also search the web."

## Safety and facts

- **Safety advice must still be right when things go wrong.** Don't promise "Mum will pick up if the call was real." After a real accident, she might not. Say what to do next.
- **Be serious when it's serious.** No jokes about pain, money lost or sad feelings.
- **Players never type anything.** Then nobody can share a real secret by mistake.
- **Say "most experts think" when nobody knows for sure,** such as whether AI has feelings.
- **Link a source for every fact** in the lesson doc, and say how much of it you read.

## Pictures and icons

- Always show a word beside a picture. Never rely on the picture alone.
- A picture must not hint at an answer or make a made-up thing look real.
- Remove any picture that doesn't help.
- Draw new ones in `src/components/Picture.tsx`, in the same style. Don't use emoji, because they look different on each device.

## Colour

- **Blue** is for things you press and the player's pick. **Yellow** is for Little AI and its guess. Don't use either for anything else.
- Text needs a contrast of at least 4.5:1 with its background.
- Bars, button edges and other shapes people need to see need at least 3:1. If a fill is too pale, give it a dark outline.
- Never use colour alone to give meaning. Add a word.
- Use the colours in `src/app/globals.css`, not new ones.

## Text and layout

- Use the one font and the five text sizes in `src/app/globals.css`. The smallest is 16px.
- Keep paragraphs to about 65 characters a line with `max-w-reading`.
- Check at phone width (375px): no sideways scrolling.
- Everything works with a keyboard and a screen reader. Use `motion-safe:` for animation.
- `npm test` scans every step of every lesson for common accessibility problems. It can't check colours, or whether a screen reader user would understand the page, so check those yourself.

## Homepage and moving between lessons

- **The main heading says what you'll learn.** The project name alone sounds like a chatbot you can ask questions.
- **Show a game, don't only describe one.** New visitors get one real question to try. Don't reuse a question from a lesson.
- **Welcome people back.** Once they've played a lesson, show the next one instead of the sample question.
- **One main button per screen.** Use `chunkyButton` once. Any second choice uses `quietButton`.
- **Always show the next step.** A finished lesson leads to the next one. The last lesson leads to the full list.
- **Keep lessons in one list, in order.** Lists are easier to scan than tiles.
- **Every row looks the same:** picture, lesson number, title, and one short line. Keep rows short, so a phone shows several at once.
- **The title says what you'll learn.** Someone who has never seen the site should understand it on its own: "How AI learns", not "Teach Little AI". Don't use game names or characters they haven't met yet.
- **The line below says what you'll do,** such as "Guess the next word."
- **One link per row.** The title is the link, and the whole row can be pressed.
- **Mark finished lessons with the word "Played".** No scores, streaks or locked lessons.
- **Past about 8 lessons, group them** under short topic headings, each with one line saying what it covers. That number is our guess, so check it with beginners.

To add a lesson, follow the steps in [CONTRIBUTING.md](../CONTRIBUTING.md#add-a-lesson). Write the words in `src/lessons/<slug>/content.tsx`, and `LessonGame` turns them into screens. The `BigIdea` component adds the "What we simplified" list for you.

## Help people and AI tools find it

Many AI tools read a page without playing the game, so they never see what is behind a button.

- **Every lesson has a written answer** in `src/lessons/answers.ts`. It shows on the answers page.
- **Use the question a beginner would ask,** such as "How does AI learn?"
- **Answer it in the first two sentences.** They should make sense if someone quotes only those.
- **Keep the game and the answer in step.** If one changes, check the other.
- **Every page needs its own title and description.** Use `getPageMetadata`.
- **Add the lesson to the table in the [README](../README.md).**
- **Write for people, not for robots.** No repeated keywords, hidden text or made-up claims.
- **Keep all the answers on one page.** Don't make a page for every way of asking the same question. Google can treat that as spam.

## Before you publish

1. Run the checks in the [README](../README.md#check-it).
2. Play every answer at phone width and read each result.
3. Go through this page once more.
4. [Test it](test-a-lesson.md) with 3 to 5 beginners. Also ask "What is this picture?" If you haven't done this yet, say so in the lesson plan. AI agents don't count as beginners.
5. Add anything new to [what we've learned](learnings.md).

## Where these come from

- Being found: [Google's guide to AI search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [OpenAI's crawlers](https://developers.openai.com/api/docs/bots), [Bing on sitemaps](https://blogs.bing.com/webmaster/July-2025/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search) and [Vercel's study of AI crawlers](https://vercel.com/blog/the-rise-of-the-ai-crawler)
- Colour: W3C on [text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [shape contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast) and [use of colour](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color)
- Icons: [Nielsen Norman Group](https://www.nngroup.com/articles/icon-usability/)
- Words: W3C on [clear content](https://www.w3.org/TR/coga-usable/), and the [ISO plain language standard](https://www.iplfederation.org/advancing-standards)
- Pictures with words: [Mayer's learning research](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf)
- Homepage: [cards and lists](https://www.nngroup.com/articles/cards-component/), [one main button](https://design-system.service.gov.uk/components/button/), [showing what's completed](https://design-system.service.gov.uk/components/task-list/) and [one link per row](https://inclusive-components.design/cards/)
- Asking questions: [a review of 222 classroom studies](https://gwern.net/doc/psychology/spaced-repetition/2021-yang.pdf), and [guessing before being told](https://link.springer.com/article/10.1007/s10648-023-09814-5)
- Bringing ideas back: [a review of study methods](https://www.aft.org/ae/fall2013/dunlosky)
- Wrong ideas: [correcting them directly](https://link.springer.com/article/10.1007/s10648-021-09656-z)
- Saying why: [a review of feedback](https://www.frontiersin.org/articles/10.3389/fpsyg.2019.03087/full)
- Not guessing what beginners know: [the curse of knowledge](https://link.springer.com/article/10.3758/s13421-022-01382-3)
- Little AI is a cartoon: [how showing AI as a companion changes beliefs](https://cogtoolslab.github.io/pdf/pdfa/chen_chi_2026.pdf)
- Points and extras: [gamification](https://link.springer.com/article/10.1007/s11423-023-10337-7) and [unrelated extras](https://news.wsu.edu/press-release/2020/03/19/seductive-details-inhibit-learning)
- One surprise, and a new job for every card: our own suggestions after rehearsing lesson 1 with AI agents. Real beginners haven't confirmed them.
- The rest: what we learned from building and playing lesson 1

Most of these studies weren't about adults learning AI. If a real beginner shows a rule is wrong, change the rule.
