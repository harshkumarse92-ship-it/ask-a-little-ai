# Ask a Little AI

Small games that explain big AI ideas. For adults who are new to AI, in words a 10-year-old could follow.

**Play it:** <https://harshkumarse92-ship-it.github.io/ask-a-little-ai/>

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
