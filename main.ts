import fs from 'node:fs';
import path from 'node:path';

if (typeof process.umask === 'function') {
  process.umask(0o022);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const entryPath = new URL('./entry.txt', import.meta.url);
const text = fs.readFileSync(entryPath, 'utf8').replace(/\r\n/g, '\n').trim();

if (text.length < 1 || text.length > 1000) {
  throw new Error(`Invalid entry length: ${text.length} (expected 1..1000 chars)`);
}

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true, mode: 0o755 });
}

const outFile = path.join(outputDir, 'entry.txt');
fs.writeFileSync(outFile, text, { encoding: 'utf8', mode: 0o644 });
fs.chmodSync(outFile, 0o644);

