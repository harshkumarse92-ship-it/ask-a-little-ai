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
        <button
          key={choice.word}
          type="button"
          className="flex min-h-16 cursor-pointer items-center gap-4 rounded-2xl border-2 border-b-4 border-line bg-surface px-5 py-3 text-left font-display text-xl font-medium transition hover:border-action active:translate-y-0.5 active:border-b-2 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink motion-reduce:transition-none sm:flex-col sm:gap-3 sm:py-7 sm:text-center"
          onClick={() => onPick(choice)}
        >
          <span aria-hidden="true" className="text-3xl sm:text-6xl">
            {choice.emoji}
          </span>
          {choice.word}
        </button>
      ))}
    </div>
  </>
);
