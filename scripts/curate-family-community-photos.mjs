/**
 * Curate owner-supplied family and community photos into responsive web assets.
 * Run: node scripts/curate-family-community-photos.mjs
 */
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const familySrc =
  "/mnt/c/Users/dpale/.grok/agent-host-daemon/projects/wsl-localhost-Ubuntu-22-04-home-dpalermo45-projects-GrowGreen-Website/assets/Family_-_Grow_Green_Hat_at_Ball_Field-daa18504-cb37-4700-b4bf-c95b7e59f3b8.jpg";
const communitySrc =
  "/mnt/c/Users/dpale/.grok/agent-host-daemon/projects/wsl-localhost-Ubuntu-22-04-home-dpalermo45-projects-GrowGreen-Website/assets/Halloween_Community_Booth_-_Green_Costume-5f40b9f7-c734-4964-b8c6-3d5d1c3f2f09.jpg";
const tentSrc =
  "/mnt/c/Users/dpale/.grok/agent-host-daemon/projects/wsl-localhost-Ubuntu-22-04-home-dpalermo45-projects-GrowGreen-Website/assets/image0-22c8cd6b-caf1-4dc6-9e06-82d090ed8a97.jpg";

const aboutDir = path.join(root, "public/images/about");
const homeDir = path.join(root, "public/images/home");

await fs.mkdir(aboutDir, { recursive: true });
await fs.mkdir(homeDir, { recursive: true });

async function writeLadder(input, destDir, slug, widths, { jpegWidth } = {}) {
  const meta = await sharp(input).rotate().metadata();
  console.log(slug, "source", meta.width, "x", meta.height);

  const jpg = await sharp(input)
    .rotate()
    .resize({ width: jpegWidth ?? Math.min(meta.width ?? 1600, 1600), withoutEnlargement: true })
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(path.join(destDir, `${slug}.jpg`));
  console.log("jpg", jpg.width, jpg.height, jpg.size);

  await sharp(input)
    .rotate()
    .resize({ width: jpegWidth ?? Math.min(meta.width ?? 1600, 1600), withoutEnlargement: true })
    .webp({ quality: 82, effort: 6 })
    .toFile(path.join(destDir, `${slug}.webp`));

  for (const w of widths) {
    const webp = await sharp(input)
      .rotate()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 82, effort: 6 })
      .toFile(path.join(destDir, `${slug}-${w}.webp`));
    console.log("webp", w, webp.width, webp.height, webp.size);

    await sharp(input)
      .rotate()
      .resize({ width: w, withoutEnlargement: true })
      .avif({ quality: 55, effort: 4 })
      .toFile(path.join(destDir, `${slug}-${w}.avif`));
  }

  return meta;
}

async function writePortraitCrops(input, destDir, slug) {
  const rotated = sharp(input).rotate();
  const meta = await rotated.metadata();
  const srcW = meta.width ?? 0;
  const srcH = meta.height ?? 0;
  // 4:5 crop biased toward the faces in the lower two-thirds of the selfie.
  const cropH = srcH;
  const cropW = Math.round((cropH * 4) / 5);
  const left = Math.max(0, Math.round((srcW - cropW) / 2));
  const top = 0;
  const extract = {
    left: Math.min(left, Math.max(0, srcW - cropW)),
    top,
    width: Math.min(cropW, srcW),
    height: Math.min(cropH, srcH),
  };
  console.log(slug, "portrait extract", extract);

  for (const w of [640, 960, 1280]) {
    const h = Math.round((w * 5) / 4);
    const info = await sharp(input)
      .rotate()
      .extract(extract)
      .resize({ width: w, height: h, fit: "cover", position: "centre" })
      .webp({ quality: 82, effort: 6 })
      .toFile(path.join(destDir, `${slug}-portrait-${w}.webp`));
    console.log("portrait", w, info.width, info.height, info.size);
  }
}

await writeLadder(familySrc, aboutDir, "owner-with-son-ballfield", [640, 960, 1280, 1920], {
  jpegWidth: 1280,
});
await writePortraitCrops(familySrc, aboutDir, "owner-with-son-ballfield");
await writeLadder(communitySrc, homeDir, "community-trunk-or-treat", [640, 960, 1280, 1600], {
  jpegWidth: 1600,
});
await writeLadder(tentSrc, homeDir, "community-tent-booth", [640, 960, 1280, 1600], {
  jpegWidth: 1600,
});

console.log("done");
