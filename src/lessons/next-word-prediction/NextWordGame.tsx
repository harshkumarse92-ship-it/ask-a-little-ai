"use client";

import { useState } from "react";
import { LessonFrame } from "@/components/LessonFrame";
import { QuestionCard } from "@/components/QuestionCard";
import { QuestionResult } from "@/components/QuestionResult";
import { getQuestionHeading, type Choice as QuestionChoice } from "../question";
import { BigIdea } from "./BigIdea";
import { cards, lastQuestion, type Choice } from "./cards";
import { PickWord } from "./PickWord";
import { Result } from "./Result";
import { Story } from "./Story";

const STORY_STEP = 0;
const LAST_QUESTION_STEP = cards.length + 1;
const BIG_IDEA_STEP = cards.length + 2;

const getTopChoice = (choices: Choice[]) =>
  choices.reduce((top, choice) => (choice.chance > top.chance ? choice : top));

const getResultHeading = (picked: Choice, topChoice: Choice) => {
  if (picked.resultHeading) return picked.resultHeading;
  if (picked === topChoice) return `You and Little AI both picked ${picked.word}!`;
  return `Fun pick! Little AI’s guess was ${topChoice.word}.`;
};

const getNextLabel = (step: number) => {
  if (step === STORY_STEP) return "Let’s play!";
  if (step === BIG_IDEA_STEP) return "Play again";
  if (step === cards.length) return "Last question";
  if (step === LAST_QUESTION_STEP) return "See the big idea";
  return "Next card";
};

export const NextWordGame = () => {
  const [step, setStep] = useState(STORY_STEP);
  const [picked, setPicked] = useState<Choice | null>(null);
  const [lastPick, setLastPick] = useState<QuestionChoice | null>(null);

  const handleNext = () => {
    setPicked(null);
    setLastPick(null);
    setStep(step === BIG_IDEA_STEP ? STORY_STEP : step + 1);
  };

  const card =
    step > STORY_STEP && step < LAST_QUESTION_STEP ? cards[step - 1] : null;
  const topChoice = card && getTopChoice(card.choices);
  const isLastQuestion = step === LAST_QUESTION_STEP;
  const isPicking = (card && !picked) || (isLastQuestion && !lastPick);

  const getHeading = () => {
    if (step === STORY_STEP) return "Guess what comes next!";
    if (step === BIG_IDEA_STEP) return "You did it! Here’s the big idea";
    if (isLastQuestion) return getQuestionHeading(lastQuestion, lastPick);
    if (picked && topChoice) return getResultHeading(picked, topChoice);
    return "Which word comes next?";
  };

  return (
    <LessonFrame
      slug="next-word-prediction"
      heading={getHeading()}
      step={step}
      stepCount={BIG_IDEA_STEP + 1}
      nextLabel={isPicking ? undefined : getNextLabel(step)}
      onNext={handleNext}
    >
      {step === STORY_STEP && <Story />}
      {step === BIG_IDEA_STEP && <BigIdea />}
      {card && !picked && <PickWord card={card} onPick={setPicked} />}
      {card && picked && topChoice && (
        <Result card={card} picked={picked} topChoice={topChoice} />
      )}
      {isLastQuestion && !lastPick && (
        <QuestionCard question={lastQuestion} onPick={setLastPick} />
      )}
      {isLastQuestion && lastPick && (
        <QuestionResult question={lastQuestion} picked={lastPick} />
      )}
    </LessonFrame>
  );
};
