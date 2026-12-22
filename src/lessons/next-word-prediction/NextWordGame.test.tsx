import { fireEvent, render, screen } from "@testing-library/react";
import { NextWordGame } from "./NextWordGame";
import { cards } from "./cards";

const clickButton = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));

const startGame = () => {
  render(<NextWordGame />);
  clickButton("Let’s play!");
};

describe("cards", () => {
  it.each(cards)("$id has chances that add up to 100", ({ choices }) => {
    const total = choices.reduce((sum, { chance }) => sum + chance, 0);

    expect(total).toBe(100);
  });
});

describe("NextWordGame", () => {
  it("starts with the story", () => {
    render(<NextWordGame />);

    expect(screen.getByText("heard you talk a lot")).toBeInTheDocument();
  });

  it("hides the chances until the player picks a word", () => {
    startGame();
    expect(screen.queryByText("70 out of 100")).not.toBeInTheDocument();

    clickButton("coffee");

    expect(screen.getByText("70 out of 100")).toBeInTheDocument();
    expect(screen.getByText(/made these numbers up/i)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: "You and Little AI both picked coffee!",
      }),
    ).toHaveFocus();
  });

  it("tells the player when their pick differs from the top guess", () => {
    startGame();

    clickButton("bicycle");

    expect(
      screen.getByRole("heading", {
        name: "You picked bicycle. Little AI picked coffee.",
      }),
    ).toHaveFocus();
  });

  it("praises the player for saying they don’t know", () => {
    startGame();
    clickButton("coffee");
    clickButton("Next card");
    clickButton("tea");
    clickButton("Next card");

    clickButton("“I don’t know”");

    expect(
      screen.getByRole("heading", { name: /honest answer/i }),
    ).toHaveFocus();
  });

  it("plays through to the big idea and restarts", () => {
    startGame();

    clickButton("coffee");
    clickButton("Next card");
    expect(screen.getByText("I’m in London.")).toBeInTheDocument();
    clickButton("tea");
    clickButton("Next card");
    clickButton("Zubrov");
    clickButton("See the big idea");

    expect(
      screen.getByRole("heading", { name: "You did it! Here’s the big idea" }),
    ).toHaveFocus();
    expect(screen.getByText("What we simplified")).toBeInTheDocument();

    clickButton("Play again");
    expect(
      screen.getByRole("heading", { name: "Guess what comes next!" }),
    ).toHaveFocus();
  });
});
