/**
 * Curate January lawn-care blog photos from owner / site source media.
 * Run: node scripts/curate-january-lawn-care-blog-photos.mjs
 */
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const outInline = path.join(root, "public/images/blog/inline");
const outBlog = path.join(root, "public/images/blog");
const postSlug = "january-lawn-care-south-louisiana";

const shots = [
  {
    input: path.join(root, "public/images/hero/lawn-hero.jpg"),
    stem: "january-dormant-south-louisiana-lawn",
    hero: true,
    heroExtract: { left: 120, top: 620, width: 1680, height: 1050 },
    inlineExtract: { left: 0, top: 380, width: 1920, height: 1320 },
    inlineWidth: 960,
  },
  {
    input: path.join(root, "public/images/services/soil-sampling.jpg"),
    stem: "january-lawn-soil-sample-probe",
    hero: false,
    inlineWidth: 960,
  },
  {
    input: path.join(root, "website-media/uploads/wpfc-backup/2022/11/Soil-sampling-2.jpg"),
    stem: "january-lawn-soil-sample-cores",
    hero: false,
    inlineWidth: 960,
  },
  {
    input: path.join(root, "website-media/uploads/2023/01/pre-emergent-power.jpg"),
    stem: "january-lawn-treatment-hose-winter-turf",
    hero: false,
    inlineWidth: 960,
  },
  {
    input: path.join(root, "public/images/blog/inline/burweed-closeup.jpg"),
    stem: "january-lawn-burweed-winter-weed",
    hero: false,
    inlineWidth: 960,
  },
  {
    input: path.join(root, "src/assets/home/lush-green-front-lawn-landscaped-beds.jpg"),
    stem: "january-lawn-spring-goal-dense-turf",
    hero: false,
    inlineWidth: 960,
  },
];

await fs.mkdir(outInline, { recursive: true });
await fs.mkdir(outBlog, { recursive: true });

for (const shot of shots) {
  const meta = await sharp(shot.input).rotate().metadata();
  console.log(shot.stem, "source", meta.width, "x", meta.height);

  let inlineBase = sharp(shot.input).rotate();
  if (shot.inlineExtract) inlineBase = inlineBase.extract(shot.inlineExtract);

  const webp = await inlineBase
    .clone()
    .resize({ width: shot.inlineWidth, withoutEnlargement: true })
    .webp({ quality: 82, effort: 6 })
    .toFile(path.join(outInline, `${shot.stem}.webp`));
  console.log("  inline webp", webp.width, webp.height, webp.size);

  const jpg = await inlineBase
    .clone()
    .resize({ width: shot.inlineWidth, withoutEnlargement: true })
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(path.join(outInline, `${shot.stem}.jpg`));
  console.log("  inline jpg", jpg.width, jpg.height, jpg.size);

  if (shot.hero) {
    let heroPipeline = sharp(shot.input).rotate();
    if (shot.heroExtract) heroPipeline = heroPipeline.extract(shot.heroExtract);
    const hero = await heroPipeline
      .resize({ width: 640, height: 400, fit: "cover", position: "centre" })
      .webp({ quality: 82, effort: 6 })
      .toFile(path.join(outBlog, `${postSlug}-640.webp`));
    console.log("  hero", hero.width, hero.height, hero.size);
  }
}

console.log("done");
