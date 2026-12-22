import { fireEvent, render, screen } from "@testing-library/react";
import { rounds } from "./rounds";
import { TeachGame } from "./TeachGame";

const clickButton = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));

const startGame = () => {
  render(<TeachGame />);
  clickButton("Let’s play!");
};

describe("rounds", () => {
  it.each(rounds)("$id has one best choice", ({ choices, best }) => {
    expect(choices.filter(({ label }) => label === best)).toHaveLength(1);
  });
});

describe("TeachGame", () => {
  it("starts with the story and doesn’t move focus", () => {
    render(<TeachGame />);

    expect(screen.getByText("only seen dogs")).toBeInTheDocument();
    expect(document.body).toHaveFocus();
  });

  it("says that zib is a made-up word", () => {
    startGame();

    expect(screen.getByText(/made-up word/)).toBeInTheDocument();
  });

  it("stays friendly when the pick isn’t the best one", () => {
    startGame();

    clickButton("the plain one");

    expect(
      screen.getByRole("heading", { name: "Fun pick! The zib is the spotty one." }),
    ).toHaveFocus();
    expect(screen.getByText("Your pick")).toBeInTheDocument();
    expect(screen.getByText("This is a zib")).toBeInTheDocument();
  });

  it("plays through to the big idea and restarts", () => {
    startGame();

    clickButton("the spotty one");
    expect(
      screen.getByRole("heading", { name: "Yes, you found the zib!" }),
    ).toHaveFocus();
    clickButton("Next card");
    clickButton("zibs in many colours");
    clickButton("Next card");
    clickButton("red and green apples");
    clickButton("See the big idea");

    expect(
      screen.getByRole("heading", { name: "You did it! Here’s the big idea" }),
    ).toHaveFocus();
    expect(screen.getByText("What we simplified")).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: "See all lessons" }),
    ).toHaveAttribute("href", "/");

    clickButton("Play again");
    expect(
      screen.getByRole("heading", { name: "How does AI learn?" }),
    ).toHaveFocus();
  });
});
