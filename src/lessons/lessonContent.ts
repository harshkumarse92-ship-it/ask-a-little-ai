import type { Question } from "./question";

/** Everything the player sees in a lesson, in the order they see it. */
export type LessonContent = {
  /** Brings back an idea from an earlier lesson. */
  warmUp: Question;
  storyHeading: string;
  /** An everyday story. Use the Story component. */
  story: React.ReactNode;
  /** Each card has a new job. One of them is a surprise. */
  cards: Question[];
  /** Uses the idea somewhere new, before the big idea is shown. */
  lastQuestion: Question;
  /** Use the BigIdea component. */
  bigIdea: React.ReactNode;
};
