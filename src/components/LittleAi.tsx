export type Mood = "thinking" | "happy";

const eyes: Record<Mood, React.SVGProps<SVGEllipseElement>> = {
  thinking: { cy: 54, rx: 6, ry: 7 },
  happy: { cy: 57, rx: 6, ry: 8 },
};

const mouths: Record<Mood, React.ReactNode> = {
  thinking: <path d="M55 74h10" />,
  happy: <path d="M50 71q10 9 20 0" />,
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
    <path
      d="M38 109q-13 3-15 15M82 109q13 3 15 15"
      stroke="var(--color-robot-edge)"
      strokeWidth="12"
    />
    <rect x="33" y="88" width="54" height="49" rx="20" fill="var(--color-robot-edge)" />
    <rect x="33" y="88" width="54" height="44" rx="20" fill="var(--color-robot)" />
    <circle cx="60" cy="116" r="6" fill="var(--color-action)" />

    <path d="M60 28V16" stroke="var(--color-robot-edge)" strokeWidth="7" />
    <circle cx="60" cy="11" r="9" fill="var(--color-action)" />
    <rect x="2" y="48" width="18" height="30" rx="9" fill="var(--color-robot-edge)" />
    <rect x="100" y="48" width="18" height="30" rx="9" fill="var(--color-robot-edge)" />
    <rect x="9" y="25" width="102" height="77" rx="32" fill="var(--color-robot-edge)" />
    <rect x="9" y="25" width="102" height="71" rx="32" fill="var(--color-robot)" />
    <rect x="21" y="37" width="78" height="48" rx="22" fill="var(--color-ink)" />
    <g
      fill="white"
      className="origin-center [transform-box:fill-box] motion-safe:animate-blink"
    >
      <ellipse cx="43" {...eyes[mood]} />
      <ellipse cx="77" {...eyes[mood]} />
    </g>
    <g stroke="white" strokeWidth="4.5">
      {mouths[mood]}
    </g>
  </svg>
);
