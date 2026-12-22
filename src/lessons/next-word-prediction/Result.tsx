import { LittleAi } from "@/components/LittleAi";
import { Picture } from "@/components/Picture";
import { SpeechBubble } from "@/components/SpeechBubble";
import type { Card, Choice } from "./cards";
import { Sentence } from "./Sentence";

const tagClass = "rounded-full px-2.5 py-0.5 text-small font-bold";

type ResultProps = { card: Card; picked: Choice; topChoice: Choice };

export const Result = ({ card, picked, topChoice }: ResultProps) => (
  <>
    <div className="flex items-center gap-4">
      <LittleAi mood="happy" className="w-18 sm:w-28" />
      <SpeechBubble className="flex-1 text-body">
        <span className="sr-only">Little AI says: </span>
        {card.explanation}
      </SpeechBubble>
    </div>
    <div className="flex flex-col gap-4 rounded-2xl border-2 border-frame bg-surface p-4 sm:px-8 sm:py-6">
      <Sentence card={card} filledWord={picked.word} />
      <p className="text-body">How likely Little AI thinks each word is:</p>
      <ul className="flex flex-col gap-3">
        {card.choices.map((choice) => (
          <li key={choice.word}>
            <div className="flex flex-wrap items-center gap-x-2 text-body font-bold">
              <Picture name={choice.picture} className="size-7" />
              <span>{choice.word}</span>
              {choice === picked && (
                <span className={`${tagClass} bg-action text-on-action`}>
                  Your pick
                </span>
              )}
              {choice === topChoice && (
                <span className={`${tagClass} bg-robot text-on-robot`}>
                  Little AI’s guess
                </span>
              )}
            </div>
            <div className="flex items-center gap-3">
              <div
                aria-hidden="true"
                className="h-4 flex-1 overflow-hidden rounded-full bg-line"
              >
                <div
                  className={`h-full origin-left rounded-full border-2 border-ink motion-safe:animate-grow ${choice === topChoice ? "bg-robot" : "bg-muted/50"}`}
                  style={{ width: `${choice.chance}%` }}
                />
              </div>
              <span className="w-28 text-right text-small font-bold whitespace-nowrap">
                {choice.chance} out of 100
              </span>
            </div>
          </li>
        ))}
      </ul>
      <p className="text-small text-muted">We made these numbers up to show the idea.</p>
    </div>
  </>
);
