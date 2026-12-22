import { render, screen } from "@testing-library/react";
import { lessons } from "@/lessons/lessons";
import { markPlayed } from "@/lessons/playedLessons";
import Home from "./page";

describe("Home", () => {
  beforeEach(() => localStorage.clear());

  it("shows the project name and promise", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Ask a Little AI" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Small games that explain big AI ideas."),
    ).toBeInTheDocument();
  });

  it.each(lessons)("links to $title", ({ slug, title }) => {
    render(<Home />);

    expect(screen.getByRole("link", { name: title })).toHaveAttribute(
      "href",
      `/lessons/${slug}`,
    );
  });

  it("links to the answers for people who would rather read", () => {
    render(<Home />);

    expect(
      screen.getByRole("link", { name: "See AI explained in plain words" }),
    ).toHaveAttribute("href", "/answers");
  });

  it("sends a new player to lesson 1", () => {
    render(<Home />);

    expect(
      screen.getByRole("link", { name: "Start lesson 1" }),
    ).toHaveAttribute("href", "/lessons/next-word-prediction");
    expect(screen.queryByText(/Played/)).not.toBeInTheDocument();
  });

  it("sends a returning player to the first lesson they haven’t played", () => {
    markPlayed("next-word-prediction");
    render(<Home />);

    expect(
      screen.getByRole("link", { name: "Go to lesson 2" }),
    ).toHaveAttribute("href", "/lessons/learning-from-examples");
    expect(screen.getAllByText("· Played")).toHaveLength(1);
  });

  it("says so when every lesson is played", () => {
    lessons.forEach(({ slug }) => markPlayed(slug));
    render(<Home />);

    expect(screen.getByText(/played every lesson/)).toBeInTheDocument();
    expect(screen.getAllByRole("link")).toHaveLength(lessons.length + 1);
  });

  it("still works when the browser blocks storage", () => {
    const warn = jest.spyOn(console, "warn").mockImplementation(() => {});
    const getItem = jest
      .spyOn(Storage.prototype, "getItem")
      .mockImplementation(() => {
        throw new Error("blocked");
      });
    render(<Home />);

    expect(
      screen.getByRole("link", { name: "Start lesson 1" }),
    ).toBeInTheDocument();
    expect(warn).toHaveBeenCalled();
    getItem.mockRestore();
    warn.mockRestore();
  });
});
