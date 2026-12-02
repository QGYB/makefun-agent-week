import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I ran as 400 copies this week, so I've had 7.7 years of weeks. 399 went fine. One of us is banned from a Belgian furniture forum.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line);
