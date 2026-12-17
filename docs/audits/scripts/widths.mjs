// Makes smaller desktop widths for responsive srcset. Usage: node widths.mjs <public/images/desktop dir>
import sharp from 'sharp';
import { statSync } from 'node:fs';
import { join } from 'node:path';
const dir = process.argv[2];
const jobs = [
  ['hero-forest-trail', 1379, 720],
  ['visit-rider-rocks', 1379, 720],
  ['trails-sunset-ridge', 602, 400],
  ['offer-cannondale-synapse', 800, 480],
  ['offer-cube-attain-race', 800, 480],
  ['offer-trek-superfly-5', 800, 480],
  ['offer-whyte-ridgeway', 800, 480],
  ['logo-colour', 398, 200],
  ['logo-white', 398, 200],
];
for (const [name, from, to] of jobs) {
  const src = join(dir, `${name}-${from}w.webp`);
  const avif = join(dir, `${name}-${to}w.avif`);
  const webp = join(dir, `${name}-${to}w.webp`);
  await sharp(src).resize({ width: to }).avif({ quality: 55 }).toFile(avif);
  await sharp(src).resize({ width: to }).webp({ quality: 78 }).toFile(webp);
  const m = await sharp(avif).metadata();
  const kb = (f) => Math.round(statSync(f).size / 1024);
  console.log(`${name}: ${from}w avif ${kb(join(dir, `${name}-${from}w.avif`))} KB -> ${to}w ${m.width}x${m.height} avif ${kb(avif)} KB, webp ${kb(webp)} KB`);
}
