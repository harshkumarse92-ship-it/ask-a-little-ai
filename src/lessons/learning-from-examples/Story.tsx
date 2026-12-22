import { Picture } from "@/components/Picture";
import { SpeechBubble } from "@/components/SpeechBubble";

/** A child who has only seen dogs calls a cat a dog. */
export const Story = () => (
  <>
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4 self-start">
        <Picture name="you" className="size-18 sm:size-24" />
        <SpeechBubble className="text-lead motion-safe:animate-pop">
          <span className="sr-only">You point at a dog and say: </span>Look, a
          dog! <Picture name="dog" className="inline size-11 align-middle" />
        </SpeechBubble>
      </div>
      <div className="flex items-center gap-4 self-end">
        <Picture name="child" className="size-18 sm:size-24" />
        <SpeechBubble className="text-lead motion-safe:animate-pop [animation-delay:900ms]">
          <span className="sr-only">Later, a small child sees a cat and says: </span>
          Dog! <Picture name="cat" className="inline size-11 align-middle" />
        </SpeechBubble>
      </div>
    </div>
    <div className="flex max-w-reading flex-col gap-7 text-body">
      <p>
        Oops, that’s a cat! But the child has <strong>only seen dogs</strong>.
        They need more examples.
      </p>
      <p>
        AI is a bit like that. It <strong>learns from examples</strong> too.
      </p>
    </div>
  </>
);
