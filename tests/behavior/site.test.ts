import { expect, test } from "vitest";
import { socials } from "../../data/site.json";
import { built } from "../support/dist.ts";

test("Given the home page, when it loads, then it links to GitHub, LinkedIn and the gallery", () => {
  const html = built("index.html");
  for (const { href } of socials) expect(html).toContain(`href="${href}"`);
});

test("Given the home page, when it loads, then it shows the contour graphic and the latest post", () => {
  const html = built("index.html");
  expect(html).toContain("data-contours");
  expect(html).toContain('href="/blog/london"');
});

test("Given a post with headings, when it loads, then the contents link to each section", () => {
  const html = built("blog/writing-a-compiler/index.html");
  expect(html).toMatch(/aria-label="Table of contents"/);
  expect(html).toMatch(/aria-label="Jump to section"/);
  expect(html).toMatch(/<li[^>]*data-depth="2"[^>]*>\s*<a[^>]*href="#[a-z0-9-]+"/);
});

test("Given the newest post, when it loads, then it has a previous post and no next post", () => {
  const html = built("blog/london/index.html");
  expect(html).toContain('href="/blog/online-gallery"');
  expect(html).toContain("Previous");
  expect(html).not.toContain("Next");
});

test("Given the oldest post, when it loads, then it has a next post and no previous post", () => {
  const html = built("blog/writing-a-compiler/index.html");
  expect(html).toContain('href="/blog/new-website"');
  expect(html).toContain("Next");
  expect(html).not.toContain("Previous");
});

test("Given any page, when it loads, then the navigation marks where you are", () => {
  expect(built("blog/index.html")).toMatch(
    /href="\/blog"[^>]*aria-current="page"|aria-current="page"[^>]*href="\/blog"/,
  );
});
