import Link from "next/link";
import { chunkyButton } from "@/components/chunkyButton";
import { LittleAi } from "@/components/LittleAi";
import { SpeechBubble } from "@/components/SpeechBubble";

const Home = () => (
  <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-8 px-5 py-10">
    <div className="flex items-center gap-5">
      <LittleAi mood="happy" className="w-28 sm:w-44" />
      <SpeechBubble className="font-display text-xl font-medium sm:text-3xl">
        Hi! Can you guess my next…{" "}
        <span className="inline-block rounded-xl border-3 border-ink bg-sun px-3 motion-safe:animate-pop [animation-delay:900ms]">
          word?
        </span>
      </SpeechBubble>
    </div>
    <div className="flex flex-col gap-3">
      <h1 className="font-display text-5xl font-bold sm:text-6xl">
        Ask a Little AI
      </h1>
      <p className="text-2xl font-bold">Small games that explain big AI ideas.</p>
      <p className="text-xl">No code. No hard words. No sign-up.</p>
    </div>
    <Link
      href="/lessons/next-word-prediction"
      className={`${chunkyButton} bg-coral sm:self-start`}
    >
      Play game 1: You are the AI
    </Link>
  </main>
);

export default Home;
