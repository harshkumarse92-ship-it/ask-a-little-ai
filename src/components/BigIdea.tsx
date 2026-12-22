import { answers } from "@/lessons/answers";
import type { LessonSlug } from "@/lessons/lessons";
import { LittleAi } from "./LittleAi";
import { cartoonPoint, Simplified } from "./Simplified";
import { SpeechBubble } from "./SpeechBubble";

type BigIdeaProps = {
  slug: LessonSlug;
  /** The idea in one line, said by Little AI. */
  says: React.ReactNode;
  /** Names the common wrong idea, corrects it, then says what to do. */
  children: React.ReactNode;
};

/** The last screen of a lesson. "What we simplified" comes from its answer. */
export const BigIdea = ({ slug, says, children }: BigIdeaProps) => (
  <>
    <div className="flex items-center gap-4">
      <LittleAi mood="happy" className="w-20 sm:w-32" />
      <SpeechBubble className="flex-1 text-lead">
        <span className="sr-only">Little AI says: </span>
        {says}
      </SpeechBubble>
    </div>
    <div className="flex max-w-reading flex-col gap-4 text-body">
      {children}
    </div>
    <Simplified points={[...answers[slug].simplified, cartoonPoint]} />
  </>
);
