# Design

A static site: Markdown posts, a small set of tested components, and pages that compose them.

## Implemented

- Astro builds static output; Cloudflare Workers serves `dist/` as static assets
  (`wrangler.jsonc`, `scripts/deploy.sh`).
- CI runs each Nix check as its own job (`.github/workflows/check.yml`). `.node-version` and
  `engines` in `package.json` name the Node version the build needs, and the npm scripts are the
  commands Cloudflare's git build runs.
- Posts are Markdown files in `src/content/blog/`, validated by the schema in
  `src/content.config.ts`. Section headings start at level two, so the page title is the only
  level-one heading.
- Components are built and tested before the pages that use them (see
  [conventions](conventions.md)). `Button` owns the bordered, rounded control; navigation, social
  links, list rows and the previous and next links are all `Button`s.
- On hover and keyboard focus a `Button` gets a `mantle` fill and brighter text; its border does not change.
- Text links underline on hover; `Button` and post rows draw their own hover state instead.
- Catppuccin colors come from `@catppuccin/tailwindcss`: Latte by default, Mocha under the `dark`
  variant. Typography and Shiki code themes follow the same flavour.
- The home graphic is a set of contour lines. `contourPaths` turns seeded simplex noise into one
  SVG path per level at build time, so the same seed gives the same picture. The noise grid extends
  past the drawing area, so the lines run off its edges. The seed and level
  count are in `data/site.json`.
- A post lists its section headings in `Toc`: a fixed column beside the article from 80rem up, and
  a bottom-left disclosure sheet below that. A script marks the heading in the top quarter of the
  viewport.
- Open Graph images come from the generator deployed at `og.<domain>`; `ogImageUrl` builds the
  address.
- Fonts are self-hosted from `@fontsource` through Astro's local font provider. Each page preloads
  one file per family, and each family has a metric-matched fallback, so the swap does not move
  text.
- Requests to `/node/<slug>`, `/in/blog` and `/in/blog.xml` redirect to `/blog/<slug>/`, `/blog/`
  and `/rss.xml` (`public/_redirects`).

## Considered but rejected

- A custom TypeScript site generator: it would own routing, the feed, the sitemap and the dev
  server that Astro provides.
- Eleventy: the heading extraction, code highlighting and Tailwind wiring would be rebuilt by hand.
- React for the mobile contents: a native `<details>` element does the job without a framework.
- MDX: the posts use only Markdown, and images are plain Markdown images.
- A client-side router: full page loads are fast for a static site of this size.
- A theme toggle: the page follows the system color scheme.
- Other home graphics: an Othello board, a kyanite crystal and a compiler pipeline strip.

## Limitations

- Fonts include only the Latin subset, so other scripts render in the fallback font.
- The contour parallax follows a mouse or pen; touch input does not move it.
- The floating contents column is positioned for a 42rem article column.
- Open Graph images depend on a service outside this repository.
- The site build starts a localhost server for font files, so the Nix checks allow local
  networking on macOS.
- Redirect rules configured in the Cloudflare zone run before the Worker, so none may match
  `/blog` or `/rss.xml`; they would send those requests to addresses this site does not serve.
