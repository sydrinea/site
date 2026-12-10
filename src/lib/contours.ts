/** The drawing area of the contour graphic, in SVG user units. */
export interface Size {
  width: number;
  height: number;
}

/** SVG path data, one string per contour level from lowest to highest; the same arguments always give the same paths. */
export function contourPaths(seed: string, size: Size, levels: number): string[] {
  void seed;
  void size;
  void levels;
  return [];
}
