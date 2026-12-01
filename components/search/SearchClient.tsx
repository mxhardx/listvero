"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";

type SearchRecord = {
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  repoName: string;
};

export function SearchClient({ initialQuery = "" }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [index, setIndex] = useState<SearchRecord[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch("/search-index.json")
      .then((r) => r.json())
      .then((data) => {
        setIndex(data);
        setLoaded(true);
      })
      .catch(() => setLoaded(true));
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return index
      .map((item) => {
        const haystack = [
          item.title,
          item.description,
          item.category,
          item.repoName,
          ...item.tags,
        ]
          .join(" ")
          .toLowerCase();
        const score = haystack.includes(q)
          ? 3
          : q.split(/\s+/).filter((w) => haystack.includes(w)).length;
        return { item, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 30)
      .map((r) => r.item);
  }, [index, query]);

  const onSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
  }, []);

  return (
    <div>
      <form onSubmit={onSubmit} className="max-w-xl">
        <label htmlFor="search" className="sr-only">
          Search reviews
        </label>
        <input
          id="search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by tool name, tag, or category…"
          className="w-full rounded-xl border border-zinc-300 px-4 py-3 text-base dark:border-zinc-700 dark:bg-zinc-900"
          autoComplete="off"
        />
      </form>
      {!loaded ? <p className="mt-4 text-sm text-zinc-500">Loading index…</p> : null}
      <ul className="mt-8 space-y-4">
        {results.map((item) => (
          <li key={item.slug} className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
            <Link href={`/tools/${item.slug}`} className="font-semibold text-emerald-700 dark:text-emerald-400">
              {item.title}
            </Link>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{item.description}</p>
          </li>
        ))}
      </ul>
      {loaded && query && results.length === 0 ? (
        <p className="mt-6 text-sm text-zinc-500">No matches for “{query}”.</p>
      ) : null}
    </div>
  );
}