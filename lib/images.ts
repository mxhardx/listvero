import type { CategorySlug } from "./constants";

/** Public URL path (no domain) for a tool review cover — swap file when you have real art. */
export function postCoverPath(slug: string, category: string) {
  return `/images/covers/${slug}-${category}-windows-tool-review.jpg`;
}

export function categoryCoverPath(slug: CategorySlug) {
  return `/images/categories/${slug}-open-source-windows-domain-hub.jpg`;
}

export const HERO_IMAGE = "/images/hero/listvero-luxury-sysadmin-editorial-hero.jpg";
export const DEFAULT_SHARE_IMAGE = "/images/brand/listvero-og-editorial-placeholder.jpg";

export function postCoverAlt(title: string, repoName: string) {
  return `${title} — ${repoName} review for Windows domain administrators`;
}

export function categoryCoverAlt(name: string) {
  return `Best open-source ${name} tools for corporate Active Directory networks`;
}

export function resolvePostCover(post: { slug: string; category: string; coverImage?: string }) {
  return post.coverImage ?? postCoverPath(post.slug, post.category);
}