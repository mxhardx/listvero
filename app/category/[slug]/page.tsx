import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXContent } from "@/lib/mdx";
import { getCategoryDoc, getPostsByCategory, paginate } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PostCard } from "@/components/post/PostCard";
import { JsonLdScript } from "@/components/JsonLdScript";
import { collectionPageJsonLd, itemListJsonLd, breadcrumbJsonLd } from "@/lib/json-ld";
import { CATEGORIES, POSTS_PER_PAGE, SITE_URL } from "@/lib/constants";
import Image from "next/image";
import { categoryCoverAlt, categoryCoverPath } from "@/lib/images";
import type { CategorySlug } from "@/lib/constants";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  const doc = getCategoryDoc(slug);
  if (!cat) return {};
  return buildMetadata({
    title: `Best open-source ${cat.name} tools for Windows domains`,
    description:
      doc?.description ??
      `Expert reviews of open-source ${cat.name} GitHub tools for Active Directory and corporate Windows networks.`,
    path: `/category/${slug}`,
    images: [
      {
        url: `${SITE_URL}${categoryCoverPath(slug as CategorySlug)}`,
        width: 960,
        height: 540,
        alt: categoryCoverAlt(cat.name),
      },
      { url: `${SITE_URL}/category/${slug}/opengraph-image`, width: 1200, height: 630, alt: cat.name },
    ],
  });
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) notFound();
  const doc = getCategoryDoc(slug);
  const posts = getPostsByCategory(slug);
  const { items, totalPages } = paginate(posts, 1, POSTS_PER_PAGE);

  const listItems = items.map((p) => ({
    name: p.title,
    url: `${SITE_URL}/tools/${p.slug}`,
  }));

  return (
    <div>
      <JsonLdScript
        data={[
          collectionPageJsonLd(
            `Best open-source ${cat.name} tools`,
            doc?.description ?? cat.description,
            `${SITE_URL}/category/${slug}`
          ),
          itemListJsonLd(`${cat.name} tool reviews`, `${SITE_URL}/category/${slug}`, listItems),
          breadcrumbJsonLd([
            { name: "Home", url: SITE_URL },
            { name: cat.name, url: `${SITE_URL}/category/${slug}` },
          ]),
        ]}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: cat.name }]} />
      <div className="luxury-panel relative mt-6 aspect-[21/9] overflow-hidden rounded-3xl">
        <Image
          src={categoryCoverPath(slug as CategorySlug)}
          alt={categoryCoverAlt(cat.name)}
          fill
          className="object-cover"
          sizes="(max-width: 1200px) 100vw, 1200px"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
      </div>
      <header className="mt-8 max-w-3xl">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Best open-source {cat.name} tools for Windows domains
        </h1>
        <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">
          {doc?.description ?? cat.description}
        </p>
      </header>
      {doc?.content ? (
        <div className="prose prose-zinc mt-8 max-w-3xl dark:prose-invert prose-headings:scroll-mt-24 prose-a:text-emerald-700 dark:prose-a:text-emerald-400">
          <MDXContent source={doc.content} cacheKey={`cat-${slug}`} />
        </div>
      ) : null}

      <section className="mt-12" aria-labelledby="posts">
        <h2 id="posts" className="text-xl font-semibold">
          Reviews in this category
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {items.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
        {totalPages > 1 ? (
          <p className="mt-6 text-sm">
            <Link href={`/category/${slug}/page/2`} className="text-emerald-700 dark:text-emerald-400">
              Older reviews →
            </Link>
          </p>
        ) : null}
      </section>
    </div>
  );
}