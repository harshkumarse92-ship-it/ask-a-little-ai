import { SpeechBubble } from "@/components/SpeechBubble";

const bubbleText = "font-display text-2xl font-medium sm:text-3xl";

/** A two-line comic: a friend finishes your sentence. */
export const Story = () => (
  <>
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4 self-start">
        <span aria-hidden="true" className="text-6xl sm:text-7xl">
          🙋
        </span>
        <SpeechBubble className={`${bubbleText} motion-safe:animate-pop`}>
          <span className="sr-only">You say: </span>I’m so hungry! Let’s order a…
        </SpeechBubble>
      </div>
      <div className="flex items-center gap-4 self-end">
        <span aria-hidden="true" className="text-6xl sm:text-7xl">
          🧑‍🦱
        </span>
        <SpeechBubble
          className={`${bubbleText} motion-safe:animate-pop [animation-delay:900ms]`}
        >
          <span className="sr-only">Your friend says: </span>…pizza!{" "}
          <span aria-hidden="true">🍕</span>
        </SpeechBubble>
      </div>
    </div>
    <div className="flex max-w-xl flex-col gap-3 text-xl leading-8">
      <p>
        Your friend can’t read your mind. They’ve just{" "}
        <strong>heard you talk a lot</strong>.
      </p>
      <p>
        A chatbot is a bit like that. It has <strong>read a LOT of words</strong>
        , so it can guess what comes next.
      </p>
    </div>
  </>
);
