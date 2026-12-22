import { LessonDetails } from "@/components/LessonDetails";
import { TeachGame } from "@/lessons/learning-from-examples/TeachGame";
import { getLessonHref, getLessonTitle } from "@/lessons/lessons";
import { getPageMetadata } from "@/site";

const slug = "learning-from-examples";

export const metadata = getPageMetadata({
  title: getLessonTitle(slug),
  description:
    "Play a free two-minute game to see how AI learns from examples. For beginners. No code.",
  path: getLessonHref(slug),
});

const LearningFromExamplesPage = () => (
  <>
    <LessonDetails slug={slug} />
    <TeachGame />
  </>
);

export default LearningFromExamplesPage;
