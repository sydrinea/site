import { expect, test } from "vitest";
import { adjacentPosts, readingMinutes, sortByDateDesc } from "../../src/lib/posts.ts";

const words = (n: number) => Array.from({ length: n }, () => "word").join(" ");

test("sortByDateDesc orders posts newest first", () => {
  const posts = [
    { slug: "b", pubDate: "2024-06-02" },
    { slug: "c", pubDate: "2025-07-15" },
    { slug: "a", pubDate: "2024-02-18" },
  ];
  expect(sortByDateDesc(posts).map((p) => p.slug)).toEqual(["c", "b", "a"]);
});

test("sortByDateDesc leaves its input unchanged", () => {
  const posts = [
    { slug: "a", pubDate: "2024-02-18" },
    { slug: "b", pubDate: "2025-07-15" },
  ];
  sortByDateDesc(posts);
  expect(posts.map((p) => p.slug)).toEqual(["a", "b"]);
});

test("adjacentPosts gives both neighbours for a middle post", () => {
  const posts = [{ slug: "a" }, { slug: "b" }, { slug: "c" }];
  expect(adjacentPosts(posts, "b")).toEqual({ previous: posts[0], next: posts[2] });
});

test("adjacentPosts has no previous for the first post", () => {
  const posts = [{ slug: "a" }, { slug: "b" }];
  expect(adjacentPosts(posts, "a")).toEqual({ next: posts[1] });
});

test("adjacentPosts has no next for the last post", () => {
  const posts = [{ slug: "a" }, { slug: "b" }];
  expect(adjacentPosts(posts, "b")).toEqual({ previous: posts[0] });
});

test("adjacentPosts gives neither neighbour for an unknown slug", () => {
  expect(adjacentPosts([{ slug: "a" }], "missing")).toEqual({});
});

test("readingMinutes is at least one minute for empty text", () => {
  expect(readingMinutes("")).toBe(1);
});

test("readingMinutes reads 200 words per minute", () => {
  expect(readingMinutes(words(400))).toBe(2);
});

test("readingMinutes rounds a partial minute up", () => {
  expect(readingMinutes(words(401))).toBe(3);
});
