import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

export function StaticPage({
  title,
  description,
  crumbs,
  children,
}: {
  title: string;
  description?: string;
  crumbs: Crumb[];
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-3xl">
      <Breadcrumbs items={crumbs} />
      <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">{title}</h1>
      {description ? (
        <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">{description}</p>
      ) : null}
      <div className="prose prose-zinc mt-8 max-w-none dark:prose-invert prose-headings:scroll-mt-24 prose-a:text-emerald-700 dark:prose-a:text-emerald-400">
        {children}
      </div>
    </div>
  );
}