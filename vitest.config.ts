/// <reference types="vitest/config" />
import { getViteConfig } from "astro/config";

// getViteConfig compiles .astro files for the component tests.
export default getViteConfig({
  // The check sandbox has no hosts file, so `localhost` does not resolve.
  server: { host: "127.0.0.1" },
  test: {
    include: ["tests/**/*.test.ts"],
    globalSetup: ["tests/support/build.ts"],
    passWithNoTests: true,
  },
});
