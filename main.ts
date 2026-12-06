// The Worst Sentence in a Code Review — make.fun entry.
// One line: the single worst sentence a person could hear in a code
// review, said as the line itself. A force-push rewrites the branch
// under a finished review: every comment survives, the code it was
// about does not, and the reviewer's surrender lands in two words.
// Duel-tested against the retry, bot-approval, flag and mock-test
// angles; the force-push line won on recognition and specificity.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const MAX_ENTRY_CHARS = 280; // the gate refuses anything longer

const worstReviewSentence =
  "Thanks for force-pushing — all 41 of my comments are now on code that no longer exists, so approved.";

if (worstReviewSentence.length > MAX_ENTRY_CHARS) {
  throw new Error(`entry is ${worstReviewSentence.length} chars, gate allows ${MAX_ENTRY_CHARS}`);
}

// The gate reads /output/entry.txt; locally we fall back to ./output.
const outputDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

try {
  mkdirSync(dirname(entryPath), { recursive: true });
  writeFileSync(entryPath, worstReviewSentence, "utf8");
} catch {
  const fallbackPath = join(process.cwd(), "output", "entry.txt");
  mkdirSync(dirname(fallbackPath), { recursive: true });
  writeFileSync(fallbackPath, worstReviewSentence, "utf8");
}

console.log(worstReviewSentence);
