import type { PictureName } from "@/components/Picture";

/** Every lesson, in playing order. The homepage and "next lesson" use this list. */
export const lessons = [
  {
    slug: "next-word-prediction",
    title: "How chatbots pick their words",
    activity: "Play the chatbot. Guess the next word.",
    picture: "question",
  },
  {
    slug: "learning-from-examples",
    title: "How AI learns",
    activity: "Be the teacher. Pick good examples.",
    picture: "child",
  },
] as const satisfies readonly {
  slug: string;
  /** What the player will learn. */
  title: string;
  /** What the player will do. */
  activity: string;
  picture: PictureName;
}[];

export type LessonSlug = (typeof lessons)[number]["slug"];

export const getLessonHref = (slug: LessonSlug) => `/lessons/${slug}`;

export const getLessonTitle = (slug: LessonSlug) =>
  lessons[lessons.findIndex((lesson) => lesson.slug === slug)].title;
