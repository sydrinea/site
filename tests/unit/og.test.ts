import { expect, test } from "vitest";
import { ogImageUrl } from "../../src/lib/og.ts";

test("ogImageUrl points at the og subdomain of the domain", () => {
  expect(ogImageUrl("sydneyn.dev", "Hi", "There")).toBe(
    "https://og.sydneyn.dev?title=Hi&description=There",
  );
});

test("ogImageUrl percent-encodes the title and description", () => {
  expect(ogImageUrl("sydneyn.dev", "Hello & bye", "A/B c")).toBe(
    "https://og.sydneyn.dev?title=Hello%20%26%20bye&description=A%2FB%20c",
  );
});
