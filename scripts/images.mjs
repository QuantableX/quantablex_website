// Generates the WebP width variants that src/lib/image-loader.ts serves.
// Usage: npm run images   (run after adding or replacing a file in public/images)
import { readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const dir = path.resolve("public/images");
const widths = [640, 960, 1280, 1920, 2560];

for (const file of await readdir(dir)) {
  if (!/\.(png|jpe?g)$/i.test(file)) continue;
  const source = path.join(dir, file);
  const { width: original } = await sharp(source).metadata();
  for (const width of widths) {
    const out = source.replace(/\.(png|jpe?g)$/i, `-${width}.webp`);
    await sharp(source)
      .resize({ width: Math.min(width, original), withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(out);
  }
  console.log(`${file}: ${widths.length} variants`);
}
