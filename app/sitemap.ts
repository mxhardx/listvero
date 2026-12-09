import type { MetadataRoute } from "next";
import {
  getAllAlternatives,
  tagToSlug,
  getAllAuthors,
  getAllCompares,
  getAllPosts,
  getAllTags,
} from "@/lib/content";
import { CATEGORIES, SITE_URL } from "@/lib/constants";

const staticPaths = [
  "",
  "/about",
  "/how-we-test",
  "/contact",
  "/privacy",
  "/terms",
  "/disclaimer",
  "/affiliate-disclosure",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const compares = getAllCompares();
  const alternatives = getAllAlternatives();
  const tags = getAllTags();

  const entries: MetadataRoute.Sitemap = [
    ...staticPaths.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.6,
    })),
    ...CATEGORIES.map((c) => ({
      url: `${SITE_URL}/category/${c.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...posts.map((p) => ({
      url: `${SITE_URL}/tools/${p.slug}`,
      lastModified: new Date(p.updated),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...Array.from(new Set(tags.map(tagToSlug))).map((tag) => ({
      url: `${SITE_URL}/tags/${tag}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.5,
    })),
    ...compares.map((c) => ({
      url: `${SITE_URL}/compare/${c.slug}`,
      lastModified: new Date(c.updated),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...alternatives.map((a) => ({
      url: `${SITE_URL}/alternatives/${a.slug}`,
      lastModified: new Date(a.updated),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...getAllAuthors().map((a) => ({
      url: `${SITE_URL}/authors/${a.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];

  return entries;
}
