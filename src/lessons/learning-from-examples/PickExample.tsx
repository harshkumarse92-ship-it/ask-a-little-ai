import { ChoiceButton } from "@/components/ChoiceButton";
import { LittleAi } from "@/components/LittleAi";
import { Picture } from "@/components/Picture";
import { SpeechBubble } from "@/components/SpeechBubble";
import type { Choice, Round } from "./rounds";

type PickExampleProps = { round: Round; onPick: (choice: Choice) => void };

export const PickExample = ({ round, onPick }: PickExampleProps) => (
  <>
    <div className="flex items-center gap-4 sm:gap-6">
      <LittleAi mood="thinking" className="w-18 sm:w-28" />
      <SpeechBubble className="flex-1 text-body">
        <span className="sr-only">Little AI says: </span>
        {round.prompt}
      </SpeechBubble>
    </div>
    {round.examples.length > 0 && (
      <div className="grid grid-cols-[3fr_2fr] gap-4 rounded-2xl border-2 border-frame px-4 py-3 sm:px-8 sm:py-5">
        {round.examples.map(({ label, pictures }) => (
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
      {round.choices.map((choice) => (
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
