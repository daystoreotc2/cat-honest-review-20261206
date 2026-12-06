// u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af:
// "One Line Only: Your Cat's Honest Review of You".
//
// The entry is one line written as a fictional cat's honest review
// of its human: five stars for the warm laptop, and a complaint
// about the door policy — all inside 120 characters (verified: 116).
// The laugh comes from the turn: the human opens the door the cat
// begged to close, then acts surprised when the cat begs to come
// back in. No real pet or photo is claimed; it is a fictional
// one-liner, which is what the competition asks for.
//
// The program writes that line to the grader's output directory.
// The kit's competition.yaml names the output file /output/entry.txt,
// so the program writes entry.txt and also prints the line to stdout.
// No network, no randomness, Node 22 stdlib only.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "Warm laptop, five stars; the human opens the door I begged to close, then acts surprised when I beg to come back in.";

// Guard: the gate rejects entries over 120 characters, so fail loudly
// here rather than shipping an invalid entry.
if (TEXT.length > 120) {
  throw new Error(`entry is ${TEXT.length} chars, over the 120 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log("wrote entry.txt");
console.log(TEXT);
