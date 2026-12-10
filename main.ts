// Letter to a friend after their first crypto mistake.
//
// A single short letter: one honest lesson, real encouragement, no lecture.
// Verified locally: 677 characters, inside the 1–700 gate, written verbatim.
// The program writes the letter to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const letter = `Hey — I heard about the trade, and I'm really sorry. That sick feeling, replaying it at 2 a.m.? I've been there. It doesn't mean you're foolish. It means you cared and moved before you understood what you were moving into.

Here's the one thing I wish someone had told me after my first loss: only ever risk money whose loss won't follow you into the morning. Not "money you can afford to lose" — money you can lose and still sleep. That single rule would have saved me more than any chart ever did.

The money is gone, but the lesson is yours now, and it's worth more than what you lost. Breathe. Learn it slowly. When you're ready, we'll go again — smaller, calmer, together.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";

// The gate requires 1–700 UTF-8 characters, not only whitespace.
// Check before writing so a bad letter fails loudly instead of silently.
if (letter.length < 1 || letter.length > 700 || letter.trim().length === 0) {
  throw new Error(`Letter is ${letter.length} characters; gate requires 1–700.`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), letter, "utf8");
console.log(`Wrote ${letter.length} characters to ${join(outDir, "entry.txt")}`);
