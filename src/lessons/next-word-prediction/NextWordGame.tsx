"use client";

import { useEffect, useRef, useState } from "react";
import { chunkyButton } from "@/components/chunkyButton";
import { LittleAi, type Mood } from "@/components/LittleAi";
import { SpeechBubble } from "@/components/SpeechBubble";
import { BigIdea } from "./BigIdea";
import { cards, type Card, type Choice } from "./cards";
import { Story } from "./Story";

const STORY_STEP = 0;
const BIG_IDEA_STEP = cards.length + 1;
const choiceColors = ["bg-sun", "bg-mint", "bg-coral"];

const getTopChoice = (choices: Choice[]) =>
  choices.reduce((top, choice) => (choice.chance > top.chance ? choice : top));

type SentenceProps = { card: Card; filledWord?: string };

const Sentence = ({ card, filledWord }: SentenceProps) => (
  <p className="font-display text-2xl leading-relaxed font-medium">
    {card.context && (
      <mark className="rounded-lg bg-sun px-2 text-ink">{card.context}</mark>
    )}{" "}
    {card.sentence}{" "}
    {filledWord ? (
      <span className="inline-block rounded-xl border-3 border-ink bg-mint px-3 motion-safe:animate-pop">
        {filledWord}
      </span>
    ) : (
      <span className="inline-block w-20 rounded-xl border-3 border-dashed border-ink text-center">
        <span aria-hidden="true">?</span>
        <span className="sr-only">blank</span>
      </span>
    )}
  </p>
);

const ChanceBars = ({ choices }: { choices: Choice[] }) => (
  <ul className="flex flex-col gap-3">
    {choices.map(({ word, emoji, chance }, index) => (
      <li key={word} className="flex items-center gap-3">
        <span aria-hidden="true" className="w-10 text-center text-3xl">
          {emoji}
        </span>
        <div className="flex-1">
          <div className="flex justify-between gap-3 text-lg font-bold">
            <span>{word}</span>
            <span>{chance} out of 100</span>
          </div>
          <div
            aria-hidden="true"
            className="h-6 overflow-hidden rounded-full border-3 border-ink bg-white"
          >
            <div
              className={`h-full origin-left motion-safe:animate-grow ${choiceColors[index]}`}
              style={{ width: `${chance}%` }}
            />
          </div>
        </div>
      </li>
    ))}
  </ul>
);

const Progress = ({ step }: { step: number }) => (
  <div aria-hidden="true" className="flex gap-2">
    {Array.from({ length: BIG_IDEA_STEP + 1 }, (_, index) => (
      <span
        key={index}
        className={`h-4 flex-1 rounded-full border-3 border-ink ${index <= step ? "bg-coral" : "bg-white"}`}
      />
    ))}
  </div>
);

const getHeading = (step: number, picked: Choice | null) => {
  if (step === STORY_STEP) return "Guess what comes next!";
  if (step === BIG_IDEA_STEP) return "You did it! Here’s the big idea";
  if (picked) return `You picked ${picked.word}!`;
  return `Card ${step} of ${cards.length}: what comes next?`;
};

const getNextLabel = (step: number) => {
  if (step === STORY_STEP) return "Let’s play!";
  if (step === BIG_IDEA_STEP) return "Play again";
  if (step === cards.length) return "See the big idea";
  return "Next card";
};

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
  const topWord = card ? getTopChoice(card.choices).word : null;
  const isSameGuess = picked?.word === topWord;
  const isPicking = card !== null && picked === null;
  const resultMood: Mood = isSameGuess ? "happy" : "surprised";

  return (
    <section aria-label="Game" className="flex flex-col gap-6">
      <Progress step={step} />
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="scroll-mt-32 font-display text-3xl font-semibold outline-none"
      >
        {getHeading(step, picked)}
      </h2>

      {step === STORY_STEP && <Story />}
      {step === BIG_IDEA_STEP && <BigIdea />}

      {card && (
        <div className="flex items-center gap-5">
          <LittleAi
            mood={picked ? resultMood : "thinking"}
            className="w-20 sm:w-28"
          />
          <SpeechBubble className="flex-1">
            <Sentence card={card} filledWord={picked?.word} />
          </SpeechBubble>
        </div>
      )}

      {card && isPicking && (
        <div className="grid gap-4 sm:grid-cols-3">
          {card.choices.map((choice, index) => (
            <button
              key={choice.word}
              type="button"
              className={`${chunkyButton} sm:flex-col sm:py-6 ${choiceColors[index]}`}
              onClick={() => handlePick(choice)}
            >
              <span aria-hidden="true" className="text-4xl sm:text-6xl">
                {choice.emoji}
              </span>
              {choice.word}
            </button>
          ))}
        </div>
      )}

      {card && picked && (
        <>
          <p className="text-xl leading-8">
            <strong>
              {isSameGuess
                ? "Little AI says: “Same as my top guess!”"
                : `Little AI says: “My top guess is ${topWord}.”`}
            </strong>{" "}
            {card.explanation}
          </p>
          <ChanceBars choices={card.choices} />
          <p>We made these numbers up to show the idea.</p>
        </>
      )}

      {!isPicking && (
        <button
          type="button"
          className={`${chunkyButton} bg-coral sm:self-start`}
          onClick={handleNext}
        >
          {getNextLabel(step)}
        </button>
      )}
    </section>
  );
};
