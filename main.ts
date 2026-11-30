// One Word Monday — make.fun entry (harness program/v1)
//
// The entry is a single word for Monday: "Momentum".
// Monday is the day the week gathers speed — this program writes that
// one word to $MAKEFUN_OUTPUT_DIR/entry.txt and prints it.
// Deterministic: no network, no randomness, no clock, no environment input.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Momentum";

// The gate allows 1–16 characters of UTF-8 text; enforce it here so the
// program can never write an entry the gate would refuse.
if (WORD.length < 1 || WORD.length > 16 || WORD.trim().length === 0) {
  throw new Error(`entry word must be 1-16 non-blank characters, got ${JSON.stringify(WORD)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, WORD + "\n", "utf8");

console.log(WORD);
