import Link from "next/link";
import { SITE_NAME } from "@/lib/constants";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/affiliate-disclosure", label: "Affiliate disclosure" },
  { href: "/feed.xml", label: "RSS" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-surface/60">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <p className="font-display text-2xl font-semibold text-foreground">{SITE_NAME}</p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Independent reviews of open-source GitHub tools for corporate Windows domains—install,
              permissions, rollback.
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-zinc-700 underline-offset-4 hover:text-accent hover:underline dark:text-zinc-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-10 border-t border-line pt-6 text-xs text-zinc-500">
          © {new Date().getFullYear()} {SITE_NAME}. Placeholder imagery—replace with licensed assets when ready.
        </p>
      </div>
    </footer>
  );
}