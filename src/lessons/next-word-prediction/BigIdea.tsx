const builtWords = ["I", "drink", "my", "morning", "tea"];

export const BigIdea = () => (
  <div className="flex flex-col gap-6">
    <p className="text-xl leading-8">
      A chatbot guesses the next little bit of text. Then the next. Then the
      next. <strong>Again and again!</strong>
    </p>
    <p className="flex flex-wrap gap-2 rounded-3xl border-3 border-ink bg-white p-5">
      {builtWords.map((word, index) => (
        <span
          key={word}
          className="rounded-xl border-3 border-ink bg-sun px-3 py-1 font-display text-xl font-semibold motion-safe:animate-pop"
          style={{ animationDelay: `${index * 500}ms` }}
        >
          {word}{" "}
        </span>
      ))}
    </p>
    <div className="rounded-3xl border-3 border-dashed border-ink p-5">
      <h3 className="font-display text-xl font-semibold">What we simplified</h3>
      <ul className="mt-2 flex list-disc flex-col gap-2 pl-5 text-lg">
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
  </div>
);
