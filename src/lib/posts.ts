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
  return [...posts].sort((a, b) => b.pubDate.localeCompare(a.pubDate));
}

/** The entries before and after `slug` in `posts`, or none at an end of the list. */
export function adjacentPosts<T extends { slug: string }>(
  posts: readonly T[],
  slug: string,
): { previous?: T; next?: T } {
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) return {};
  const previous = posts[index - 1];
  const next = posts[index + 1];
  return { ...(previous && { previous }), ...(next && { next }) };
}

/** Minutes to read `text` at 200 words per minute, rounded up, at least 1. */
export function readingMinutes(text: string): number {
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}
