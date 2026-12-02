// Kitten in the Mixing Bowl — Cutest Kitten Picture Showdown.
//
// A tiny ginger kitten has climbed into a ceramic mixing bowl on a kitchen
// counter and tucked itself in like a nest: front paws on the rim, huge amber
// eyes straight at the camera, a dusting of flour on its pink nose. Warm
// morning window light, soft blurred kitchen behind it.
//
// The picture is generated once and shipped in this repository as kitten.png.
// This program's job is to reproduce it deterministically: every run writes
// the exact same bytes to /output/entry.png, after checking the picture
// against the bounty gate (a whole PNG, at most 1 MiB, at most 1024x1024).
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576;
const MAX_SIDE = 1024;

function readPngSize(buf: Buffer): { width: number; height: number } {
  if (buf.length < 33) throw new Error("kitten.png is too short to be a PNG");
  if (buf.readUInt32BE(0) !== 0x89504e47 || buf.readUInt32BE(4) !== 0x0d0a1a0a) {
    throw new Error("kitten.png does not start with the PNG signature");
  }
  if (buf.toString("ascii", 12, 16) !== "IHDR") {
    throw new Error("kitten.png has no IHDR chunk where one belongs");
  }
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

const here = dirname(fileURLToPath(import.meta.url));
const asset = readFileSync(join(here, "kitten.png"));
const { width, height } = readPngSize(asset);
if (asset.length > MAX_BYTES) {
  throw new Error(`kitten.png is ${asset.length} bytes, over the 1 MiB gate`);
}
if (width > MAX_SIDE || height > MAX_SIDE) {
  throw new Error(`kitten.png is ${width}x${height}, over the 1024x1024 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.png");
writeFileSync(outPath, asset);

// Read the file back and prove the write landed byte-for-byte: a partial or
// swapped write must fail loudly here instead of reaching the judge.
const written = readFileSync(outPath);
if (!written.equals(asset)) {
  throw new Error("entry.png read back different from kitten.png");
}
const sha256 = createHash("sha256").update(written).digest("hex");
console.log(`wrote ${outPath}: ${width}x${height}, ${asset.length} bytes`);
console.log(`sha256 ${sha256}`);
