import { StaticPage } from "@/components/layout/StaticPage";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Terms of use",
  description:
    "Terms of use for Listvero: our sysadmin tool guides are for information only, so test every tool in your own environment before production use.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <StaticPage title="Terms of use" crumbs={[{ label: "Home", href: "/" }, { label: "Terms" }]}>
      <p>
        Content on Listvero is provided for information only. You are responsible for testing tools in
        your environment before production deployment.
      </p>
      <p>
        Trademarks belong to their respective owners. Open-source licenses govern the software we
        review—not these editorial pages.
      </p>
    </StaticPage>
  );
}