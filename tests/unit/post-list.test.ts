import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { expect, test } from "vitest";
import PostList from "../../src/components/PostList.astro";
import type { PostSummary } from "../../src/components/props.ts";

const posts: PostSummary[] = [
  { slug: "b", title: "Second", pubDate: "2025-01-02" },
  { slug: "a", title: "First", pubDate: "2024-01-01" },
];

async function render(list: PostSummary[]) {
  const container = await AstroContainer.create();
  return container.renderToString(PostList, { props: { posts: list } });
}

test("PostList renders one list item per post", async () => {
  expect((await render(posts)).match(/<li[ >]/g)).toHaveLength(2);
});

test("PostList keeps the order it is given", async () => {
  const html = await render(posts);
  expect(html.indexOf("Second")).toBeGreaterThan(-1);
  expect(html.indexOf("Second")).toBeLessThan(html.indexOf("First"));
});

test("PostList renders no items for no posts", async () => {
  expect((await render([])).match(/<li[ >]/g)).toBeNull();
});
