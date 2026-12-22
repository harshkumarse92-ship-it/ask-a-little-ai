type SpeechBubbleProps = { children: React.ReactNode; className?: string };

/** A speech bubble with its tail on the left, next to the speaker. */
export const SpeechBubble = ({
  children,
  className = "",
}: SpeechBubbleProps) => (
  <div
    className={`relative rounded-2xl border-2 border-frame bg-surface px-5 py-4 ${className}`}
  >
    <span
      aria-hidden="true"
      className="absolute top-1/2 -left-2.25 size-4 -translate-y-1/2 rotate-45 border-b-2 border-l-2 border-frame bg-surface"
    />
    {children}
  </div>
);
