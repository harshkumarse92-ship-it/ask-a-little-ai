import { Picture } from "@/components/Picture";
import { SpeechBubble } from "@/components/SpeechBubble";

const bubbleText = "text-lead";

/** A two-line comic: a friend finishes your sentence. */
export const Story = () => (
  <>
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4 self-start">
        <Picture name="you" className="size-18 sm:size-24" />
        <SpeechBubble className={`${bubbleText} motion-safe:animate-pop`}>
          <span className="sr-only">You say: </span>I’m so hungry! Let’s order a…
        </SpeechBubble>
      </div>
      <div className="flex items-center gap-4 self-end">
        <Picture name="friend" className="size-18 sm:size-24" />
        <SpeechBubble
          className={`${bubbleText} motion-safe:animate-pop [animation-delay:900ms]`}
        >
          <span className="sr-only">Your friend says: </span>…pizza!{" "}
          <Picture name="pizza" className="inline size-9 align-middle" />
        </SpeechBubble>
      </div>
    </div>
    <div className="flex max-w-reading flex-col gap-7 text-body">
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
