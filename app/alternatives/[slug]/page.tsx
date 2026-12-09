import { notFound } from "next/navigation";
import { MDXContent } from "@/lib/mdx";
import { getAllAlternatives, getAlternativesBySlug, getPostBySlug } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PostCard } from "@/components/post/PostCard";
import { JsonLdScript } from "@/components/JsonLdScript";
import { breadcrumbJsonLd, itemListJsonLd } from "@/lib/json-ld";
import { SITE_URL } from "@/lib/constants";

export function generateStaticParams() {
  return getAllAlternatives().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = getAlternativesBySlug(slug);
  if (!doc) return {};
  return buildMetadata({
    title: doc.title,
    seoTitle: doc.seoTitle,
    description: doc.description,
    seoDescription: doc.seoDescription,
    path: `/alternatives/${slug}`,
  });
}

export default async function AlternativesPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = getAlternativesBySlug(slug);
  if (!doc) notFound();
  const recommended = doc.recommendedSlugs
    .map((s) => getPostBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div>
      <JsonLdScript
        data={[
          breadcrumbJsonLd([
            { name: "Home", url: SITE_URL },
            { name: doc.title, url: `${SITE_URL}/alternatives/${slug}` },
          ]),
          itemListJsonLd(
            doc.title,
            `${SITE_URL}/alternatives/${slug}`,
            recommended.map((p) => ({ name: p.title, url: `${SITE_URL}/tools/${p.slug}` }))
          ),
        ]}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: doc.title }]} />
      <h1 className="text-3xl font-bold">{doc.title}</h1>
      <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">{doc.description}</p>
      <div className="prose prose-zinc mt-8 max-w-3xl dark:prose-invert prose-headings:scroll-mt-24 prose-a:text-emerald-700 dark:prose-a:text-emerald-400">
        <MDXContent source={doc.content} cacheKey={`alt-${slug}`} />
      </div>
      <section className="mt-10">
        <h2 className="text-xl font-semibold">Recommended open-source replacements</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {recommended.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
        <p className="mt-4 text-sm text-zinc-500">
          Paid product discussed: <strong>{doc.paidTool}</strong> — we are not affiliated with the vendor.
        </p>
      </section>
    </div>
  );
}