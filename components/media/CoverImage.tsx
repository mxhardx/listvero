import Image from "next/image";
import { cn } from "@/lib/cn";

type CoverImageProps = {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
  aspect?: "video" | "wide" | "og";
};

const aspectClass = {
  video: "aspect-video",
  wide: "aspect-[16/10]",
  og: "aspect-[1200/630]",
};

export function CoverImage({
  src,
  alt,
  priority = false,
  className,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  aspect = "video",
}: CoverImageProps) {
  return (
    <div className={cn("relative overflow-hidden bg-zinc-900", aspectClass[aspect], className)}>
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
        sizes={sizes}
        priority={priority}
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-zinc-950/20 to-transparent"
        aria-hidden
      />
    </div>
  );
}