import { StaticPage } from "@/components/layout/StaticPage";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "How we test",
  description:
    "Our methodology for reviewing open-source GitHub tools on Windows domain-joined systems with realistic permissions and rollback plans.",
  path: "/how-we-test",
});

export default function HowWeTestPage() {
  return (
    <StaticPage
      title="How we test"
      crumbs={[{ label: "Home", href: "/" }, { label: "How we test" }]}
    >
      <h2>Lab environment</h2>
      <p>
        Reviews are exercised on domain-joined Windows clients and servers in an isolated lab forest.
        We use tiered admin accounts, separate test OUs, and snapshot or restore points before invasive
        changes.
      </p>
      <h2>What we document</h2>
      <ul>
        <li>Installer type (MSI, winget, module, agent) and silent deployment flags</li>
        <li>Service accounts, local admin needs, and GPO/Intune packaging paths</li>
        <li>Network egress, TLS endpoints, and log sources created on endpoints</li>
        <li>Uninstall or rollback steps verified twice</li>
      </ul>
      <h2>What we do not do</h2>
      <p>
        We do not copy project READMEs verbatim, invent benchmark scores, or imply Microsoft
        endorsement. GitHub star counts and release versions are refreshed by automation when API
        access is available.
      </p>
    </StaticPage>
  );
}