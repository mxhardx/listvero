import { StaticPage } from "@/components/layout/StaticPage";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Affiliate disclosure",
  description: "How Listvero handles affiliate links and sponsored placements.",
  path: "/affiliate-disclosure",
});

export default function AffiliateDisclosurePage() {
  return (
    <StaticPage
      title="Affiliate disclosure"
      crumbs={[{ label: "Home", href: "/" }, { label: "Affiliate disclosure" }]}
    >
      <p>
        Some outbound links may use affiliate parameters if we enable advertising in the future. Ratings
        are never sold. Sponsored placements, if any, will be labeled clearly at the top of the page.
      </p>
      <p>
        Optional Google AdSense slots render only when <code>NEXT_PUBLIC_ADSENSE_ID</code> is set.
      </p>
    </StaticPage>
  );
}