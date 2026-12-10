import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { expect, test } from "vitest";
import PostRow from "../../src/components/PostRow.astro";
import type { PostSummary } from "../../src/components/props.ts";

const post: PostSummary = {
  slug: "othello",
  title: "From Chess to Othello",
  pubDate: "2024-08-06",
};

async function render(overrides: Partial<PostSummary> = {}) {
  const container = await AstroContainer.create();
  return container.renderToString(PostRow, { props: { post: { ...post, ...overrides } } });
}

test("PostRow links to the post page", async () => {
  expect(await render()).toContain('href="/blog/othello"');
});

test("PostRow shows the title", async () => {
  expect(await render()).toContain("From Chess to Othello");
});

test("PostRow shows the formatted date in a time element", async () => {
  expect(await render()).toMatch(/<time[^>]*datetime="2024-08-06"[^>]*>6 Aug 2024<\/time>/);
});

test("PostRow marks a featured post", async () => {
  expect(await render({ featured: true })).toContain("★");
});

test("PostRow has no mark for a post that is not featured", async () => {
  expect(await render()).not.toContain("★");
});

test("PostRow is a full-width Button", async () => {
  expect(await render()).toMatch(/class="[^"]*\bblock\b/);
});
