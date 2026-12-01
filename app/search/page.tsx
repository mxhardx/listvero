import { buildMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SearchClient } from "@/components/search/SearchClient";

export const metadata = buildMetadata({
  title: "Search reviews",
  description: "Search Listvero reviews of open-source GitHub tools for Windows domain administrators.",
  path: "/search",
  noIndex: true,
});

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  return (
    <div>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Search" }]} />
      <h1 className="text-3xl font-bold">Search</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        Client-side search across published tool reviews (not indexed by robots).
      </p>
      <div className="mt-8">
        <SearchClient initialQuery={q ?? ""} />
      </div>
    </div>
  );
}