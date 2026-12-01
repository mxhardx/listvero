import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { postFrontmatterSchema } from "../lib/schema";

const postsDir = path.join(process.cwd(), "content/posts");
const outPath = path.join(process.cwd(), "public/search-index.json");

function main() {
  const files = fs.readdirSync(postsDir).filter((f) => f.endsWith(".mdx"));
  const records = files
    .map((file) => {
      const raw = fs.readFileSync(path.join(postsDir, file), "utf8");
      const { data } = matter(raw);
      const parsed = postFrontmatterSchema.safeParse(data);
      if (!parsed.success || parsed.data.draft) return null;
      return {
        slug: parsed.data.slug,
        title: parsed.data.title,
        description: parsed.data.description,
        category: parsed.data.category,
        tags: parsed.data.tags,
        repoName: parsed.data.repoName,
      };
    })
    .filter(Boolean);

  fs.writeFileSync(outPath, JSON.stringify(records, null, 2));
  console.log(`Wrote ${records.length} entries to ${outPath}`);
}

main();