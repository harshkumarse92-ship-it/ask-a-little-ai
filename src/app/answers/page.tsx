import Link from "next/link";
import { chunkyButton } from "@/components/chunkyButton";
import { Simplified } from "@/components/Simplified";
import { answers } from "@/lessons/answers";
import { getLessonHref, lessons } from "@/lessons/lessons";
import { getPageMetadata } from "@/site";

export const metadata = getPageMetadata({
  title: "AI explained in plain words",
  description:
    "Short, plain answers for beginners: how a chatbot writes its answers, and how AI learns. No jargon.",
  path: "/answers",
});

const textLink = "font-bold text-action underline underline-offset-4";

const AnswersPage = () => (
  <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-10 px-5 py-4 sm:gap-14 sm:pb-14">
    <header className="flex flex-col gap-4">
      <Link
        href="/"
        className="flex min-h-11 items-center self-start text-small font-bold text-muted underline underline-offset-4"
      >
        Home
      </Link>
      <h1 className="text-heading font-bold tracking-tight text-balance">
        AI explained in plain words
      </h1>
      <p className="max-w-reading text-body text-muted">
        These are the ideas behind our games. Playing first is more fun!
      </p>
    </header>

    {lessons.map(({ slug, title }, index) => {
      const { question, shortAnswer, paragraphs, simplified } = answers[slug];

      return (
        <section
          key={slug}
          id={slug}
          aria-labelledby={`${slug}-question`}
          className="flex max-w-reading flex-col gap-5 text-body"
        >
          <h2 id={`${slug}-question`} className="text-lead font-bold">
            {question}
          </h2>
          <p className="font-bold">{shortAnswer}</p>
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <Simplified points={simplified} />
          <p>
            Play it:{" "}
            <Link href={getLessonHref(slug)} className={textLink}>
              Lesson {index + 1}, {title}
            </Link>
          </p>
        </section>
      );
    })}

    <Link href="/" className={`${chunkyButton} sm:self-start`}>
      See all lessons
    </Link>
  </main>
);

export default AnswersPage;
