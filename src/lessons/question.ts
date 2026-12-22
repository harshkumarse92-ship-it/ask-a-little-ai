import type { PictureName } from "@/components/Picture";

export type Choice = {
  label: string;
  /** Leave out when a picture wouldn’t help. */
  pictures?: PictureName[];
};

export type ExampleGroup = { label: string; pictures: PictureName[] };

/** A question with one best answer. Any lesson can use it. */
export type Question = {
  id: string;
  question: string;
  /** What Little AI says before the player picks. */
  prompt: string;
  /** What is happening, such as a message you got. Shown in a box. */
  scene?: { picture: PictureName; text: string };
  /** Pictures to compare before picking. */
  examples?: ExampleGroup[];
  choices: Choice[];
  /** The label of the best choice. */
  best: string;
  /** Marks the best choice on the result screen. "The answer" if left out. */
  bestTag?: string;
  matchHeading: string;
  otherHeading: string;
  explanation: string;
};

/** The question first, then what happened once the player has picked. */
export const getQuestionHeading = (question: Question, picked: Choice | null) => {
  if (!picked) return question.question;
  return picked.label === question.best
    ? question.matchHeading
    : question.otherHeading;
};
