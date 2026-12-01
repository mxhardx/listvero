#!/usr/bin/env tsx
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { INDEXNOW_KEY, SITE_URL } from "../lib/constants";

const endpoints = [
  "https://api.indexnow.org/indexnow",
  "https://www.bing.com/indexnow",
];

function collectUrls(): string[] {
  const urls: string[] = [
    SITE_URL,
    `${SITE_URL}/about`,
    `${SITE_URL}/how-we-test`,
  ];
  const postsDir = path.join(process.cwd(), "content/posts");
  for (const file of fs.readdirSync(postsDir).filter((f) => f.endsWith(".mdx"))) {
    const { data } = matter(fs.readFileSync(path.join(postsDir, file), "utf8"));
    if (data.draft) continue;
    urls.push(`${SITE_URL}/tools/${data.slug ?? file.replace(/\.mdx$/, "")}`);
  }
  return urls;
}

async function main() {
  const urlList = collectUrls();
  const body = {
    host: "listvero.com",
    key: INDEXNOW_KEY,
    keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
    urlList,
  };

  for (const endpoint of endpoints) {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    console.log(`${endpoint}: ${res.status}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});