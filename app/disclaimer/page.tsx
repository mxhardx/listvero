import { StaticPage } from "@/components/layout/StaticPage";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Disclaimer",
  description:
    "Listvero editorial disclaimer: tool reviews reflect testing at the updated date, software changes fast, and we accept no liability for outages.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <StaticPage title="Disclaimer" crumbs={[{ label: "Home", href: "/" }, { label: "Disclaimer" }]}>
      <p>
        Reviews reflect hands-on testing at the time of the <strong>Updated</strong> date. Software
        changes quickly; verify steps against current documentation.
      </p>
      <p>
        Listvero provides no warranty and is not liable for outages, data loss, or security incidents
        arising from use of third-party tools.
      </p>
    </StaticPage>
  );
}