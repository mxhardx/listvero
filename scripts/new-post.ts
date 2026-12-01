#!/usr/bin/env tsx
import fs from "fs";
import path from "path";

const repoArg = process.argv[2];
if (!repoArg) {
  console.error("Usage: npm run new-post -- https://github.com/owner/repo");
  process.exit(1);
}

const match = repoArg.match(/github\.com\/([^/]+)\/([^/]+)/i);
if (!match) {
  console.error("Provide a GitHub repository URL");
  process.exit(1);
}

const [, owner, rawName] = match;
const repoName = rawName.replace(/\.git$/, "");
const token = process.env.GITHUB_TOKEN;
const headers: HeadersInit = {
  Accept: "application/vnd.github+json",
  "User-Agent": "listvero-new-post",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

async function gh(pathname: string) {
  const res = await fetch(`https://api.github.com${pathname}`, { headers });
  if (!res.ok) throw new Error(`GitHub API ${res.status}: ${pathname}`);
  return res.json();
}

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const bodyTemplate = `
<VerdictBox rating={3}>
Draft verdict—update after hands-on testing.
</VerdictBox>

<SafeProductionBox status="caution">
Verify in lab before wide deployment.
</SafeProductionBox>

## What it does

## Requirements and permissions needed in an AD domain

## Installation and deployment

\`\`\`powershell
# Example deployment
\`\`\`

## Hands-on usage

## Security considerations

## How to roll back or uninstall

## Pros and cons

## Alternatives

| Tool | Best for | Link |
|------|----------|------|
| TBD | TBD | TBD |

## FAQ
`.trim();

async function main() {
  const repo = await gh(`/repos/${owner}/${repoName}`);
  let latestVersion = "see GitHub releases";
  try {
    const release = await gh(`/repos/${owner}/${repoName}/releases/latest`);
    latestVersion = release.tag_name ?? latestVersion;
  } catch {
    /* no releases */
  }

  const slug = slugify(repoName);
  const today = new Date().toISOString().slice(0, 10);
  const frontmatter = {
    title: `${repoName} review (draft)`,
    slug,
    description:
      "Draft review—replace with a 150–160 character summary after testing this open-source tool on Windows domains.",
    date: today,
    updated: today,
    author: "morgan-ellis",
    category: "troubleshooting",
    tags: ["draft"],
    repoUrl: repo.html_url,
    repoOwner: owner,
    repoName,
    stars: repo.stargazers_count ?? 0,
    license: repo.license?.spdx_id ?? "See repository",
    latestVersion,
    lastCommit: repo.pushed_at ?? today,
    language: repo.language ?? "Unknown",
    platforms: ["Windows"],
    installMethods: ["powershell"],
    verdict: "Draft",
    rating: 3,
    pros: ["TBD"],
    cons: ["TBD"],
    alternatives: [],
    paidAlternativesItReplaces: [],
    faq: [{ q: "Is this production-ready?", a: "Update after testing." }],
    draft: true,
  };

  const file = path.join(process.cwd(), "content/posts", `${slug}.mdx`);
  const yaml = Object.entries(frontmatter)
    .map(([k, v]) => {
      if (Array.isArray(v)) {
        if (v.length && typeof v[0] === "object") {
          return `${k}:\n${v.map((item) => `  - q: "${(item as { q: string }).q}"\n    a: "${(item as { a: string }).a}"`).join("\n")}`;
        }
        return `${k}: [${v.map((x) => JSON.stringify(x)).join(", ")}]`;
      }
      if (typeof v === "string") return `${k}: "${v}"`;
      return `${k}: ${v}`;
    })
    .join("\n");

  fs.writeFileSync(file, `---\n${yaml}\n---\n\n${bodyTemplate}\n`);
  console.log(`Created draft: ${file}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});