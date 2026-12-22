import { LessonGame } from "@/components/LessonGame";
import { content as doesAiHaveFeelings } from "./does-ai-have-feelings/content";
import { content as howToAskAi } from "./how-to-ask-ai/content";
import { content as howToCheckAiAnswers } from "./how-to-check-ai-answers/content";
import { content as howToStaySafeFromAiFakes } from "./how-to-stay-safe-from-ai-fakes/content";
import { content as learningFromExamples } from "./learning-from-examples/content";
import type { LessonContent } from "./lessonContent";
import type { LessonSlug } from "./lessons";
import { NextWordGame } from "./next-word-prediction/NextWordGame";
import { content as whatNotToTellAChatbot } from "./what-not-to-tell-a-chatbot/content";
import { content as whatToUseAiFor } from "./what-to-use-ai-for/content";
import { content as whyAiCanBeUnfair } from "./why-ai-can-be-unfair/content";
import { content as whyAiMakesThingsUp } from "./why-ai-makes-things-up/content";

type QuestionLessonSlug = Exclude<LessonSlug, "next-word-prediction">;

/** Every lesson made of questions. Lesson 1 has its own game, with a chart. */
export const questionLessons: Record<QuestionLessonSlug, LessonContent> = {
  "learning-from-examples": learningFromExamples,
  "why-ai-makes-things-up": whyAiMakesThingsUp,
  "how-to-check-ai-answers": howToCheckAiAnswers,
  "how-to-ask-ai": howToAskAi,
  "what-not-to-tell-a-chatbot": whatNotToTellAChatbot,
  "what-to-use-ai-for": whatToUseAiFor,
  "does-ai-have-feelings": doesAiHaveFeelings,
  "why-ai-can-be-unfair": whyAiCanBeUnfair,
  "how-to-stay-safe-from-ai-fakes": howToStaySafeFromAiFakes,
};

export const getGame = (slug: LessonSlug) =>
  slug === "next-word-prediction" ? (
    <NextWordGame />
  ) : (
    <LessonGame slug={slug} content={questionLessons[slug]} />
  );
