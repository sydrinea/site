import { defineConfig } from "vitest/config";

export default defineConfig({
  // The check sandbox has no hosts file, so `localhost` does not resolve.
  server: { host: "127.0.0.1" },
  test: { include: ["tests/**/*.test.ts"], passWithNoTests: true },
});
