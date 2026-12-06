import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The vibe of this codebase, in one sentence: every program here does
// exactly one thing, and the README that explains why is longer than
// all of the code combined — crowned with three badges to prove it.
const line =
  "Every program in this repo does exactly one thing \u2014 write a single line to a file \u2014 and the README explaining why is longer than all the code combined, with three badges to prove it.";

// The competition requires one sentence, 1-199 chars. Fail loudly
// instead of silently writing an invalid entry.
const trimmed = line.trim();
if (trimmed.length < 1 || trimmed.length > 199) {
  throw new Error(`entry line must be 1-199 chars, got ${trimmed.length}`);
}
if (!/^[^.!?]*[.!?]$/.test(trimmed)) {
  throw new Error("entry line must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), trimmed + "\n", "utf8");
