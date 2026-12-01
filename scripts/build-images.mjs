// Downloads photos listed in js/data/images.js and writes optimised WebP renditions to assets/img.
import { mkdir, readFile, access } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';
import { IMAGES } from '../js/data/images.js';

const CACHE = new URL('./.cache/', import.meta.url);
const OUT = new URL('../assets/img/', import.meta.url);
await mkdir(CACHE, { recursive: true });
await mkdir(OUT, { recursive: true });
const exists = (u) => access(u).then(() => true, () => false);
const WIDTHS = [480, 960, 1600];

async function source(key, id) {
  const f = new URL(`${key}.jpg`, CACHE);
  if (!(await exists(f))) {
    const url = `https://images.unsplash.com/photo-${id}?auto=format&fit=max&w=2200&q=85&fm=jpg`;
    // curl (not fetch) so corporate/CI proxies set via env vars are honoured
    execFileSync('curl', ['-sSfL', '--retry', '3', '-o', f.pathname, url]);
  }
  return readFile(f);
}
async function emit(buf, name, widths) {
  const meta = await sharp(buf).metadata();
  for (const w of widths) {
    if (w > meta.width && w !== widths[0]) continue;
    await sharp(buf).resize({ width: Math.min(w, meta.width) }).webp({ quality: 74, effort: 5 }).toFile(new URL(`${name}-${w}.webp`, OUT).pathname);
  }
}
async function crop(buf, [fx, fy], frac) {
  const { width: W, height: H } = await sharp(buf).metadata();
  const w = Math.round(W * frac), h = Math.round(H * frac);
  const left = Math.max(0, Math.min(W - w, Math.round(fx * W - w / 2)));
  const top = Math.max(0, Math.min(H - h, Math.round(fy * H - h / 2)));
  return sharp(buf).extract({ left, top, width: w, height: h }).toBuffer();
}
for (const [key, e] of Object.entries(IMAGES)) {
  const buf = await source(key, e.id);
  await emit(buf, key, WIDTHS);
  if (key.startsWith('p-')) {
    const [fx, fy] = e.focus || [0.5, 0.5];
    await emit(await crop(buf, [fx, fy], 0.55), `${key}--d1`, [480, 960, 1200]);
    await emit(await crop(buf, [Math.min(0.8, fx + 0.12), Math.max(0.25, fy - 0.12)], 0.7), `${key}--d2`, [480, 960, 1200]);
  }
  console.log('✓', key);
}
