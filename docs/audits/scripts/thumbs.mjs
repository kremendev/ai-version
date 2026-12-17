// Makes 640w AVIF/WebP thumbnails and a 1536w WebP fallback for each gallery photo.
import sharp from 'sharp';
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
const dir = process.argv[2];
for (const file of readdirSync(dir).filter((f) => f.endsWith('-1536w.avif'))) {
  const base = file.replace('-1536w.avif', '');
  const src = join(dir, file);
  await sharp(src).webp({ quality: 74 }).toFile(join(dir, `${base}-1536w.webp`));
  await sharp(src).resize({ width: 640 }).avif({ quality: 50 }).toFile(join(dir, `${base}-640w.avif`));
  await sharp(src).resize({ width: 640 }).webp({ quality: 72 }).toFile(join(dir, `${base}-640w.webp`));
  const m = await sharp(join(dir, `${base}-640w.avif`)).metadata();
  console.log(base, `${m.width}x${m.height}`);
}
for (const f of readdirSync(dir)) console.log(f, Math.round(statSync(join(dir, f)).size / 1024) + ' KB');
