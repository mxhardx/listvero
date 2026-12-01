import { getPostBySlug } from "@/lib/content";
import { CATEGORIES } from "@/lib/constants";
import { ogImageResponse } from "@/lib/og";

export const alt = "Tool review";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  const category = CATEGORIES.find((c) => c.slug === post?.category)?.name;
  const badge = [category, post && post.stars > 0 ? `★ ${post.stars}` : null]
    .filter(Boolean)
    .join(" · ");

  return ogImageResponse({
    title: post?.title ?? "Tool review",
    subtitle: post?.repoName,
    badge: badge || undefined,
  });
}