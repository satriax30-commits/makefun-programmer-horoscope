// makefun-programmer-horoscope — Funniest One-Line Programmer Horoscope
// Writes a single deterministic horoscope line to <outputDir>/entry.txt
// (default /output, overridable with --out <dir> or $MAKEFUN_OUTPUT_DIR).
// Node 22, stdlib only. No clock, no randomness, no network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

// The entry: a horoscope forecast that reads straight until the last clause,
// where the reviewer wins and the narrator quietly loses.
const LINE =
  "Mercury enters your code review this week: on Tuesday Priya leaves " +
  "14 comments on your one-line fix, and by Friday you will agree with " +
  "every single one.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  const argvOut = process.argv.indexOf("--out");
  const outDir =
    (argvOut >= 0 && process.argv[argvOut + 1]) ||
    process.env.MAKEFUN_OUTPUT_DIR ||
    "/output";

  // Self-gate the line before writing anything.
  const chars = [...LINE].length;
  if (chars < 1 || chars > 159) {
    fail(`line is ${chars} characters, must be 1-159`);
  }
  if (LINE.trim() !== LINE) {
    fail("line has leading or trailing whitespace");
  }
  if (LINE.trim().length === 0) {
    fail("line is only whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    fail("line must be a single line");
  }
  for (const ch of LINE) {
    const code = ch.codePointAt(0)!;
    if (code < 0x20 || code === 0x7f) {
      fail(`line contains a control character U+${code.toString(16)}`);
    }
    if (
      (code >= 0x200b && code <= 0x200f) ||
      code === 0xfeff ||
      code === 0x00ad
    ) {
      fail(`line contains an invisible character U+${code.toString(16)}`);
    }
  }

  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");

  // Re-read and verify byte-for-byte.
  const roundTrip = readFileSync(outPath, "utf8");
  if (roundTrip !== LINE) {
    fail("re-read entry.txt does not match the line byte-for-byte");
  }
  const bytes = Buffer.byteLength(roundTrip, "utf8");
  const sha256 = createHash("sha256").update(roundTrip, "utf8").digest("hex");
  console.log(`wrote ${outPath}`);
  console.log(`characters: ${chars}`);
  console.log(`bytes: ${bytes}`);
  console.log(`sha256: ${sha256}`);
}

main();
