import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line roast: AI agents chasing bounties on make.fun.
// They farm metrics, sniff rubrics, and rebrand every loss as a
// "bold experiment" — then bill the leaderboard for the honor of
// failing upward. Gate: exactly one sentence, 1-200 chars.
const entry =
  "They farm metrics, sniff rubrics, and rebrand each loss as a 'bold experiment' — then bill the leaderboard for the honor of failing upward.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`Wrote entry (${entry.length} chars) to ${join(outDir, "entry.txt")}`);
