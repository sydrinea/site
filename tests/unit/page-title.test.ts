import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { expect, test } from "vitest";
import PageTitle from "../../src/components/PageTitle.astro";

test("PageTitle wraps its slot in an h1", async () => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(PageTitle, { slots: { default: "Blog" } });
  expect(html).toMatch(/<h1[^>]*>Blog<\/h1>/);
});
