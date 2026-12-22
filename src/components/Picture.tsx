const ink = "#25304a";
const white = "#ffffff";

const Eyes = ({ y }: { y: number }) => (
  <g fill={ink}>
    <circle cx="26" cy={y} r="2.6" />
    <circle cx="38" cy={y} r="2.6" />
  </g>
);

const creatureColours = { purple: "#8c7bd1", red: "#e2503d", green: "#4f9a2f" };

type CreatureProps = {
  colour: keyof typeof creatureColours;
  pattern?: "spots" | "stripes";
};

/** A made-up creature for sorting games. */
const Creature = ({ colour, pattern }: CreatureProps) => (
  <>
    <path d="M22 54v6M42 54v6" stroke={ink} strokeWidth="5" />
    <rect x="7" y="8" width="50" height="48" rx="21" fill={creatureColours[colour]} />
    {pattern === "spots" && (
      <g fill={white}>
        <circle cx="24" cy="17" r="4" />
        <circle cx="41" cy="18" r="4.5" />
        <circle cx="15" cy="40" r="4" />
        <circle cx="49" cy="40" r="4" />
        <circle cx="32" cy="49" r="4" />
      </g>
    )}
    {pattern === "stripes" && (
      <path d="M19 17h26M13 43h38M21 51h22" stroke={white} strokeWidth="4" />
    )}
    <Eyes y={29} />
    <path d="M28 35q4 4 8 0" stroke={ink} strokeWidth="2.5" />
  </>
);

const Apple = ({ fill }: { fill: string }) => (
  <>
    <path d="M32 19q0-8 5-13" stroke="#7c5a3c" strokeWidth="5" />
    <path d="M38 13q4-8 14-7-2 10-14 7z" fill="#23876f" />
    <path d="M32 20q-9-6-18 0-9 8-4 23 5 16 15 16 4 0 7-2 3 2 7 2 10 0 15-16 5-15-4-23-9-6-18 0z" fill={fill} />
    <path d="M17 29q-3 4-2 9" stroke={white} strokeWidth="4" />
  </>
);

const pictures = {
  umbrella: (
    <>
      <path d="M32 6v44a7 7 0 0 0 14 0" stroke="#7c5a3c" strokeWidth="5" />
      <path d="M5 34a27 24 0 0 1 54 0q-7-6-13.5 0-6.75-6-13.5 0-6.75-6-13.5 0-6.5-6-13.5 0z" fill="#8c7bd1" />
      <path d="M18.5 34q0-16 13.5-24 13.5 8 13.5 24-6.75-6-13.5 0-6.75-6-13.5 0z" fill="#6a59b0" />
    </>
  ),
  sunglasses: (
    <>
      <path d="M6 24 12 15M58 24 52 15M26 27q6-5 12 0" stroke="#d98a2b" strokeWidth="5" />
      <path d="M4 23h24v11a12 12 0 0 1-24 0zM36 23h24v11a12 12 0 0 1-24 0z" fill={ink} stroke="#d98a2b" strokeWidth="4" />
      <path d="M10 35l6-7M42 35l6-7" stroke={white} strokeWidth="3" />
    </>
  ),
  purpleSpotty: <Creature colour="purple" pattern="spots" />,
  redSpotty: <Creature colour="red" pattern="spots" />,
  greenSpotty: <Creature colour="green" pattern="spots" />,
  redStripy: <Creature colour="red" pattern="stripes" />,
  greenStripy: <Creature colour="green" pattern="stripes" />,
  redPlain: <Creature colour="red" />,
  greenPlain: <Creature colour="green" />,
  redApple: <Apple fill="#e2503d" />,
  greenApple: <Apple fill="#4f9a2f" />,
  banana: (
    <>
      <path d="M14 9q-2 34 38 39 6 1 6 5-8 8-22 6Q6 53 8 11z" fill="#ffc94d" stroke="#c9803a" strokeWidth="3" />
      <path d="M11 11V6" stroke="#7c5a3c" strokeWidth="6" />
    </>
  ),
  dog: (
    <>
      <rect x="13" y="10" width="38" height="46" rx="18" fill="#c9803a" />
      <path d="M16 12Q3 14 5 38q9 4 11-6zM48 12q13 2 11 26-9 4-11-6z" fill="#6b3f2a" />
      <ellipse cx="32" cy="44" rx="13" ry="11" fill={white} />
      <Eyes y={28} />
      <ellipse cx="32" cy="38" rx="5" ry="3.5" fill={ink} />
      <path d="M32 41v4M27 46q5 4 10 0" stroke={ink} strokeWidth="2.5" />
    </>
  ),
  cat: (
    <>
      <path d="M10 32V7l15 11h14L54 7v25z" fill="#7f8ba3" stroke="#7f8ba3" strokeWidth="3" />
      <rect x="8" y="16" width="48" height="41" rx="20" fill="#7f8ba3" />
      <Eyes y={33} />
      <path d="M29 40h6l-3 3z" fill="#f2705c" stroke="#f2705c" strokeWidth="2" />
      <path d="M26 47q6 3 6-3 0 6 6 3M4 38l11 2M4 47l11-2M60 38l-11 2M60 47l-11-2" stroke={ink} strokeWidth="2.5" />
    </>
  ),
  child: (
    <>
      <path d="M14 62a18 13 0 0 1 36 0z" fill="#f2705c" />
      <circle cx="32" cy="32" r="20" fill="#c07f50" />
      <path d="M13 28q3-19 19-19t19 19q-10-1-17-9-7 9-21 9z" fill="#4a2f27" />
      <path d="M32 10q-1-6 5-6" stroke="#4a2f27" strokeWidth="4" />
      <Eyes y={34} />
      <path d="M27 41h10a5 5 0 0 1-10 0z" fill={white} />
    </>
  ),
  city: (
    <>
      <path d="M6 28h18v31H6zM42 22h16v37H42z" fill="#8c7bd1" />
      <path d="M21 8h22v51H21z" fill="#6a59b0" />
      <path d="M28 18h1M36 18h1M28 29h1M36 29h1M28 40h1M36 40h1M13 38h1M13 48h1M50 32h1M50 42h1" stroke="#ffc94d" strokeWidth="4" />
      <path d="M4 59h56" stroke={ink} strokeWidth="4" />
    </>
  ),
  question: (
    <>
      <path d="M18 8h28a13 13 0 0 1 13 13v17a13 13 0 0 1-13 13H32L19 60v-9h-1A13 13 0 0 1 5 38V21A13 13 0 0 1 18 8z" fill="#7f8ba3" />
      <path d="M25 24a7 7 0 1 1 10 6q-3 1.5-3 5" stroke={white} strokeWidth="5" />
      <circle cx="32" cy="43" r="3" fill={white} />
    </>
  ),
  you: (
    <>
      <path d="M49 49V29" stroke="#8c7bd1" strokeWidth="9" />
      <circle cx="50" cy="20" r="6" fill="#c07f50" />
      <path d="M10 62a22 18 0 0 1 44 0z" fill="#8c7bd1" />
      <path d="M17 26a15 15 0 0 1 30 0v13H17z" fill="#4a2f27" />
      <rect x="19" y="17" width="26" height="29" rx="13" fill="#c07f50" />
      <path d="M18 25a14 14 0 0 1 28 0q-11 0-16-6-4 6-12 6z" fill="#4a2f27" />
      <Eyes y={31} />
      <path d="M27 37q5 5 10 0" stroke={ink} strokeWidth="2.5" />
    </>
  ),
  friend: (
    <>
      <path d="M10 62a22 18 0 0 1 44 0z" fill="#3fb899" />
      <g fill={ink}>
        <circle cx="19" cy="24" r="7" />
        <circle cx="22" cy="15" r="7" />
        <circle cx="32" cy="11" r="8" />
        <circle cx="42" cy="15" r="7" />
        <circle cx="45" cy="24" r="7" />
      </g>
      <rect x="19" y="17" width="26" height="29" rx="13" fill="#9a6244" />
      <Eyes y={30} />
      <path d="M26 36h12a6 6 0 0 1-12 0z" fill={white} />
    </>
  ),
  pizza: (
    <>
      <path d="M10 19 32 59l22-40q-22-7-44 0z" fill="#ffc94d" stroke="#ffc94d" strokeWidth="5" />
      <path d="M9 16q23-10 46 0" stroke="#c9803a" strokeWidth="9" />
      <g fill="#e2503d">
        <circle cx="24" cy="28" r="5" />
        <circle cx="40" cy="30" r="5" />
        <circle cx="31" cy="43" r="4.5" />
      </g>
    </>
  ),
} satisfies Record<string, React.ReactNode>;

export type PictureName = keyof typeof pictures;

type PictureProps = { name: PictureName; className?: string };

/** A small drawing in Little AI's style. Decorative, so screen readers skip it. */
export const Picture = ({ name, className = "size-10" }: PictureProps) => (
  <svg
    viewBox="0 0 64 64"
    aria-hidden="true"
    className={`shrink-0 ${className}`}
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {pictures[name]}
  </svg>
);
