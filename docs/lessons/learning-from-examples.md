# Lesson 2: How AI learns

**Status:** built, but not tested with real beginners yet.

**Idea:** AI learns from examples. If its examples leave something out, it can get that thing wrong.

## Question from lesson 1

A chatbot has written "The cat sat on the...". What does it do next?

Choices: looks up the full answer / asks a person / **guesses the next bit**

People who haven't played lesson 1 are told to just guess.

## Story

You point at a dog and tell a small child, "Look, a dog!" Later, the child sees a cat and says, "Dog!" They aren't being silly. They've only seen dogs so far, so they need more examples.

## Game

First the player learns from examples. Then they pick examples for Little AI. "Zib" is a made-up word, and the game must say so.

| Card | What the player sees | Choices | Best answer |
| --- | --- | --- | --- |
| Which one is a zib? | Three spotty zibs, and two things that aren't zibs | the spotty one / the stripy one / the plain one | the spotty one |
| What should Little AI see next? | It has only seen purple zibs, so it gets a red one wrong | zibs in many colours / more purple zibs / a pizza | zibs in many colours |
| How would you teach "apple"? | Little AI wants to learn what an apple is | red and green apples / only red apples / bananas | red and green apples |

- After card 1: nobody told the player the rule. The examples showed it.
- After card 2: the examples were all purple, so Little AI thought every zib was purple.
- After card 3: the same idea works for real things.

Then one last question, before the big idea:

| Question | Choices | Best answer |
| --- | --- | --- |
| Little AI has only seen cups with handles. It says a cup with no handle isn't a cup. Why did it mix it up? | someone typed in the wrong rule / it had only seen cups with handles / it was tired | it had only seen cups with handles |

## Common wrong idea

It's easy to think people type in every rule. The last screen says they don't. In [a survey of 2,301 US adults](https://punyamishra.com/2026/01/15/how-do-people-think-ai-works-some-surprising-findings/), 33% thought programmers wrote the rules AI uses to write.

## What we simplified

Real AI often needs thousands or millions of examples, not three. Some AI also learns in other ways, such as trial and error. Some AI, mostly older kinds, does follow rules that people wrote. Good examples help a lot, but AI can still make mistakes.

The last screen also says that Little AI is a cartoon, and that real AI doesn't have feelings like people do. People write its lines, and no real AI runs in the game.

## Paper test

1. Ask 3 adults who don't work in tech: "How do you think AI learns what a cat looks like?" Write down their words.
2. Tell the story and play the cards, one person at a time.
3. Chat about something else for a minute, then ask the question again without helping.
4. Ask a new example that isn't in the game: "An AI learned to spot dogs from photos taken in the daytime. What might go wrong at night, and why?"

**Pass:** at least 2 of 3 say, in their own words, that it learns from examples and that missing examples cause mistakes.
