// Resize breakdown stills for the web and report everything else in the folder.
// Usage (from the WSL copy, where node_modules lives):
//   node scripts/prepare-media.mjs <input-dir> <output-dir> [max-width]
// Images become <output-dir>/<kebab-name>.webp; videos/PDFs are only listed.
import { readdir, mkdir, stat } from "node:fs/promises";
import { join, extname, basename } from "node:path";
import sharp from "sharp";

const [inputDir, outputDir, maxWidthArg] = process.argv.slice(2);
if (!inputDir || !outputDir) {
  console.error("Usage: node scripts/prepare-media.mjs <input-dir> <output-dir> [max-width]");
  process.exit(1);
}
const maxWidth = Number(maxWidthArg) || 2400;
const IMAGE_EXTS = new Set([".png", ".jpg", ".jpeg", ".webp", ".tif", ".tiff"]);

const kebab = (name) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
const mb = (bytes) =>
  bytes < 1024 * 1024 ? `${Math.round(bytes / 1024)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

await mkdir(outputDir, { recursive: true });

for (const entry of (await readdir(inputDir, { withFileTypes: true })).filter((e) => e.isFile())) {
  const file = join(inputDir, entry.name);
  const ext = extname(entry.name).toLowerCase();
  const size = (await stat(file)).size;

  if (!IMAGE_EXTS.has(ext)) {
    console.log(`skip   ${entry.name} (${mb(size)})`);
    continue;
  }

  const out = join(outputDir, `${kebab(basename(entry.name, ext))}.webp`);
  const info = await sharp(file)
    .rotate()
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(out);
  console.log(`image  ${entry.name} -> ${out} (${info.width}x${info.height}, ${mb(info.size)})`);
}
