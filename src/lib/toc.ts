/** A markdown heading as Astro reports it. */
export interface Heading {
  depth: number;
  slug: string;
  text: string;
}

/** The headings the table of contents lists: depth 3 or less, without the footnote label. */
export function tocHeadings(headings: readonly Heading[]): Heading[] {
  return headings.filter((h) => h.depth <= 3 && h.slug !== "footnote-label");
}
