// Adulthood, Reviewed in One Sentence
// make.fun bounty: u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0
//
// The entry is a single one-sentence product review of being an adult:
// a one-star complaint about the specific adult costs nobody warned
// you about — paying full price for the groceries you used to steal
// from the fridge, and getting billed for the Sunday dread on top.
//
// The program is deliberately deterministic: it writes the exact same
// single line to /output/entry.txt on every run. The humour lives in
// the line itself, not in any randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "One star: adulthood charges full price for groceries you used to steal from the fridge, then bills you for the Sunday dread too.";

const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

function main(): void {
  // Self-check the gate before writing: one line, 1-160 characters,
  // at most 25 words. Fail loudly instead of shipping a bad entry.
  const words = ENTRY.split(/\s+/).filter(Boolean);
  if (ENTRY.length < 1 || ENTRY.length > 160) {
    throw new Error(`entry is ${ENTRY.length} characters, must be 1-160`);
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (words.length > 25) {
    throw new Error(`entry is ${words.length} words, must be at most 25`);
  }
  if (ENTRY.trim() !== ENTRY) {
    throw new Error("entry must not start or end with whitespace");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
}

main();
