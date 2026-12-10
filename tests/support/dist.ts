import { readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

/** Where the global setup builds the site and the integration and behavior tests read it. */
export const DIST = join(tmpdir(), "sydneyn-dev-test-dist");

/** The text of a built file, or the empty string when the build did not produce it. */
export function built(path: string): string {
  try {
    return readFileSync(join(DIST, path), "utf8");
  } catch {
    return "";
  }
}
