import { notFound } from "next/navigation";
import { getAllTags, getPostsForTagParam, tagToSlug } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PostCard } from "@/components/post/PostCard";

/** Meta description for tag pages, kept within roughly 120–160 characters. */
function tagDescription(label: string, count: number): string {
  const noun = count === 1 ? "guide" : "guides";
  let text = `Listvero ${noun} tagged “${label}”: free sysadmin tools for Windows domains, with download, setup and safe-use notes for admins.`;
  if (text.length < 120) text += ` Browse ${count} related ${count === 1 ? "article" : "articles"}.`;
  if (text.length > 160) text = `${text.slice(0, 157).replace(/[\s,.:;]+\S*$/, "")}…`;
  return text;
}

export function generateStaticParams() {
  return Array.from(new Set(getAllTags().map(tagToSlug))).map((tag) => ({ tag }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag } = await params;
  const { label: decoded, posts } = getPostsForTagParam(tag);
  return buildMetadata({
    title: `Tools tagged “${decoded}”`,
    description: tagDescription(decoded, posts.length),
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