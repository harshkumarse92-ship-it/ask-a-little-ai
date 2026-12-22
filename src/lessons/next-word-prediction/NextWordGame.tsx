"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { chunkyButton } from "@/components/chunkyButton";
import { BigIdea } from "./BigIdea";
import { cards, type Choice } from "./cards";
import { PickWord } from "./PickWord";
import { Result } from "./Result";
import { Story } from "./Story";

const STORY_STEP = 0;
const BIG_IDEA_STEP = cards.length + 1;

const getTopChoice = (choices: Choice[]) =>
  choices.reduce((top, choice) => (choice.chance > top.chance ? choice : top));

const getResultHeading = (picked: Choice, topChoice: Choice) => {
  if (picked.resultHeading) return picked.resultHeading;
  if (picked === topChoice) return `You and Little AI both picked ${picked.word}!`;
  return `You picked ${picked.word}. Little AI picked ${topChoice.word}.`;
};

const getNextLabel = (step: number) => {
  if (step === STORY_STEP) return "Let’s play!";
  if (step === BIG_IDEA_STEP) return "Play again";
  if (step === cards.length) return "See the big idea";
  return "Next card";
};

const Progress = ({ step }: { step: number }) => (
  <div aria-hidden="true" className="h-3 flex-1 rounded-full bg-line">
    <div
      className="h-full rounded-full bg-action transition-[width] duration-500 motion-reduce:transition-none"
      style={{ width: `${((step + 1) / (BIG_IDEA_STEP + 1)) * 100}%` }}
    />
  </div>
);

export const NextWordGame = () => {
  const [step, setStep] = useState(STORY_STEP);
  const [picked, setPicked] = useState<Choice | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const hasPlayed = useRef(false);

  // The clicked button disappears, so go back to the top and focus the heading.
  // This keeps keyboard and screen reader users in the right place.
  useEffect(() => {
    if (!hasPlayed.current) return;
    headingRef.current?.focus();
  }, [step, picked]);

  const handlePick = (choice: Choice) => {
    hasPlayed.current = true;
    setPicked(choice);
  };

  const handleNext = () => {
    hasPlayed.current = true;
    setPicked(null);
    setStep(step === BIG_IDEA_STEP ? STORY_STEP : step + 1);
  };

  const card =
    step > STORY_STEP && step < BIG_IDEA_STEP ? cards[step - 1] : null;
  const topChoice = card && getTopChoice(card.choices);
  const isPicking = card !== null && picked === null;

  const getHeading = () => {
    if (step === STORY_STEP) return "Guess what comes next!";
    if (step === BIG_IDEA_STEP) return "You did it! Here’s the big idea";
    if (picked && topChoice) return getResultHeading(picked, topChoice);
    return "You are the AI. Pick the next word!";
  };

  return (
    <main className="flex flex-1 flex-col">
      <header className="mx-auto flex w-full max-w-3xl items-center gap-4 px-5 pt-4">
        <Link
          href="/"
          className="flex min-h-11 items-center font-bold text-muted underline underline-offset-4"
        >
          Home
        </Link>
        <Progress step={step} />
        <h1 className="sr-only font-bold text-muted sm:not-sr-only">You are the AI</h1>
      </header>

      <section
        aria-label="Game"
        className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-5 px-5 py-5 sm:justify-center sm:gap-7"
      >
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="scroll-mt-24 font-display text-3xl leading-tight font-semibold text-balance outline-none sm:text-4xl"
        >
          {getHeading()}
        </h2>
        {step === STORY_STEP && <Story />}
        {step === BIG_IDEA_STEP && <BigIdea />}
        {card && !picked && <PickWord card={card} onPick={handlePick} />}
        {card && picked && topChoice && (
          <Result card={card} picked={picked} topChoice={topChoice} />
        )}
      </section>

      {/* Sticky, so the way forward is always in reach on small screens. */}
      {!isPicking && (
        <footer className="sticky bottom-0 bg-canvas">
          <div className="mx-auto w-full max-w-3xl px-5 pt-3 pb-5 sm:pb-10">
            <button type="button" className={chunkyButton} onClick={handleNext}>
              {getNextLabel(step)}
            </button>
          </div>
        </footer>
      )}
    </main>
  );
};
