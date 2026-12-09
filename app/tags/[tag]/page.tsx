import { notFound } from "next/navigation";
import { getAllTags, getPostsForTagParam, tagToSlug } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PostCard } from "@/components/post/PostCard";

export function generateStaticParams() {
  return Array.from(new Set(getAllTags().map(tagToSlug))).map((tag) => ({ tag }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag } = await params;
  const { label: decoded } = getPostsForTagParam(tag);
  return buildMetadata({
    title: `Tools tagged “${decoded}”`,
    description: `Open-source Windows domain tool reviews tagged ${decoded} on Listvero.`,
    path: `/tags/${tagToSlug(decoded)}`,
  });
}

export default async function TagPage({ params }: { params: Promise<{ tag: string }> }) {
  const { tag } = await params;
  const { label: decoded, posts } = getPostsForTagParam(tag);
  if (posts.length === 0) notFound();

  return (
    <div>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: `Tag: ${decoded}` }]} />
      <h1 className="text-3xl font-bold">Tag: {decoded}</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">{posts.length} reviews</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}