# Content guide

## Adding a tool review

1. Run `npm run new-post -- https://github.com/owner/repo` (set `GITHUB_TOKEN` for higher API limits).
2. Edit the draft MDX in `content/posts/`:
   - Set `description` to 150–160 characters.
   - Set `category` and `tags`.
   - Set `draft: false` when ready to publish.
3. Follow the section template in the generated file (Verdict, Safe in production, install, rollback, FAQ).
4. Cross-link to the category hub and related `alternatives` slugs.

## Comparisons and alternatives

- Comparisons live in `content/compare/` with `toolA` and `toolB` post slugs.
- Paid-tool alternative pages live in `content/alternatives/` with `recommendedSlugs`.

## Writing standards

- Hands-on, accurate, no copied READMEs.
- Do not invent statistics or star counts (automation refreshes `stars`, `latestVersion`, `lastCommit` nightly).
- Document AD permissions, GPO/Intune paths, and uninstall steps you verified.

## SEO checklist (per post)

- [ ] Unique title and 150–160 char meta description
- [ ] `updated` date reflects last factual review
- [ ] FAQ in frontmatter (for FAQPage JSON-LD)
- [ ] Internal links to category hub and alternatives
- [ ] `draft: false` only when production-ready
- [ ] `coverImage` set to a descriptive file under `/public/images/covers/` (pattern: `{slug}-{category}-windows-tool-review.jpg`)
- [ ] Cover filename and `alt` text describe the tool and audience (Windows domain / AD), not generic “image1”

## Images

- Regenerate themed placeholders: `python3 scripts/generate-placeholder-images.py`
- Replace JPEGs in `public/images/` with licensed photos or product screenshots when available; **keep the same filename** or update `coverImage` in frontmatter so URLs and sitemap stay stable.
- Category hubs use `public/images/categories/{slug}-open-source-windows-domain-hub.jpg`

## Build

- Drafts are excluded from production builds, sitemap, and feeds.
- `npm run prebuild` refreshes `public/search-index.json`.