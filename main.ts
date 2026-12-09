// How to Make Madam Moiselle Perfume — program/v1 entry.
// Writes one DIY perfume recipe to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BLEND =
  "Mix 5 drops bergamot, 3 mandarin, 1 orange, 2 orange blossom, 4 Turkish rose, 2 jasmine, 2 patchouli, 2 white musk, 1 vanilla, 1 tonka and 1 vetiver into 10 ml alcohol;";
const MACERATE = " macerate 4 weeks, shaking weekly.";
const SAFETY = " Patch-test first; never apply undiluted oils.";
const LINE = BLEND + MACERATE + SAFETY;

const MAX_CHARS = 280;

function writeEntry(dir: string, text: string): string {
  if (text.length < 1 || text.length > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry out of gate: ${text.length} chars`);
  }
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text, "utf8");
  return target;
}

function verifyEntry(target: string, expected: string): void {
  // Read back and confirm the written file is exactly the line.
  if (readFileSync(target, "utf8") !== expected) {
    throw new Error("entry.txt read-back mismatch");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = writeEntry(outDir, LINE);
verifyEntry(target, LINE);
