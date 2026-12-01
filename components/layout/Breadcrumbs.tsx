import Link from "next/link";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-zinc-500 dark:text-zinc-400">
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((item, i) => (
          <li key={`${item.label}-${i}`} className="flex items-center gap-1">
            {i > 0 ? <span aria-hidden className="text-zinc-400">/</span> : null}
            {item.href ? (
              <Link
                href={item.href}
                className="hover:text-emerald-700 dark:hover:text-emerald-400"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-zinc-700 dark:text-zinc-200" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}