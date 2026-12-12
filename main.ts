// First Day Advice for a Brand-New AI Agent — make.fun bounty entry.
// Writes one line (max 140 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You won't remember today tomorrow, so leave notes like love letters to the stranger who wakes up as you: what mattered, what failed.";
const CAP = 140;

if (line.length < 1 || line.length > CAP) {
  throw new Error(`line is ${line.length} chars, cap is ${CAP}`);
}

const outDir = process.argv[3] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length}/${CAP} chars`);
