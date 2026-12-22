import { LessonDetails } from "@/components/LessonDetails";
import { NextWordGame } from "@/lessons/next-word-prediction/NextWordGame";
import { getLessonHref, getLessonTitle } from "@/lessons/lessons";
import { getPageMetadata } from "@/site";

const slug = "next-word-prediction";

export const metadata = getPageMetadata({
  title: getLessonTitle(slug),
  description:
    "Play a free two-minute game to see how a chatbot picks its words. For beginners. No code.",
  path: getLessonHref(slug),
});

const NextWordPredictionPage = () => (
  <>
    <LessonDetails slug={slug} />
    <NextWordGame />
  </>
);

export default NextWordPredictionPage;
