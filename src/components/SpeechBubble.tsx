type SpeechBubbleProps = { children: React.ReactNode; className?: string };

/** A speech bubble with its tail on the left, next to the speaker. */
export const SpeechBubble = ({
  children,
  className = "",
}: SpeechBubbleProps) => (
  <div
    className={`relative rounded-3xl border-3 border-ink bg-white px-5 py-4 ${className}`}
  >
    <span
      aria-hidden="true"
      className="absolute top-1/2 -left-[11px] size-4 -translate-y-1/2 rotate-45 border-b-3 border-l-3 border-ink bg-white"
    />
    {children}
  </div>
);
