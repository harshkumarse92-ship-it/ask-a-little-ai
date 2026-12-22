import type { PictureName } from "@/components/Picture";

export type Choice = { label: string; pictures: PictureName[] };

export type ExampleGroup = { label: string; pictures: PictureName[] };

export type Round = {
  id: string;
  question: string;
  /** What Little AI says before the player picks. */
  prompt: string;
  /** Examples to look at before picking. */
  examples: ExampleGroup[];
  choices: Choice[];
  /** The label of the best choice. */
  best: string;
  /** Marks the best choice on the result screen. */
  bestTag: string;
  matchHeading: string;
  otherHeading: string;
  explanation: string;
};

export const rounds: Round[] = [
  {
    id: "find-the-zib",
    question: "Which one is a zib?",
    prompt: "“Zib” is a made-up word. Look at these examples!",
    examples: [
      {
        label: "These are zibs",
        pictures: ["purpleSpotty", "purpleSpotty", "purpleSpotty"],
      },
      { label: "These are not zibs", pictures: ["greenPlain", "redStripy"] },
    ],
    choices: [
      { label: "the stripy one", pictures: ["greenStripy"] },
      { label: "the spotty one", pictures: ["purpleSpotty"] },
      { label: "the plain one", pictures: ["redPlain"] },
    ],
    best: "the spotty one",
    bestTag: "This is a zib",
    matchHeading: "Yes, you found the zib!",
    otherHeading: "Fun pick! The zib is the spotty one.",
    explanation:
      "Every zib had spots. Nobody told you that rule. The examples showed you! I learn from examples too.",
  },
  {
    id: "missing-colours",
    question: "What should Little AI see next?",
    prompt: "This one is red. All my zibs were purple. So it’s not a zib!",
    examples: [
      {
        label: "Zibs Little AI has seen",
        pictures: ["purpleSpotty", "purpleSpotty", "purpleSpotty"],
      },
      { label: "A new zib", pictures: ["redSpotty"] },
    ],
    choices: [
      {
        label: "zibs in many colours",
        pictures: ["redSpotty", "greenSpotty", "purpleSpotty"],
      },
      {
        label: "more purple zibs",
        pictures: ["purpleSpotty", "purpleSpotty", "purpleSpotty"],
      },
      { label: "a pizza", pictures: ["pizza"] },
    ],
    best: "zibs in many colours",
    bestTag: "Helps most",
    matchHeading: "Great teaching! That helps Little AI most.",
    otherHeading: "Fun pick! Zibs in many colours help most.",
    explanation:
      "Oh! I had only seen purple zibs, so I thought every zib was purple. Now I can see it’s the spots that matter.",
  },
  {
    id: "teach-apple",
    question: "How would you teach “apple”?",
    prompt: "Now a real thing! Please show me what an apple is.",
    examples: [],
    choices: [
      { label: "only red apples", pictures: ["redApple", "redApple"] },
      { label: "bananas", pictures: ["banana", "banana"] },
      { label: "red and green apples", pictures: ["redApple", "greenApple"] },
    ],
    best: "red and green apples",
    bestTag: "Helps most",
    matchHeading: "Great teaching! That helps Little AI most.",
    otherHeading: "Fun pick! Red and green apples help most.",
    explanation:
      "Apples can be red or green. If I only see red ones, I might get a green one wrong.",
  },
];
