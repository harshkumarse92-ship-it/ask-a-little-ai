import type { Card } from "./cards";

type SentenceProps = { card: Card; filledWord?: string };

export const Sentence = ({ card, filledWord }: SentenceProps) => (
  <p
    className={`font-display leading-snug font-medium ${filledWord ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"}`}
  >
    {card.context && (
      <mark className="rounded-md bg-robot/30 px-1.5 text-ink">{card.context}</mark>
    )}{" "}
    {card.sentence}{" "}
    {filledWord ? (
      <strong className="inline-block font-semibold text-action underline decoration-3 underline-offset-4 motion-safe:animate-pop">
        {filledWord}
      </strong>
    ) : (
      <span className="inline-block w-20 border-b-3 border-muted text-center text-muted">
        <span aria-hidden="true">?</span>
        <span className="sr-only">blank</span>
      </span>
    )}
  </p>
);
