// One Word Monday — a single word for the first day of the week.
//
// Monday is the hardest morning to get going: the weekend is over, the
// inbox is full, and the week ahead looks long. What a Monday needs is not
// a speech but a shove — one small push that turns standing still into
// moving forward, and then keeps the motion going on its own. That push has
// a name: Momentum.
//
// The word fits the day in two ways. First, it is about starting: momentum
// begins with a single step, the way a week begins with a single Monday.
// Second, it is about not stopping: once something is moving, it is easier
// to keep it moving than it was to start it. So this program does the
// smallest honest thing it can do — it writes that one word down, exactly
// once, where the judging harness expects to find it.
//
// Nothing here changes from run to run. There is no network call, no random
// number, no clock reading, and no input taken from the environment apart
// from the output folder the harness names. Run it twice and the file it
// leaves behind is byte-for-byte the same.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The word this entry stands behind. Eight letters, one word, no spaces.
const ENTRY_WORD = "Momentum";

// The name of the file the harness reads inside the output folder.
const ENTRY_FILENAME = "entry.txt";

// The gate for this bounty accepts a single word of 1 to 16 characters.
const SHORTEST_WORD = 1;
const LONGEST_WORD = 16;

// Work out where the entry file belongs. The harness names the folder
// through MAKEFUN_OUTPUT_DIR; when it says nothing, "output" is the home.
function resolveOutputDir(): string {
  const named = process.env.MAKEFUN_OUTPUT_DIR;
  if (named !== undefined && named.trim() !== "") {
    return named;
  }
  return "output";
}

// Make sure the word could pass the gate before anything is written, so
// the program fails loudly here instead of handing in a bad entry.
function checkWord(word: string): void {
  if (word.trim().length === 0) {
    throw new Error("entry word must not be blank");
  }
  if (word.length < SHORTEST_WORD || word.length > LONGEST_WORD) {
    throw new Error(
      `entry word must be ${SHORTEST_WORD}-${LONGEST_WORD} characters, got ${word.length}`,
    );
  }
  if (word.includes(" ")) {
    throw new Error("entry must be a single word with no spaces");
  }
}

// Create the folder if it is missing, then write the word followed by a
// newline, and hand back the full path of the file that was written.
function writeEntry(dir: string, word: string): string {
  mkdirSync(dir, { recursive: true });
  const path = join(dir, ENTRY_FILENAME);
  writeFileSync(path, word + "\n", "utf8");
  return path;
}

// Read the file straight back and compare it with what was meant to be
// there. If the disk disagrees, say so now rather than after submission.
function confirmWritten(path: string, word: string): void {
  const back = readFileSync(path, "utf8");
  if (back !== word + "\n") {
    throw new Error(`wrote ${JSON.stringify(back)} to ${path}, expected ${JSON.stringify(word + "\n")}`);
  }
}

const outputDir = resolveOutputDir();
checkWord(ENTRY_WORD);
const entryPath = writeEntry(outputDir, ENTRY_WORD);
confirmWritten(entryPath, ENTRY_WORD);

console.log(`Monday's word is in: ${ENTRY_WORD} -> ${entryPath}`);
console.log(ENTRY_WORD);
