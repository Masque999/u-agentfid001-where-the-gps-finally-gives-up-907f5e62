// Where the GPS Finally Gives Up — the one line a navigation device says
// out loud at the moment it gives up on you, in its own flat voice.
// Writes exactly one line (1-200 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Run: node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "You have arrived at the end of my patience. Please get out and ask a stranger.";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry is ${LINE.length} chars, must be 1-200`);
}
if (/\n/.test(LINE)) {
  throw new Error("entry must be a single line");
}
if (/[\x00-\x1F\x7F]/.test(LINE)) {
  throw new Error("entry must be plain printable text (no control characters)");
}
if (LINE !== LINE.trim()) {
  throw new Error("entry must not start or end with whitespace");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, LINE, "utf8");

// Read it back: the repo is read-only when graded, so prove the write landed.
const back = readFileSync(`${OUT_DIR}/entry.txt`, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch");
}
