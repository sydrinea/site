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

/** The vertices of every ring in a path, as [x, y] pairs. */
function rings(d: string): number[][][] {
  return d
    .split("M")
    .filter(Boolean)
    .map((ring) =>
      ring
        .replace("Z", "")
        .split("L")
        .map((point) => point.split(",").map(Number)),
    );
}

test("contourPaths draws no line along the edge of the drawing area", () => {
  const { width, height } = size;
  for (const d of contourPaths("seed", size, 7)) {
    for (const ring of rings(d)) {
      for (const [a, b] of ring.slice(1).map((point, i) => [ring[i], point] as const)) {
        const [x1, y1] = a ?? [];
        const [x2, y2] = b ?? [];
        const alongX = (edge: number) => x1 === edge && x2 === edge;
        const alongY = (edge: number) => y1 === edge && y2 === edge;
        expect(alongX(0) || alongX(width) || alongY(0) || alongY(height)).toBe(false);
      }
    }
  }
});
