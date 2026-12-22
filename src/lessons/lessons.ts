import type { PictureName } from "@/components/Picture";

/** Every lesson, in playing order. The homepage and "next lesson" use this list. */
export const lessons = [
  {
    slug: "next-word-prediction",
    title: "You are the AI",
    question: "How does a chatbot pick its words?",
    picture: "question",
  },
  {
    slug: "learning-from-examples",
    title: "Teach Little AI",
    question: "How does AI learn new things?",
    picture: "child",
  },
] as const satisfies readonly {
  slug: string;
  title: string;
  question: string;
  picture: PictureName;
}[];

export type LessonSlug = (typeof lessons)[number]["slug"];

export const getLessonHref = (slug: LessonSlug) => `/lessons/${slug}`;
