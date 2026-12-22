import { BigIdea } from "@/components/BigIdea";
import { Story } from "@/components/Story";
import type { LessonContent } from "../lessonContent";

export const content: LessonContent = {
  warmUp: {
    id: "warm-up",
    question: "How does a chatbot write its answers?",
    prompt: "This one is from lesson\u00a01. New here? Just guess!",
    choices: [
      { label: "it copies them from one website" },
      { label: "it guesses, bit by bit" },
      { label: "it asks an expert" },
    ],
    best: "it guesses, bit by bit",
    matchHeading: "Yes! It guesses, bit by bit.",
    otherHeading: "Good try! It guesses, bit by bit.",
    explanation:
      "Each guess is the bit that fits best. But what if it doesn’t know the answer? Let’s find out!",
  },
  storyHeading: "Why would anyone make up an answer?",
  story: (
    <Story
      lines={[
        {
          picture: "you",
          speaker: "You ask a stranger:",
          words: "Which way is the bus stop?",
        },
        {
          picture: "friend",
          speaker: "The stranger says:",
          words: "Left, then right!",
        },
      ]}
    >
      <p>
        You go left, then right. There’s no bus stop! The stranger{" "}
        <strong>sounded sure</strong>, but they were guessing.
      </p>
      <p>
        A chatbot can do that too. It can give you an answer that{" "}
        <strong>sounds right</strong>, even when it doesn’t know.
      </p>
    </Story>
  ),
  cards: [
    {
      id: "fits-not-true",
      question: "What might Little AI say?",
      prompt: "You ask me, “Who wrote this book?” I look for words that fit.",
      scene: {
        picture: "book",
        text: "“The Grumpy Teapot of Mars”. We made this book up. It isn’t real!",
      },
      choices: [
        { label: "“Half past seven.”" },
        { label: "“Anna Reed.”" },
        { label: "“A cheese sandwich.”" },
      ],
      best: "“Anna Reed.”",
      bestTag: "Fits best",
      matchHeading: "Yes! A name fits. But it isn’t true.",
      otherHeading: "Fun pick! A name fits best. But it isn’t true.",
      explanation:
        "You asked “who”, so a name fits. But nobody wrote this book! Words can fit and still not be true.",
    },
    {
      id: "sounds-most-sure",
      question: "Which one did Little AI make up?",
      prompt:
        "I said three things about the teapot book. Remember, it isn’t real!",
      choices: [
        { label: "“I can’t find that book.”" },
        { label: "“I’m not sure it’s real.”" },
        { label: "“It came out on 4 May 1962.”" },
      ],
      best: "“It came out on 4 May 1962.”",
      bestTag: "Made up",
      matchHeading: "Yes! The date is made up.",
      otherHeading: "Good try! The date is the made-up one.",
      explanation:
        "Surprise! The one that sounds most sure is the made-up one. Sounding sure isn’t the same as being right.",
    },
    {
      id: "why-guess",
      question: "What gives you the best chance of a point?",
      prompt: "You’re in a quiz. You don’t know the answer!",
      scene: {
        picture: "question",
        text: "Right answer: 1 point. Wrong answer: 0 points. “I don’t know”: 0 points.",
      },
      choices: [
        { label: "say “I don’t know”" },
        { label: "take a guess" },
        { label: "go home" },
      ],
      best: "take a guess",
      bestTag: "Best chance",
      matchHeading: "Yes! A guess might win a point.",
      otherHeading: "Good try! A guess might win a point.",
      explanation:
        "“I don’t know” never wins here. Many chatbots were trained and tested a bit like this. So they learned to guess.",
    },
  ],
  lastQuestion: {
    id: "shop-phone-number",
    question: "Why might the number be wrong?",
    prompt: "You asked a chatbot for a small shop’s phone number.",
    scene: { picture: "phone", text: "It gives you a number. It sounds very sure." },
    choices: [
      { label: "it may have guessed a number that looks right" },
      { label: "the shop doesn’t like chatbots" },
      { label: "chatbots can’t write numbers" },
    ],
    best: "it may have guessed a number that looks right",
    matchHeading: "Yes! It may be a guess that looks right.",
    otherHeading: "Good try! It may be a guess that looks right.",
    explanation:
      "I know what phone numbers look like. So I can write one that fits, even if it isn’t the shop’s.",
  },
  bigIdea: (
    <BigIdea
      slug="why-ai-makes-things-up"
      says="I can sound very sure and still be wrong!"
    >
      <p>
        It’s easy to think a chatbot would tell you when it doesn’t know.{" "}
        <strong>Often, it won’t.</strong>
      </p>
      <p>
        A chatbot writes words that fit.{" "}
        <strong>Words that fit aren’t always true.</strong>
      </p>
      <p>
        So check the facts that matter, like names, dates and numbers. The next
        lesson shows you how.
      </p>
    </BigIdea>
  ),
};
