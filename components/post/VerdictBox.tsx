import type { ReactNode } from "react";

export function VerdictBox({
  children,
  rating,
}: {
  children?: ReactNode;
  rating?: number;
}) {
  return (
    <aside className="my-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-900 dark:bg-emerald-950/40">
      <h2 className="mt-0 text-lg font-semibold text-emerald-900 dark:text-emerald-100">
        Verdict
        {rating ? (
          <span className="ml-2 text-sm font-normal text-emerald-800 dark:text-emerald-200">
            ({rating}/5)
          </span>
        ) : null}
      </h2>
      <div className="text-emerald-950 dark:text-emerald-50">{children}</div>
    </aside>
  );
}