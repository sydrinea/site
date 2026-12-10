import { expect, test } from "vitest";
import { formatDate } from "../../src/lib/format.ts";

test("formatDate writes day, short month and year", () => {
  expect(formatDate("2025-07-15")).toBe("15 Jul 2025");
});

test("formatDate does not pad the day", () => {
  expect(formatDate("2024-02-08")).toBe("8 Feb 2024");
});
