import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { expect, test } from "vitest";
import Footer from "../../src/components/Footer.astro";

const props = { name: "Ada Lovelace", webring: { root: "https://ring.example", slug: "ada" } };

async function render() {
  const container = await AstroContainer.create();
  return container.renderToString(Footer, { props });
}

test("Footer shows the copyright line with the current year and name", async () => {
  expect(await render()).toContain(`© ${new Date().getFullYear()} Ada Lovelace`);
});

test("Footer links to the previous webring site", async () => {
  expect(await render()).toContain('href="https://ring.example/ada/previous"');
});

test("Footer links to the next webring site", async () => {
  expect(await render()).toContain('href="https://ring.example/ada/next"');
});

test("Footer links to the webring site list", async () => {
  expect(await render()).toContain('href="https://ring.example"');
});

test("Footer groups the webring links in a labelled navigation landmark", async () => {
  expect(await render()).toMatch(/<nav[^>]*aria-label="Webring"/);
});
