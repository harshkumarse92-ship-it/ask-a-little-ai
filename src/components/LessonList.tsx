"use client";

import Link from "next/link";
import {
  getLessonHref,
  getLessonNumber,
  lessons,
  topics,
  type Lesson,
} from "@/lessons/lessons";
import { usePlayedLessons } from "@/lessons/playedLessons";
import { Picture } from "./Picture";

type LessonRowProps = { lesson: Lesson; isPlayed: boolean };

const LessonRow = ({
  lesson: { slug, title, activity, picture },
  isPlayed,
}: LessonRowProps) => (
  <li className="group relative flex items-center gap-4 px-4 py-3 transition-colors first:rounded-t-2xl last:rounded-b-2xl focus-within:z-1 focus-within:outline-3 focus-within:outline-offset-3 focus-within:outline-ink hover:bg-line/50 motion-reduce:transition-none sm:gap-6 sm:px-6 sm:py-4">
    <Picture name={picture} className="size-11 sm:size-13" />
    <div className="min-w-0 flex-1">
      <h3 className="text-body leading-snug font-bold">
        {getLessonNumber(slug)}.{" "}
        {/* The link covers the whole row, but only its title is read out. */}
        <Link
          href={getLessonHref(slug)}
          className="underline-offset-4 outline-none group-hover:underline after:absolute after:inset-0"
        >
          {title}
        </Link>
      </h3>
      <p className="text-small text-muted">{activity}</p>
    </div>
    {isPlayed ? (
      <p className="text-small font-bold text-muted">Played</p>
    ) : (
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
    )}
  </li>
);

/** Every lesson in order, under short topic headings. */
export const LessonList = () => {
  const played = usePlayedLessons();
  const hasPlayed = lessons.some(({ slug }) => played.includes(slug));

  return (
    <div className="flex flex-col gap-8 sm:gap-12">
      {topics.map(({ name, summary }) => {
        const headingId = name.toLowerCase().replaceAll(" ", "-");
        const topicLessons = lessons.filter(({ topic }) => topic === name);

        return (
          <section
            key={name}
            aria-labelledby={headingId}
            className="grid gap-4 lg:grid-cols-[1fr_2fr] lg:gap-14"
          >
            <div className="flex flex-col gap-1 lg:pt-4">
              <h2
                id={headingId}
                className="text-heading font-bold tracking-tight"
              >
                {name}
              </h2>
              <p className="text-body text-muted">{summary}</p>
            </div>
            <ol
              start={getLessonNumber(topicLessons[0].slug)}
              className="flex flex-col divide-y-2 divide-line rounded-2xl border-2 border-control bg-surface"
            >
              {topicLessons.map((lesson) => (
                <LessonRow
                  key={lesson.slug}
                  lesson={lesson}
                  isPlayed={played.includes(lesson.slug)}
                />
              ))}
            </ol>
          </section>
        );
      })}
      {hasPlayed && (
        <p className="text-small text-muted">
          “Played” is saved in this browser only.
        </p>
      )}
    </div>
  );
};
