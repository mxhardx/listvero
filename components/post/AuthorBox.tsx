import Link from "next/link";
import type { Author } from "@/lib/content";

export function AuthorBox({ author }: { author: Author }) {
  return (
    <aside className="mt-10 rounded-xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-900/40">
      <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Reviewed by</p>
      <p className="mt-1 font-semibold text-zinc-900 dark:text-zinc-50">
        <Link href={`/authors/${author.slug}`} className="hover:text-emerald-700 dark:hover:text-emerald-400">
          {author.name}
        </Link>
      </p>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">{author.title}</p>
      <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">{author.bio}</p>
    </aside>
  );
}