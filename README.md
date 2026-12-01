# Listvero

Production-ready marketing and content site for [listvero.com](https://listvero.com)—reviews of open-source GitHub tools for Windows domain sysadmins.

## Local setup

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy on Vercel

1. Push this repository to GitHub.
2. Import the project in Vercel (framework preset: Next.js).
3. Deploy with default settings—no environment variables required.

Add the custom domain `listvero.com` in Vercel → Domains and point DNS per Vercel instructions.

## Optional environment variables

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Google Search Console verification meta |
| `NEXT_PUBLIC_BING_VERIFICATION` | Bing Webmaster verification meta |
| `NEXT_PUBLIC_NEWSLETTER_ENDPOINT` | Newsletter form POST URL |
| `NEXT_PUBLIC_ADSENSE_ID` | AdSense client id |
| `ADSENSE_PUBLISHER_ID` | `ads.txt` publisher id |
| `GITHUB_TOKEN` | Higher GitHub API limits for scripts |

## Scripts

| Command | Description |
|---------|-------------|
| `npm run new-post -- <repo-url>` | Scaffold a draft MDX review from GitHub API metadata |
| `npm run discover` | Rank candidate repos → `data/candidates.json` |
| `npm run refresh-stats` | Update stars / release / last commit in post frontmatter |
| `npm run indexnow` | Ping IndexNow after deploy |
| `npm run build` | Generates search index, then static Next.js build |

See `CONTENT_GUIDE.md` for editorial workflow.

## Stack

Next.js App Router (SSG), MDX content in `/content`, Tailwind CSS, Zod frontmatter validation, JSON-LD and feeds built in.