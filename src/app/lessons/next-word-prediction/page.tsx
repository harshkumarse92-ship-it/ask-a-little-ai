import type { Metadata } from "next";
import { NextWordGame } from "@/lessons/next-word-prediction/NextWordGame";
import { getPageTitle } from "@/lessons/lessons";

export const metadata: Metadata = {
  title: getPageTitle("next-word-prediction"),
  description: "Play a two-minute game to see how a chatbot picks its words.",
};

const NextWordPredictionPage = () => <NextWordGame />;

export default NextWordPredictionPage;
