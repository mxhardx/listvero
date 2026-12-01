import { notFound } from "next/navigation";
import { getAllAuthors, getAuthorBySlug, getPostsByAuthor } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PostCard } from "@/components/post/PostCard";
import { JsonLdScript } from "@/components/JsonLdScript";
import { personJsonLd, breadcrumbJsonLd } from "@/lib/json-ld";
import { SITE_URL } from "@/lib/constants";

export function generateStaticParams() {
  return getAllAuthors().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);
  if (!author) return {};
  return buildMetadata({
    title: `${author.name} — ${author.title}`,
    description: author.bio.slice(0, 160),
    path: `/authors/${slug}`,
  });
}

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);
  if (!author) notFound();
  const posts = getPostsByAuthor(slug);

  return (
    <div>
      <JsonLdScript
        data={[
          personJsonLd(author),
          breadcrumbJsonLd([
            { name: "Home", url: SITE_URL },
            { name: author.name, url: `${SITE_URL}/authors/${slug}` },
          ]),
        ]}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: author.name }]} />
      <header className="max-w-2xl">
        <h1 className="text-3xl font-bold">{author.name}</h1>
        <p className="mt-1 text-lg text-zinc-600 dark:text-zinc-400">{author.title}</p>
        <p className="mt-4 leading-relaxed text-zinc-700 dark:text-zinc-300">{author.bio}</p>
      </header>
      <section className="mt-10">
        <h2 className="text-xl font-semibold">Reviews by {author.name}</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}