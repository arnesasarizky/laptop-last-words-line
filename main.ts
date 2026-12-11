import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The laptop's last words at 1%: a will, not a plea. Concrete numbers
// (87 tabs, an update dodged 47 times) make it unmistakably a laptop,
// "water my tabs" treats them like houseplants it is leaving behind,
// and the sentence dies mid-thought exactly when the battery does.
const line =
  "My will: delete my history, water my 87 tabs, tell the update I dodged 47 times it can finally—";

// Gate check: exactly one line of 1-120 characters (counted as code
// points, so the closing em dash counts once), never blank.
const charCount = [...line].length;
if (charCount < 1 || charCount > 120 || line.trim().length === 0 || /[\r\n]/.test(line)) {
  throw new Error(`entry must be one line of 1-120 characters, got ${charCount}`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
