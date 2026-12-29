#!/usr/bin/env node
/**
 * ISR Vault CLI Manager for MiUkelele.top
 * Usage:
 *   node scripts/manage_vault.mjs status
 *   node scripts/manage_vault.mjs release --count 10
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const todayIso = new Date().toISOString().slice(0, 10);

const cmd = process.argv[2] || "status";
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

if (cmd === "status") {
  const active = plan.filter(
    (p) => p.seoStatus === "indexed" || (p.seoStatus === "vault" && p.releaseAt <= todayIso)
  );
  const future = plan.filter((p) => p.seoStatus === "vault" && p.releaseAt > todayIso);

  const byMonth = new Map();
  for (const p of future) {
    const ym = p.releaseAt.slice(0, 7);
    byMonth.set(ym, (byMonth.get(ym) || 0) + 1);
  }

  console.log(`=== VAULT STATUS (MiUkelele.top · Today: ${todayIso}) ===`);
  console.log(`Total plan: ${plan.length} | Active/Indexable now: ${active.length} | In future vault: ${future.length}`);
  console.log("Scheduled future releases by month:");
  for (const [ym, count] of [...byMonth.entries()].sort()) {
    console.log(`  ${ym}: ${count} articles`);
  }
  process.exit(0);
}

if (cmd === "release") {
  const cntIdx = process.argv.indexOf("--count");
  const count = cntIdx >= 0 ? Math.max(1, Number(process.argv[cntIdx + 1]) || 0) : 0;
  if (!count) {
    console.error("Usage: node scripts/manage_vault.mjs release --count <N>");
    process.exit(1);
  }

  const pendingVault = plan
    .filter((p) => p.seoStatus === "vault" && p.releaseAt > todayIso)
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt))
    .slice(0, count);

  for (const item of pendingVault) {
    item.seoStatus = "indexed";
    item.releaseAt = todayIso;
    const artPath = path.join(ARTICLES_DIR, `${item.slug}.json`);
    if (fs.existsSync(artPath)) {
      const art = JSON.parse(fs.readFileSync(artPath, "utf8"));
      art.seoStatus = "indexed";
      art.releaseAt = todayIso;
      art.publishedAt = todayIso;
      art.updatedAt = todayIso;
      fs.writeFileSync(artPath, JSON.stringify(art, null, 2) + "\n", "utf8");
    }
  }

  const compact = "[\n" + plan.map((x) => JSON.stringify(x)).join(",\n") + "\n]\n";
  fs.writeFileSync(PLAN_PATH, compact, "utf8");
  console.log(`Released ${pendingVault.length} vault articles to indexed (${todayIso}). Run rebuild-article-index.mjs next.`);
  process.exit(0);
}

console.error(`Unknown command: ${cmd}. Use "status" or "release --count N".`);
process.exit(1);
