"use client";

import Link from "next/link";
import { getLessonHref, lessons } from "@/lessons/lessons";
import { usePlayedLessons } from "@/lessons/playedLessons";
import { chunkyButton } from "./chunkyButton";
import { Picture } from "./Picture";

/** One clear next step, then every lesson in order. */
export const LessonList = () => {
  const played = usePlayedLessons();
  const nextIndex = lessons.findIndex(({ slug }) => !played.includes(slug));
  const hasPlayed = lessons.some(({ slug }) => played.includes(slug));

  return (
    <>
      <div className="flex flex-col gap-3 sm:items-start">
        {nextIndex === -1 ? (
          <p className="text-lead font-bold">
            You’ve played every lesson! Pick one to play again.
          </p>
        ) : (
          <Link
            href={getLessonHref(lessons[nextIndex].slug)}
            className={chunkyButton}
          >
            {hasPlayed ? "Go to" : "Start"} lesson {nextIndex + 1}
          </Link>
        )}
        <p className="text-body text-muted">
          Free, for beginners. 2 minutes each. No code. No sign-up.
        </p>
      </div>

      <section aria-labelledby="all-lessons" className="flex flex-col gap-4">
        <h2 id="all-lessons" className="text-heading font-bold tracking-tight">
          All lessons
        </h2>
        <ol className="flex flex-col gap-3">
          {lessons.map(({ slug, title, activity, picture }, index) => (
            <li
              key={slug}
              className="relative flex items-center gap-4 rounded-2xl border-2 border-control bg-surface p-4 transition-colors focus-within:outline-3 focus-within:outline-offset-3 focus-within:outline-ink hover:border-action motion-reduce:transition-none sm:gap-6 sm:px-6"
            >
              <Picture name={picture} className="size-12 sm:size-14" />
              <div className="min-w-0 flex-1">
                <p className="text-small text-muted">
                  Lesson {index + 1}
                  {played.includes(slug) && (
                    <span className="font-bold text-ink"> · Played</span>
                  )}
                </p>
                <h3 className="text-lead font-bold">
                  {/* The link covers the whole row, but only its title is read out. */}
                  <Link
                    href={getLessonHref(slug)}
                    className="outline-none after:absolute after:inset-0 after:rounded-2xl"
                  >
                    {title}
                  </Link>
                </h3>
                <p className="text-body text-muted">{activity}</p>
              </div>
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="size-6 shrink-0 stroke-action"
                fill="none"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m9 5 7 7-7 7" />
              </svg>
            </li>
          ))}
        </ol>
        {hasPlayed && (
          <p className="text-small text-muted">
            “Played” is saved in this browser only.
          </p>
        )}
      </section>
    </>
  );
};
