// One-Sentence Moon Restaurant Review
// make.fun bounty: u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba
//
// The program writes exactly one sentence to /output/entry.txt: a restaurant
// review of the Moon, written as if the critic has just eaten there. The
// gate allows 1 to 240 characters, so the sentence is kept short on purpose.
//
// The sentence is built to land in a single breath, the way the brief asks:
// a verdict (the Earthrise view is worth the bill), a complaint (the risotto
// floats off the fork; the waiter is out of cutlery), a recommendation (the
// tasting menu), the atmosphere (a window table above the Earthrise) and the
// bill ($4,000). One comic idea carries it — eating in low gravity —
// instead of a pile of space puns, and the voice stays dry throughout.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The review: one sentence, 238 characters and 238 bytes, so it passes the
// gate whether the 240 cap is counted in characters or in bytes. Counted by
// hand and asserted below, so the program fails loudly rather than emitting
// an over-long line.
const REVIEW =
  "At the Moon's restaurant the regolith risotto floats off the fork before " +
  "you can eat it, the Earthrise view from the window table is worth the " +
  "$4,000 bill, and the waiter, apologetic and out of cutlery, recommends " +
  "the tasting menu anyway.";

// The gate: 1 to 240 characters, not only white space, a single sentence.
if (REVIEW.length < 1 || REVIEW.length > 240) {
  throw new Error(`review is ${REVIEW.length} characters, must be 1-240`);
}
if (REVIEW.trim().length === 0) {
  throw new Error("review must not be only white space");
}
const terminalStops = (REVIEW.match(/\./g) ?? []).length;
if (terminalStops !== 1 || !REVIEW.endsWith(".")) {
  throw new Error("review must be exactly one sentence");
}

// The grader runs the program in a sandbox and reads /output/entry.txt.
// An explicit path argument lets the same run be checked locally.
const outPath = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, REVIEW, "utf8");
console.log(`wrote ${REVIEW.length} characters to ${outPath}`);
