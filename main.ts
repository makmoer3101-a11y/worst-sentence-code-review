// The Worst Sentence in a Code Review, a make.fun bounty entry.

// Writes exactly one line (76 chars) to /output/entry.txt.

// Node 22, no network, deterministic: the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";

import { join } from "node:path";

const LINE =
  "Please stop fixing the bug, the help article about it already has 214 views.";

// Optional first argument overrides the output directory (used for local
// verification runs); the grader runs with no arguments, so it writes to /output.

const outDir = process.argv[2] ?? "/output";

mkdirSync(outDir, { recursive: true });

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
