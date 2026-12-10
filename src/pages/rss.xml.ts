import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { description, name } from "../../data/site.json";
import { blogPosts } from "../lib/blog.ts";

export async function GET(context: APIContext) {
  const posts = await blogPosts();
  return rss({
    title: name,
    description,
    site: context.site ?? "",
    items: posts.map((post) => ({
      title: post.title,
      description: post.description,
      pubDate: new Date(post.pubDate),
      link: `/blog/${post.slug}/`,
    })),
  });
}
