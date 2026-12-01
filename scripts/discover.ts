#!/usr/bin/env tsx
import fs from "fs";
import path from "path";
import matter from "gray-matter";

const queries = [
  "windows sysadmin stars:>100",
  "active-directory topic:powershell",
  "group-policy windows",
  "intune windows topic:powershell",
];

const token = process.env.GITHUB_TOKEN;
const headers: HeadersInit = {
  Accept: "application/vnd.github+json",
  "User-Agent": "listvero-discover",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

function coveredRepos(): Set<string> {
  const dir = path.join(process.cwd(), "content/posts");
  const set = new Set<string>();
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"))) {
    const { data } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
    if (data.repoOwner && data.repoName) set.add(`${data.repoOwner}/${data.repoName}`.toLowerCase());
  }
  return set;
}

async function search(q: string) {
  const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(q)}&sort=stars&order=desc&per_page=20`;
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`Search failed: ${res.status}`);
  const json = (await res.json()) as { items: Array<Record<string, unknown>> };
  return json.items;
}

async function main() {
  const covered = coveredRepos();
  const results: Array<{
    full_name: string;
    html_url: string;
    stars: number;
    pushed_at: string;
    topics: string[];
  }> = [];

  for (const q of queries) {
    const items = await search(q);
    for (const item of items) {
      const name = String(item.full_name);
      if (covered.has(name.toLowerCase())) continue;
      results.push({
        full_name: name,
        html_url: String(item.html_url),
        stars: Number(item.stargazers_count ?? 0),
        pushed_at: String(item.pushed_at ?? ""),
        topics: (item.topics as string[]) ?? [],
      });
    }
  }

  const ranked = results
    .sort((a, b) => b.stars - a.stars)
    .filter((v, i, arr) => arr.findIndex((x) => x.full_name === v.full_name) === i);

  const out = path.join(process.cwd(), "data/candidates.json");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify({ generatedAt: new Date().toISOString(), candidates: ranked }, null, 2));
  console.log(`Wrote ${ranked.length} candidates to ${out}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});