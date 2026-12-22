import { Picture, type PictureName } from "./Picture";
import { SpeechBubble } from "./SpeechBubble";

type Line = {
  picture: PictureName;
  /** Read out by screen readers, such as "You say:". */
  speaker: string;
  words: React.ReactNode;
};

type StoryProps = {
  /** Two people talking. The first is on the left, the second on the right. */
  lines: [Line, Line];
  /** What the story means, and how AI is like it. */
  children: React.ReactNode;
};

/** A two-line comic from everyday life, then what it means. */
export const Story = ({ lines, children }: StoryProps) => (
  <>
    <div className="flex flex-col gap-4">
      {lines.map(({ picture, speaker, words }, index) => (
        <div
          key={speaker}
          className={`flex items-center gap-4 ${index === 0 ? "self-start" : "self-end"}`}
        >
          <Picture name={picture} className="size-18 sm:size-24" />
          <SpeechBubble
            className={`text-lead motion-safe:animate-pop ${index === 0 ? "" : "[animation-delay:900ms]"}`}
          >
            <span className="sr-only">{speaker} </span>
            {words}
          </SpeechBubble>
        </div>
      ))}
    </div>
    <div className="flex max-w-reading flex-col gap-4 text-body">
      {children}
    </div>
  </>
);
