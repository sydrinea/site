import { expect, test } from "vitest";
import { contourPaths } from "../../src/lib/contours.ts";

const size = { width: 400, height: 240 };

test("contourPaths gives one path per level", () => {
  expect(contourPaths("seed", size, 7)).toHaveLength(7);
});

test("contourPaths gives identical paths for the same arguments", () => {
  expect(contourPaths("seed", size, 7)).toEqual(contourPaths("seed", size, 7));
});

test("contourPaths gives different paths for a different seed", () => {
  expect(contourPaths("seed", size, 7)).not.toEqual(contourPaths("other", size, 7));
});

test("contourPaths gives SVG path data that starts with a move command", () => {
  for (const d of contourPaths("seed", size, 7)) expect(d).toMatch(/^M/);
});
