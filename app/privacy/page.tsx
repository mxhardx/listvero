import { StaticPage } from "@/components/layout/StaticPage";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Privacy policy",
  description:
    "Listvero privacy policy: how we handle Google Analytics with cookie consent, newsletter email addresses and standard hosting logs on Vercel.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <StaticPage title="Privacy policy" crumbs={[{ label: "Home", href: "/" }, { label: "Privacy" }]}>
      <p>Last updated: December 1, 2025.</p>
      <h2>Analytics</h2>
      <p>
        If <code>NEXT_PUBLIC_GA_ID</code> is configured, Google Analytics 4 loads only after you accept
        cookies via our consent banner. Declining cookies keeps analytics storage disabled.
      </p>
      <h2>Newsletter</h2>
      <p>
        When a newsletter endpoint is configured, email addresses are sent to that provider only. We do
        not sell subscriber lists.
      </p>
      <h2>Hosting</h2>
      <p>
        The static site is hosted on Vercel. Standard server logs may include IP addresses for security
        and abuse prevention.
      </p>
    </StaticPage>
  );
}