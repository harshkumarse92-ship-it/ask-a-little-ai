import { LittleAi } from "@/components/LittleAi";
import { SpeechBubble } from "@/components/SpeechBubble";
import type { Card, Choice } from "./cards";
import { Sentence } from "./Sentence";

const tagClass = "rounded-full px-2 py-0.5 text-sm font-bold";

type ResultProps = { card: Card; picked: Choice; topChoice: Choice };

export const Result = ({ card, picked, topChoice }: ResultProps) => {
  const isGoodPick = picked === topChoice || Boolean(picked.resultHeading);

  return (
    <>
      <div className="flex items-center gap-4">
        <LittleAi
          mood={isGoodPick ? "happy" : "surprised"}
          className="w-18 sm:w-28"
        />
        <SpeechBubble className="flex-1 text-lg leading-7 sm:text-xl">
          <span className="sr-only">Little AI says: </span>
          {card.explanation}
        </SpeechBubble>
      </div>
      <div className="flex flex-col gap-4 rounded-2xl border-2 border-line bg-surface p-4 sm:px-8 sm:py-6">
        <Sentence card={card} filledWord={picked.word} />
        <ul className="flex flex-col gap-3">
          {card.choices.map((choice) => (
            <li key={choice.word}>
              <div className="flex flex-wrap items-center gap-x-1.5 text-base font-bold sm:text-lg">
                <span>
                  <span aria-hidden="true">{choice.emoji} </span>
                  {choice.word}
                </span>
                {choice === picked && (
                  <span className={`${tagClass} bg-action text-on-action`}>You</span>
                )}
                {choice === topChoice && (
                  <span className={`${tagClass} bg-robot text-on-robot`}>
                    Little AI
                  </span>
                )}
                <span className="ml-auto">{choice.chance} out of 100</span>
              </div>
              <div
                aria-hidden="true"
                className="mt-1 h-4 overflow-hidden rounded-full bg-line"
              >
                <div
                  className={`h-full origin-left rounded-full motion-safe:animate-grow ${choice === topChoice ? "bg-robot" : "bg-muted/50"}`}
                  style={{ width: `${choice.chance}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
        <p className="text-base text-muted">We made these numbers up to show the idea.</p>
      </div>
    </>
  );
};
