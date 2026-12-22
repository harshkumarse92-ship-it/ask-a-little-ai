# Ask a Little AI

Free, three-minute games that teach complete beginners how AI works. For adults who are new to AI, in words a 10-year-old could follow. No code, no jargon and no sign-up.

![Ask a Little AI: learn how AI works, one small game at a time](public/social-preview.png)

**Play it:** <https://harshkumarse92-ship-it.github.io/ask-a-little-ai/>

## What you can learn

Ten short lessons, about 3 minutes each. Play them in order, or pick one.

### How AI works

| Question | Short answer | Play |
| --- | --- | --- |
| How does a chatbot write its answers? | It guesses the next little bit of text, again and again. | [How chatbots pick their words](https://harshkumarse92-ship-it.github.io/ask-a-little-ai/lessons/next-word-prediction) |
| How does AI learn? | It learns from examples. If they leave something out, it can get that thing wrong. | [How AI learns](https://harshkumarse92-ship-it.github.io/ask-a-little-ai/lessons/learning-from-examples) |
| Why does AI make things up? | It writes words that fit, and words that fit aren't always true. | [Why AI makes things up](https://harshkumarse92-ship-it.github.io/ask-a-little-ai/lessons/why-ai-makes-things-up) |

### Use AI well

| Question | Short answer | Play |
| --- | --- | --- |
| How do I check if an AI answer is right? | Look somewhere else that you trust. Asking "Are you sure?" isn't enough. | [How to check an AI answer](https://harshkumarse92-ship-it.github.io/ask-a-little-ai/lessons/how-to-check-ai-answers) |
| How do I ask AI for what I want? | Say what you want, who it's for and how long it should be. | [How to ask AI for what you want](https://harshkumarse92-ship-it.github.io/ask-a-little-ai/lessons/how-to-ask-ai) |
| What should I not tell a chatbot? | Leave out passwords, bank details, ID numbers and other people's secrets. | [What not to tell a chatbot](https://harshkumarse92-ship-it.github.io/ask-a-little-ai/lessons/what-not-to-tell-a-chatbot) |
| What should I use AI for? | Jobs where a mistake wouldn't matter much. For the rest, ask an expert. | [What to use AI for](https://harshkumarse92-ship-it.github.io/ask-a-little-ai/lessons/what-to-use-ai-for) |

### Think about AI

| Question | Short answer | Play |
| --- | --- | --- |
| Does AI have feelings? | Most experts think it doesn't. It learned kind words from people. | [Does AI have feelings?](https://harshkumarse92-ship-it.github.io/ask-a-little-ai/lessons/does-ai-have-feelings) |
| Why can AI be unfair? | If its examples leave people out, it can work badly for them. | [Why AI can be unfair](https://harshkumarse92-ship-it.github.io/ask-a-little-ai/lessons/why-ai-can-be-unfair) |
| How do I stay safe from AI fakes? | Stop, hang up, and call the person on a number you already know. | [How to stay safe from AI fakes](https://harshkumarse92-ship-it.github.io/ask-a-little-ai/lessons/how-to-stay-safe-from-ai-fakes) |

Rather read? See [AI explained in plain words](https://harshkumarse92-ship-it.github.io/ask-a-little-ai/answers).

**Status:** early. All ten lessons are playable, but none has been tested with real beginners yet. If you try one, please [tell us what confused you](https://github.com/harshkumarse92-ship-it/ask-a-little-ai/issues/new/choose).

## Run it

You need Node.js 26.

```bash
npm ci
npm run dev
```

Open <http://localhost:3000>.

## Check it

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

`npm run build` writes a static site to `out/`.

## Contribute

You don't need to code to help. Tell us [what confused you](https://github.com/harshkumarse92-ship-it/ask-a-little-ai/issues/new/choose), or suggest a question for a new lesson.

- [How to contribute](CONTRIBUTING.md)
- [Lesson rules](docs/lesson-rules.md), and [what we've learned](docs/learnings.md)
- [Lesson plans, with the sources for the facts](docs/lessons)
- [Guide for AI coding agents](AGENTS.md)
- [Code of conduct](CODE_OF_CONDUCT.md)
- [Report a security problem](SECURITY.md)

Licensed under [MIT](LICENSE).
