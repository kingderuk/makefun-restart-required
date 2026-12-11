// Restart Required to Update: the honest one-line popup, written to
// /output/entry.txt exactly as the entrant chose it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Restart required. You have 10 minutes to save everything, close 40 tabs, " +
  "and say goodbye to the one window you actually needed. " +
  "[Restart Now] [Remind Me in 10 Minutes]";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
