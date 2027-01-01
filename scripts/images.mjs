import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { widths } from "../src/lib/image-widths.mjs";

/** Makes smaller copies of public/images in public/sized so that phones don't download desktop pictures. */
const from = "public/images", to = "public/sized";
const files = (await readdir(from, { recursive: true })).filter((f) => f.endsWith(".webp"));
const time = (f) => stat(f).then((s) => s.mtimeMs, () => 0);

await Promise.all(files.flatMap((file) => widths.map(async (width) => {
  const source = path.join(from, file), out = path.join(to, String(width), file);
  if ((await time(out)) > (await time(source))) return;
  await mkdir(path.dirname(out), { recursive: true });
  await sharp(source).resize({ width, withoutEnlargement: true }).webp({ quality: 78 }).toFile(out);
})));
console.log(`Pictures ready: ${files.length} in ${widths.length} sizes`);
