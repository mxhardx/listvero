#!/usr/bin/env tsx
/**
 * Submit URLs to IndexNow (Bing, Yandex, Seznam, Naver).
 *
 * Usage:
 *   npm run indexnow                      # every URL listed in the live sitemap
 *   npm run indexnow -- <url> [<url>...]  # specific URLs only
 *   npm run indexnow -- --slugs a,b,c     # /tools/<slug> pages only
 *
 * The IndexNow key is public by design: it is also served at /<key>.txt so
 * search engines can verify host ownership. It is not a secret.
 */
import { INDEXNOW_KEY, SITE_HOST, SITE_URL } from "../lib/constants";

const ENDPOINT = "https://api.indexnow.org/IndexNow";

async function urlsFromSitemap(): Promise<string[]> {
  const res = await fetch(`${SITE_URL}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap fetch failed: ${res.status}`);
  const xml = await res.text();
  return Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1]);
}

async function main() {
  const args = process.argv.slice(2);
  let urlList: string[];
  const slugsIdx = args.indexOf("--slugs");
  if (slugsIdx >= 0) {
    urlList = (args[slugsIdx + 1] ?? "")
      .split(",")
      .filter(Boolean)
      .map((s) => `${SITE_URL}/tools/${s.trim()}`);
  } else if (args.length) {
    urlList = args;
  } else {
    urlList = await urlsFromSitemap();
  }
  urlList = Array.from(new Set(urlList)).filter((u) => u.startsWith(`${SITE_URL}/`) || u === SITE_URL);
  if (!urlList.length) {
    console.log("No URLs to submit.");
    return;
  }

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: SITE_HOST,
      key: INDEXNOW_KEY,
      keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
      urlList,
    }),
  });
  console.log(`IndexNow: submitted ${urlList.length} URLs -> HTTP ${res.status}`);
  if (res.status !== 200 && res.status !== 202) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
