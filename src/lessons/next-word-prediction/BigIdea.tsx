import { LittleAi } from "@/components/LittleAi";
import { SpeechBubble } from "@/components/SpeechBubble";

const builtWords = ["I", "drink", "my", "morning", "tea"];

export const BigIdea = () => (
  <>
    <div className="flex items-center gap-4">
      <LittleAi mood="happy" className="w-20 sm:w-32" />
      <SpeechBubble className="flex-1">
        <p className="flex flex-wrap gap-2">
          {builtWords.map((word, index) => (
            <span
              key={word}
              className="rounded-xl bg-robot px-3 py-1 font-display text-xl font-medium text-on-robot motion-safe:animate-pop sm:text-3xl"
              style={{ animationDelay: `${index * 500}ms` }}
            >
              {word}{" "}
            </span>
          ))}
        </p>
      </SpeechBubble>
    </div>
    <p className="max-w-xl text-xl leading-8">
      A chatbot guesses the next little bit of text. Then the next. Then the
      next. <strong>Again and again!</strong>
    </p>
    <div className="max-w-xl border-t-2 border-line pt-4">
      <h3 className="font-display text-xl font-semibold">What we simplified</h3>
      <ul className="mt-2 flex list-disc flex-col gap-1 pl-5 text-lg">
        <li>
          Real AI guesses “tokens”. A token can be a whole word or a piece of
          one.
        </li>
        <li>
          It has thousands of tokens to choose from, not three. It doesn’t
          always use its top guess.
        </li>
        <li>Chatbots also get extra training to be helpful.</li>
      </ul>
    </div>
  </>
);
