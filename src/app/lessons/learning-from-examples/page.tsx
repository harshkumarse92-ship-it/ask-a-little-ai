import type { Metadata } from "next";
import { TeachGame } from "@/lessons/learning-from-examples/TeachGame";

export const metadata: Metadata = {
  title: "Teach Little AI | Ask a Little AI",
  description: "Play a two-minute game to see how AI learns from examples.",
};

const LearningFromExamplesPage = () => <TeachGame />;

export default LearningFromExamplesPage;
