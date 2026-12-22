type SimplifiedProps = { points: string[] };

/** Every lesson ends by saying what it left out. */
export const Simplified = ({ points }: SimplifiedProps) => (
  <div className="max-w-reading border-t-2 border-frame pt-6">
    <h3 className="text-body font-bold">What we simplified</h3>
    <ul className="mt-2 flex list-disc flex-col gap-3 pl-5 text-body">
      {points.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>
  </div>
);
