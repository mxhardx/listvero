import type { Metadata } from "next";
import { SITE_NAME, SITE_URL, SITE_DESCRIPTION, DEFAULT_OG_IMAGE } from "./constants";

const TITLE_SUFFIX = " | Listvero";
/** Bing flags rendered <title> tags over ~70 chars; keep some margin. */
export const MAX_RENDERED_TITLE = 65;

export function buildMetadata({
  title,
  seoTitle,
  seoDescription,
  description,
  path = "",
  noIndex = false,
  images,
  type = "website",
}: {
  title: string;
  /** Optional shorter <title> for search results; OG/Twitter keep `title`. */
  seoTitle?: string;
  /** Optional <meta name="description"> override; OG/Twitter keep `description`. */
  seoDescription?: string;
  description: string;
  path?: string;
  noIndex?: boolean;
  images?: { url: string; width?: number; height?: number; alt?: string }[];
  type?: "website" | "article";
}): Metadata {
  const url = `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
  const searchTitle = seoTitle ?? title;
  const metaDescription = seoDescription ?? description;
  // Drop the " | Listvero" suffix when it would push the rendered <title> past the limit.
  const renderedTitle =
    searchTitle.length + TITLE_SUFFIX.length <= MAX_RENDERED_TITLE
      ? `${searchTitle}${TITLE_SUFFIX}`
      : searchTitle;

  const ogImages = images?.length
    ? images
    : [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: title }];

  return {
    // absolute: ignore the layout template, since renderedTitle already includes
    // the suffix when it fits.
    title: { absolute: renderedTitle },
    description: metaDescription,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: url,
      languages: { "en-US": url, en: url },
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type,
      url,
      siteName: SITE_NAME,
      title,
      description,
      locale: "en_US",
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImages.map((i) => i.url),
    },
  };
}

export const defaultMetadata: Metadata = buildMetadata({
  title: `${SITE_NAME} — Open-source tools for Windows domain sysadmins`,
  description: SITE_DESCRIPTION,
  path: "/",
});