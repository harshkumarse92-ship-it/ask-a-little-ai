import { render, screen } from "@testing-library/react";
import Home from "./page";

describe("Home", () => {
  it("shows the project name and promise", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Ask a Little AI" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Small games that explain big AI ideas."),
    ).toBeInTheDocument();
  });

  it.each([
    [/game 1/i, "/lessons/next-word-prediction"],
    [/game 2/i, "/lessons/learning-from-examples"],
  ])("links to %s", (name, href) => {
    render(<Home />);

    expect(screen.getByRole("link", { name })).toHaveAttribute("href", href);
  });
});
