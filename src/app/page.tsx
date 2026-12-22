import { LessonList } from "@/components/LessonList";
import { LittleAi } from "@/components/LittleAi";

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
  </main>
);

export default Home;
