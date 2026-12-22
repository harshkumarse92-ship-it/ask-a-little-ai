# Ask a Little AI

Free, two-minute games that teach complete beginners how AI works. For adults who are new to AI, in words a 10-year-old could follow. No code, no jargon and no sign-up.

**Play it:** <https://harshkumarse92-ship-it.github.io/ask-a-little-ai/>

## What you can learn

| Question | Short answer | Play |
| --- | --- | --- |
| How does a chatbot write its answers? | It guesses the next little bit of text, again and again. | [How chatbots pick their words](https://harshkumarse92-ship-it.github.io/ask-a-little-ai/lessons/next-word-prediction) |
| How does AI learn? | It learns from examples. If they leave something out, it can get that thing wrong. | [How AI learns](https://harshkumarse92-ship-it.github.io/ask-a-little-ai/lessons/learning-from-examples) |

Rather read? See [AI explained in plain words](https://harshkumarse92-ship-it.github.io/ask-a-little-ai/answers).

**Status:** early. Two lessons are playable but not yet tested with real beginners: [next-word prediction](docs/lessons/next-word-prediction.md) and [learning from examples](docs/lessons/learning-from-examples.md).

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

See [CONTRIBUTING.md](CONTRIBUTING.md). Licensed under [MIT](LICENSE).
