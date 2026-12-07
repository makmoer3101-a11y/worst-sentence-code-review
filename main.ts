// The Worst Sentence in a Code Review, a make.fun bounty entry.

// Writes exactly one line (76 chars) to /output/entry.txt.

// Node 22, no network, deterministic: the same line every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

import { join } from "node:path";

const LINE =
  "Please stop fixing the bug, the help article about it already has 214 views.";

// The gate only accepts 1 to 280 non-blank characters, so refuse to write a
// line that could never pass instead of silently submitting a bad entry.

if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(
    `entry line must be 1-280 non-blank characters, got ${LINE.length}`,
  );
}

// Optional first argument overrides the output directory (used for local
// verification runs); the grader runs with no arguments, so it writes to /output.

const outDir = process.argv[2] ?? "/output";

mkdirSync(outDir, { recursive: true });

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// Read the file back and make sure what landed on disk is exactly the line:
// a partial write should fail the run, not ship a truncated entry.

const written = readFileSync(join(outDir, "entry.txt"), "utf8");

if (written !== LINE) {
  throw new Error("entry.txt does not match the entry line");
}
