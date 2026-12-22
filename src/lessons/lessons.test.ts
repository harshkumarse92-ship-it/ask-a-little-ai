import { existsSync, readFileSync } from "node:fs";
import { generateMetadata, generateStaticParams } from "@/app/lessons/[slug]/page";
import { answers } from "./answers";
import { lessons, topics } from "./lessons";

const getMetadata = (slug: string) =>
  generateMetadata({
    params: Promise.resolve({ slug }),
    searchParams: Promise.resolve({}),
  });

/** From docs/lesson-rules.md. */
const MAX_WORDS = 15;

const getSentences = (text: string) => text.split(/(?<=[.!?][”"]?)\s+/);

const countWords = (sentence: string) => sentence.split(/\s+/).length;

describe("lessons", () => {
  it("builds one page for each lesson", () => {
    expect(generateStaticParams()).toEqual(lessons.map(({ slug }) => ({ slug })));
  });

  it("gives every page its own title and description", async () => {
    const pages = await Promise.all(lessons.map(({ slug }) => getMetadata(slug)));

    expect(new Set(pages.map(({ title }) => title)).size).toBe(lessons.length);
    expect(new Set(pages.map(({ description }) => description)).size).toBe(
      lessons.length,
    );
  });

  it("shows “not found” for a lesson that doesn’t exist", async () => {
    await expect(getMetadata("no-such-lesson")).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
  });

  it("lists each lesson once", () => {
    expect(new Set(lessons.map(({ slug }) => slug)).size).toBe(lessons.length);
  });

  it("keeps the lessons of a topic together, so the numbers run in order", () => {
    const grouped = topics.flatMap(({ name }) =>
      lessons.filter(({ topic }) => topic === name),
    );

    expect(grouped).toEqual(lessons);
  });

  it.each(lessons.map(({ slug, title }, index) => ({ slug, title, number: index + 1 })))(
    "keeps the plan and README in step with lesson $number, $title",
    ({ slug, title, number }) => {
      const plan = `docs/lessons/${slug}.md`;

      expect(existsSync(plan)).toBe(true);
      expect(readFileSync(plan, "utf8")).toContain(`# Lesson ${number}: ${title}\n`);
      expect(readFileSync("README.md", "utf8")).toContain(`[${title}](`);
      expect(readFileSync("README.md", "utf8")).toContain(`/lessons/${slug})`);
    },
  );

  it("keeps sentences short in the written answers", () => {
    const sentences = Object.values(answers).flatMap(
      ({ question, shortAnswer, paragraphs, simplified }) =>
        [question, shortAnswer, ...paragraphs, ...simplified].flatMap(getSentences),
    );

    expect(sentences.filter((sentence) => countWords(sentence) > MAX_WORDS)).toEqual([]);
  });
});
