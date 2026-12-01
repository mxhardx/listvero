import Link from "next/link";
import Image from "next/image";
import { ThemeToggle } from "../theme/ThemeToggle";
import { SITE_NAME } from "@/lib/constants";

const nav = [
  { href: "/category/active-directory", label: "Categories" },
  { href: "/search", label: "Search" },
  { href: "/how-we-test", label: "How we test" },
  { href: "/about", label: "About" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 font-display text-lg font-semibold tracking-tight text-foreground"
        >
          <span className="relative h-9 w-9 overflow-hidden rounded-full ring-1 ring-accent/40">
            <Image src="/logo.svg" alt="" width={36} height={36} className="h-full w-full" aria-hidden />
          </span>
          <span>{SITE_NAME}</span>
        </Link>
        <nav
          className="hidden items-center gap-8 text-sm font-medium text-zinc-600 md:flex dark:text-zinc-300"
          aria-label="Main"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/search"
            className="rounded-full border border-line px-4 py-1.5 text-sm text-zinc-700 md:hidden dark:text-zinc-200"
          >
            Search
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}