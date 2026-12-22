import { render, screen } from "@testing-library/react";
import { answers } from "@/lessons/answers";
import { lessons } from "@/lessons/lessons";
import sitemap from "../sitemap";
import AnswersPage from "./page";

describe("AnswersPage", () => {
  it.each(lessons)("answers the question behind $title", ({ slug, title }) => {
    render(<AnswersPage />);

    expect(
      screen.getByRole("heading", { level: 2, name: answers[slug].question }),
    ).toBeInTheDocument();
    expect(screen.getByText(answers[slug].shortAnswer)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: new RegExp(title) }),
    ).toHaveAttribute("href", `/lessons/${slug}`);
  });
});

describe("sitemap", () => {
  it("lists the homepage, the answers and every lesson", () => {
    const urls = sitemap().map(({ url }) => url);

    expect(urls).toHaveLength(lessons.length + 2);
    lessons.forEach(({ slug }) =>
      expect(urls).toContainEqual(
        expect.stringMatching(new RegExp(`^https://.+/lessons/${slug}$`)),
      ),
    );
  });
});
