import { LittleAi } from "@/components/LittleAi";
import { cartoonPoint, Simplified } from "@/components/Simplified";
import { SpeechBubble } from "@/components/SpeechBubble";

const builtWords = ["I’ll", "take", "my", "umbrella"];

const simplifiedPoints = [
  "Some chatbots can also search the web. They still write the answer bit by bit.",
  "Real AI guesses “tokens”. A token can be a whole word or a piece of one.",
  "It has thousands of tokens to choose from, not three. It doesn’t always use its top guess.",
  "Chatbots also get extra training to be helpful.",
  cartoonPoint,
];

export const BigIdea = () => (
  <>
    <div className="flex items-center gap-4">
      <LittleAi mood="happy" className="w-20 sm:w-32" />
      <SpeechBubble className="flex-1">
        <p className="flex flex-wrap gap-2">
          {builtWords.map((word, index) => (
            <span
              key={word}
              className="rounded-xl bg-robot px-3 py-1 text-lead text-on-robot motion-safe:animate-pop"
              style={{ animationDelay: `${index * 500}ms` }}
            >
              {word}{" "}
            </span>
          ))}
        </p>
      </SpeechBubble>
    </div>
    <div className="flex max-w-reading flex-col gap-4 text-body">
      <p>
        It’s easy to think a chatbot looks up a ready-made answer.{" "}
        <strong>It doesn’t.</strong>
      </p>
      <p>
        It guesses the next little bit of text. Then the next. Then the next.{" "}
        <strong>Again and again!</strong>
      </p>
    </div>
    <Simplified points={simplifiedPoints} />
  </>
);
