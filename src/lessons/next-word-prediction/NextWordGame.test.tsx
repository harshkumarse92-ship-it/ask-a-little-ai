import { fireEvent, render, screen } from "@testing-library/react";
import { NextWordGame } from "./NextWordGame";
import { cards, lastQuestion } from "./cards";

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

describe("lastQuestion", () => {
  it("has one best choice", () => {
    const { choices, best } = lastQuestion;

    expect(choices.filter(({ label }) => label === best)).toHaveLength(1);
  });
});

describe("NextWordGame", () => {
  it("starts with the story", () => {
    render(<NextWordGame />);

    expect(screen.getByText("heard you talk a lot")).toBeInTheDocument();
  });

  it("hides the chances until the player picks a word", () => {
    startGame();
    expect(screen.queryByText("90 out of 100")).not.toBeInTheDocument();

    clickButton("umbrella");

    expect(screen.getByText("90 out of 100")).toBeInTheDocument();
    expect(screen.getByText(/made these numbers up/i)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: "You and Little AI both picked umbrella!",
      }),
    ).toHaveFocus();
  });

  it("stays friendly when the pick differs from the top guess", () => {
    startGame();

    clickButton("pizza");

    expect(
      screen.getByRole("heading", {
        name: "Fun pick! Little AI’s guess was umbrella.",
      }),
    ).toHaveFocus();
  });

  it("praises the player for saying they don’t know", () => {
    startGame();
    clickButton("umbrella");
    clickButton("Next card");
    clickButton("sunglasses");
    clickButton("Next card");

    clickButton("“I don’t know”");

    expect(
      screen.getByRole("heading", { name: /honest answer/i }),
    ).toHaveFocus();
  });

  it("says the made-up capital is made up when the player picks it", () => {
    startGame();
    clickButton("umbrella");
    clickButton("Next card");
    clickButton("sunglasses");
    clickButton("Next card");

    clickButton("Zubrov");

    expect(
      screen.getByRole("heading", {
        name: "Zubrov sounds right, but it’s made up!",
      }),
    ).toHaveFocus();
  });

  it("stays friendly when the last pick is the common wrong idea", () => {
    startGame();
    clickButton("umbrella");
    clickButton("Next card");
    clickButton("sunglasses");
    clickButton("Next card");
    clickButton("Zubrov");
    clickButton("Last question");

    clickButton("a list of ready-made poems");

    expect(
      screen.getByRole("heading", {
        name: "Good try! Little AI guessed it, bit by bit.",
      }),
    ).toHaveFocus();
  });

  it("plays through to the big idea and restarts", () => {
    startGame();

    clickButton("umbrella");
    clickButton("Next card");
    expect(screen.getByText("It’s sunny.")).toBeInTheDocument();
    clickButton("sunglasses");
    clickButton("Next card");
    clickButton("Zubrov");
    clickButton("Last question");
    expect(
      screen.getByRole("heading", { name: "Where did the poem come from?" }),
    ).toHaveFocus();
    expect(screen.queryByText("What we simplified")).not.toBeInTheDocument();
    clickButton("little guesses, one after another");
    expect(
      screen.getByRole("heading", {
        name: "Yes! Little AI guessed it, bit by bit.",
      }),
    ).toHaveFocus();
    clickButton("See the big idea");

    expect(
      screen.getByRole("heading", { name: "You did it! Here’s the big idea" }),
    ).toHaveFocus();
    expect(screen.getByText(/looks up a ready-made answer/)).toBeInTheDocument();
    expect(screen.getByText("What we simplified")).toBeInTheDocument();
    expect(screen.getByText(/Little AI is a cartoon/)).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: "Go to lesson 2" }),
    ).toHaveAttribute("href", "/lessons/learning-from-examples");

    clickButton("Play again");
    expect(
      screen.getByRole("heading", { name: "Guess what comes next!" }),
    ).toHaveFocus();
  });
});
