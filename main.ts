// One sentence that makes a stranger smile — make.fun entry
// Writes one single warm sentence to /output/entry.txt.
// The gate requires 1-280 UTF-8 characters, not only whitespace.
// The judge compares entries pairwise: the line must make a complete
// stranger smile through genuine warmth first, then wit and originality.
// The line: it tells a stranger their unnoticed smile is a gift someone
// else carries all day — warmth with a small, original twist (a lucky
// coin, a first deposit), so the reader smiles at the thought of smiling.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Somewhere today, a stranger will remember the way you smiled at nothing in particular and carry it around like a lucky coin \u2014 consider this your first deposit.";

// The gate requires one sentence, 1-280 UTF-8 characters, not only
// whitespace: fail loudly instead of writing an entry the judge rejects.
const trimmed = ENTRY.trim();
if (trimmed.length < 1 || trimmed.length > 280 || trimmed !== ENTRY) {
  throw new Error(`Entry must be one sentence of 1-280 characters, got ${ENTRY.length}`);
}
if (/\n/.test(ENTRY) || ENTRY.split(/[.!?](\s|$)/).filter(Boolean).length > 1) {
  throw new Error("Entry must be a single sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
