import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXContent } from "@/lib/mdx";
import { getAllCompares, getCompareBySlug, getPostBySlug } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLdScript } from "@/components/JsonLdScript";
import { breadcrumbJsonLd, faqJsonLd, techArticleJsonLd } from "@/lib/json-ld";
import { SITE_URL } from "@/lib/constants";

export function generateStaticParams() {
  return getAllCompares().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = getCompareBySlug(slug);
  if (!doc) return {};
  return buildMetadata({
    title: doc.title,
    seoTitle: doc.seoTitle,
    description: doc.description,
    seoDescription: doc.seoDescription,
    path: `/compare/${slug}`,
    type: "article",
  });
}

export default async function ComparePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = getCompareBySlug(slug);
  if (!doc) notFound();
  const postA = getPostBySlug(doc.toolA);
  const postB = getPostBySlug(doc.toolB);

  return (
    <article>
      <JsonLdScript
        data={[
          techArticleJsonLd({
            title: doc.title,
            description: doc.description,
            url: `${SITE_URL}/compare/${slug}`,
            datePublished: doc.date,
            dateModified: doc.updated,
          }),
          breadcrumbJsonLd([
            { name: "Home", url: SITE_URL },
            { name: "Compare", url: `${SITE_URL}/compare/${slug}` },
          ]),
          ...(doc.faq && doc.faq.length > 0 ? [faqJsonLd(doc.faq)] : []),
        ]}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: doc.title }]} />
      <h1 className="text-3xl font-bold">{doc.title}</h1>
      <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">{doc.description}</p>
      <p className="mt-2 text-sm text-zinc-500">
        Comparing{" "}
        {postA ? (
          <Link href={`/tools/${postA.slug}`} className="text-emerald-700 dark:text-emerald-400">
            {postA.title}
          </Link>
        ) : (
          doc.toolA
        )}{" "}
        and{" "}
        {postB ? (
          <Link href={`/tools/${postB.slug}`} className="text-emerald-700 dark:text-emerald-400">
            {postB.title}
          </Link>
        ) : (
          doc.toolB
        )}
      </p>
      <div className="prose prose-zinc mt-8 max-w-3xl dark:prose-invert prose-headings:scroll-mt-24 prose-a:text-emerald-700 dark:prose-a:text-emerald-400">
        <MDXContent source={doc.content} cacheKey={`compare-${slug}`} />
        {doc.faq && doc.faq.length > 0 ? (
          <section>
            <h2 id="frequently-asked-questions">Frequently asked questions</h2>
            {doc.faq.map((item) => (
              <div key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </section>
        ) : null}
      </div>
    </article>
  );
}