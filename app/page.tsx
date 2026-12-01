import Link from "next/link";
import Image from "next/image";
import { PostCard } from "@/components/post/PostCard";
import { CategoryCard } from "@/components/category/CategoryCard";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { getAllPosts, getRepoOfTheDay } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { CATEGORIES, SITE_TAGLINE, SITE_URL } from "@/lib/constants";
import { HERO_IMAGE } from "@/lib/images";

export const metadata = buildMetadata({
  title: "Listvero — Open-source tools for Windows domain sysadmins",
  description:
    "Hands-on reviews of open-source GitHub tools for Active Directory, Group Policy, PowerShell, monitoring, and security on corporate Windows networks.",
  path: "/",
  images: [{ url: `${SITE_URL}${HERO_IMAGE}`, width: 1600, height: 900, alt: "Listvero editorial hero" }],
});

export default function HomePage() {
  const posts = getAllPosts();
  const latest = posts.slice(0, 6);
  const featured = getRepoOfTheDay();

  return (
    <div className="space-y-16">
      <section className="relative overflow-hidden rounded-3xl border border-line luxury-panel">
        <div className="absolute inset-0">
          <Image
            src={HERO_IMAGE}
            alt="Editorial hero: open-source Windows domain sysadmin tool reviews on Listvero"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/92 via-zinc-950/70 to-zinc-950/35" />
        </div>
        <div className="relative px-6 py-14 sm:px-10 sm:py-20 lg:max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-accent">
            Enterprise Windows domains
          </p>
          <h1 className="font-display mt-4 text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {SITE_TAGLINE}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-zinc-200 sm:text-lg">
            Luxury-grade editorial reviews with install paths, AD permissions, Intune packaging, and
            rollback—written for sysadmins who sign the change ticket.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/category/active-directory"
              className="rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-zinc-950 hover:bg-accent/90"
            >
              Browse categories
            </Link>
            <Link
              href="/how-we-test"
              className="rounded-full border border-white/25 bg-white/5 px-6 py-2.5 text-sm font-medium text-white backdrop-blur hover:bg-white/10"
            >
              How we test
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="repo-of-day">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-accent">Featured</p>
            <h2 id="repo-of-day" className="font-display text-2xl font-semibold text-foreground sm:text-3xl">
              Repo of the day
            </h2>
          </div>
        </div>
        <PostCard post={featured} featured />
      </section>

      <section aria-labelledby="latest-reviews">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-accent">Library</p>
            <h2 id="latest-reviews" className="font-display text-2xl font-semibold text-foreground sm:text-3xl">
              Latest reviews
            </h2>
          </div>
          <Link href="/search" className="text-sm text-accent hover:underline">
            Search all tools
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      <section aria-labelledby="categories">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-accent">Discover</p>
          <h2 id="categories" className="font-display text-2xl font-semibold text-foreground sm:text-3xl">
            Categories
          </h2>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat) => (
            <CategoryCard key={cat.slug} slug={cat.slug} name={cat.name} description={cat.description} />
          ))}
        </div>
      </section>

      <NewsletterSignup />
    </div>
  );
}