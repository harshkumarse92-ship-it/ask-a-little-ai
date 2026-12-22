"use client";

import { useState } from "react";
import { LessonFrame } from "@/components/LessonFrame";
import { BigIdea } from "./BigIdea";
import { PickExample } from "./PickExample";
import { Result } from "./Result";
import { rounds, type Choice } from "./rounds";
import { Story } from "./Story";

const STORY_STEP = 0;
const BIG_IDEA_STEP = rounds.length + 1;

const getNextLabel = (step: number) => {
  if (step === STORY_STEP) return "Let’s play!";
  if (step === BIG_IDEA_STEP) return "Play again";
  if (step === rounds.length) return "See the big idea";
  return "Next card";
};

export const TeachGame = () => {
  const [step, setStep] = useState(STORY_STEP);
  const [picked, setPicked] = useState<Choice | null>(null);

  const handleNext = () => {
    setPicked(null);
    setStep(step === BIG_IDEA_STEP ? STORY_STEP : step + 1);
  };

  const round =
    step > STORY_STEP && step < BIG_IDEA_STEP ? rounds[step - 1] : null;
  const isPicking = round !== null && picked === null;

  const getHeading = () => {
    if (step === STORY_STEP) return "How does AI learn?";
    if (!round) return "You did it! Here’s the big idea";
    if (!picked) return round.question;
    return picked.label === round.best ? round.matchHeading : round.otherHeading;
  };

  return (
    <LessonFrame
      slug="learning-from-examples"
      heading={getHeading()}
      step={step}
      stepCount={BIG_IDEA_STEP + 1}
      nextLabel={isPicking ? undefined : getNextLabel(step)}
      onNext={handleNext}
    >
      {step === STORY_STEP && <Story />}
      {step === BIG_IDEA_STEP && <BigIdea />}
      {round && !picked && <PickExample round={round} onPick={setPicked} />}
      {round && picked && <Result round={round} picked={picked} />}
    </LessonFrame>
  );
};
