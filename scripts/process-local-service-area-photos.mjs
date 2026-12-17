/**
 * Turn raw owner photos into web-ready local photos for /service-areas/{slug}/ pages.
 *
 * Usage:
 *   1. Drop photos in a folder named by city slug + number, e.g.
 *        reserve-1.jpg, reserve-2.jpg, palo-alto-1.heic (jpg/jpeg/png/webp; HEIC if sharp supports it)
 *   2. node scripts/process-local-service-area-photos.mjs "C:/path/to/folder"
 *   3. Copy the printed entries into src/data/service-area-local-photos.ts and write an `alt`
 *      that describes only what is visible in each photo.
 *
 * Output: public/images/service-areas/local/{slug}-{nn}.webp (1024w) and {slug}-{nn}-640.webp.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const input = process.argv[2];
if (!input || !fs.existsSync(input)) {
  console.error('Usage: node scripts/process-local-service-area-photos.mjs "<folder with {slug}-{n}.jpg files>"');
  process.exit(1);
}

const out = path.resolve("public/images/service-areas/local");
fs.mkdirSync(out, { recursive: true });

const files = fs
  .readdirSync(input)
  .map((f) => ({ f, m: f.match(/^([a-z0-9-]+?)-(\d+)\.(jpe?g|png|webp|heic)$/i) }))
  .filter((x) => x.m)
  .sort((a, b) => a.m[1].localeCompare(b.m[1]) || Number(a.m[2]) - Number(b.m[2]));

const bySlug = new Map();
for (const { f, m } of files) {
  const slug = m[1].toLowerCase();
  const n = String(Number(m[2])).padStart(2, "0");
  const base = `${slug}-${n}`;
  const src = path.join(input, f);
  const full = await sharp(src).rotate().resize(1024, 1024, { fit: "inside", withoutEnlargement: true }).webp({ quality: 80 }).toFile(path.join(out, `${base}.webp`));
  await sharp(src).rotate().resize(640, 640, { fit: "inside", withoutEnlargement: true }).webp({ quality: 78 }).toFile(path.join(out, `${base}-640.webp`));
  const list = bySlug.get(slug) || [];
  list.push({ base, width: full.width, height: full.height });
  bySlug.set(slug, list);
}

if (!bySlug.size) {
  console.error("No files matched {slug}-{n}.jpg naming.");
  process.exit(1);
}

for (const [slug, list] of bySlug) {
  console.log(`  ${JSON.stringify(slug)}: [`);
  for (const p of list) {
    console.log("    {");
    console.log(`      src: "/images/service-areas/local/${p.base}.webp",`);
    console.log(`      srcSm: "/images/service-areas/local/${p.base}-640.webp",`);
    console.log('      alt: "DESCRIBE WHAT IS VISIBLE IN THIS PHOTO",');
    console.log(`      width: ${p.width},`);
    console.log(`      height: ${p.height},`);
    console.log("    },");
  }
  console.log("  ],");
}
