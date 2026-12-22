import type { Card } from "./cards";

type SentenceProps = {
  card: Pick<Card, "context" | "sentence">;
  filledWord?: string;
};

export const Sentence = ({ card, filledWord }: SentenceProps) => (
  <p className="text-lead">
    {card.context && (
      <mark className="rounded-md bg-robot/30 px-1.5 text-ink">{card.context}</mark>
    )}{" "}
    {card.sentence}{" "}
    {filledWord ? (
      <strong className="inline-block font-bold text-action underline decoration-3 underline-offset-4 motion-safe:animate-pop">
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
