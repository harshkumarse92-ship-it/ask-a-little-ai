import { SpeechBubble } from "@/components/SpeechBubble";

/** A two-line comic: a friend finishes your sentence. */
export const Story = () => (
  <div className="flex flex-col gap-5">
    <div className="flex flex-col gap-4 rounded-3xl border-3 border-ink bg-sun p-5">
      <div className="flex items-center gap-5">
        <span aria-hidden="true" className="text-6xl">
          🙋
        </span>
        <SpeechBubble className="text-xl font-bold motion-safe:animate-pop">
          <span className="sr-only">You say: </span>I’m so hungry! Let’s order a…
        </SpeechBubble>
      </div>
      <div className="flex items-center gap-5 self-end">
        <span aria-hidden="true" className="text-6xl">
          🧑‍🦱
        </span>
        <SpeechBubble className="text-xl font-bold motion-safe:animate-pop [animation-delay:900ms]">
          <span className="sr-only">Your friend says: </span>…pizza!{" "}
          <span aria-hidden="true">🍕</span>
        </SpeechBubble>
      </div>
    </div>
    <p className="text-xl leading-8">
      How did your friend know? They can’t read your mind. They’ve just{" "}
      <strong>heard you talk a lot</strong>.
    </p>
    <p className="text-xl leading-8">
      A chatbot is a bit like that friend. It has{" "}
      <strong>read a LOT of words</strong>, so it can guess what comes next.
    </p>
  </div>
);
