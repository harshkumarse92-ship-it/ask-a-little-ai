import type { Choice, Question } from "@/lessons/question";
import { ChoiceButton } from "./ChoiceButton";
import { LittleAi } from "./LittleAi";
import { Picture } from "./Picture";
import { SpeechBubble } from "./SpeechBubble";

type QuestionCardProps = {
  question: Question;
  onPick: (choice: Choice) => void;
};

/** Little AI sets the scene, then the player picks an answer. */
export const QuestionCard = ({ question, onPick }: QuestionCardProps) => (
  <>
    <div className="flex items-center gap-4 sm:gap-6">
      <LittleAi mood="thinking" className="w-18 sm:w-28" />
      <SpeechBubble className="flex-1 text-body">
        <span className="sr-only">Little AI says: </span>
        {question.prompt}
      </SpeechBubble>
    </div>
    {question.scene && (
      <div className="flex items-center gap-4 rounded-2xl border-2 border-frame px-4 py-3 sm:gap-6 sm:px-8 sm:py-5">
        <Picture name={question.scene.picture} className="size-14 sm:size-18" />
        <p className="text-body">{question.scene.text}</p>
      </div>
    )}
    {question.examples && (
      <div className="grid grid-cols-[3fr_2fr] gap-4 rounded-2xl border-2 border-frame px-4 py-3 sm:px-8 sm:py-5">
        {question.examples.map(({ label, pictures }) => (
          <div key={label} className="flex flex-col justify-between gap-2">
            <p className="text-small font-bold">{label}</p>
            <div className="flex gap-1 sm:gap-3">
              {pictures.map((name, index) => (
                <Picture key={index} name={name} className="size-12 sm:size-18" />
              ))}
            </div>
          </div>
        ))}
      </div>
    )}
    <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
      {question.choices.map((choice) => (
        <ChoiceButton
          key={choice.label}
          label={choice.label}
          pictures={choice.pictures}
          onClick={() => onPick(choice)}
        />
      ))}
    </div>
  </>
);
