import { LittleAi } from "@/components/LittleAi";
import { SpeechBubble } from "@/components/SpeechBubble";

const builtWords = ["I’ll", "take", "my", "umbrella"];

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
    <p className="max-w-reading text-body">
      A chatbot guesses the next little bit of text. Then the next. Then the
      next. <strong>Again and again!</strong>
    </p>
    <div className="max-w-reading border-t-2 border-frame pt-6">
      <h3 className="text-body font-bold">What we simplified</h3>
      <ul className="mt-2 flex list-disc flex-col gap-3 pl-5 text-body">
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
