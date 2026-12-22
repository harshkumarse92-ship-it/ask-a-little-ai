import type { Metadata } from "next";
import { NextWordGame } from "@/lessons/next-word-prediction/NextWordGame";

export const metadata: Metadata = {
  title: "You are the AI | Ask a Little AI",
  description: "Play a two-minute game to see how a chatbot picks its words.",
};

const NextWordPredictionPage = () => <NextWordGame />;

export default NextWordPredictionPage;
