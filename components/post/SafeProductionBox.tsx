import type { ReactNode } from "react";

export function SafeProductionBox({
  status = "yes",
  children,
}: {
  status?: "yes" | "caution" | "no";
  children?: ReactNode;
}) {
  const styles = {
    yes: "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-100",
    caution:
      "border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-100",
    no: "border-red-300 bg-red-50 text-red-950 dark:border-red-900 dark:bg-red-950/30 dark:text-red-100",
  }[status];

  const label = {
    yes: "Safe in production?",
    caution: "Safe in production?",
    no: "Safe in production?",
  }[status];

  const badge = {
    yes: "Yes—with standard change control",
    caution: "Use with caution",
    no: "Not recommended for production",
  }[status];

  return (
    <aside className={`my-6 rounded-xl border p-5 ${styles}`}>
      <p className="text-xs font-semibold uppercase tracking-wide opacity-80">{label}</p>
      <p className="mt-1 text-base font-semibold">{badge}</p>
      {children ? <div className="mt-2 text-sm leading-relaxed opacity-90">{children}</div> : null}
    </aside>
  );
}