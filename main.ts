// Entry program for news-image-20261204: it writes the finished front page
// (entry.png, drawn once by tools/page.mjs and rendered by tools/shot.sh) to
// the grader's /output/entry.png, after checking the picture against the gate's
// limits so a bad file fails here instead of at the gate.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { createHash } from 'node:crypto';
import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 1024 * 1024;
const MAX_SIDE = 1024;

const source = join(dirname(fileURLToPath(import.meta.url)), 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

const bytes = readFileSync(source);

// A PNG and nothing else: signature, then IHDR carrying the pixel size, then an
// IEND chunk at the very end. The gate reads the same fields.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (bytes.length < 57 || !bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
  throw new Error('entry.png is not a PNG: the signature does not match');
}
if (bytes.toString('latin1', 12, 16) !== 'IHDR') {
  throw new Error('entry.png has no IHDR chunk where the header must start');
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width < 1 || height < 1 || width > MAX_SIDE || height > MAX_SIDE) {
  throw new Error(`entry.png is ${width}x${height}; the gate allows at most ${MAX_SIDE} on a side`);
}
if (bytes.length > MAX_BYTES) {
  throw new Error(`entry.png is ${bytes.length} bytes; the gate allows at most ${MAX_BYTES}`);
}
if (bytes.toString('latin1', bytes.length - 8, bytes.length - 4) !== 'IEND') {
  throw new Error('entry.png does not end with an IEND chunk: the file is truncated');
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

const digest = createHash('sha256').update(readFileSync(target)).digest('hex');
const bytesOut = statSync(target).size;
if (bytesOut !== bytes.length || readFileSync(target).compare(bytes) !== 0) {
  throw new Error('the copy does not match the picture that was read');
}
console.log(`entry.png ${width}x${height}, ${bytesOut} bytes, sha256 ${digest}`);
