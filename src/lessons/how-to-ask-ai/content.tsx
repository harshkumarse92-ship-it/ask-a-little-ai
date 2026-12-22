import { BigIdea } from "@/components/BigIdea";
import { Story } from "@/components/Story";
import type { LessonContent } from "../lessonContent";

export const content: LessonContent = {
  warmUp: {
    id: "warm-up",
    question: "What is the best next word?",
    prompt:
      "This one is from lesson\u00a01. “It’s bedtime, so I’ll brush my…” New here? Just guess!",
    choices: [{ label: "soup" }, { label: "teeth" }, { label: "car" }],
    best: "teeth",
    matchHeading: "Yes! The best next word is “teeth”.",
    otherHeading: "Fun pick! The best next word is “teeth”.",
    explanation:
      "“Bedtime” was a clue. Your words are clues for a chatbot too. Which clues should you give? Let’s find out!",
  },
  storyHeading: "Can anyone read your mind?",
  story: (
    <Story
      lines={[
        {
          picture: "you",
          speaker: "You ask a friend:",
          words: "Please buy me a shirt!",
        },
        {
          picture: "friend",
          speaker: "Your friend says:",
          words: "Here! It’s orange and far too big.",
        },
      ]}
    >
      <p>
        Your friend did what you asked. But you{" "}
        <strong>didn’t say your size</strong>, or the colour you like.
      </p>
      <p>
        A chatbot is a bit like that friend. If you leave out a detail, it{" "}
        <strong>has to guess</strong>.
      </p>
    </Story>
  ),
  cards: [
    {
      id: "missing-detail",
      question: "Which detail would have helped?",
      prompt: "You asked for “a cake recipe”. Here’s one for 50 people!",
      scene: { picture: "cake", text: "“First, take 90 eggs…”" },
      choices: [
        { label: "“I like Tuesdays.”" },
        { label: "“Please, please, please!”" },
        { label: "“It’s for four people.”" },
      ],
      best: "“It’s for four people.”",
      bestTag: "Helps most",
      matchHeading: "Yes! Now Little AI knows how big to make it.",
      otherHeading: "Fun pick! “It’s for four people” helps most.",
      explanation:
        "I didn’t know how many people were coming, so I guessed. That one detail changes the whole recipe.",
    },
    {
      id: "clear-beats-long",
      question: "Which request gets the rhyme you want?",
      prompt: "You want a short birthday rhyme for your sister, Rosa.",
      choices: [
        {
          label:
            "“Please write something really special, clever and amazing. Make it the best thing ever!”",
        },
        { label: "“Write a two-line birthday rhyme for my sister, Rosa.”" },
        { label: "“Write.”" },
      ],
      best: "“Write a two-line birthday rhyme for my sister, Rosa.”",
      bestTag: "Clearest",
      matchHeading: "Yes! It says just what you want.",
      otherHeading: "Good try! The one about Rosa says what you want.",
      explanation:
        "Surprise! The longest request isn’t the best one. It never says “birthday”, “rhyme” or “Rosa”. Clear beats long.",
    },
    {
      id: "ask-for-a-change",
      question: "What could you say next?",
      prompt: "Here’s your rhyme for Rosa! Oh. It’s twenty lines long.",
      choices: [
        { label: "“Make it two lines.”" },
        { label: "nothing, just give up" },
        { label: "“Bad robot!”" },
      ],
      best: "“Make it two lines.”",
      bestTag: "Helps most",
      matchHeading: "Yes! Just say what to change.",
      otherHeading: "Fun pick! Saying what to change helps most.",
      explanation:
        "You don’t have to get it right first time. It’s a chat! Tell me what to change, and I’ll try again.",
    },
  ],
  lastQuestion: {
    id: "note-to-neighbour",
    question: "What should you add?",
    prompt: "I wrote about the weather! I didn’t know what your note was for.",
    scene: { picture: "letter", text: "You typed: “Write a note to my neighbour.”" },
    choices: [
      { label: "“Use your magic powers.”" },
      { label: "“Make it good.”" },
      { label: "“Thank her for feeding my cat.”" },
    ],
    best: "“Thank her for feeding my cat.”",
    bestTag: "Helps most",
    matchHeading: "Yes! Now the note has a reason.",
    otherHeading: "Fun pick! Saying what it’s for helps most.",
    explanation:
      "“Make it good” doesn’t tell me what you want. “Thank her for feeding my cat” does.",
  },
  bigIdea: (
    <BigIdea
      slug="how-to-ask-ai"
      says="Tell me what you want. I can’t read your mind!"
    >
      <p>
        It’s easy to think you need special magic words.{" "}
        <strong>You don’t.</strong> Plain words work well.
      </p>
      <p>
        Say <strong>what you want</strong>, <strong>who it’s for</strong> and{" "}
        <strong>how long</strong> it should be.
      </p>
      <p>Not quite right? Say what to change, and ask again.</p>
    </BigIdea>
  ),
};
