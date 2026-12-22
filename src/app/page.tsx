import Link from "next/link";
import { LessonList } from "@/components/LessonList";
import { LittleAi } from "@/components/LittleAi";
import { getPageMetadata } from "@/site";

export const metadata = getPageMetadata({
  title: "Learn how AI works with small games",
  description:
    "New to AI? Learn how it works with free two-minute games for beginners. Plain words, no code and no sign-up.",
  path: "/",
});

const Home = () => (
  <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-5 py-8 sm:gap-10 sm:py-14">
    <div className="flex items-center gap-5 sm:gap-8">
      <LittleAi mood="happy" className="w-24 sm:w-36" />
      <div className="flex flex-col gap-2 sm:gap-3">
        <h1 className="text-title font-bold tracking-tight text-balance">
          Ask a Little AI
        </h1>
        <p className="text-lead text-muted">
          Small games that explain big AI ideas.
        </p>
      </div>
    </div>
    <LessonList />
    <p className="text-body">
      Rather read?{" "}
      <Link
        href="/answers"
        className="font-bold text-action underline underline-offset-4"
      >
        See AI explained in plain words
      </Link>
    </p>
  </main>
);

export default Home;
