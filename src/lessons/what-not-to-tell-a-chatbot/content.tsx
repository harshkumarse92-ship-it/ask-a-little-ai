import { BigIdea } from "@/components/BigIdea";
import { Story } from "@/components/Story";
import type { LessonContent } from "../lessonContent";

export const content: LessonContent = {
  warmUp: {
    id: "warm-up",
    question: "What helps a chatbot give a good answer?",
    prompt: "This one is from lesson\u00a05. New here? Just guess!",
    choices: [
      { label: "magic words" },
      { label: "shouting" },
      { label: "clear details" },
    ],
    best: "clear details",
    matchHeading: "Yes! Clear details help.",
    otherHeading: "Fun pick! Clear details help most.",
    explanation:
      "Details help me. But you should keep some details to yourself. Which ones? Let’s find out!",
  },
  storyHeading: "Is a chat private?",
  story: (
    <Story
      lines={[
        {
          picture: "you",
          speaker: "You write a postcard and say:",
          words: "I’ll put my bank PIN on this postcard.",
        },
        {
          picture: "friend",
          speaker: "Your friend says:",
          words: "Stop! Other people can read it!",
        },
      ]}
    >
      <p>
        A postcard passes through <strong>other people’s hands</strong>. So you
        leave your secrets out.
      </p>
      <p>
        A chat with a chatbot is a bit like that. It goes to{" "}
        <strong>a company</strong>. The company may keep it, and sometimes
        people there may read it.
      </p>
    </Story>
  ),
  cards: [
    {
      id: "cross-out",
      question: "Which part should you leave out?",
      prompt: "You’re about to send me this message. Wait!",
      scene: {
        picture: "phone",
        text: "“I can’t open my email. My password is bluefish7. What should I try?”",
      },
      choices: [
        { label: "“I can’t open my email.”" },
        { label: "“My password is bluefish7.”" },
        { label: "“What should I try?”" },
      ],
      best: "“My password is bluefish7.”",
      bestTag: "Leave this out",
      matchHeading: "Yes! Leave the password out.",
      otherHeading: "Good try! The password is the part to leave out.",
      explanation:
        "I don’t need your password to help you. Keep it out of every chat.",
    },
    {
      id: "fine-to-send",
      question: "Which one is fine to send?",
      prompt: "Not everything is a secret! Pick one to send me.",
      choices: [
        { label: "“What can I cook with eggs?”" },
        { label: "a photo of your passport" },
        { label: "your bank card number" },
      ],
      best: "“What can I cook with eggs?”",
      bestTag: "Fine to send",
      matchHeading: "Yes! Eggs are no secret.",
      otherHeading: "Good try! The egg question is the one to send.",
      explanation:
        "Nobody can harm you with a question about eggs. Someone could use a passport or card number to steal from you.",
    },
    {
      id: "still-useful",
      question: "Can Little AI still help you?",
      prompt: "You crossed out your name and address. Now I don’t know who you are!",
      scene: {
        picture: "letter",
        text: "“My landlord won’t fix my heating. What can I write to them?”",
      },
      choices: [
        { label: "no, it needs your name" },
        { label: "no, it needs your address" },
        { label: "yes, just as well" },
      ],
      best: "yes, just as well",
      matchHeading: "Yes! It can help just as well.",
      otherHeading: "Good try! It can still help just as well.",
      explanation:
        "Surprise! I didn’t need the private parts at all. I can write the letter, and you add your name later.",
    },
  ],
  lastQuestion: {
    id: "bank-letter",
    question: "What should you leave out?",
    prompt: "You got a confusing letter from your bank. You want me to explain it.",
    scene: { picture: "letter", text: "It has your account number, and a word you don’t know." },
    choices: [
      { label: "the word you don’t know" },
      { label: "your account number" },
      { label: "your question" },
    ],
    best: "your account number",
    bestTag: "Leave this out",
    matchHeading: "Yes! Leave your account number out.",
    otherHeading: "Good try! Your account number is the part to leave out.",
    explanation:
      "I can explain the word without your account number. Type only the part you need help with.",
  },
  bigIdea: (
    <BigIdea
      slug="what-not-to-tell-a-chatbot"
      says="I don’t need your secrets to help you!"
    >
      <p>
        It’s easy to think a chat is private, like a diary.{" "}
        <strong>It isn’t.</strong> The company may keep it, or use it to teach
        its AI.
      </p>
      <p>
        <strong>Leave out</strong> passwords, bank details, ID numbers and other
        people’s secrets.
      </p>
      <p>
        Then ask anyway. You’ll usually get an answer that’s just as useful.
      </p>
    </BigIdea>
  ),
};
