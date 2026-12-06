// News image, 5 December 2026 (Node 22, standard library only).
// The image is entry.png beside this file, drawn by draw_news.py
// (PIL, crisp vector text, no AI-generated picture). This program
// copies it to the output directory, unchanged, every run.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = new URL('./entry.png', import.meta.url);
const dst = join(outDir, 'entry.png');

// Fail loudly, before copying, if the picture is not a PNG at all.
const head = readFileSync(src).subarray(0, 8);
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!head.equals(pngMagic)) {
  console.error('entry.png is not a PNG file');
  process.exit(1);
}
copyFileSync(src, dst);

const bytes = statSync(dst).size;
if (bytes > 1048576) {
  console.error(`entry.png is ${bytes} bytes, over the 1 MiB cap`);
  process.exit(1);
}
console.log(`copied entry.png (${bytes} bytes) to ${dst}`);
