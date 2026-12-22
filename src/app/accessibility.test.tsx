import { act, fireEvent, render, screen } from "@testing-library/react";
import axe from "axe-core";
import { lessons } from "@/lessons/lessons";
import { markPlayed } from "@/lessons/playedLessons";
import AnswersPage from "./answers/page";
import LessonPage from "./lessons/[slug]/page";
import Home from "./page";

const LAST_BUTTON = "Play again";
// Every step of a lesson is scanned, so allow more than the usual 5 seconds.
const LESSON_TIMEOUT_MS = 30_000;

/** Lists the problems on the current screen. */
const findProblems = async () => {
  // Links finish loading in the background during a scan, so React needs `act`.
  const { violations } = await act(() =>
    axe.run(document.body, {
      resultTypes: ["violations"],
      // The test browser draws nothing, so it can't measure colours.
      rules: { "color-contrast": { enabled: false } },
    }),
  );

  return violations.flatMap(({ help, nodes }) =>
    nodes.map(({ html }) => `${help}: ${html}`),
  );
};

describe("accessibility", () => {
  beforeEach(() => localStorage.clear());

  it("finds no problems on the homepage for a new visitor", async () => {
    render(<Home />);
    expect(await findProblems()).toEqual([]);

    fireEvent.click(screen.getByRole("button", { name: "you" }));
    expect(await findProblems()).toEqual([]);
  });

  it("finds no problems on the homepage for a returning player", async () => {
    markPlayed(lessons[0].slug);
    render(<Home />);

    expect(await findProblems()).toEqual([]);
  });

  it("finds no problems on the answers page", async () => {
    render(<AnswersPage />);

    expect(await findProblems()).toEqual([]);
  });

  it.each(lessons)(
    "finds no problems at any step of $title",
    async ({ slug }) => {
      render(
        await LessonPage({
          params: Promise.resolve({ slug }),
          searchParams: Promise.resolve({}),
        }),
      );
      expect(await findProblems()).toEqual([]);

      while (!screen.queryByRole("button", { name: LAST_BUTTON })) {
        fireEvent.click(screen.getAllByRole("button")[0]);
        expect(await findProblems()).toEqual([]);
      }
    },
    LESSON_TIMEOUT_MS,
  );
});
