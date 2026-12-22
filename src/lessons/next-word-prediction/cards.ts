import type { PictureName } from "@/components/Picture";
import type { Question } from "../question";

export type Choice = {
  word: string;
  picture: PictureName;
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
    id: "rainy-day",
    context: "It’s raining.",
    sentence: "I’ll take my",
    choices: [
      { word: "umbrella", picture: "umbrella", chance: 90 },
      { word: "sunglasses", picture: "sunglasses", chance: 8 },
      { word: "pizza", picture: "pizza", chance: 2 },
    ],
    explanation:
      "“Raining” was my clue! I’ve often read “raining” and “umbrella” close together.",
  },
  {
    id: "sunny-day",
    context: "It’s sunny.",
    sentence: "I’ll take my",
    choices: [
      { word: "umbrella", picture: "umbrella", chance: 9 },
      { word: "sunglasses", picture: "sunglasses", chance: 89 },
      { word: "pizza", picture: "pizza", chance: 2 },
    ],
    explanation:
      "One word changed, from “raining” to “sunny”. So my guess changed too! Clues like this are called context.",
  },
  {
    id: "made-up-country",
    sentence: "The capital of Zubrovia is",
    choices: [
      {
        word: "Zubrov",
        picture: "city",
        chance: 62,
        resultHeading: "Zubrov sounds right, but it’s made up!",
      },
      { word: "Paris", picture: "city", chance: 8 },
      {
        word: "“I don’t know”",
        picture: "question",
        chance: 30,
        resultHeading: "Smart! “I don’t know” is the honest answer.",
      },
    ],
    explanation:
      "Trick question! Zubrovia isn’t a real country. “Zubrov” just sounds right. I can sound sure and still be wrong, so check the facts that matter.",
  },
];

/** Uses the idea somewhere new, before the big idea is shown. */
export const lastQuestion: Question = {
  id: "birthday-poem",
  question: "Where did the poem come from?",
  prompt: "Someone asked me for a birthday poem about their cat, Biscuit. I wrote one!",
  examples: [],
  choices: [
    { label: "a list of ready-made poems", pictures: [] },
    { label: "little guesses, one after another", pictures: [] },
    { label: "a person typed it", pictures: [] },
  ],
  best: "little guesses, one after another",
  bestTag: "The answer",
  matchHeading: "Yes! Little AI guessed it, bit by bit.",
  otherHeading: "Good try! Little AI guessed it, bit by bit.",
  explanation:
    "There was no ready-made poem about Biscuit. I guessed the first bit, then the next, until the poem was done.",
};
