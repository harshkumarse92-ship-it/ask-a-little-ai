import { existsSync } from "node:fs";
import { lessons } from "./lessons";

describe("lessons", () => {
  it.each(lessons)("$slug has a page", ({ slug }) => {
    expect(existsSync(`src/app/lessons/${slug}/page.tsx`)).toBe(true);
  });

  it("lists each lesson once", () => {
    expect(new Set(lessons.map(({ slug }) => slug)).size).toBe(lessons.length);
  });
});
