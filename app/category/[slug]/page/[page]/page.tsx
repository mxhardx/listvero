import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostsByCategory, paginate } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PostCard } from "@/components/post/PostCard";
import { CATEGORIES, POSTS_PER_PAGE } from "@/lib/constants";

export function generateStaticParams() {
  const params: { slug: string; page: string }[] = [];
  for (const cat of CATEGORIES) {
    const total = Math.ceil(getPostsByCategory(cat.slug).length / POSTS_PER_PAGE);
    for (let p = 2; p <= total; p++) {
      params.push({ slug: cat.slug, page: String(p) });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; page: string }>;
}) {
  const { slug, page } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) return {};
  return buildMetadata({
    title: `${cat.name} reviews — page ${page}`,
    description: `Page ${page} of open-source ${cat.name} tool reviews for Windows domain administrators.`,
    path: `/category/${slug}/page/${page}`,
  });
}

export default async function CategoryPagedPage({
  params,
}: {
  params: Promise<{ slug: string; page: string }>;
}) {
  const { slug, page: pageStr } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) notFound();
  const page = Number(pageStr);
  if (!Number.isFinite(page) || page < 2) notFound();

  const posts = getPostsByCategory(slug);
  const { items, totalPages, currentPage } = paginate(posts, page, POSTS_PER_PAGE);
  if (currentPage !== page || items.length === 0) notFound();

  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: cat.name, href: `/category/${slug}` },
          { label: `Page ${page}` },
        ]}
      />
      <h1 className="text-2xl font-bold">
        {cat.name} reviews <span className="text-zinc-500">(page {page})</span>
      </h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {items.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
      <nav className="mt-8 flex gap-4 text-sm">
        {currentPage > 1 ? (
          <Link
            href={currentPage === 2 ? `/category/${slug}` : `/category/${slug}/page/${currentPage - 1}`}
            className="text-emerald-700 dark:text-emerald-400"
          >
            ← Newer
          </Link>
        ) : null}
        {currentPage < totalPages ? (
          <Link href={`/category/${slug}/page/${currentPage + 1}`} className="text-emerald-700 dark:text-emerald-400">
            Older →
          </Link>
        ) : null}
      </nav>
    </div>
  );
}