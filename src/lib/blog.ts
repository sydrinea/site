import { getCollection } from "astro:content";
import { type Post, sortByDateDesc } from "./posts.ts";

/** Every blog post, newest first. */
export async function blogPosts(): Promise<Post[]> {
  const entries = await getCollection("blog");
  return sortByDateDesc(
    entries.map((entry) => ({ slug: entry.id, body: entry.body ?? "", ...entry.data })),
  );
}
