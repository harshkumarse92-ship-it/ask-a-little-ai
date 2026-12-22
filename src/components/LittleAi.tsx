export type Mood = "thinking" | "happy" | "surprised";

const mouths: Record<Mood, React.ReactNode> = {
  thinking: <path d="M50 77h20" />,
  happy: <path d="M46 73q14 14 28 0" />,
  surprised: <circle cx="60" cy="77" r="5" />,
};

type LittleAiProps = { mood: Mood; className?: string };

/** The project's robot. Decorative, so screen readers skip it. */
export const LittleAi = ({ mood, className = "w-28" }: LittleAiProps) => (
  <svg
    viewBox="0 0 120 140"
    aria-hidden="true"
    className={`shrink-0 motion-safe:animate-bob ${className}`}
    fill="none"
    stroke="var(--color-ink)"
    strokeWidth="4"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M60 30V16" />
    <circle cx="60" cy="11" r="7" fill="var(--color-coral)" />
    <path d="M38 112 20 122M82 112l18-12" />
    <rect x="38" y="96" width="44" height="34" rx="12" fill="var(--color-sun)" />
    <rect x="8" y="50" width="12" height="24" rx="5" fill="var(--color-coral)" />
    <rect x="100" y="50" width="12" height="24" rx="5" fill="var(--color-coral)" />
    <rect x="18" y="30" width="84" height="66" rx="22" fill="var(--color-mint)" />
    <rect x="29" y="41" width="62" height="45" rx="15" fill="white" />
    <g
      fill="var(--color-ink)"
      stroke="none"
      className="origin-center [transform-box:fill-box] motion-safe:animate-blink"
    >
      <circle cx="47" cy={mood === "thinking" ? 57 : 60} r="5.5" />
      <circle cx="73" cy={mood === "thinking" ? 57 : 60} r="5.5" />
    </g>
    {mouths[mood]}
    <path d="M52 113h16" />
  </svg>
);
