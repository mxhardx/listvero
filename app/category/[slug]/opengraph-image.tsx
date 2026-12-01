import { CATEGORIES } from "@/lib/constants";
import { ogImageResponse } from "@/lib/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  return ogImageResponse({
    title: cat ? `Best open-source ${cat.name} tools` : "Category",
    subtitle: "Reviews for corporate Windows domains",
    badge: "Category hub",
  });
}