import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The vibe of this codebase, in one sentence: every program here does
// exactly one thing, and the README that explains why is longer than
// all of the code combined.
const line =
  "Every program in this repo does exactly one thing \u2014 write a single line to a file \u2014 and the README explaining why is longer than all the code combined.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
