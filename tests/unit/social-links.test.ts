import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { expect, test } from "vitest";
import type { SocialLink } from "../../src/components/props.ts";
import SocialLinks from "../../src/components/SocialLinks.astro";

const links: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/example" },
  { label: "LinkedIn", href: "https://linkedin.com/in/example" },
];

async function render() {
  const container = await AstroContainer.create();
  return container.renderToString(SocialLinks, { props: { links } });
}

test("SocialLinks renders a link with its label for every entry", async () => {
  const html = await render();
  for (const { label, href } of links) {
    expect(html).toContain(`href="${href}"`);
    expect(html).toContain(label);
  }
});

test("SocialLinks opens every link in a new tab", async () => {
  expect((await render()).match(/target="_blank"/g)).toHaveLength(2);
});

test("SocialLinks groups the links in a labelled navigation landmark", async () => {
  expect(await render()).toMatch(/<nav[^>]*aria-label="Social"/);
});
