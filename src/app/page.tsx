import Link from "next/link";
import { HomeHero } from "@/components/HomeHero";
import { LessonList } from "@/components/LessonList";
import { textLink } from "@/components/textLink";
import { getPageMetadata, REPOSITORY_URL, SITE_NAME } from "@/site";

export const metadata = getPageMetadata({
  title: "Learn how AI works with small games",
  description:
    "New to AI? Learn how it works with free 3-minute games for beginners. Plain words, no code and no sign-up.",
  path: "/",
});

const Home = () => (
  <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-5 pt-4 pb-10 sm:gap-12 sm:px-8 sm:pb-14">
    <header className="flex min-h-11 items-center justify-between gap-4">
      <p className="text-body font-bold">{SITE_NAME}</p>
      <Link href="/answers" className={`text-small ${textLink}`}>
        Prefer to read?
      </Link>
    </header>
    <main className="flex flex-col gap-12 sm:gap-20">
      <HomeHero />
      <LessonList />
    </main>
    <footer className="mt-4 border-t-2 border-line pt-6">
      <p className="text-small text-muted">
        Free and open source.{" "}
        <a href={REPOSITORY_URL} className={textLink}>
          Help make it better on GitHub
        </a>
      </p>
    </footer>
  </div>
);

export default Home;
