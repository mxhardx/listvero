import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { CodeBlock } from "./CodeBlock";
import { VerdictBox } from "../post/VerdictBox";
import { SafeProductionBox } from "../post/SafeProductionBox";

export const mdxComponents: MDXComponents = {
  a: ({ href, children, ...props }) => {
    const isInternal = href?.startsWith("/");
    if (isInternal && href) {
      return (
        <Link href={href} className="text-emerald-700 underline underline-offset-2 dark:text-emerald-400" {...props}>
          {children}
        </Link>
      );
    }
    return (
      <a
        href={href}
        className="text-emerald-700 underline underline-offset-2 dark:text-emerald-400"
        rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
        target={href?.startsWith("http") ? "_blank" : undefined}
        {...props}
      >
        {children}
      </a>
    );
  },
  h2: (props) => (
    <h2 className="mt-10 scroll-mt-24 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50" {...props} />
  ),
  h3: (props) => (
    <h3 className="mt-8 scroll-mt-24 text-xl font-semibold text-zinc-900 dark:text-zinc-50" {...props} />
  ),
  p: (props) => <p className="my-4 leading-7 text-zinc-700 dark:text-zinc-300" {...props} />,
  ul: (props) => <ul className="my-4 list-disc space-y-2 pl-6 text-zinc-700 dark:text-zinc-300" {...props} />,
  ol: (props) => <ol className="my-4 list-decimal space-y-2 pl-6 text-zinc-700 dark:text-zinc-300" {...props} />,
  li: (props) => <li className="leading-7" {...props} />,
  table: (props) => (
    <div className="my-6 overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm" {...props} />
    </div>
  ),
  th: (props) => (
    <th className="border border-zinc-200 bg-zinc-50 px-3 py-2 font-semibold dark:border-zinc-700 dark:bg-zinc-900" {...props} />
  ),
  td: (props) => (
    <td className="border border-zinc-200 px-3 py-2 dark:border-zinc-700" {...props} />
  ),
  code: ({ className, children, ...props }) => {
    const isBlock = className?.includes("language-");
    if (isBlock) {
      return (
        <code className={className} {...props}>
          {children}
        </code>
      );
    }
    return (
      <code
        className="rounded bg-zinc-100 px-1.5 py-0.5 text-sm text-zinc-800 dark:bg-zinc-800 dark:text-zinc-100"
        {...props}
      >
        {children}
      </code>
    );
  },
  pre: ({ children, ...props }) => <CodeBlock {...props}>{children}</CodeBlock>,
  VerdictBox,
  SafeProductionBox,
  blockquote: (props) => (
    <blockquote
      className="my-6 border-l-4 border-emerald-500 pl-4 italic text-zinc-600 dark:text-zinc-400"
      {...props}
    />
  ),
};