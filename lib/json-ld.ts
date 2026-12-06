import { SITE_NAME, SITE_URL, SITE_DESCRIPTION } from "./constants";
import type { Post } from "./content";
import { resolvePostCover } from "./images";
import type { AuthorFrontmatter } from "./schema";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/icon`,
    description: SITE_DESCRIPTION,
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbJsonLd(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function articleJsonLd(post: Post, authorName: string) {
  return {
    "@context": "https://schema.org",
    "@type": ["Article", "TechArticle"],
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated,
    url: `${SITE_URL}/tools/${post.slug}`,
    inLanguage: "en-US",
    keywords: post.tags.join(", "),
    author: { "@type": "Person", name: authorName },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/icon` },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/tools/${post.slug}`,
    },
    image: [
      `${SITE_URL}${resolvePostCover(post)}`,
      `${SITE_URL}/tools/${post.slug}/opengraph-image`,
    ],
  };
}

export function softwareApplicationJsonLd(post: Post) {
  const base: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: post.repoName,
    description: post.description,
    url: post.repoUrl,
    applicationCategory: "BusinessApplication",
    operatingSystem: (post.platforms?.length ? post.platforms : ["Windows"]).join(", "),
    downloadUrl: post.repoUrl,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };
  // Only emit a version when it looks like a real one (no placeholders).
  if (/\d/.test(post.latestVersion)) base.softwareVersion = post.latestVersion;
  return base;
}

export function faqJsonLd(faq: { q: string; a: string }[]) {
  if (!faq.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function personJsonLd(author: AuthorFrontmatter) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: author.name,
    jobTitle: author.title,
    description: author.bio,
    url: `${SITE_URL}/authors/${author.slug}`,
    sameAs: [author.github, author.linkedin].filter(Boolean),
  };
}

export function itemListJsonLd(
  name: string,
  url: string,
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    url,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: item.url,
    })),
  };
}

export function techArticleJsonLd({
  title,
  description,
  url,
  datePublished,
  dateModified,
}: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: title,
    description,
    datePublished,
    dateModified,
    url,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

export function collectionPageJsonLd(name: string, description: string, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url,
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
  };
}
