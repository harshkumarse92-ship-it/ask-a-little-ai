import { fireEvent, render, screen } from "@testing-library/react";
import { answers } from "@/lessons/answers";
import { questionLessons } from "@/lessons/games";
import {
  getLessonHref,
  getLessonNumber,
  lessons,
  type Lesson,
} from "@/lessons/lessons";
import type { Question } from "@/lessons/question";
import { LessonGame } from "./LessonGame";

type QuestionLessonSlug = keyof typeof questionLessons;

const slugs = Object.keys(questionLessons) as QuestionLessonSlug[];
const MAX_WORDS_PER_SENTENCE = 15;

const getQuestions = (slug: QuestionLessonSlug) => {
  const { warmUp, cards, lastQuestion } = questionLessons[slug];
  return [warmUp, ...cards, lastQuestion];
};

const getLongSentences = (text: string) =>
  text
    .split(/(?<=[.!?…][”’]?)\s+/)
    .filter((sentence) => sentence.split(/\s+/).length > MAX_WORDS_PER_SENTENCE);

const clickButton = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));

const expectFocusedHeading = (name: string) =>
  expect(screen.getByRole("heading", { name })).toHaveFocus();

const renderLesson = (slug: QuestionLessonSlug) =>
  render(<LessonGame slug={slug} content={questionLessons[slug]} />);

/** Plays a whole lesson, picking one choice for each question. */
const playLesson = (
  slug: QuestionLessonSlug,
  pickLabel: (question: Question) => string,
  checkResult: (question: Question) => void,
) => {
  const { storyHeading, cards } = questionLessons[slug];
  const nextLabels = [
    `Start lesson ${getLessonNumber(slug)}`,
    ...cards.slice(1).map(() => "Next card"),
    "Last question",
    "See the big idea",
  ];
  renderLesson(slug);

  getQuestions(slug).forEach((question, index) => {
    clickButton(pickLabel(question));
    checkResult(question);
    expect(screen.getByText(question.explanation)).toBeInTheDocument();
    clickButton(nextLabels[index]);

    if (index > 0) return;
    expectFocusedHeading(storyHeading);
    clickButton("Let’s play!");
  });
  expectFocusedHeading("You did it! Here’s the big idea");
};

describe.each(slugs)("%s", (slug) => {
  it("has one best answer for each question", () => {
    getQuestions(slug).forEach(({ choices, best }) => {
      const labels = choices.map(({ label }) => label);

      expect(labels.filter((label) => label === best)).toHaveLength(1);
      expect(new Set(labels).size).toBe(labels.length);
    });
  });

  it("doesn’t put the best answer in the same place every time", () => {
    const places = getQuestions(slug).map(({ choices, best }) =>
      choices.findIndex(({ label }) => label === best),
    );

    expect(new Set(places).size).toBeGreaterThan(1);
  });

  it("uses short sentences", () => {
    const texts = getQuestions(slug).flatMap(
      ({ question, prompt, scene, matchHeading, otherHeading, explanation }) => [
        question,
        prompt,
        scene?.text ?? "",
        matchHeading,
        otherHeading,
        explanation,
      ],
    );

    expect(texts.flatMap(getLongSentences)).toEqual([]);
  });

  it("starts without moving focus", () => {
    renderLesson(slug);

    expect(document.body).toHaveFocus();
  });

  it("can be played by picking every best answer", () => {
    playLesson(
      slug,
      ({ best }) => best,
      ({ matchHeading }) => expectFocusedHeading(matchHeading),
    );

    expect(screen.getByText("What we simplified")).toBeInTheDocument();
    expect(screen.getByText(answers[slug].simplified[0])).toBeInTheDocument();
    expect(screen.getByText(/Little AI is a cartoon/)).toBeInTheDocument();
  });

  it.each([0, 1])("stays friendly when wrong pick %i is chosen", (wrongIndex) => {
    playLesson(
      slug,
      ({ choices, best }) =>
        choices.filter(({ label }) => label !== best)[wrongIndex].label,
      ({ otherHeading }) => {
        expectFocusedHeading(otherHeading);
        expect(otherHeading).toMatch(/^(Fun pick|Good try)!/);
        expect(screen.getByText("Your pick")).toBeInTheDocument();
      },
    );
  });

  it("ends with a clear next step, and can be played again", () => {
    const next: Lesson | undefined = lessons[getLessonNumber(slug)];
    playLesson(slug, ({ best }) => best, () => {});

    expect(
      screen.getByRole("link", {
        name: next ? `Go to lesson ${getLessonNumber(next.slug)}` : "See all lessons",
      }),
    ).toHaveAttribute("href", next ? getLessonHref(next.slug) : "/");

    clickButton("Play again");
    expectFocusedHeading(questionLessons[slug].warmUp.question);
  });
});
