#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for MiUkelele.top
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `miukelele-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) at 840x560 and logs unique specs in data/used-image-prompts.json.
 *
 * Usage:
 *   node scripts/generate-image.mjs --slug <slug>
 *   node scripts/generate-image.mjs --all-required
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/miukelele-images";
const TOKEN = process.env.MIUKELELE_IMG_TOKEN || "miukelele-img-2026";
const MAX_BYTES = 100 * 1024;
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm eye-level three-quarter editorial shot highlighting mahogany wood grain and soundhole rosette",
  "50mm low-angle lifestyle perspective resting on a sunlit coastal wooden boardwalk",
  "85mm macro shallow depth-of-field close-up emphasizing nylon/nylgut strings, bridge, and tuning pegs",
  "45-degree elevated music studio desk framing displaying ukulele, clip-on tuner, and padded gig bag",
  "wide horizontal golden-hour acoustic room shot showing full soprano-to-tenor scale proportions",
  "clean side-profile studio-natural framing emphasizing slimline carbon-fiber body and cutaway",
  "overhead 60-degree flat-lay on warm walnut table with string sets, capo, and felt picks",
  "tight editorial still life on woven linen bench showcasing baritone ukulele and wooden stand",
  "dynamic angled portrait of acoustic-electric ukulele with preamp knobs near a small portable amp",
  "crisp morning window-light framing of a soundhole humidifier and fretboard maintenance kit beside an open case",
];

const LIGHTINGS = [
  "warm late-afternoon golden-hour window sunlight casting soft natural shadows across wood pores",
  "bright diffused morning skylight inside a contemporary acoustic music loft",
  "crisp Mediterranean coastal sun filtering softly through linen curtains",
  "soft neutral overcast studio daylight bringing out authentic satin koa and mahogany tones",
  "warm amber sunset glow highlighting fluorocarbon string sheen without harsh reflections",
  "clean high-key botanical conservatory daylight with soft green bokeh",
  "directional side window light sculpting carved bridges, frets, and rosette inlays",
];

const SETTINGS = [
  "sunlit oak luthier workbench with subtle acoustic paneling softly blurred behind",
  "warm minimalist apartment living room sofa with textured cream wool throw",
  "quiet wooden beach terrace overlooking calm turquoise ocean at golden hour",
  "cozy home recording corner with cork acoustic panels and sheet music stand out of focus",
  "scenic sunlit botanical patio table made of weathered cedar wood",
  "clean dark slate studio table with natural linen drape in the background",
  "modern Scandinavian music practice room with warm parquet floors and houseplants",
  "rustic handcrafted pine music bench beside a sunlit stone windowsill",
  "bright outdoor garden hammock deck dappled with soft leaf shadows",
  "refined boutique music shop wooden wall display with soft background bokeh",
];

const PALETTES = [
  "rich satin mahogany brown, cream bone saddle, warm linen beige, subtle crimson accent",
  "deep matte carbon black, cobalt blue ocean reflection, brushed silver frets, warm sand",
  "honeyed Hawaiian koa amber, walnut fretboard, pearl rosette shimmer, pale cream paper",
  "pale spruce blonde top, dark sapele sides, copper tuner screen glow, sage green plant",
  "warm cedar terracotta, matte charcoal hard case, antique brass latches, ivory walls",
  "natural walnut grain, anodized gunmetal aluminum capo, soft slate gray, warm daylight",
  "sunlit golden acacia, obsidian black bridge, translucent clear fluorocarbon sheen, cream stone",
  "matte espresso acoustic wood, woven tweed gig bag tan, subtle burgundy strap trim",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function countExistingImages() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

async function compressUnderLimit(inputBuf, outPath) {
  let quality = 80;
  let width = 840;
  let height = 560;
  let buf = await sharp(inputBuf)
    .resize(width, height, { fit: "cover", position: "center" })
    .webp({ quality, effort: 6 })
    .toBuffer();

  while (buf.length >= MAX_BYTES && quality > 38) {
    quality -= 6;
    buf = await sharp(inputBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  if (buf.length >= MAX_BYTES) {
    width = 760;
    height = 506;
    buf = await sharp(inputBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality: 52, effort: 6 })
      .toBuffer();
  }

  fs.writeFileSync(outPath, buf);
  return { bytes: buf.length, width, height, quality };
}

async function generateOne(item, idx, usedList) {
  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const sz = fs.statSync(outPath).size;
    if (sz > 0 && sz < MAX_BYTES) {
      console.log(`[SKIP] ${item.slug}.webp already exists (${(sz / 1024).toFixed(1)} KB)`);
      return;
    }
  }

  const existingCount = countExistingImages();
  if (existingCount >= MAX_TOTAL_IMAGES) {
    throw new Error(
      `HARD CAP REACHED: ${existingCount}/${MAX_TOTAL_IMAGES} images already exist. Refusing API call.`
    );
  }

  if (item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(`REFUSED: ${item.slug} is not transactional with requiresImage=true.`);
  }

  const angle = CAMERA_ANGLES[idx % CAMERA_ANGLES.length];
  const lighting = LIGHTINGS[(idx * 3 + 1) % LIGHTINGS.length];
  const setting = SETTINGS[(idx * 7 + 2) % SETTINGS.length];
  const palette = PALETTES[(idx * 5 + 3) % PALETTES.length];

  const prompt = `${item.uniqueVisualBrief}. Camera angle: ${angle}. Setting: ${setting}. Lighting: ${lighting}. Color palette: ${palette}. Photorealistic DSLR editorial photography, zero text, zero logos, zero watermarks.`;

  console.log(`[GEN ${existingCount + 1}/${MAX_TOTAL_IMAGES}] ${item.slug}...`);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-miukelele-token": TOKEN,
    },
    body: JSON.stringify({
      slug: item.slug,
      prompt,
      size: "landscape",
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok || !data?.b64_json) {
    throw new Error(`API error for ${item.slug}: ${JSON.stringify(data)}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const meta = await compressUnderLimit(rawBuf, outPath);
  if (meta.bytes >= MAX_BYTES) {
    throw new Error(`Compressed image ${item.slug}.webp still >= 100 KB (${meta.bytes} B)`);
  }

  const record = {
    slug: item.slug,
    subject: item.uniqueVisualBrief,
    cameraAngle: angle,
    setting,
    lighting,
    palette,
    model: "gpt-image-2.5-flare",
    quality: "low",
    width: meta.width,
    height: meta.height,
    bytes: meta.bytes,
    createdAt: new Date().toISOString(),
  };

  const existingIdx = usedList.findIndex((x) => x.slug === item.slug);
  if (existingIdx >= 0) usedList[existingIdx] = record;
  else usedList.push(record);
  saveUsedPrompts(usedList);

  console.log(
    `[OK] ${item.slug}.webp saved (${(meta.bytes / 1024).toFixed(1)} KB, ${meta.width}x${meta.height}, q=${meta.quality})`
  );
}

async function main() {
  const args = process.argv.slice(2);
  const allRequired = args.includes("--all-required");
  const slugIdx = args.indexOf("--slug");
  const targetSlug = slugIdx >= 0 ? args[slugIdx + 1] : null;

  if (!allRequired && !targetSlug) {
    console.error("Usage: node scripts/generate-image.mjs --slug <slug> | --all-required");
    process.exit(1);
  }

  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const requiredItems = plan.filter((p) => p.type === "transactional" && p.requiresImage === true);
  if (requiredItems.length > MAX_TOTAL_IMAGES) {
    throw new Error(`Plan has ${requiredItems.length} requiresImage items (> ${MAX_TOTAL_IMAGES})`);
  }

  const usedList = loadUsedPrompts();

  if (targetSlug) {
    const idx = requiredItems.findIndex((x) => x.slug === targetSlug);
    if (idx < 0) {
      throw new Error(`Slug "${targetSlug}" not found among requiresImage=true transactional items.`);
    }
    await generateOne(requiredItems[idx], idx, usedList);
  } else {
    for (let i = 0; i < requiredItems.length; i++) {
      await generateOne(requiredItems[i], i, usedList);
    }
  }

  console.log(`Done. Total WebP images on disk: ${countExistingImages()}/${MAX_TOTAL_IMAGES}`);
}

main().catch((err) => {
  console.error("IMAGE PIPELINE ERROR:", err.message || err);
  process.exit(1);
});
