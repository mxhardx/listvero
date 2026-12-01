#!/usr/bin/env tsx
import fs from "fs";
import path from "path";
import matter from "gray-matter";

const postsDir = path.join(process.cwd(), "content/posts");
const token = process.env.GITHUB_TOKEN;
const headers: HeadersInit = {
  Accept: "application/vnd.github+json",
  "User-Agent": "listvero-refresh-stats",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

async function fetchRepo(owner: string, name: string) {
  const res = await fetch(`https://api.github.com/repos/${owner}/${name}`, { headers });
  if (!res.ok) return null;
  return res.json() as Promise<{
    stargazers_count: number;
    pushed_at: string;
  }>;
}

async function latestRelease(owner: string, name: string) {
  const res = await fetch(`https://api.github.com/repos/${owner}/${name}/releases/latest`, {
    headers,
  });
  if (!res.ok) return null;
  const json = (await res.json()) as { tag_name?: string };
  return json.tag_name ?? null;
}

async function main() {
  const files = fs.readdirSync(postsDir).filter((f) => f.endsWith(".mdx"));
  let updated = 0;
  for (const file of files) {
    const full = path.join(postsDir, file);
    const raw = fs.readFileSync(full, "utf8");
    const { data, content } = matter(raw);
    if (!data.repoOwner || !data.repoName) continue;
    const repo = await fetchRepo(data.repoOwner, data.repoName);
    if (!repo) continue;
    const release = await latestRelease(data.repoOwner, data.repoName);
    data.stars = repo.stargazers_count;
    data.lastCommit = repo.pushed_at;
    if (release) data.latestVersion = release;
    data.updated = new Date().toISOString().slice(0, 10);
    const yaml = matter.stringify(content, data);
    fs.writeFileSync(full, yaml);
    updated++;
  }
  console.log(`Updated stats on ${updated} posts`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});