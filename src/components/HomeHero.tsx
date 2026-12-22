"use client";

import Link from "next/link";
import { getLessonHref, lessons } from "@/lessons/lessons";
import { usePlayedLessons } from "@/lessons/playedLessons";
import { chunkyButton } from "./chunkyButton";
import { LittleAi } from "./LittleAi";
import { SpeechBubble } from "./SpeechBubble";
import { TryIt } from "./TryIt";

/** What the site is, one clear next step, and a taste of the games. */
export const HomeHero = () => {
  const played = usePlayedLessons();
  const hasPlayed = lessons.some(({ slug }) => played.includes(slug));
  const nextIndex = lessons.findIndex(({ slug }) => !played.includes(slug));
  const nextLesson = lessons.find(({ slug }) => !played.includes(slug));

  return (
    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
      <div className="flex flex-col gap-4 sm:gap-6">
        <h1 className="text-title font-bold tracking-tight text-balance">
          Learn how AI works
        </h1>
        <p className="text-lead text-balance text-muted">
          Small games for beginners. No code and no sign-up.
        </p>
        {nextLesson && (
          <Link
            href={getLessonHref(nextLesson.slug)}
            className={`${chunkyButton} sm:self-start`}
          >
            {hasPlayed ? "Go to" : "Start"} lesson {nextIndex + 1}
          </Link>
        )}
        <p className="text-small text-muted">Free. About 3 minutes a lesson.</p>
      </div>

      <section
        aria-label={hasPlayed ? "Welcome back" : "Try one"}
        className="flex flex-col gap-5 rounded-3xl border-2 border-frame p-5 sm:p-8"
      >
        {hasPlayed ? (
          <div className="flex items-center gap-4 sm:gap-6">
            <LittleAi mood="happy" className="w-18 sm:w-28" />
            <SpeechBubble className="flex flex-1 flex-col gap-1">
              <span className="sr-only">Little AI says: </span>
              {nextLesson ? (
                <>
                  <p className="text-body">Welcome back! Next up:</p>
                  <p className="text-lead font-bold">{nextLesson.title}</p>
                </>
              ) : (
                <p className="text-body">
                  You’ve played every lesson! Pick one to play again.
                </p>
              )}
            </SpeechBubble>
          </div>
        ) : (
          <TryIt />
        )}
      </section>
    </div>
  );
};
