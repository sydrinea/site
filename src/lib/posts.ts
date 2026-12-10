/** A blog post as the pages need it: front matter plus the markdown body. */
export interface Post {
  slug: string;
  title: string;
  description: string;
  /** ISO date, `YYYY-MM-DD`. */
  pubDate: string;
  featured?: boolean;
  tags?: string[];
  body: string;
}

/** Posts ordered newest first; the input is not modified. */
export function sortByDateDesc<T extends { pubDate: string }>(posts: readonly T[]): T[] {
  return [...posts];
}

/** The entries before and after `slug` in `posts`, or none at an end of the list. */
export function adjacentPosts<T extends { slug: string }>(
  posts: readonly T[],
  slug: string,
): { previous?: T; next?: T } {
  void posts;
  void slug;
  return {};
}

/** Minutes to read `text` at 200 words per minute, rounded up, at least 1. */
export function readingMinutes(text: string): number {
  void text;
  return 0;
}
