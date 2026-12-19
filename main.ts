import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(
  join(out, "entry.txt"),
  "Sorry I'm late — my alarm hit snooze on me, and honestly, I respected the confidence.\n",
);
