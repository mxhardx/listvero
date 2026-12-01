import Link from "next/link";
import Image from "next/image";
import { categoryCoverAlt, categoryCoverPath } from "@/lib/images";
import type { CategorySlug } from "@/lib/constants";

export function CategoryCard({
  slug,
  name,
  description,
}: {
  slug: CategorySlug;
  name: string;
  description: string;
}) {
  const src = categoryCoverPath(slug);
  const alt = categoryCoverAlt(name);

  return (
    <Link
      href={`/category/${slug}`}
      className="group luxury-panel relative overflow-hidden rounded-2xl"
    >
      <div className="relative aspect-[4/3]">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, 400px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">Category</p>
          <h3 className="font-display mt-1 text-xl font-semibold text-white">{name}</h3>
          <p className="mt-2 line-clamp-2 text-sm text-zinc-300">{description}</p>
        </div>
      </div>
    </Link>
  );
}