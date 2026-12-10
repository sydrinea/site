import { spawnSync } from "node:child_process";
import { DIST } from "./dist.ts";

/** Builds the site once for every test that inspects the output. */
export default function setup() {
  const build = spawnSync(
    process.execPath,
    ["node_modules/astro/bin/astro.mjs", "build", "--outDir", DIST],
    { encoding: "utf8" },
  );
  if (build.status !== 0) throw new Error(`astro build failed:\n${build.stdout}\n${build.stderr}`);
}
