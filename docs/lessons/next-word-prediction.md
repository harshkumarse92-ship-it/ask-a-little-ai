# Lesson 1: You are the AI

**Status:** built, but not tested with real beginners yet.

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
- After card 3: Zubrovia isn't a real country. A chatbot can still give an answer that sounds right.

## What we simplified

Real AI predicts tokens, which can be whole words or pieces of words. It weighs up thousands of them and does not always use the most likely one. Chatbots also get extra training to be helpful.

## Paper test

1. Ask 3 adults who don't work in tech: "How do you think a chatbot writes its answer?" Write down their words.
2. Tell the story and play the cards, one person at a time.
3. Chat about something else for a minute, then ask the question again without helping.

**Pass:** at least 2 of 3 say, in their own words, that it guesses what comes next from what came before.

If card 3 muddles the main idea, move it to a separate lesson on hallucination.
