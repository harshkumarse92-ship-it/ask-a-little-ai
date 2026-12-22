import { LittleAi } from "@/components/LittleAi";
import { Picture } from "@/components/Picture";
import { Simplified } from "@/components/Simplified";
import { SpeechBubble } from "@/components/SpeechBubble";

const simplifiedPoints = [
  "Real AI often needs thousands or millions of examples, not three.",
  "Some AI learns in other ways too, like trial and error.",
  "Good examples help a lot, but AI can still make mistakes.",
  "People wrote Little AI’s lines. No real AI runs in this game.",
];

export const BigIdea = () => (
  <>
    <div className="flex items-center gap-4">
      <LittleAi mood="happy" className="w-20 sm:w-32" />
      <SpeechBubble className="flex-1 text-lead">
        <span className="sr-only">Little AI says: </span>
        Red or green, they’re both apples!{" "}
        <span className="inline-flex gap-1 align-middle">
          <Picture name="redApple" />
          <Picture name="greenApple" />
        </span>
      </SpeechBubble>
    </div>
    <p className="max-w-reading text-body">
      <strong>AI learns from examples.</strong> If its examples leave something
      out, it can get that thing wrong.
    </p>
    <p className="max-w-reading text-body">
      A chatbot’s examples are lots and lots of text. That’s how it learns to
      guess the next word.
    </p>
    <Simplified points={simplifiedPoints} />
  </>
);
