import { StaticPage } from "@/components/layout/StaticPage";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "About Listvero",
  description:
    "Listvero is an independent review site for open-source GitHub tools used on corporate Windows and Active Directory networks.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <StaticPage
      title="About Listvero"
      description="Independent reviews for domain sysadmins, IT managers, and MSPs."
      crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
    >
      <p>
        Listvero documents how open-source GitHub projects behave in real Windows domains: which
        accounts they need, how they deploy with GPO or Intune, and whether we would run them in
        production after change control.
      </p>
      <p>
        We are not affiliated with Microsoft, GitHub, or the vendors behind the tools we review. When
        a project has a commercial edition, we say so and explain what you give up by staying on the
        community build.
      </p>
      <p>
        Editorial standards live in <a href="/how-we-test">How we test</a> and the repository{" "}
        <code>CONTENT_GUIDE.md</code> for contributors.
      </p>
    </StaticPage>
  );
}