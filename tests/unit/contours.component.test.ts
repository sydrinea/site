import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { expect, test } from "vitest";
import Contours from "../../src/components/Contours.astro";
import type { ContoursProps } from "../../src/components/props.ts";
import { contourPaths } from "../../src/lib/contours.ts";

const props: ContoursProps = { seed: "seed", levels: 5, width: 400, height: 200 };

async function render(overrides: Partial<ContoursProps> = {}) {
  const container = await AstroContainer.create();
  return container.renderToString(Contours, { props: { ...props, ...overrides } });
}

test("Contours draws an svg whose viewBox matches the size", async () => {
  expect(await render()).toMatch(/<svg[^>]*viewBox="0 0 400 200"/);
});

test("Contours draws one path per level", async () => {
  expect((await render()).match(/<path\b/g)).toHaveLength(5);
});

test("Contours draws the paths that contourPaths gives for the same arguments", async () => {
  const html = await render();
  for (const d of contourPaths("seed", { width: 400, height: 200 }, 5)) {
    expect(html).toContain(`d="${d}"`);
  }
});

test("Contours renders identically for the same props", async () => {
  expect(await render()).toBe(await render());
});

test("Contours renders differently for a different seed", async () => {
  expect(await render()).not.toBe(await render({ seed: "other" }));
});

test("Contours is hidden from assistive technology", async () => {
  expect(await render()).toMatch(/<svg[^>]*aria-hidden="true"/);
});
