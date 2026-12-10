import type { APIRoute } from "astro";
import { baseUrl } from "../../data/site.json";

export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap-index.xml\n`);
