import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { expect, test } from "vitest";
import Button from "../../src/components/Button.astro";
import type { ButtonProps } from "../../src/components/props.ts";

async function render(props: ButtonProps) {
  const container = await AstroContainer.create();
  return container.renderToString(Button, { props: { ...props }, slots: { default: "Blog" } });
}

test("Button renders a link with its href and slot text", async () => {
  const html = await render({ href: "/blog" });
  expect(html).toMatch(/<a [^>]*href="\/blog"/);
  expect(html).toContain("Blog");
});

test("Button opens an external link in a new tab without leaking the opener", async () => {
  const html = await render({ href: "https://example.com", external: true });
  expect(html).toContain('target="_blank"');
  expect(html).toContain('rel="noopener noreferrer"');
});

test("Button marks an external link with a hidden arrow", async () => {
  const html = await render({ href: "https://example.com", external: true });
  expect(html).toMatch(/<span[^>]*aria-hidden="true"[^>]*>↗<\/span>/);
});

test("Button keeps an internal link in the same tab", async () => {
  const html = await render({ href: "/blog" });
  expect(html).not.toContain("target=");
  expect(html).not.toContain("↗");
});

test("Button marks the current page with aria-current", async () => {
  const html = await render({ href: "/blog", current: true });
  expect(html).toContain('aria-current="page"');
});

test("Button has no aria-current unless it is the current page", async () => {
  const html = await render({ href: "/blog" });
  expect(html).not.toContain("aria-current");
});

test("Button fills its container when block", async () => {
  const html = await render({ href: "/blog", block: true });
  expect(html).toMatch(/class="[^"]*\bblock\b/);
});

test("Button is compact unless block", async () => {
  const html = await render({ href: "/blog" });
  expect(html).not.toMatch(/class="[^"]*\bblock\b/);
});
