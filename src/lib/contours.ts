import alea from "alea";
import { contours } from "d3-contour";
import { createNoise2D } from "simplex-noise";

/** The drawing area of the contour graphic, in SVG user units. */
export interface Size {
  width: number;
  height: number;
}

/** Grid cell edge in user units: finer is smoother and larger. */
const CELL = 8;
/**
 * Extra grid cells on every side. Contours are clipped at the grid's edge, so the grid reaches past
 * the drawing area and the clipped edge falls outside it.
 */
const PAD = 2;
/** Noise wavelength in user units. */
const SCALE = 180;
/** The summed noise octaves (1 + 0.5) stay within this bound. */
const AMPLITUDE = 1.5;
/** The thresholds span this fraction of the amplitude on each side of zero. */
const SPREAD = 0.8;

const point = ([x, y]: number[]) =>
  `${(((x ?? 0) - PAD) * CELL).toFixed(0)},${(((y ?? 0) - PAD) * CELL).toFixed(0)}`;

/** SVG path data, one string per contour level from lowest to highest; the same arguments always give the same paths. */
export function contourPaths(seed: string, size: Size, levels: number): string[] {
  const noise = createNoise2D(alea(seed));
  const columns = Math.ceil(size.width / CELL) + 1 + 2 * PAD;
  const rows = Math.ceil(size.height / CELL) + 1 + 2 * PAD;
  const values = Array.from({ length: columns * rows }, (_, i) => {
    const x = (((i % columns) - PAD) * CELL) / SCALE;
    const y = ((Math.floor(i / columns) - PAD) * CELL) / SCALE;
    return noise(x, y) + 0.5 * noise(2 * x, 2 * y);
  });
  const thresholds = Array.from(
    { length: levels },
    (_, i) => ((i + 1) / (levels + 1) - 0.5) * 2 * SPREAD * AMPLITUDE,
  );
  return contours()
    .size([columns, rows])
    .thresholds(thresholds)(values)
    .map((level) =>
      level.coordinates
        .flatMap((polygon) => polygon.map((ring) => `M${ring.map(point).join("L")}Z`))
        .join(""),
    );
}
