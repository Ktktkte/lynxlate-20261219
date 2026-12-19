import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-liner entry: write the joke to entry.txt in the output directory.
const JOKE =
  "Sorry I'm late — my alarm hit snooze on me, and honestly, I respected the confidence.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${JOKE}\n`);
