"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { chunkyButton } from "./chunkyButton";

type LessonFrameProps = {
  title: string;
  heading: string;
  /** Counts from 0. */
  step: number;
  stepCount: number;
  /** Leave out while the player is choosing, so there is no button to skip. */
  nextLabel?: string;
  onNext: () => void;
  children: React.ReactNode;
};

/** The page around every lesson: progress, heading and the way forward. */
export const LessonFrame = ({
  title,
  heading,
  step,
  stepCount,
  nextLabel,
  onNext,
  children,
}: LessonFrameProps) => {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const lastHeading = useRef(heading);

  // The clicked button disappears, so go back to the top and focus the heading.
  // This keeps keyboard and screen reader users in the right place.
  useEffect(() => {
    if (lastHeading.current === heading) return;
    lastHeading.current = heading;
    headingRef.current?.focus();
  }, [heading]);

  return (
    <main className="flex flex-1 flex-col">
      <header className="mx-auto flex w-full max-w-3xl items-center gap-4 px-5 pt-4">
        <Link
          href="/"
          className="flex min-h-11 items-center text-small font-bold text-muted underline underline-offset-4"
        >
          Home
        </Link>
        <div aria-hidden="true" className="h-3 flex-1 rounded-full bg-line">
          <div
            className="h-full rounded-full bg-action transition-[width] duration-500 motion-reduce:transition-none"
            style={{ width: `${((step + 1) / stepCount) * 100}%` }}
          />
        </div>
        <h1 className="sr-only text-small font-bold text-muted sm:not-sr-only">
          {title}
        </h1>
      </header>

      <section
        aria-label="Game"
        className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-5 px-5 py-5 sm:justify-center sm:gap-7"
      >
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="scroll-mt-24 text-heading font-bold tracking-tight text-balance outline-none"
        >
          {heading}
        </h2>
        {children}
      </section>

      {/* Sticky, so the way forward is always in reach on small screens. */}
      {nextLabel && (
        <footer className="sticky bottom-0 bg-canvas">
          <div className="mx-auto w-full max-w-3xl px-5 pt-3 pb-5 sm:pb-10">
            <button type="button" className={chunkyButton} onClick={onNext}>
              {nextLabel}
            </button>
          </div>
        </footer>
      )}
    </main>
  );
};
