import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "★☆☆☆☆ — I held $2,300 on payday; by Friday I held receipts, optimism, and $6.40. He calls it 'treating himself.' I'm the treat. I'm being eaten.";

if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must be a single line.");
}
// Count Unicode code points, not UTF-8 bytes (144 characters, 156 bytes).
const characterCount = Array.from(entry).length;
if (characterCount < 1 || characterCount > 199) {
  throw new Error("Entry must contain 1..199 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
