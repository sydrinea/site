import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";
import { baseUrl } from "./data/site.json";

/** A Latin-subset font file from a @fontsource package. */
const file = (family, weight, style = "normal") =>
  `@fontsource/${family}/files/${family}-latin-${weight}-${style}.woff2`;

/** A self-hosted family; Astro adds a metric-matched fallback and the preload data. */
const family = (name, cssVariable, fontsource, variants, generic) => ({
  name,
  cssVariable,
  provider: fontProviders.local(),
  fallbacks: [generic],
  // With a preload and a metric-matched fallback, `optional` never swaps a font in late, so text
  // cannot move; a font that misses the first paint is used from the next page on.
  display: "optional",
  options: {
    variants: variants.map(([weight, style]) => ({
      weight,
      style,
      src: [file(fontsource, weight, style)],
    })),
  },
});

export default defineConfig({
  output: "static",
  site: baseUrl,
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
  fonts: [
    family("IBM Plex Sans", "--font-ibm-plex-sans", "ibm-plex-sans", [[400]], "sans-serif"),
    family("Lora", "--font-lora", "lora", [[400], [400, "italic"], [600]], "serif"),
    family("Fira Code", "--font-fira-code", "fira-code", [[400]], "monospace"),
  ],
  markdown: {
    shikiConfig: { themes: { light: "catppuccin-latte", dark: "catppuccin-mocha" } },
  },
});
