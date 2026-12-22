import type { Metadata } from "next";
import { TeachGame } from "@/lessons/learning-from-examples/TeachGame";
import { getPageTitle } from "@/lessons/lessons";

export const metadata: Metadata = {
  title: getPageTitle("learning-from-examples"),
  description: "Play a two-minute game to see how AI learns from examples.",
};

const LearningFromExamplesPage = () => <TeachGame />;

export default LearningFromExamplesPage;
