import { execFileSync } from "node:child_process";
import { DIST } from "./dist.ts";

/** Builds the site once for every test that inspects the output. */
export default function setup() {
  execFileSync(process.execPath, ["node_modules/astro/bin/astro.mjs", "build", "--outDir", DIST], {
    stdio: "ignore",
  });
}
