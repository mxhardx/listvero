import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import {
  alternativesFrontmatterSchema,
  authorFrontmatterSchema,
  categoryFrontmatterSchema,
  compareFrontmatterSchema,
  postFrontmatterSchema,
  type AlternativesFrontmatter,
  type AuthorFrontmatter,
  type CategoryFrontmatter,
  type CompareFrontmatter,
  type PostFrontmatter,
} from "./schema";

const contentDir = path.join(process.cwd(), "content");

function isProductionBuild() {
  return process.env.NODE_ENV === "production";
}

function readMdxFiles(dir: string): { slug: string; file: string; fullPath: string }[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((file) => ({
      slug: file.replace(/\.mdx$/, ""),
      file,
      fullPath: path.join(dir, file),
    }));
}

export type Post = PostFrontmatter & {
  content: string;
  readingMinutes: number;
};

export type Author = AuthorFrontmatter;
export type CategoryDoc = CategoryFrontmatter & { content: string };
export type CompareDoc = CompareFrontmatter & { content: string; readingMinutes: number };
export type AlternativesDoc = AlternativesFrontmatter & { content: string };

function parsePost(filePath: string, slug: string): Post | null {
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const parsed = postFrontmatterSchema.safeParse({ ...data, slug: data.slug ?? slug });
  if (!parsed.success) {
    console.error(`Invalid post frontmatter: ${filePath}`, parsed.error.flatten());
    return null;
  }
  if (isProductionBuild() && parsed.data.draft) return null;
  const stats = readingTime(content);
  return {
    ...parsed.data,
    content,
    readingMinutes: Math.ceil(stats.minutes),
  };
}

export function getAllPosts(): Post[] {
  const dir = path.join(contentDir, "posts");
  return readMdxFiles(dir)
    .map(({ fullPath, slug }) => parsePost(fullPath, slug))
    .filter((p): p is Post => p !== null)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string): Post | undefined {
  const file = path.join(contentDir, "posts", `${slug}.mdx`);
  if (!fs.existsSync(file)) return undefined;
  const post = parsePost(file, slug);
  return post ?? undefined;
}

export function getPostsByCategory(category: string): Post[] {
  return getAllPosts().filter((p) => p.category === category);
}

export function getPostsByTag(tag: string): Post[] {
  const normalized = tag.toLowerCase();
  return getAllPosts().filter((p) =>
    p.tags.some((t) => t.toLowerCase() === normalized)
  );
}

export function getPostsByAuthor(authorSlug: string): Post[] {
  return getAllPosts().filter((p) => p.author === authorSlug);
}

export function getRelatedPosts(post: Post, limit = 4): Post[] {
  return getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({
      post: p,
      score:
        (p.category === post.category ? 3 : 0) +
        p.tags.filter((t) => post.tags.includes(t)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ post }) => post);
}

export function getAllTags(): string[] {
  const tags = new Set<string>();
  getAllPosts().forEach((p) => p.tags.forEach((t) => tags.add(t)));
  return Array.from(tags).sort();
}

export function getAllAuthors(): Author[] {
  const dir = path.join(contentDir, "authors");
  return readMdxFiles(dir).map(({ fullPath }) => {
    const raw = fs.readFileSync(fullPath, "utf8");
    const { data } = matter(raw);
    return authorFrontmatterSchema.parse(data);
  });
}

export function getAuthorBySlug(slug: string): Author | undefined {
  return getAllAuthors().find((a) => a.slug === slug);
}

export function getCategoryDoc(slug: string): CategoryDoc | undefined {
  const file = path.join(contentDir, "categories", `${slug}.mdx`);
  if (!fs.existsSync(file)) return undefined;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  const parsed = categoryFrontmatterSchema.parse(data);
  return { ...parsed, content };
}

export function getAllCategoryDocs(): CategoryDoc[] {
  const dir = path.join(contentDir, "categories");
  return readMdxFiles(dir).map(({ fullPath, slug }) => {
    const raw = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(raw);
    const parsed = categoryFrontmatterSchema.parse({ ...data, slug: data.slug ?? slug });
    return { ...parsed, content };
  });
}

export function getCompareBySlug(slug: string): CompareDoc | undefined {
  const file = path.join(contentDir, "compare", `${slug}.mdx`);
  if (!fs.existsSync(file)) return undefined;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  const parsed = compareFrontmatterSchema.safeParse({ ...data, slug: data.slug ?? slug });
  if (!parsed.success) return undefined;
  if (isProductionBuild() && parsed.data.draft) return undefined;
  const stats = readingTime(content);
  return { ...parsed.data, content, readingMinutes: Math.ceil(stats.minutes) };
}

export function getAllCompares(): CompareDoc[] {
  const dir = path.join(contentDir, "compare");
  return readMdxFiles(dir)
    .map(({ slug }) => getCompareBySlug(slug))
    .filter((c): c is CompareDoc => c !== undefined);
}

export function getAlternativesBySlug(slug: string): AlternativesDoc | undefined {
  const file = path.join(contentDir, "alternatives", `${slug}.mdx`);
  if (!fs.existsSync(file)) return undefined;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  const parsed = alternativesFrontmatterSchema.safeParse({ ...data, slug: data.slug ?? slug });
  if (!parsed.success) return undefined;
  if (isProductionBuild() && parsed.data.draft) return undefined;
  return { ...parsed.data, content };
}

export function getAllAlternatives(): AlternativesDoc[] {
  const dir = path.join(contentDir, "alternatives");
  return readMdxFiles(dir)
    .map(({ slug }) => getAlternativesBySlug(slug))
    .filter((a): a is AlternativesDoc => a !== undefined);
}

export function getRepoOfTheDay(): Post {
  const posts = getAllPosts();
  if (posts.length === 0) throw new Error("No posts");
  const dayIndex =
    Math.floor(
      (Date.now() - new Date("2024-01-01").getTime()) / (1000 * 60 * 60 * 24)
    ) % posts.length;
  return posts[dayIndex]!;
}

export function getPrevNextPost(slug: string): {
  prev: Post | null;
  next: Post | null;
} {
  const posts = getAllPosts();
  const idx = posts.findIndex((p) => p.slug === slug);
  return {
    prev: idx > 0 ? posts[idx - 1]! : null,
    next: idx >= 0 && idx < posts.length - 1 ? posts[idx + 1]! : null,
  };
}

export function paginate<T>(items: T[], page: number, perPage: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * perPage;
  return {
    items: items.slice(start, start + perPage),
    currentPage,
    totalPages,
    totalItems: items.length,
  };
}
/** URL-safe slug for a tag, e.g. "process explorer" -> "process-explorer". */
export function tagToSlug(tag: string): string {
  return tag
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Resolve a /tags/[tag] route param to the posts for that tag.
 * Matches on the hyphenated slug, so "active directory" and "active-directory"
 * share one page. Falls back to a literal (decoded) tag match.
 */
export function getPostsForTagParam(param: string): { label: string; posts: Post[] } {
  let decoded = param;
  try {
    decoded = decodeURIComponent(param);
  } catch {
    // keep raw param
  }
  const slug = tagToSlug(decoded);
  const posts = getAllPosts().filter((p) => p.tags.some((t) => tagToSlug(t) === slug));
  const all = getAllTags();
  const label =
    all.find((t) => t.toLowerCase() === slug) ??
    all.find((t) => tagToSlug(t) === slug) ??
    decoded;
  return { label, posts };
}
