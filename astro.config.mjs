import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import { baseUrl } from "./data/site.json";

export default defineConfig({
  output: "static",
  site: baseUrl,
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
  markdown: {
    shikiConfig: { themes: { light: "catppuccin-latte", dark: "catppuccin-mocha" } },
  },
});
