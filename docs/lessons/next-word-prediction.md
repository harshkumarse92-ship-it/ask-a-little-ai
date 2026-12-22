# Lesson 1: How chatbots pick their words

**Status:** built and rehearsed with AI agents, but not tested with real beginners yet.

**Idea:** a chatbot writes by predicting the next small piece of text, again and again.

## Story

You say, "I'm so hungry! Let's order a..." and your friend says, "...pizza!" They can't read your mind. They've just heard you talk a lot. A chatbot is a bit like that friend: it has read a lot of words, so it can guess what comes next.

## Game

Pick the next word, then see the AI's chances for each choice. The chances are made up, and the game must say so.

| Card | Choices |
| --- | --- |
| **It's raining.** I'll take my ___ | umbrella / sunglasses / pizza |
| **It's sunny.** I'll take my ___ | umbrella / sunglasses / pizza |
| The capital of Zubrovia is ___ | Zubrov / Paris / "I don't know" |

- After card 2: one word changed, so the chances changed. Context changes the guess.
- After card 3: Zubrovia isn't a real country. A chatbot can still give an answer that sounds right. If the player picks Zubrov, the heading says it's made up instead of celebrating the match.

Then one last question, before the big idea:

| Question | Choices | Best answer |
| --- | --- | --- |
| Little AI wrote a birthday poem about a cat called Biscuit. Where did the poem come from? | a list of ready-made poems / little guesses, one after another / a person typed it | little guesses, one after another |

## Common wrong idea

It's easy to think a chatbot looks up a ready-made answer. The last screen says it doesn't.

## What we simplified

Real AI predicts tokens, which can be whole words or pieces of words. It weighs up thousands of them and does not always use the most likely one. Chatbots also get extra training to be helpful. Some chatbots can also search the web, but they still write the answer bit by bit.

The last screen also says that Little AI is a cartoon, and that real AI doesn't have feelings like people do.

## Paper test

1. Ask 3 adults who don't work in tech: "How do you think a chatbot writes its answer?" Write down their words.
2. Tell the story and play the cards, one person at a time.
3. Chat about something else for a minute, then ask the question again without helping.
4. Ask a new example that isn't in the game: "You ask a chatbot for a joke about a frog on a bus. How does it come up with one?"

**Pass:** at least 2 of 3 say, in their own words, that it guesses what comes next from what came before.

If card 3 muddles the main idea, move it to a separate lesson on hallucination.
