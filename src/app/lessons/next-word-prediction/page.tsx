import type { Metadata } from "next";
import Link from "next/link";
import { NextWordGame } from "@/lessons/next-word-prediction/NextWordGame";

export const metadata: Metadata = {
  title: "You are the AI | Ask a Little AI",
  description: "Play a two-minute game to see how a chatbot picks its words.",
};

const NextWordPredictionPage = () => (
  <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-5 px-5 py-6 sm:py-10">
    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
      <h1 className="font-display text-xl font-semibold">You are the AI</h1>
      <Link href="/" className="font-bold underline underline-offset-4">
        Home
      </Link>
    </div>
    <NextWordGame />
  </main>
);

export default NextWordPredictionPage;
