import { starCountLabel } from "@/lib/stars";
import Link from "next/link";
import type { Post } from "@/lib/content";
import { CATEGORIES } from "@/lib/constants";
import { CoverImage } from "@/components/media/CoverImage";
import { postCoverAlt, resolvePostCover } from "@/lib/images";

export function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  const categoryName =
    CATEGORIES.find((c) => c.slug === post.category)?.name ?? post.category;
  const cover = resolvePostCover(post);
  const alt = postCoverAlt(post.title, post.repoName);

  return (
    <article
      className={
        featured
          ? "group luxury-panel overflow-hidden rounded-2xl"
          : "group luxury-panel overflow-hidden rounded-2xl transition hover:border-accent/40"
      }
    >
      <Link href={`/tools/${post.slug}`} className="block">
        <CoverImage
          src={cover}
          alt={alt}
          priority={featured}
          aspect={featured ? "wide" : "video"}
          sizes={featured ? "(max-width: 1200px) 100vw, 1200px" : "(max-width: 768px) 100vw, 400px"}
        />
        <div className={featured ? "space-y-3 p-6 sm:p-8" : "space-y-2 p-5"}>
          <div className="flex flex-wrap items-center gap-2">
            <p
              className={
                featured
                  ? "text-[11px] font-semibold uppercase tracking-[0.2em] text-accent"
                  : "text-[10px] font-semibold uppercase tracking-[0.18em] text-accent"
              }
            >
              {categoryName}
            </p>
            <span className="rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 text-[10px] font-medium text-accent">
              {post.rating}/5
            </span>
          </div>
          <h2
            className={
              featured
                ? "font-display text-2xl font-semibold leading-tight text-zinc-900 sm:text-3xl dark:text-zinc-50"
                : "font-display text-xl font-semibold leading-snug text-zinc-900 dark:text-zinc-50"
            }
          >
            {post.title}
          </h2>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{post.description}</p>
          <p className="text-xs tracking-wide text-zinc-500">
            {post.readingMinutes} min read · {post.repoName}
            {starCountLabel(post.stars, "card") ?? ""}
          </p>
        </div>
      </Link>
    </article>
  );
}