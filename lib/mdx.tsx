import { compile, run } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import type { MDXComponents } from "mdx/types";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { mdxComponents } from "@/components/mdx/MDXComponents";

const compileCache = new Map<string, string>();

export async function compileMDX(source: string, cacheKey?: string) {
  if (cacheKey && compileCache.has(cacheKey)) {
    return compileCache.get(cacheKey)!;
  }
  const compiled = String(
    await compile(source, {
      outputFormat: "function-body",
      remarkPlugins: [remarkGfm],
      rehypePlugins: [
        rehypeSlug,
        [
          rehypeAutolinkHeadings,
          {
            behavior: "wrap",
            properties: { className: ["anchor-link"] },
          },
        ],
      ],
    })
  );
  if (cacheKey) compileCache.set(cacheKey, compiled);
  return compiled;
}

export async function MDXContent({
  source,
  cacheKey,
  components,
}: {
  source: string;
  cacheKey?: string;
  components?: MDXComponents;
}) {
  const code = await compileMDX(source, cacheKey);
  const { default: Content } = await run(code, {
    ...runtime,
    baseUrl: import.meta.url,
  });
  return <Content components={{ ...mdxComponents, ...components }} />;
}