import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { expect, test } from "vitest";
import Pill from "../../src/components/Pill.astro";

test("Pill wraps its slot text in a span", async () => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(Pill, { slots: { default: "3 min read" } });
  expect(html).toMatch(/<span[^>]*>3 min read<\/span>/);
});
