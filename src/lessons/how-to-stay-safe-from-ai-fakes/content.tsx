import { BigIdea } from "@/components/BigIdea";
import { Story } from "@/components/Story";
import type { LessonContent } from "../lessonContent";

export const content: LessonContent = {
  warmUp: {
    id: "warm-up",
    question: "How do you check what a chatbot says?",
    prompt: "This one is from lesson\u00a04. New here? Just guess!",
    choices: [
      { label: "look somewhere else you trust" },
      { label: "ask it, “Are you sure?”" },
      { label: "flip a coin" },
    ],
    best: "look somewhere else you trust",
    matchHeading: "Yes! Look somewhere else you trust.",
    otherHeading: "Good try! Look somewhere else you trust.",
    explanation:
      "The same habit helps with calls, photos and videos. AI can fake those too. How? Let’s find out!",
  },
  storyHeading: "Is it really them?",
  story: (
    <Story
      lines={[
        {
          picture: "phone",
          speaker: "A message from a number you don’t know says:",
          words: "Hi, it’s Sam! New phone. I need money fast!",
        },
        {
          picture: "you",
          speaker: "You say:",
          words: "Hmm. I’ll call Sam’s old number first.",
        },
      ]}
    >
      <p>
        Sam picks up. Sam is fine, and{" "}
        <strong>never sent that message</strong>. It was a trick to get your
        money.
      </p>
      <p>
        Now AI can copy <strong>a voice or a face</strong> too. The same habit
        still works: check another way.
      </p>
    </Story>
  ),
  cards: [
    {
      id: "voice-like-mum",
      question: "What should you do first?",
      prompt: "The phone rings. The voice sounds just like your mum!",
      scene: {
        picture: "phone",
        text: "“I’ve had an accident! Send money now!”",
      },
      choices: [
        { label: "send the money fast" },
        { label: "ask, “Is that really you?”" },
        { label: "hang up and call Mum’s usual number" },
      ],
      best: "hang up and call Mum’s usual number",
      bestTag: "Safest",
      matchHeading: "Yes! Hang up and call her usual number.",
      otherHeading: "Good try! Calling Mum’s usual number is safest.",
      explanation:
        "AI can copy a voice, so a voice proves nothing. No answer? Call someone else who knows her.",
    },
    {
      id: "real-or-fake",
      question: "Is this video real or fake?",
      prompt: "A stranger sent you a video. It looks perfect!",
      scene: {
        picture: "phone",
        text: "A famous singer looks at you and says, “Hello!”",
      },
      choices: [
        { label: "it’s real" },
        { label: "it’s fake" },
        { label: "I can’t tell" },
      ],
      best: "I can’t tell",
      matchHeading: "Yes! You can’t tell just by looking.",
      otherHeading: "Good try! You can’t tell just by looking.",
      explanation:
        "Surprise! That was a trick question. A good fake looks just like a real video. So your eyes aren’t enough.",
    },
    {
      id: "warning-sign",
      question: "Which message should make you stop?",
      prompt: "You can’t always spot a fake. But you can spot a trick!",
      choices: [
        { label: "“Hurry! And don’t tell anyone.”" },
        { label: "“Are you free for lunch on Friday?”" },
        { label: "“Thanks for the lovely flowers.”" },
      ],
      best: "“Hurry! And don’t tell anyone.”",
      bestTag: "Stop here",
      matchHeading: "Yes! Hurry and secrets are warning signs.",
      otherHeading: "Fun pick! “Hurry” and “don’t tell” are the warning signs.",
      explanation:
        "Tricksters rush you, so you have no time to check. They want secrets, so nobody can warn you. Slow down.",
    },
  ],
  lastQuestion: {
    id: "famous-doctor",
    question: "What should you do before you buy?",
    prompt: "You see a video online. You know that face!",
    scene: {
      picture: "medicine",
      text: "A famous TV doctor says, “Buy my new pills today!”",
    },
    choices: [
      { label: "look for odd fingers in the video" },
      { label: "buy them before they’re gone" },
      { label: "ask your own doctor or pharmacist" },
    ],
    best: "ask your own doctor or pharmacist",
    bestTag: "Safest",
    matchHeading: "Yes! Check with someone you trust.",
    otherHeading: "Good try! Your own doctor or pharmacist is safest.",
    explanation:
      "AI can copy a famous face. Good fakes have normal fingers, so don’t just look harder. Check another way.",
  },
  bigIdea: (
    <BigIdea
      slug="how-to-stay-safe-from-ai-fakes"
      says="Don’t just look harder. Check another way!"
    >
      <p>
        It’s easy to think you can always spot a fake.{" "}
        <strong>Nobody can.</strong> In tests, people were right only a little
        more than half the time.
      </p>
      <p>
        So make it a habit: <strong>stop, hang up</strong> and{" "}
        <strong>call a number you already know</strong>.
      </p>
      <p>
        You can also choose a secret word with your family. If a call feels
        odd, ask for the word.
      </p>
    </BigIdea>
  ),
};
