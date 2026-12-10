import { existsSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";
import { domain } from "../../data/site.json";
import { built, builtCss, DIST } from "../support/dist.ts";

/** Newest first, as the blog index lists them. */
const slugs = ["london", "online-gallery", "othello", "new-website", "writing-a-compiler"];

test.each([
  "index.html",
  "blog/index.html",
  ...slugs.map((slug) => `blog/${slug}/index.html`),
  "404.html",
  "rss.xml",
  "robots.txt",
  "sitemap-index.xml",
  "_redirects",
])("the build produces %s", (path) => {
  expect(existsSync(join(DIST, path))).toBe(true);
});

test.each(slugs)("the %s page has a title, canonical link and Open Graph image", (slug) => {
  const html = built(`blog/${slug}/index.html`);
  expect(html).toMatch(/<title>[^<]+<\/title>/);
  expect(html).toContain(`<link rel="canonical" href="https://${domain}/blog/${slug}`);
  expect(html).toContain(`property="og:image" content="https://og.${domain}?title=`);
});

test("the blog index lists the posts newest first", () => {
  const html = built("blog/index.html");
  const positions = slugs.map((slug) => html.indexOf(`href="/blog/${slug}"`));
  expect(positions.every((p) => p > -1)).toBe(true);
  expect(positions).toEqual([...positions].sort((a, b) => a - b));
});

test("the feed has one item per post", () => {
  expect(built("rss.xml").match(/<item>/g)).toHaveLength(slugs.length);
});

test("old node and collection URLs redirect to the blog", () => {
  const redirects = built("_redirects");
  expect(redirects).toContain("/node/:slug /blog/:slug/ 301");
  expect(redirects).toContain("/in/blog /blog/ 301");
  expect(redirects).toContain("/in/blog.xml /rss.xml 301");
});

test("the robots file points at the sitemap", () => {
  expect(built("robots.txt")).toContain(`Sitemap: https://${domain}/sitemap-index.xml`);
});

const preloadCount = (path: string) =>
  built(path).match(/<link rel="preload" href="[^"]+" as="font" type="font\/woff2"/g)?.length;

test("the home page preloads the regular file of each of the three font families", () => {
  expect(preloadCount("index.html")).toBe(3);
});

test("a post preloads the bold and italic body faces too, so emphasis does not shift text", () => {
  expect(preloadCount("blog/writing-a-compiler/index.html")).toBe(5);
});

test.each(["index.html", "blog/othello/index.html"])(
  "%s gives every font a metric-matched fallback so text does not jump on load",
  (path) => {
    expect(built(path)).toContain("size-adjust");
  },
);

test("fonts are served from the site, not a third party", () => {
  expect(built("index.html")).not.toMatch(/fonts\.(googleapis|gstatic)\.com/);
});

test("links are underlined on hover", () => {
  expect(builtCss()).toMatch(/\ba:hover[^{}]*\{[^}]*text-decoration:\s*underline/);
});

test("article links are not underlined until hovered", () => {
  expect(builtCss()).toMatch(/\.prose[^{}]*\sa\{[^}]*text-decoration:\s*none/);
  expect(builtCss()).toMatch(/\.prose[^{}]*\sa:hover[^{}]*\{[^}]*text-decoration:\s*underline/);
});

test.each(["index.html", "blog/writing-a-compiler/index.html"])(
  "%s never swaps a downloaded font in after first paint, so text cannot shift",
  (path) => {
    const downloaded = (built(path).match(/@font-face\{[^}]*\}/g) ?? []).filter((face) =>
      face.includes("url("),
    );
    expect(downloaded.length).toBeGreaterThanOrEqual(5);
    for (const face of downloaded) expect(face).toMatch(/font-display:\s*optional/);
  },
);

test("on a phone the navigation buttons are centred together, not spread across the row", () => {
  const phone = builtCss().match(/@media \(width<=30rem\)\{[^@]*?nav[^{]*\{([^}]*)\}/)?.[1] ?? "";
  expect(phone).toContain("justify-content:center");
  expect(phone).not.toContain("space-between");
});
