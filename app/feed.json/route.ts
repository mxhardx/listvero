import { getAllPosts } from "@/lib/content";
import { SITE_NAME, SITE_URL } from "@/lib/constants";

export const dynamic = "force-static";

export async function GET() {
  const posts = getAllPosts().slice(0, 50).map((p) => ({
    id: `${SITE_URL}/tools/${p.slug}`,
    url: `${SITE_URL}/tools/${p.slug}`,
    title: p.title,
    summary: p.description,
    date_published: p.date,
    date_modified: p.updated,
  }));

  return Response.json({
    version: "https://jsonfeed.org/version/1.1",
    title: SITE_NAME,
    home_page_url: SITE_URL,
    feed_url: `${SITE_URL}/feed.json`,
    items: posts,
  });
}