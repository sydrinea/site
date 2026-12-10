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
export declare function sortByDateDesc<T extends { pubDate: string }>(posts: readonly T[]): T[];

/** The entries before and after `slug` in `posts`, or none at an end of the list. */
export declare function adjacentPosts<T extends { slug: string }>(
  posts: readonly T[],
  slug: string,
): { previous?: T; next?: T };

/** Whole minutes to read `text` at 200 words per minute, at least 1. */
export declare function readingMinutes(text: string): number;
