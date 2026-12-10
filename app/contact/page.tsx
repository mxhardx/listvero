import { StaticPage } from "@/components/layout/StaticPage";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Contact Listvero to report a correction, suggest a sysadmin tool for review or ask about partnerships. Email us with the page URL and section.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <StaticPage title="Contact" crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}>
      <p>
        Corrections are welcome—especially if install steps or permission requirements changed in a
        recent release. Email{" "}
        <a href="mailto:hello@listvero.com">hello@listvero.com</a> with the review URL and the
        section to update.
      </p>
      <p>
        We do not accept payment for ratings. See <a href="/affiliate-disclosure">Affiliate disclosure</a>{" "}
        and <a href="/disclaimer">Disclaimer</a>.
      </p>
    </StaticPage>
  );
}