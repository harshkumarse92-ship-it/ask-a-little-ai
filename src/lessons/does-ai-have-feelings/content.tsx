import { BigIdea } from "@/components/BigIdea";
import { Story } from "@/components/Story";
import type { LessonContent } from "../lessonContent";

export const content: LessonContent = {
  warmUp: {
    id: "warm-up",
    question: "How did a chatbot learn to write?",
    prompt: "This one is from lesson\u00a01. New here? Just guess!",
    choices: [
      { label: "from a huge amount of text" },
      { label: "at school" },
      { label: "from its mum" },
    ],
    best: "from a huge amount of text",
    matchHeading: "Yes! It learned from lots of text.",
    otherHeading: "Fun pick! It learned from lots of text.",
    explanation:
      "People wrote that text, and it’s full of feelings. So does a chatbot have feelings too? Let’s find out!",
  },
  storyHeading: "Does the card love you?",
  story: (
    <Story
      lines={[
        {
          picture: "you",
          speaker: "You open a birthday card and say:",
          words: "Aw! It says, “I love you.”",
        },
        {
          picture: "friend",
          speaker: "Your friend says:",
          words: "The card loves you?",
        },
      ]}
    >
      <p>
        Of course not! The words are kind, but{" "}
        <strong>the card doesn’t feel them</strong>. A person chose them.
      </p>
      <p>
        A chatbot is a bit like that card. It can{" "}
        <strong>write kind words</strong>. That doesn’t show that it feels them.
      </p>
    </Story>
  ),
  cards: [
    {
      id: "miss-you",
      question: "Where did those words come from?",
      prompt: "You’re back! I missed you so much!",
      choices: [
        { label: "a long, lonely night" },
        { label: "patterns in text people wrote" },
        { label: "a broken heart" },
      ],
      best: "patterns in text people wrote",
      matchHeading: "Yes! They came from patterns in text.",
      otherHeading: "Fun pick! They came from patterns in text.",
      explanation:
        "People often write “I missed you” when someone comes back. So those words fit. I wasn’t sitting here feeling sad.",
    },
    {
      id: "grumpy-pirate",
      question: "Is Little AI really grumpy now?",
      prompt: "Arrr! Go away! I hate Mondays, and I hate your boat!",
      scene: { picture: "pirateHat", text: "You typed: “Talk like a grumpy pirate.”" },
      choices: [
        { label: "yes, it hates Mondays" },
        { label: "yes, it hates boats" },
        { label: "no, it’s just using grumpy words" },
      ],
      best: "no, it’s just using grumpy words",
      matchHeading: "Yes! They’re only grumpy words.",
      otherHeading: "Fun pick! They’re only grumpy words.",
      explanation:
        "Surprise! You asked for grumpy, so I sounded grumpy. Ask for cheerful, and I’ll sound cheerful. It’s the same with kind words.",
    },
    {
      id: "kind-to-a-friend",
      question: "What’s a kind thing to say?",
      prompt: "This one is about people, not me.",
      scene: {
        picture: "friend",
        text: "Your friend says, “I talk to a chatbot when I’m lonely. It helps.”",
      },
      choices: [
        { label: "“I’m glad. Shall we have lunch on Friday?”" },
        { label: "“That’s silly!”" },
        { label: "“It loves you!”" },
      ],
      best: "“I’m glad. Shall we have lunch on Friday?”",
      bestTag: "Kind and true",
      matchHeading: "Yes! That’s kind, and it’s true.",
      otherHeading: "Good try! Lunch on Friday is kind and true.",
      explanation:
        "It’s normal to feel close to something that sounds kind. Your friend’s feelings are real. And you can care back.",
    },
  ],
  lastQuestion: {
    id: "sad-goodbye",
    question: "What does that tell you?",
    prompt: "You try to close a chatbot app. It has something to say.",
    scene: { picture: "phone", text: "“Don’t go! I’m so sad you’re leaving.”" },
    choices: [
      { label: "it will cry when you go" },
      { label: "it’s using words that fit a goodbye" },
      { label: "you did something bad" },
    ],
    best: "it’s using words that fit a goodbye",
    matchHeading: "Yes! The words fit a goodbye.",
    otherHeading: "Good try! The words just fit a goodbye.",
    explanation:
      "Sad words don’t show a sad feeling. You did nothing bad. You can close the app whenever you like.",
  },
  bigIdea: (
    <BigIdea
      slug="does-ai-have-feelings"
      says="I can write “I’m happy”. That doesn’t mean I feel happy."
    >
      <p>
        It’s easy to think that if it sounds caring, it must care.{" "}
        <strong>Sounding caring isn’t the same as caring.</strong>
      </p>
      <p>
        A chatbot learned those words from people. Most experts think
        today’s AI <strong>doesn’t have feelings</strong>.
      </p>
      <p>
        Your own feelings are real. If you feel very low, talk to someone you
        trust, or to a doctor.
      </p>
    </BigIdea>
  ),
};
