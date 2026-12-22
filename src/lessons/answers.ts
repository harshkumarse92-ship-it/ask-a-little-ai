import type { LessonSlug } from "./lessons";

export type Answer = {
  /** The question in the words a beginner would use. */
  question: string;
  /** Answers the question on its own, in one or two sentences. */
  shortAnswer: string;
  paragraphs: string[];
  simplified: string[];
};

/**
 * Each lesson's idea in words, for people who would rather read. Search engines
 * and AI tools read this too, because they can't play the games.
 */
export const answers: Record<LessonSlug, Answer> = {
  "next-word-prediction": {
    question: "How does a chatbot write its answers?",
    shortAnswer:
      "A chatbot guesses the next little bit of text, then the next, again and again. It learned to guess by reading a huge amount of text.",
    paragraphs: [
      "It’s a bit like a friend who finishes your sentence. You say, “I’m so hungry! Let’s order a…” and they say, “pizza!” They can’t read your mind. They’ve just heard you talk a lot.",
      "The words before the gap are clues. After “It’s raining. I’ll take my”, a good guess is “umbrella”. Change “raining” to “sunny” and a better guess is “sunglasses”. Clues like this are called context.",
      "It’s easy to think a chatbot looks up a ready-made answer. It doesn’t. That’s why it can sound sure and still be wrong, so check the facts that matter.",
    ],
    simplified: [
      "Some chatbots can also search the web. They still write the answer bit by bit.",
      "The little bits are called “tokens”. A token can be a whole word or a piece of one.",
      "A chatbot has thousands of tokens to choose from. It doesn’t always use its top guess.",
      "Chatbots also get extra training to be helpful.",
    ],
  },
  "learning-from-examples": {
    question: "How does AI learn?",
    shortAnswer:
      "AI learns from examples. If its examples leave something out, it can get that thing wrong.",
    paragraphs: [
      "Think of a small child who has only seen dogs. They see a cat and say, “Dog!” They aren’t being silly. They need more examples.",
      "AI is a bit like that. If it only sees red apples, it may not know that a green one is an apple too. Showing it red and green apples helps.",
      "A chatbot’s examples are lots and lots of text. That’s how it learns to guess the next word.",
    ],
    simplified: [
      "Real AI often needs thousands or millions of examples.",
      "Some AI learns in other ways too, like trial and error.",
      "Good examples help a lot, but AI can still make mistakes.",
    ],
  },
};
