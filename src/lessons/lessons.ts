import type { PictureName } from "@/components/Picture";

/** Headings on the homepage, in order, and what each one covers. */
export const topics = [
  { name: "How AI works", summary: "What goes on inside a chatbot." },
  { name: "Use AI well", summary: "Ask clearly, check facts and stay private." },
  { name: "Think about AI", summary: "Feelings, fairness and fakes." },
] as const;

/** Every lesson, in playing order. The homepage and "next lesson" use this list. */
export const lessons = [
  {
    slug: "next-word-prediction",
    topic: "How AI works",
    title: "How chatbots pick their words",
    activity: "Play the chatbot. Guess the next word.",
    description:
      "Play a free 3-minute game to see how a chatbot picks its words. For beginners. No code.",
    picture: "question",
  },
  {
    slug: "learning-from-examples",
    topic: "How AI works",
    title: "How AI learns",
    activity: "Be the teacher. Pick good examples.",
    description:
      "Play a free 3-minute game to see how AI learns from examples. For beginners. No code.",
    picture: "child",
  },
  {
    slug: "why-ai-makes-things-up",
    topic: "How AI works",
    title: "Why AI makes things up",
    activity: "Find the made-up answer.",
    description:
      "Play a free 3-minute game to see why AI can sound sure and still be wrong. For beginners. No code.",
    picture: "book",
  },
  {
    slug: "how-to-check-ai-answers",
    topic: "Use AI well",
    title: "How to check an AI answer",
    activity: "Choose what to check, and where.",
    description:
      "Play a free 3-minute game to learn which AI answers to check, and where. For beginners. No code.",
    picture: "magnifier",
  },
  {
    slug: "how-to-ask-ai",
    topic: "Use AI well",
    title: "How to ask AI for what you want",
    activity: "Add the detail that helps most.",
    description:
      "Play a free 3-minute game to learn how to ask AI for what you want, in plain words. For beginners. No code.",
    picture: "cake",
  },
  {
    slug: "what-not-to-tell-a-chatbot",
    topic: "Use AI well",
    title: "What not to tell a chatbot",
    activity: "Pick the parts to leave out.",
    description:
      "Play a free 3-minute game to learn which private details to keep out of an AI chat. For beginners. No code.",
    picture: "padlock",
  },
  {
    slug: "what-to-use-ai-for",
    topic: "Use AI well",
    title: "What to use AI for",
    activity: "Choose: a job for AI, or for a person?",
    description:
      "Play a free 3-minute game to learn which jobs suit AI, and which need a person. For beginners. No code.",
    picture: "signpost",
  },
  {
    slug: "does-ai-have-feelings",
    topic: "Think about AI",
    title: "Does AI have feelings?",
    activity: "Find out where its kind words come from.",
    description:
      "Play a free 3-minute game to see why a chatbot can sound caring. For beginners. No code.",
    picture: "heart",
  },
  {
    slug: "why-ai-can-be-unfair",
    topic: "Think about AI",
    title: "Why AI can be unfair",
    activity: "Find out who got left out.",
    description:
      "Play a free 3-minute game to see how AI can be unfair when nobody meant it. For beginners. No code.",
    picture: "scales",
  },
  {
    slug: "how-to-stay-safe-from-ai-fakes",
    topic: "Think about AI",
    title: "How to stay safe from AI fakes",
    activity: "Practise what to do when a call feels odd.",
    description:
      "Play a free 3-minute game to practise what to do about fake AI calls and videos. For beginners. No code.",
    picture: "phone",
  },
] as const satisfies readonly {
  slug: string;
  /** The heading it sits under on the homepage. Keep each topic together. */
  topic: (typeof topics)[number]["name"];
  /** What the player will learn. */
  title: string;
  /** What the player will do. */
  activity: string;
  /** For search engines and link previews. */
  description: string;
  picture: PictureName;
}[];

export type Lesson = (typeof lessons)[number];
export type LessonSlug = Lesson["slug"];

export const getLessonHref = (slug: LessonSlug) => `/lessons/${slug}`;

/** Undefined when no lesson has this slug. */
export const findLesson = (slug: string): Lesson | undefined =>
  lessons.find((lesson) => lesson.slug === slug);

/** Counts from 1, in playing order. */
export const getLessonNumber = (slug: LessonSlug) =>
  lessons.findIndex((lesson) => lesson.slug === slug) + 1;
