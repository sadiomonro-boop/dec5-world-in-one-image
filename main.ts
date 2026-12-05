// main.ts — entry program for "The World in One Day — Saturday 5 December 2026".
// It validates the pre-rendered entry.png shipped in this repository and
// copies it, byte for byte, to the output directory. No network access,
// no randomness, no environment input beyond the output directory:
// running it twice produces byte-identical output.
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_BYTES = 1048576;
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const source = join(here, 'entry.png');
  if (!existsSync(source)) fail('entry.png is missing from the repository');

  const bytes = readFileSync(source);
  if (bytes.length > MAX_BYTES) {
    fail(`entry.png is ${bytes.length} bytes, over the 1 MiB limit`);
  }
  if (bytes.length < 33 || !bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
    fail('entry.png does not start with a PNG signature');
  }
  // IHDR chunk: length (4) + "IHDR" (4) + width (4, big-endian) + height (4).
  if (bytes.subarray(12, 16).toString('ascii') !== 'IHDR') {
    fail('entry.png has no IHDR chunk where one is expected');
  }
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
    fail(`entry.png is ${width}x${height}, expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}`);
  }
  // The file must end with a complete IEND chunk (length 0 + "IEND" + CRC).
  const tail = bytes.subarray(bytes.length - 12);
  if (tail.readUInt32BE(0) !== 0 || tail.subarray(4, 8).toString('ascii') !== 'IEND') {
    fail('entry.png does not end with a complete IEND chunk');
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  if (!outDir.trim()) fail('MAKEFUN_OUTPUT_DIR is set but empty');
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, 'entry.png');
  copyFileSync(source, target);

  const written = statSync(target).size;
  if (written !== bytes.length) fail('copied file size does not match entry.png');
  console.log(`entry.png (${bytes.length} bytes, ${width}x${height}) -> ${target}`);
}

main();
