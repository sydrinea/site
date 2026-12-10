import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { expect, test } from "vitest";
import { domain } from "../../data/site.json";
import NavBar from "../../src/components/NavBar.astro";
import type { NavItem } from "../../src/components/props.ts";

const items: NavItem[] = [
  { label: "~/", href: "/" },
  { label: "~/blog", href: "/blog" },
  { label: "~/gallery", href: "https://gallery.example.com", external: true },
];

async function render(path: string) {
  const container = await AstroContainer.create();
  return container.renderToString(NavBar, { props: { items, path } });
}

test("NavBar is a labelled navigation landmark", async () => {
  expect(await render("/")).toMatch(/<nav[^>]*aria-label="Main"/);
});

test("NavBar renders a link for every item", async () => {
  const html = await render("/");
  for (const { label, href } of items) {
    expect(html).toContain(`href="${href}"`);
    expect(html).toContain(label);
  }
});

test("NavBar opens external items in a new tab", async () => {
  expect(await render("/")).toContain('target="_blank"');
});

test("NavBar shows the domain as the wordmark", async () => {
  expect(await render("/")).toContain(domain);
});

test("NavBar marks only the home item current on the home page", async () => {
  const html = await render("/");
  expect(html.match(/aria-current="page"/g)).toHaveLength(1);
  expect(html).toMatch(
    /<a[^>]*href="\/"[^>]*aria-current="page"|<a[^>]*aria-current="page"[^>]*href="\/"/,
  );
});

test("NavBar marks the blog item current on a post page", async () => {
  const html = await render("/blog/othello");
  expect(html.match(/aria-current="page"/g)).toHaveLength(1);
  expect(html).toMatch(
    /<a[^>]*href="\/blog"[^>]*aria-current="page"|<a[^>]*aria-current="page"[^>]*href="\/blog"/,
  );
});
