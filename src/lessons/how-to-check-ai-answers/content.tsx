import { BigIdea } from "@/components/BigIdea";
import { Story } from "@/components/Story";
import type { LessonContent } from "../lessonContent";

export const content: LessonContent = {
  warmUp: {
    id: "warm-up",
    question: "What does that tell you?",
    prompt:
      "This one is from lesson\u00a03. A chatbot’s answer sounds very sure. New here? Just guess!",
    choices: [
      { label: "the answer must be right" },
      { label: "an expert wrote it" },
      { label: "it could still be wrong" },
    ],
    best: "it could still be wrong",
    matchHeading: "Yes! It could still be wrong.",
    otherHeading: "Good try! It could still be wrong.",
    explanation:
      "Chatbots can sound sure about things they made up. So how do you check? Let’s find out!",
  },
  storyHeading: "Is “Are you sure?” enough?",
  story: (
    <Story
      lines={[
        {
          picture: "you",
          speaker: "You ask a friend:",
          words: "Are you sure the film starts at 8?",
        },
        {
          picture: "friend",
          speaker: "Your friend says:",
          words: "Yes, I’m sure!",
        },
      ]}
    >
      <p>
        You get there at 8. The film started at 7! Your friend was sure, but
        they <strong>never looked it up</strong>.
      </p>
      <p>
        It’s the same with a chatbot. To check its answer,{" "}
        <strong>look somewhere else</strong>.
      </p>
    </Story>
  ),
  cards: [
    {
      id: "what-to-check",
      question: "Which answer most needs checking?",
      prompt: "I wrote three things for you today.",
      choices: [
        { label: "a birthday rhyme" },
        { label: "how much medicine to take" },
        { label: "a name for a goldfish" },
      ],
      best: "how much medicine to take",
      bestTag: "Check this",
      matchHeading: "Yes! Always check the medicine.",
      otherHeading: "Fun pick! The medicine needs checking most.",
      explanation:
        "A bad rhyme won’t hurt anyone. The wrong dose could. Check what could hurt you or cost you money.",
    },
    {
      id: "where-to-check",
      question: "Where should you check it?",
      prompt: "I told you how much medicine to take. I might be wrong!",
      scene: { picture: "medicine", text: "“Take two spoons, three times a day.”" },
      choices: [
        { label: "ask a pharmacist" },
        { label: "ask the chatbot again" },
        { label: "ask a neighbour to guess" },
      ],
      best: "ask a pharmacist",
      bestTag: "Best check",
      matchHeading: "Yes! A pharmacist really knows.",
      otherHeading: "Good try! A pharmacist really knows.",
      explanation:
        "Go to someone whose job is to know. If you ask me again, you just get another guess.",
    },
    {
      id: "made-up-link",
      question: "What does the link prove?",
      prompt: "I gave you an answer and a web link. It looks very official!",
      choices: [
        { label: "the answer is right" },
        { label: "a doctor wrote it" },
        { label: "nothing, until you open it" },
      ],
      best: "nothing, until you open it",
      matchHeading: "Yes! Open it before you trust it.",
      otherHeading: "Good try! It proves nothing until you open it.",
      explanation:
        "Surprise! A chatbot can make up links too. Open it. Is the page real? Does it say the same thing?",
    },
  ],
  lastQuestion: {
    id: "train-time",
    question: "What should you do first?",
    prompt: "You have to catch a train tomorrow. You asked a chatbot when it leaves.",
    scene: { picture: "phone", text: "“Your train leaves at 9:40.”" },
    choices: [
      { label: "ask it, “Are you sure?”" },
      { label: "look on the train company’s website" },
      { label: "trust it, because it sounds sure" },
    ],
    best: "look on the train company’s website",
    matchHeading: "Yes! Look on the train company’s website.",
    otherHeading: "Good try! The train company’s website is the best check.",
    explanation:
      "The train company knows its own times. Asking “Are you sure?” only gets you more words from me.",
  },
  bigIdea: (
    <BigIdea
      slug="how-to-check-ai-answers"
      says="Don’t just ask me again. Look somewhere else!"
    >
      <p>
        It’s easy to think that asking “Are you sure?” is checking.{" "}
        <strong>It isn’t.</strong> A chatbot may even swap a right answer for a
        wrong one.
      </p>
      <p>
        <strong>Check what could hurt you or cost you money.</strong> Go to
        someone who really knows, or to an official website.
      </p>
      <p>
        If it’s just for fun, like a birthday rhyme, you don’t need to check.
      </p>
    </BigIdea>
  ),
};
