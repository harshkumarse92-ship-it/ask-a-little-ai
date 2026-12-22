import { fireEvent, render, screen } from "@testing-library/react";
import { lessons } from "@/lessons/lessons";
import { markPlayed } from "@/lessons/playedLessons";
import Home from "./page";

describe("Home", () => {
  beforeEach(() => localStorage.clear());

  it("shows the project name and what you’ll learn", () => {
    render(<Home />);

    expect(screen.getByText("Ask a Little AI")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 1, name: "Learn how AI works" }),
    ).toBeInTheDocument();
  });

  it.each([
    ["you", "Yes! You guessed the next word."],
    ["soup", "Fun pick! Most people would say “you”."],
    ["tree", "Fun pick! Most people would say “you”."],
  ])("lets a new visitor try a question and pick “%s”", (word, heading) => {
    render(<Home />);
    fireEvent.click(screen.getByRole("button", { name: word }));

    expect(screen.getByRole("heading", { name: heading })).toHaveFocus();
    expect(
      screen.getByRole("link", { name: "See how in lesson 1" }),
    ).toHaveAttribute("href", "/lessons/next-word-prediction");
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
      screen.getByRole("link", { name: "Prefer to read?" }),
    ).toHaveAttribute("href", "/answers");
  });

  it("sends a new player to lesson 1", () => {
    render(<Home />);

    expect(
      screen.getByRole("link", { name: "Start lesson 1" }),
    ).toHaveAttribute("href", "/lessons/next-word-prediction");
    expect(screen.queryByText("Played")).not.toBeInTheDocument();
  });

  it("sends a returning player to the first lesson they haven’t played", () => {
    markPlayed("next-word-prediction");
    render(<Home />);

    expect(
      screen.getByRole("link", { name: "Go to lesson 2" }),
    ).toHaveAttribute("href", "/lessons/learning-from-examples");
    expect(screen.getAllByText("Played")).toHaveLength(1);
    expect(screen.getByText("Welcome back! Next up:")).toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("says so when every lesson is played", () => {
    lessons.forEach(({ slug }) => markPlayed(slug));
    render(<Home />);

    expect(screen.getByText(/played every lesson/)).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /^(Start|Go to) lesson/ }),
    ).not.toBeInTheDocument();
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
