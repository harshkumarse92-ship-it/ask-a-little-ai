import { LittleAi } from "@/components/LittleAi";
import { Picture } from "@/components/Picture";
import { SpeechBubble } from "@/components/SpeechBubble";
import type { Choice, Round } from "./rounds";

const tagClass = "rounded-full px-2.5 py-0.5 text-small font-bold";

type ResultProps = { round: Round; picked: Choice };

export const Result = ({ round, picked }: ResultProps) => (
  <>
    <div className="flex items-center gap-4">
      <LittleAi mood="happy" className="w-18 sm:w-28" />
      <SpeechBubble className="flex-1 text-body">
        <span className="sr-only">Little AI says: </span>
        {round.explanation}
      </SpeechBubble>
    </div>
    <ul className="flex flex-col gap-5 rounded-2xl border-2 border-frame p-4 sm:px-8 sm:py-6">
      {round.choices.map((choice) => (
        <li key={choice.label} className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2 text-body font-bold">
            <span>{choice.label}</span>
            {choice === picked && (
              <span className={`${tagClass} bg-action text-on-action`}>Your pick</span>
            )}
            {choice.label === round.best && (
              <span className={`${tagClass} border-2 border-ink`}>{round.bestTag}</span>
            )}
          </div>
          <div className="flex gap-1">
            {choice.pictures.map((name, index) => (
              <Picture key={index} name={name} className="size-10 sm:size-12" />
            ))}
          </div>
        </li>
      ))}
    </ul>
  </>
);
