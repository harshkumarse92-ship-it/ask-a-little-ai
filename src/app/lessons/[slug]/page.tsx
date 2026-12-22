import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonDetails } from "@/components/LessonDetails";
import { getGame } from "@/lessons/games";
import { findLesson, getLessonHref, lessons } from "@/lessons/lessons";
import { getPageMetadata } from "@/site";

type LessonPageProps = PageProps<"/lessons/[slug]">;

const getLesson = async (params: LessonPageProps["params"]) => {
  const { slug } = await params;
  return findLesson(slug) ?? notFound();
};

export const generateStaticParams = () => lessons.map(({ slug }) => ({ slug }));

export const generateMetadata = async ({
  params,
}: LessonPageProps): Promise<Metadata> => {
  const { slug, title, description } = await getLesson(params);
  return getPageMetadata({ title, description, path: getLessonHref(slug) });
};

const LessonPage = async ({ params }: LessonPageProps) => {
  const lesson = await getLesson(params);

  return (
    <>
      <LessonDetails lesson={lesson} />
      {getGame(lesson.slug)}
    </>
  );
};

export default LessonPage;
