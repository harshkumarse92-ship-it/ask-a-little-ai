export type Choice = {
  word: string;
  emoji: string;
  /** Made-up chance out of 100. A card's chances add up to 100. */
  chance: number;
  /** Replaces the usual result heading when this pick deserves its own. */
  resultHeading?: string;
};

export type Card = {
  id: string;
  /** Extra sentence shown before the main one, to show how context matters. */
  context?: string;
  /** The text before the missing word. */
  sentence: string;
  choices: Choice[];
  explanation: string;
};

export const cards: Card[] = [
  {
    id: "morning-drink",
    sentence: "I drink my morning",
    choices: [
      { word: "coffee", emoji: "☕", chance: 70 },
      { word: "tea", emoji: "🍵", chance: 29 },
      { word: "bicycle", emoji: "🚲", chance: 1 },
    ],
    explanation:
      "I’ve read “morning coffee” lots of times. I’ve almost never read about anyone drinking a bicycle!",
  },
  {
    id: "morning-drink-london",
    context: "I’m in London.",
    sentence: "I drink my morning",
    choices: [
      { word: "coffee", emoji: "☕", chance: 38 },
      { word: "tea", emoji: "🍵", chance: 61 },
      { word: "bicycle", emoji: "🚲", chance: 1 },
    ],
    explanation:
      "“London” was a clue! It made tea more likely. Clues like this are called context.",
  },
  {
    id: "made-up-country",
    sentence: "The capital of Zubrovia is",
    choices: [
      { word: "Zubrov", emoji: "🏰", chance: 62 },
      { word: "Paris", emoji: "🗼", chance: 8 },
      {
        word: "“I don’t know”",
        emoji: "🤷",
        chance: 30,
        resultHeading: "Smart! “I don’t know” is the honest answer.",
      },
    ],
    explanation:
      "Trick question! Zubrovia isn’t a real country. “Zubrov” just sounds right. I can sound sure and still be wrong, so check the facts that matter.",
  },
];
