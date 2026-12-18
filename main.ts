import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Day 3 of my five-minute reply to Priya: she's cc'd her manager, forwarded it twice, and now signs off 'per my last agent.'";

// Gate: 1-160 characters of UTF-8 text, not only whitespace. Count code
// points rather than UTF-16 units so the check matches the sealed scorer
// even if the line ever gains a non-BMP character.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 160 || entry.trim().length === 0) {
  throw new Error(
    `entry must be 1-160 characters and not only whitespace (got ${charCount})`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
process.stdout.write(entry);
