import { BigIdea } from "@/components/BigIdea";
import { Picture } from "@/components/Picture";
import { Story } from "@/components/Story";
import type { LessonContent } from "../lessonContent";

export const content: LessonContent = {
  warmUp: {
    id: "warm-up",
    question: "What does a chatbot do next?",
    prompt:
      "This one is from lesson\u00a01. A chatbot has written “The cat sat on the…”. New here? Just guess!",
    choices: [
      { label: "looks up the full answer" },
      { label: "asks a person" },
      { label: "guesses the next bit" },
    ],
    best: "guesses the next bit",
    matchHeading: "Yes! It guesses the next bit.",
    otherHeading: "Good try! It guesses the next bit.",
    explanation:
      "It might guess “mat”. Then it guesses again and again. But how does it learn to guess? Let’s find out!",
  },
  storyHeading: "How does AI learn?",
  story: (
    <Story
      lines={[
        {
          picture: "you",
          speaker: "You point at a dog and say:",
          words: (
            <>
              Look, a dog!{" "}
              <Picture name="dog" className="inline size-11 align-middle" />
            </>
          ),
        },
        {
          picture: "child",
          speaker: "Later, a small child sees a cat and says:",
          words: (
            <>
              Dog! <Picture name="cat" className="inline size-11 align-middle" />
            </>
          ),
        },
      ]}
    >
      <p>
        Oops, that’s a cat! But the child has <strong>only seen dogs</strong>.
        They need more examples.
      </p>
      <p>
        AI is a bit like that. It <strong>learns from examples</strong> too.
      </p>
    </Story>
  ),
  cards: [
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
  ],
  lastQuestion: {
    id: "cup-without-handle",
    question: "Why did Little AI mix it up?",
    prompt: "This one has no handle. So it’s not a cup!",
    examples: [
      {
        label: "Cups Little AI has seen",
        pictures: ["cupWithHandle", "cupWithHandle", "cupWithHandle"],
      },
      { label: "A new cup", pictures: ["cupNoHandle"] },
    ],
    choices: [
      { label: "someone typed in the wrong rule" },
      { label: "it had only seen cups with handles" },
      { label: "it was tired" },
    ],
    best: "it had only seen cups with handles",
    matchHeading: "Yes! It had only seen cups with handles.",
    otherHeading: "Good try! It had only seen cups with handles.",
    explanation:
      "All my cups had handles, so I thought every cup had one. Nobody typed in that rule. My examples left something out!",
  },
  bigIdea: (
    <BigIdea
      slug="learning-from-examples"
      says={
        <>
          Handle or no handle, they’re both cups!{" "}
          <span className="inline-flex gap-1 align-middle">
            <Picture name="cupWithHandle" />
            <Picture name="cupNoHandle" />
          </span>
        </>
      }
    >
      <p>
        It’s easy to think people type in every rule, like “cups have handles”.{" "}
        <strong>They don’t.</strong> AI finds the patterns in its examples.
      </p>
      <p>
        <strong>AI learns from examples.</strong> If its examples leave
        something out, it can get that thing wrong.
      </p>
      <p>
        A chatbot’s examples are lots and lots of text. That’s how it learns to
        guess the next word.
      </p>
    </BigIdea>
  ),
};
