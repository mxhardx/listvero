import type { Metadata } from "next";
import { SITE_NAME, SITE_URL, SITE_DESCRIPTION, DEFAULT_OG_IMAGE } from "./constants";

const titleTemplate = "%s | Listvero";

export function buildMetadata({
  title,
  description,
  path = "",
  noIndex = false,
  images,
  type = "website",
}: {
  title: string;
  description: string;
  path?: string;
  noIndex?: boolean;
  images?: { url: string; width?: number; height?: number; alt?: string }[];
  type?: "website" | "article";
}): Metadata {
  const url = `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
  const ogImages = images?.length
    ? images
    : [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: title }];

  return {
    title: { default: title, template: titleTemplate },
    description,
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