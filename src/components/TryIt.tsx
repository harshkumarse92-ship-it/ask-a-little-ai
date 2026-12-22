"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getLessonHref, lessons } from "@/lessons/lessons";
import { Sentence } from "@/lessons/next-word-prediction/Sentence";
import { ChoiceButton } from "./ChoiceButton";
import { LittleAi } from "./LittleAi";
import { SpeechBubble } from "./SpeechBubble";
import { textLink } from "./textLink";

const song = { sentence: "Happy birthday to" };
const words = ["soup", "you", "tree"];
const bestWord = "you";

const getHeading = (picked: string | null) => {
  if (!picked) return "Try one. What comes next?";
  return picked === bestWord
    ? "Yes! You guessed the next word."
    : "Fun pick! Most people would say “you”.";
};

/** One real question, so a new visitor sees what the games are like. */
export const TryIt = () => {
  const [picked, setPicked] = useState<string | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // The clicked button disappears, so move keyboard and screen reader users to
  // the result. The page stays where it is.
  useEffect(() => {
    if (picked) headingRef.current?.focus({ preventScroll: true });
  }, [picked]);

  return (
    <>
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="text-lead font-bold text-balance outline-none"
      >
        {getHeading(picked)}
      </h2>
      <div className="flex items-center gap-4 sm:gap-6">
        <LittleAi mood={picked ? "happy" : "thinking"} className="w-18 sm:w-24" />
        <SpeechBubble className="flex-1">
          <span className="sr-only">Little AI says: </span>
          <Sentence card={song} filledWord={picked ?? undefined} />
        </SpeechBubble>
      </div>
      {picked ? (
        <p className="text-body">
          A chatbot writes like this too, one small guess at a time.{" "}
          <Link href={getLessonHref(lessons[0].slug)} className={textLink}>
            See how in lesson 1
          </Link>
        </p>
      ) : (
        // The words are short, so they fit side by side even on a phone.
        <div className="grid grid-cols-3 gap-2 *:justify-center *:px-2 sm:gap-3">
          {words.map((word) => (
            <ChoiceButton
              key={word}
              label={word}
              onClick={() => setPicked(word)}
            />
          ))}
        </div>
      )}
    </>
  );
};
