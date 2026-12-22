const ink = "#25304a";
const white = "#ffffff";

const Eyes = ({ y }: { y: number }) => (
  <g fill={ink}>
    <circle cx="26" cy={y} r="2.6" />
    <circle cx="38" cy={y} r="2.6" />
  </g>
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
      <circle cx="50" cy="20" r="6" fill="#d99a6c" />
      <path d="M10 62a22 18 0 0 1 44 0z" fill="#8c7bd1" />
      <path d="M17 26a15 15 0 0 1 30 0v13H17z" fill="#4a2f27" />
      <rect x="19" y="17" width="26" height="29" rx="13" fill="#d99a6c" />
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
