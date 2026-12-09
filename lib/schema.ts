import { z } from "zod";
import { CATEGORIES, type CategorySlug } from "./constants";

const categorySlugs = CATEGORIES.map((c) => c.slug) as [CategorySlug, ...CategorySlug[]];

const installMethodsEnum = z.enum([
  "winget",
  "choco",
  "scoop",
  "powershell",
  "msi",
  "GPO",
  "Intune",
]);

export const faqSchema = z.object({
  q: z.string(),
  a: z.string(),
});

export const postFrontmatterSchema = z.object({
  seoTitle: z.string().max(65).optional(),
  seoDescription: z.string().min(70).max(160).optional(),
  title: z.string(),
  slug: z.string(),
  description: z.string().min(100).max(200),
  date: z.string(),
  updated: z.string(),
  author: z.string(),
  category: z.enum(categorySlugs),
  tags: z.array(z.string()).default([]),
  repoUrl: z.string().url(),
  repoOwner: z.string(),
  repoName: z.string(),
  stars: z.number().int().nonnegative(),
  license: z.string(),
  latestVersion: z.string(),
  lastCommit: z.string(),
  language: z.string(),
  platforms: z.array(z.string()).default(["Windows"]),
  installMethods: z.array(installMethodsEnum).default([]),
  verdict: z.string(),
  rating: z.number().min(1).max(5),
  pros: z.array(z.string()),
  cons: z.array(z.string()),
  alternatives: z.array(z.string()).default([]),
  paidAlternativesItReplaces: z.array(z.string()).default([]),
  faq: z.array(faqSchema).default([]),
  coverImage: z.string().optional(),
  draft: z.boolean().default(false),
});

export type PostFrontmatter = z.infer<typeof postFrontmatterSchema>;

export const authorFrontmatterSchema = z.object({
  name: z.string(),
  slug: z.string(),
  title: z.string(),
  bio: z.string(),
  avatar: z.string().optional(),
  github: z.string().url().optional(),
  linkedin: z.string().url().optional(),
});

export type AuthorFrontmatter = z.infer<typeof authorFrontmatterSchema>;

export const categoryFrontmatterSchema = z.object({
  slug: z.enum(categorySlugs),
  title: z.string(),
  description: z.string(),
  intro: z.string(),
});

export type CategoryFrontmatter = z.infer<typeof categoryFrontmatterSchema>;

export const compareFrontmatterSchema = z.object({
  seoTitle: z.string().max(65).optional(),
  seoDescription: z.string().min(70).max(160).optional(),
  title: z.string(),
  slug: z.string(),
  description: z.string(),
  date: z.string(),
  updated: z.string(),
  toolA: z.string(),
  toolB: z.string(),
  faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
  draft: z.boolean().default(false),
});

export type CompareFrontmatter = z.infer<typeof compareFrontmatterSchema>;

export const alternativesFrontmatterSchema = z.object({
  seoTitle: z.string().max(65).optional(),
  seoDescription: z.string().min(70).max(160).optional(),
  title: z.string(),
  slug: z.string(),
  paidTool: z.string(),
  description: z.string(),
  date: z.string(),
  updated: z.string(),
  recommendedSlugs: z.array(z.string()),
  draft: z.boolean().default(false),
});

export type AlternativesFrontmatter = z.infer<typeof alternativesFrontmatterSchema>;