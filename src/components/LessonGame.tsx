"use client";

import { useState } from "react";
import type { LessonContent } from "@/lessons/lessonContent";
import { getLessonNumber, type LessonSlug } from "@/lessons/lessons";
import { getQuestionHeading, type Choice } from "@/lessons/question";
import { LessonFrame } from "./LessonFrame";
import { QuestionCard } from "./QuestionCard";
import { QuestionResult } from "./QuestionResult";

type LessonGameProps = { slug: LessonSlug; content: LessonContent };

/**
 * Plays any lesson made of questions: a question from an earlier lesson, a
 * story, the cards, a last question, then the big idea.
 */
export const LessonGame = ({ slug, content }: LessonGameProps) => {
  const { warmUp, storyHeading, story, cards, lastQuestion, bigIdea } = content;
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<Choice | null>(null);

  const screens = [warmUp, "story", ...cards, lastQuestion, "bigIdea"] as const;
  const screen = screens[step];
  const nextScreen = screens.at(step + 1);
  const question = typeof screen === "string" ? null : screen;
  const isPicking = question !== null && picked === null;

  const handleNext = () => {
    setPicked(null);
    setStep((step + 1) % screens.length);
  };

  const getHeading = () => {
    if (question) return getQuestionHeading(question, picked);
    return screen === "story"
      ? storyHeading
      : "You did it! Here’s the big idea";
  };

  const getNextLabel = () => {
    if (screen === "bigIdea") return "Play again";
    if (screen === "story") return "Let’s play!";
    if (nextScreen === "story") return `Start lesson ${getLessonNumber(slug)}`;
    if (nextScreen === lastQuestion) return "Last question";
    if (nextScreen === "bigIdea") return "See the big idea";
    return "Next card";
  };

  return (
    <LessonFrame
      slug={slug}
      heading={getHeading()}
      step={step}
      stepCount={screens.length}
      nextLabel={isPicking ? undefined : getNextLabel()}
      onNext={handleNext}
    >
      {screen === "story" && story}
      {screen === "bigIdea" && bigIdea}
      {question && !picked && (
        <QuestionCard question={question} onPick={setPicked} />
      )}
      {question && picked && (
        <QuestionResult question={question} picked={picked} />
      )}
    </LessonFrame>
  );
};
