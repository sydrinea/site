import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { expect, test } from "vitest";
import Prose from "../../src/components/Prose.astro";

test("Prose wraps its slot in a prose element", async () => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(Prose, { slots: { default: "<p>Body</p>" } });
  expect(html).toMatch(/<div[^>]*class="[^"]*\bprose\b[^"]*"[^>]*><p>Body<\/p><\/div>/);
});
