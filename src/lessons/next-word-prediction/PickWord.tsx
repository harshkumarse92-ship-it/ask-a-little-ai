import { ChoiceButton } from "@/components/ChoiceButton";
import { LittleAi } from "@/components/LittleAi";
import { SpeechBubble } from "@/components/SpeechBubble";
import type { Card, Choice } from "./cards";
import { Sentence } from "./Sentence";

type PickWordProps = { card: Card; onPick: (choice: Choice) => void };

export const PickWord = ({ card, onPick }: PickWordProps) => (
  <>
    <div className="flex items-center gap-4 sm:gap-6">
      <LittleAi mood="thinking" className="w-20 sm:w-32" />
      <SpeechBubble className="flex-1 sm:px-8 sm:py-7">
        <Sentence card={card} />
      </SpeechBubble>
    </div>
    <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
      {card.choices.map((choice) => (
        <ChoiceButton
          key={choice.word}
          label={choice.word}
          pictures={[choice.picture]}
          onClick={() => onPick(choice)}
        />
      ))}
    </div>
  </>
);
