import { BigIdea } from "@/components/BigIdea";
import { Story } from "@/components/Story";
import type { LessonContent } from "../lessonContent";

export const content: LessonContent = {
  warmUp: {
    id: "warm-up",
    question: "What does AI learn from?",
    prompt: "This one is from lesson\u00a02. New here? Just guess!",
    choices: [
      { label: "its dreams" },
      { label: "examples" },
      { label: "one big rule book" },
    ],
    best: "examples",
    matchHeading: "Yes! AI learns from examples.",
    otherHeading: "Good try! AI learns from examples.",
    explanation:
      "If the examples leave something out, AI can get it wrong. What if they leave some people out? Let’s find out!",
  },
  storyHeading: "Can you be unfair without meaning to?",
  story: (
    <Story
      lines={[
        {
          picture: "you",
          speaker: "You say:",
          words: "I made chicken for everyone!",
        },
        {
          picture: "friend",
          speaker: "Your friend says:",
          words: "But I don’t eat meat.",
        },
      ]}
    >
      <p>
        You didn’t mean to be unkind. You just <strong>didn’t think</strong> of
        your friend. But they still have nothing to eat.
      </p>
      <p>
        AI can be a bit like that. If its examples{" "}
        <strong>leave people out</strong>, it can work badly for them.
      </p>
    </Story>
  ),
  cards: [
    {
      id: "one-town",
      question: "Who should Little AI listen to next?",
      prompt:
        "I learned to listen from people in one town. A visitor speaks differently, and I can’t understand them!",
      choices: [
        { label: "more people from that town" },
        { label: "people from many places" },
        { label: "a dog" },
      ],
      best: "people from many places",
      bestTag: "Helps most",
      matchHeading: "Great teaching! Many places help most.",
      otherHeading: "Fun pick! People from many places help most.",
      explanation:
        "I had only heard one way of speaking. With more kinds of voices, I can understand more people.",
    },
    {
      id: "nobody-meant-it",
      question: "Who wanted Little AI to be unfair?",
      prompt:
        "I worked well for that town, and badly for visitors. That’s not fair!",
      choices: [
        { label: "the visitors" },
        { label: "Little AI" },
        { label: "nobody" },
      ],
      best: "nobody",
      matchHeading: "Yes! Nobody wanted it.",
      otherHeading: "Good try! Nobody wanted it.",
      explanation:
        "Surprise! It was unfair, but nobody planned it. Someone just forgot to add other voices. It still hurt the visitors.",
    },
    {
      id: "who-should-test",
      question: "Who should try it out first?",
      prompt: "I’m ready for everyone to use me! But let’s find my mistakes first.",
      choices: [
        { label: "only the person who made it" },
        { label: "nobody, just hope" },
        { label: "many different people" },
      ],
      best: "many different people",
      bestTag: "Finds the most",
      matchHeading: "Yes! Many different people will find more mistakes.",
      otherHeading: "Good try! Many different people will find more mistakes.",
      explanation:
        "The person who made me may not notice who I leave out. The people I leave out will notice.",
    },
  ],
  lastQuestion: {
    id: "small-shoes",
    question: "Who might get bad advice?",
    prompt: "I help people choose shoes. I learned only from people with small feet.",
    scene: { picture: "shoe", text: "“These shoes will fit anyone!”" },
    choices: [
      { label: "people with big feet" },
      { label: "people with small feet" },
      { label: "nobody, computers are always fair" },
    ],
    best: "people with big feet",
    matchHeading: "Yes! People with big feet were left out.",
    otherHeading: "Good try! People with big feet were left out.",
    explanation:
      "My examples had no big feet in them. So I don’t know what fits. I sound sure, but I’m only right for some people.",
  },
  bigIdea: (
    <BigIdea
      slug="why-ai-can-be-unfair"
      says="If my examples leave people out, I can be unfair to them."
    >
      <p>
        It’s easy to think a computer can’t take sides.{" "}
        <strong>It can be unfair, even if nobody meant it.</strong>
      </p>
      <p>
        AI learns from examples, and <strong>people choose the examples</strong>
        . If some people are missing, it can work badly for them.
      </p>
      <p>
        Did AI help to decide something about you? You can ask for a person to
        look again.
      </p>
    </BigIdea>
  ),
};
