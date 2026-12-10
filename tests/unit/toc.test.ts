import { expect, test } from "vitest";
import { tocHeadings } from "../../src/lib/toc.ts";

const heading = (depth: number, slug: string) => ({ depth, slug, text: slug });

test("tocHeadings keeps depths 1 to 3 in order", () => {
  const headings = [heading(1, "a"), heading(2, "b"), heading(3, "c")];
  expect(tocHeadings(headings)).toEqual(headings);
});

test("tocHeadings drops headings deeper than 3", () => {
  const headings = [heading(2, "a"), heading(4, "b"), heading(6, "c")];
  expect(tocHeadings(headings)).toEqual([heading(2, "a")]);
});

test("tocHeadings drops the footnote label", () => {
  const headings = [heading(2, "a"), heading(2, "footnote-label")];
  expect(tocHeadings(headings)).toEqual([heading(2, "a")]);
});
