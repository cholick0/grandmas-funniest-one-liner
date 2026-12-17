import { mkdirSync, writeFileSync } from "node:fs";

// Grandma's Funniest One-Liner
// Final: bingo win, absurd purchase, inheritance punchline. It reads like a
// real grandma text (pet name, full sentences, signed off), lands in one
// read, and the last beat reframes the whole line instead of repeating it.
const entry =
  "Sweetie, I won bingo and spent it all on a purse shaped like a chicken. Your inheritance is now poultry. Love, Grandma";

// Gate self-check: 1-120 characters, exactly one line, no edge whitespace.
if (entry.length < 1 || entry.length > 120) {
  throw new Error(`entry is ${entry.length} characters, must be 1-120`);
}
if (entry.includes("\n") || entry !== entry.trim()) {
  throw new Error("entry must be one line with no edge whitespace");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry + "\n", "utf8");
console.log(`wrote ${entry.length} characters to ${outDir}/entry.txt`);
