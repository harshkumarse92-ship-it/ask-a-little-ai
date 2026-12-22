# Lesson rules

Follow these for every lesson and every screen. They apply to people and to AI coding agents.

If a rule gets in the way of understanding, say so in the pull request and change the rule here.

## Questions

- **One obvious answer.** Never offer two choices that are both sensible. "I drink my morning ___" with coffee and tea confused people.
- **A trick question is the only exception.** "I don't know" must be a choice, and the explanation must say it was a trick.
- **Change one thing at a time.** To show that a clue matters, keep the sentence and choices the same and change one word: "It's raining" becomes "It's sunny".
- **Everyday life only.** Nobody should need to know a country, a job or a hobby to answer.

## Results

- **A pick never feels wrong.** Don't say "wrong", and don't show a sad or surprised face. Say "Fun pick! Little AI's guess was umbrella."
- **Say who picked what.** Use "Your pick" and "Little AI's guess".
- **Explain every chart** in one line above it, and write the number beside each bar.
- **Say when numbers are made up.**

## Words

- Use common words and short sentences. Aim for 15 words or fewer.
- Explain a new term where it first appears, and only add one if the lesson needs it.
- Explain a comparison: "A chatbot is a bit like that. It has read a LOT of words."
- Simple, but never wrong.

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

## Before you publish

1. Run the checks in the [README](../README.md#check-it).
2. Play every answer at phone width and read each result.
3. Go through this page once more.
4. Show it to 3 to 5 beginners. Ask "What is this picture?" and "What did you learn?" If you haven't done this yet, say so in the lesson plan.

## Where these come from

- Colour: W3C on [text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [shape contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast) and [use of colour](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color)
- Icons: [Nielsen Norman Group](https://www.nngroup.com/articles/icon-usability/)
- Words: W3C on [clear content](https://www.w3.org/TR/coga-usable/), and the [ISO plain language standard](https://www.iplfederation.org/the-iso-plain-language-standard-part1)
- Pictures with words: [Mayer's learning research](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf)
- The rest: what we learned from building and playing lesson 1
