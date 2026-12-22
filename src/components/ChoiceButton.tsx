import { Picture, type PictureName } from "./Picture";

type ChoiceButtonProps = {
  label: string;
  /** Leave empty when a picture wouldn’t help. */
  pictures?: PictureName[];
  onClick: () => void;
};

/** One answer: its words, and pictures if they help. */
export const ChoiceButton = ({ label, pictures = [], onClick }: ChoiceButtonProps) => (
  <button
    type="button"
    className="flex min-h-16 cursor-pointer items-center gap-4 rounded-2xl border-2 border-b-4 border-control bg-surface px-5 py-3 text-left text-body font-bold transition hover:border-action active:translate-y-0.5 active:border-b-2 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink motion-reduce:transition-none sm:flex-col sm:justify-center sm:gap-3 sm:py-7 sm:text-center"
    onClick={onClick}
  >
    {pictures.length > 0 && (
      <span className="flex gap-1">
        {pictures.map((name, index) => (
          <Picture
            key={index}
            name={name}
            className={pictures.length > 1 ? "size-10 sm:size-14" : "size-11 sm:size-20"}
          />
        ))}
      </span>
    )}
    {label}
  </button>
);
