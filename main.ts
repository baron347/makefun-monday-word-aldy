// One Word Monday — make.fun entry (harness program/v1)
//
// Monday gets one word: "Momentum".
// Monday is when the week starts gathering speed, and this program writes
// that single word into $MAKEFUN_OUTPUT_DIR/entry.txt, then prints it.
// Fully deterministic: no network, no randomness, no clock, no env input
// beyond the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Momentum";

// The gate accepts one word of 1-16 UTF-8 characters. Check up front so
// this program can never hand the harness an entry the gate would reject.
if (WORD.length < 1 || WORD.length > 16 || WORD.trim().length === 0) {
  throw new Error(
    `entry word must be 1-16 non-blank characters, got ${JSON.stringify(WORD)}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });

writeFileSync(join(outDir, "entry.txt"), WORD + "\n", "utf8");

console.log(WORD);
