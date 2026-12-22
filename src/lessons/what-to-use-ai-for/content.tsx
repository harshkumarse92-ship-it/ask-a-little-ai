import { BigIdea } from "@/components/BigIdea";
import { Story } from "@/components/Story";
import type { LessonContent } from "../lessonContent";

export const content: LessonContent = {
  warmUp: {
    id: "warm-up",
    question: "Which answer most needs checking?",
    prompt:
      "This one is from lesson\u00a04. A chatbot gave you three answers. New here? Just guess!",
    choices: [
      { label: "a joke about cheese" },
      { label: "a party theme" },
      { label: "the time of your flight" },
    ],
    best: "the time of your flight",
    bestTag: "Check this",
    matchHeading: "Yes! Always check the flight.",
    otherHeading: "Fun pick! The flight time needs checking most.",
    explanation:
      "A wrong time could make you miss your flight. So which jobs should you give to AI? Let’s find out!",
  },
  storyHeading: "Is your friend good at everything?",
  story: (
    <Story
      lines={[
        {
          picture: "you",
          speaker: "You call a friend and say:",
          words: "Help! Water is coming through my ceiling!",
        },
        {
          picture: "friend",
          speaker: "Your friend says:",
          words: "I can bake you a lovely cake!",
        },
      ]}
    >
      <p>
        Your friend bakes great cakes. But today{" "}
        <strong>you need a plumber</strong>.
      </p>
      <p>
        AI is a bit like that friend. It’s a real help with{" "}
        <strong>some jobs</strong>, and the wrong choice for others.
      </p>
    </Story>
  ),
  cards: [
    {
      id: "good-job-for-ai",
      question: "Which job would you give to AI?",
      prompt: "I’d love to help! Pick a job for me.",
      choices: [
        { label: "putting out a fire" },
        { label: "ideas for a birthday party" },
        { label: "looking after a baby" },
      ],
      best: "ideas for a birthday party",
      bestTag: "Good for AI",
      matchHeading: "Yes! Party ideas are a good job for AI.",
      otherHeading: "Fun pick! Party ideas suit AI best.",
      explanation:
        "I can give you ten ideas in seconds. If one is silly, just skip it. Nothing bad happens.",
    },
    {
      id: "chest-pain",
      question: "What should you do first?",
      prompt: "This one is serious.",
      scene: { picture: "heart", text: "You suddenly have a bad pain in your chest." },
      choices: [
        { label: "call for an ambulance" },
        { label: "ask a chatbot what it is" },
        { label: "wait until next week" },
      ],
      best: "call for an ambulance",
      bestTag: "Do this first",
      matchHeading: "Yes! Call for an ambulance.",
      otherHeading: "Good try! Call for an ambulance first.",
      explanation:
        "Every minute matters. I can’t check your heart, and I might be wrong. Get real help right away.",
    },
    {
      id: "same-job-changes-sides",
      question: "What should you do before you sign?",
      prompt: "I turned a menu into your language, and dinner was great! Now look at this.",
      scene: {
        picture: "letter",
        text: "It’s a contract for a new home, in a language you can’t read.",
      },
      choices: [
        { label: "trust the AI, like last time" },
        { label: "sign it and hope" },
        { label: "ask a person who knows contracts" },
      ],
      best: "ask a person who knows contracts",
      bestTag: "Safest",
      matchHeading: "Yes! This time, ask a person.",
      otherHeading: "Good try! This time, a person is safest.",
      explanation:
        "Surprise! It’s the same job, but now a mistake costs more. A wrong menu means an odd dinner. A wrong contract could cost you your home.",
    },
  ],
  lastQuestion: {
    id: "who-decides",
    question: "Which one should stay with you?",
    prompt: "You’re planning a big family trip. I can help with some of it!",
    choices: [
      { label: "ideas for songs in the car" },
      { label: "a list of things to pack" },
      { label: "deciding if Grandpa is well enough to go" },
    ],
    best: "deciding if Grandpa is well enough to go",
    bestTag: "Not for AI",
    matchHeading: "Yes! People should decide that one.",
    otherHeading: "Fun pick! Grandpa’s health is the one for people.",
    explanation:
      "If I forget the socks, you can buy more. If I’m wrong about Grandpa, he could get hurt. Ask him and his doctor.",
  },
  bigIdea: (
    <BigIdea
      slug="what-to-use-ai-for"
      says="I’m good for some jobs, but not for every job!"
    >
      <p>
        It’s easy to think AI is good at everything, or no use at all.{" "}
        <strong>It’s neither.</strong>
      </p>
      <p>
        Before you use it, ask: <strong>what happens if it’s wrong?</strong>
      </p>
      <p>
        Not much? Give AI a try. Something bad? Go to a person who really knows.
      </p>
    </BigIdea>
  ),
};
