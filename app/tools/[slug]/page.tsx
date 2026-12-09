import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXContent } from "@/lib/mdx";
import {
  getAllPosts,
  getAuthorBySlug,
  getPostBySlug,
  getPrevNextPost,
  getRelatedPosts,
} from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { TableOfContents } from "@/components/post/TableOfContents";
import { AuthorBox } from "@/components/post/AuthorBox";
import { PostCard } from "@/components/post/PostCard";
import { AdSlot } from "@/components/ads/AdSlot";
import { JsonLdScript } from "@/components/JsonLdScript";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  softwareApplicationJsonLd,
} from "@/lib/json-ld";
import { extractToc } from "@/lib/toc";
import { CATEGORIES, SITE_URL } from "@/lib/constants";
import { starCountLabel } from "@/lib/stars";
import { CoverImage } from "@/components/media/CoverImage";
import { postCoverAlt, resolvePostCover } from "@/lib/images";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  const cover = resolvePostCover(post);
  return buildMetadata({
    title: post.title,
    seoTitle: post.seoTitle,
    description: post.description,
    seoDescription: post.seoDescription,
    path: `/tools/${post.slug}`,
    type: "article",
    images: [
      {
        url: `${SITE_URL}${cover}`,
        width: 1200,
        height: 675,
        alt: postCoverAlt(post.title, post.repoName),
      },
      {
        url: `${SITE_URL}/tools/${post.slug}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: post.title,
      },
    ],
  });
}

export default async function ToolPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const author = getAuthorBySlug(post.author);
  const category = CATEGORIES.find((c) => c.slug === post.category);
  const toc = extractToc(post.content);
  const related = getRelatedPosts(post);
  const { prev, next } = getPrevNextPost(slug);

  const jsonLd = [
    articleJsonLd(post, author?.name ?? "Listvero Editorial"),
    softwareApplicationJsonLd(post),
    breadcrumbJsonLd([
      { name: "Home", url: SITE_URL },
      { name: category?.name ?? "Category", url: `${SITE_URL}/category/${post.category}` },
      { name: post.title, url: `${SITE_URL}/tools/${post.slug}` },
    ]),
    faqJsonLd(post.faq),
  ].filter(Boolean);

  return (
    <article>
      <JsonLdScript data={jsonLd as object[]} />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: category?.name ?? post.category, href: `/category/${post.category}` },
          { label: post.title },
        ]}
      />
      <div className="luxury-panel overflow-hidden rounded-3xl">
        <CoverImage
          src={resolvePostCover(post)}
          alt={postCoverAlt(post.title, post.repoName)}
          priority
          aspect="wide"
          sizes="(max-width: 1200px) 100vw, 1200px"
        />
      </div>

      <header className="mt-8 max-w-3xl">
        <p className="text-sm text-zinc-500">
          Updated{" "}
          <time dateTime={post.updated}>
            {new Date(post.updated).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
          {" · "}
          {post.readingMinutes} min read
        </p>
        <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
          {post.title}
        </h1>
        <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">{post.description}</p>
        <p className="mt-4 text-sm text-zinc-500">
          <a
            href={post.repoUrl}
            className="text-accent hover:underline"
            rel="noopener noreferrer"
            target="_blank"
          >
            {post.repoOwner}/{post.repoName}
          </a>
          {starCountLabel(post.stars)} · {post.license}
        </p>
      </header>

      <AdSlot slot="post-top" />

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_240px]">
        <div className="prose prose-zinc max-w-none min-w-0 dark:prose-invert prose-headings:scroll-mt-24 prose-a:text-emerald-700 dark:prose-a:text-emerald-400">
          <MDXContent source={post.content} cacheKey={post.slug} />
        </div>
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-6">
            <TableOfContents items={toc} />
          </div>
        </aside>
      </div>

      {author ? <AuthorBox author={author} /> : null}

      <section className="mt-12" aria-labelledby="related">
        <h2 id="related" className="text-lg font-semibold">
          Related reviews
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {related.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </section>

      <nav className="mt-10 flex flex-col justify-between gap-4 border-t border-zinc-200 pt-6 text-sm sm:flex-row dark:border-zinc-800">
        {prev ? (
          <Link href={`/tools/${prev.slug}`} className="text-emerald-700 dark:text-emerald-400">
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/tools/${next.slug}`} className="text-right text-emerald-700 dark:text-emerald-400">
            {next.title} →
          </Link>
        ) : null}
      </nav>
    </article>
  );
}