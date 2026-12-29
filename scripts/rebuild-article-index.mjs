#!/usr/bin/env node
/**
 * Builds lightweight data/article-index.json from src/content/articles/*.json
 * so server-only pages never import megabytes of full article JSON.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const INDEX_PATH = path.join(ROOT, "data", "article-index.json");

fs.mkdirSync(path.dirname(INDEX_PATH), { recursive: true });
if (!fs.existsSync(ARTICLES_DIR)) {
  fs.writeFileSync(INDEX_PATH, "[]\n", "utf8");
  console.log("No articles dir yet. Wrote empty data/article-index.json");
  process.exit(0);
}

const files = fs
  .readdirSync(ARTICLES_DIR)
  .filter((f) => f.endsWith(".json"))
  .sort();

const index = [];
for (const file of files) {
  const art = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8"));
  index.push({
    slug: art.slug,
    type: art.type,
    transactionalSubtype: art.transactionalSubtype ?? null,
    cluster: art.cluster,
    title: art.title,
    metaDescription: art.metaDescription,
    primaryKeyword: art.primaryKeyword,
    wordCount: art.wordCount || 0,
    requiresImage: Boolean(art.requiresImage),
    image: art.image || null,
    imageWidth: art.imageWidth || null,
    imageHeight: art.imageHeight || null,
    imageAlt: art.imageAlt || null,
    readTime: art.readTime || "6 min de lectura",
    seoStatus: art.seoStatus || "indexed",
    releaseAt: art.releaseAt,
    publishedAt: art.publishedAt || art.releaseAt,
    updatedAt: art.updatedAt || art.releaseAt,
  });
}

fs.writeFileSync(INDEX_PATH, JSON.stringify(index, null, 2) + "\n", "utf8");
console.log(`Rebuilt data/article-index.json with ${index.length} entries.`);
