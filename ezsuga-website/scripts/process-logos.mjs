// Temporary script: process EZSUGA logo assets for the website.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const srcMain = "C:/Ezsuga_website/Ezsuga_homepage/ezsugamainlogo.jpeg";
const srcSub = "C:/Ezsuga_website/Ezsuga_homepage/ezsugasublogo.jpeg";
const outDir = "C:/Ezsuga_website/ezsuga-website/public/images/logos";
fs.mkdirSync(outDir, { recursive: true });

// Grade slightly toward the site's cool navy palette and clean the white.
const grade = (img) =>
  img.modulate({ saturation: 1.06, brightness: 1.01 }).normalise({ lower: 1, upper: 99 });

// 1) Full main lockup — trimmed, white made transparent.
{
  const img = grade(sharp(srcMain)).trim({ threshold: 25 });
  const buf = await img.png().toBuffer();
  await sharp(buf).unflatten().png().toFile(path.join(outDir, "ezsuga-main.png"));
}

// 2) Emblem only (top portion of the main logo) — for navbar mark + favicon.
{
  const meta = await sharp(srcMain).metadata();
  const region = {
    left: 0,
    top: 0,
    width: meta.width,
    height: Math.round(meta.height * 0.53),
  };
  const extracted = await sharp(srcMain).extract(region).png().toBuffer();
  const buf = await grade(sharp(extracted))
    .trim({ threshold: 25 })
    .png()
    .toBuffer();
  const trimmed = await sharp(buf).unflatten().png().toBuffer();
  const m = await sharp(trimmed).metadata();
  const size = Math.max(m.width, m.height) + 40;
  const squared = await sharp(trimmed)
    .extend({
      top: Math.round((size - m.height) / 2),
      bottom: Math.round((size - m.height) / 2),
      left: Math.round((size - m.width) / 2),
      right: Math.round((size - m.width) / 2),
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();
  await sharp(squared).resize(512, 512).png().toFile(path.join(outDir, "ezsuga-emblem.png"));
  await sharp(squared)
    .resize(256, 256)
    .flatten({ background: "#ffffff" })
    .png()
    .toFile("C:/Ezsuga_website/ezsuga-website/src/app/icon.png");
}

// 3) Horizontal wordmark cropped from the sub-logo sheet.
{
  const meta = await sharp(srcSub).metadata();
  const region = {
    left: Math.round(meta.width * 0.2),
    top: 0,
    width: Math.round(meta.width * 0.58),
    height: Math.round(meta.height * 0.17),
  };
  const extractedSub = await sharp(srcSub).extract(region).png().toBuffer();
  const buf = await grade(sharp(extractedSub))
    .trim({ threshold: 25 })
    .png()
    .toBuffer();
  await sharp(buf).unflatten().png().toFile(path.join(outDir, "ezsuga-wordmark.png"));
}

for (const f of ["ezsuga-main.png", "ezsuga-emblem.png", "ezsuga-wordmark.png"]) {
  const m = await sharp(path.join(outDir, f)).metadata();
  console.log(f, `${m.width}x${m.height}`);
}
console.log("done");
