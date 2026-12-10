import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { expect, test } from "vitest";
import PostNav from "../../src/components/PostNav.astro";
import type { PostNavProps } from "../../src/components/props.ts";

const previous = { slug: "older", title: "An older post" };
const next = { slug: "newer", title: "A newer post" };

async function render(props: PostNavProps) {
  const container = await AstroContainer.create();
  return container.renderToString(PostNav, { props: { ...props } });
}

test("PostNav links to both neighbours", async () => {
  const html = await render({ previous, next });
  expect(html).toContain('href="/blog/older"');
  expect(html).toContain('href="/blog/newer"');
  expect(html).toContain("An older post");
  expect(html).toContain("A newer post");
});

test("PostNav labels the buttons Previous and Next", async () => {
  const html = await render({ previous, next });
  expect(html).toContain("Previous");
  expect(html).toContain("Next");
});

test("PostNav renders only the previous side when there is no next post", async () => {
  const html = await render({ previous });
  expect(html).toContain('href="/blog/older"');
  expect(html).not.toContain("Next");
});

test("PostNav renders only the next side when there is no previous post", async () => {
  const html = await render({ next });
  expect(html).toContain('href="/blog/newer"');
  expect(html).not.toContain("Previous");
});

test("PostNav renders nothing when there is no neighbour", async () => {
  expect((await render({})).trim()).toBe("");
});
