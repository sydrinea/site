import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { expect, test } from "vitest";
import type { TocProps } from "../../src/components/props.ts";
import Toc from "../../src/components/Toc.astro";

const headings = [
  { depth: 2, slug: "intro", text: "Introduction" },
  { depth: 3, slug: "details", text: "Details" },
  { depth: 4, slug: "too-deep", text: "Too deep" },
  { depth: 2, slug: "footnote-label", text: "Footnotes" },
];

async function render(props: Partial<TocProps> = {}) {
  const container = await AstroContainer.create();
  return container.renderToString(Toc, { props: { headings, variant: "floating", ...props } });
}

test("Toc links to each listed heading by anchor", async () => {
  const html = await render();
  expect(html).toContain('href="#intro"');
  expect(html).toContain("Introduction");
  expect(html).toContain('href="#details"');
});

test("Toc leaves out headings the filter drops", async () => {
  const html = await render();
  expect(html).not.toContain("#too-deep");
  expect(html).not.toContain("#footnote-label");
});

test("Toc records each heading's depth for indentation", async () => {
  const html = await render();
  expect(html).toMatch(/<li[^>]*data-depth="2"[^>]*>\s*<a[^>]*href="#intro"/);
  expect(html).toMatch(/<li[^>]*data-depth="3"[^>]*>\s*<a[^>]*href="#details"/);
});

test("Toc floating variant is a labelled landmark without a disclosure", async () => {
  const html = await render({ variant: "floating" });
  expect(html).toMatch(/<nav[^>]*aria-label="Table of contents"/);
  expect(html).toContain('data-variant="floating"');
  expect(html).not.toContain("<details");
});

test("Toc sheet variant is a disclosure with a Jump to section summary", async () => {
  const html = await render({ variant: "sheet" });
  expect(html).toMatch(/<nav[^>]*aria-label="Jump to section"/);
  expect(html).toContain('data-variant="sheet"');
  expect(html).toMatch(/<details[\s\S]*<summary[^>]*>[\s\S]*Jump to section/);
});

test("Toc renders no navigation when no heading is listed", async () => {
  const unlisted = [
    { depth: 4, slug: "too-deep", text: "Too deep" },
    { depth: 2, slug: "footnote-label", text: "Footnotes" },
  ];
  expect(await render({ headings: unlisted })).not.toContain("<nav");
});
