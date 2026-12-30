#!/usr/bin/env node
/**
 * Convert HEIC photos in the product image library to JPEG.
 *
 * HEIC is not supported by browsers nor by this machine's ffmpeg (no libheif
 * demuxer), so we use pillow-heif (Python, backed by system libheif) to decode
 * and re-encode as JPEG. Original .heic files are kept; the .jpg siblings are
 * picked up automatically by the gallery glob.
 *
 * Usage:  node scripts/convert-heic.cjs
 */
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const LIBRARY = path.resolve(__dirname, '../src/assets/images/web图片库');

function collectHeic(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...collectHeic(full));
    else if (/\.heic$/i.test(entry.name)) out.push(full);
  }
  return out;
}

const heicFiles = collectHeic(LIBRARY);
if (heicFiles.length === 0) {
  console.log('convert-heic: no .heic files found, nothing to do.');
  process.exit(0);
}

// Python snippet that decodes HEIC and writes JPEG next to the source.
// Each file handled in its own subprocess to avoid holding many buffers.
for (const heic of heicFiles) {
  const jpg = heic.replace(/\.heic$/i, '.jpg');
  if (fs.existsSync(jpg)) {
    console.log(`convert-heic: skip (${path.basename(jpg)} already exists)`);
    continue;
  }
  const py = `
from pillow_heif import register_heif_opener
from PIL import Image
register_heif_opener()
src = ${JSON.stringify(heic)}
dst = ${JSON.stringify(jpg)}
img = Image.open(src)
img.save(dst, "JPEG", quality=90)
print("converted", src, "->", dst)
`;
  try {
    const res = execFileSync('python3', ['-c', py], { encoding: 'utf-8', stdio: ['ignore', 'pipe', 'pipe'] });
    process.stdout.write(res.trim() + '\n');
  } catch (err) {
    console.error(`convert-heic: FAILED ${path.basename(heic)}: ${(err.stderr || err.message || '').toString().split('\n').slice(-2).join(' ')}`);
  }
}
