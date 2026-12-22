import Link from "next/link";
import { chunkyButton } from "@/components/chunkyButton";
import { LittleAi } from "@/components/LittleAi";
import { SpeechBubble } from "@/components/SpeechBubble";

const Home = () => (
  <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center gap-10 px-5 py-10 sm:px-10">
    <div className="flex items-center gap-4 sm:gap-6">
      <LittleAi mood="happy" className="w-28 sm:w-44" />
      <SpeechBubble className="text-lead sm:px-8 sm:py-6">
        Guess my next… word!
      </SpeechBubble>
    </div>
    <div className="flex flex-col gap-4">
      <h1 className="text-title font-bold tracking-tight text-balance">
        Ask a Little AI
      </h1>
      <p className="text-lead text-muted">
        Small games that explain big AI ideas.
      </p>
    </div>
    <div className="flex flex-col gap-3 sm:items-start">
      <Link href="/lessons/next-word-prediction" className={chunkyButton}>
        Play game 1: You are the AI
      </Link>
      <Link href="/lessons/learning-from-examples" className={chunkyButton}>
        Play game 2: Teach Little AI
      </Link>
      <p className="text-body text-muted">2 minutes each. No code. No sign-up.</p>
    </div>
  </main>
);

export default Home;
