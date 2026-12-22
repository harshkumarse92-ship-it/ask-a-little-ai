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

  it("links to game 1", () => {
    render(<Home />);

    expect(screen.getByRole("link", { name: /game 1/i })).toHaveAttribute(
      "href",
      "/lessons/next-word-prediction",
    );
  });
});
