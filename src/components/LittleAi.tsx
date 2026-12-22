export type Mood = "thinking" | "happy" | "surprised";

const mouths: Record<Mood, React.ReactNode> = {
  thinking: <path d="M53 76h14" />,
  happy: <path d="M49 72q11 11 22 0" />,
  surprised: <circle cx="60" cy="76" r="4" />,
};

type LittleAiProps = { mood: Mood; className?: string };

/** The project's robot. Decorative, so screen readers skip it. */
export const LittleAi = ({ mood, className = "w-28" }: LittleAiProps) => (
  <svg
    viewBox="0 0 120 140"
    aria-hidden="true"
    className={`shrink-0 motion-safe:animate-bob ${className}`}
    fill="none"
    strokeLinecap="round"
  >
    <path d="M60 32V18" stroke="var(--color-robot-edge)" strokeWidth="5" />
    <circle cx="60" cy="13" r="7" fill="var(--color-action)" />
    <path
      d="M38 112 25 121M82 112l14-11"
      stroke="var(--color-robot-edge)"
      strokeWidth="8"
    />
    <g fill="var(--color-robot-edge)">
      <rect x="7" y="51" width="14" height="24" rx="7" />
      <rect x="99" y="51" width="14" height="24" rx="7" />
      <rect x="37" y="94" width="46" height="40" rx="16" />
    </g>
    <rect x="37" y="94" width="46" height="35" rx="16" fill="var(--color-robot)" />
    <rect x="14" y="30" width="92" height="70" rx="28" fill="var(--color-robot-edge)" />
    <rect x="14" y="30" width="92" height="65" rx="28" fill="var(--color-robot)" />
    <rect x="25" y="41" width="70" height="46" rx="20" fill="white" />
    <g
      fill="var(--color-on-robot)"
      className="origin-center [transform-box:fill-box] motion-safe:animate-blink"
    >
      <circle cx="46" cy={mood === "thinking" ? 57 : 61} r="5.5" />
      <circle cx="74" cy={mood === "thinking" ? 57 : 61} r="5.5" />
    </g>
    <g stroke="var(--color-on-robot)" strokeWidth="4">
      {mouths[mood]}
    </g>
  </svg>
);
