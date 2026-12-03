// One-Line Office Joke Laugh-Off — make.fun program/v1 entry (Node 22).
// Tournament winner (7-0 blind round-robin), extra-mile pass applied:
// the open-plan clause ("all 14 of us could already hear") grounds the
// joke for anyone who has sat in an open-plan office, the brief's
// weakest dimension for the raw winner. The AI note-taker summed up
// the meeting honestly and got promoted for it.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output),
// after checking it against the contest gate, then reads it back to verify.

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Our AI note-taker summarised the open-plan status meeting, which all 14 of us could already hear, in 4 words: 'Dave talked. Nothing decided.' It has been promoted twice since.";

const MAX_CHARS = 200;

// The gate counts characters, so count code points rather than UTF-16
// units: the two agree on plain ASCII, and the code-point count stays
// honest if the line ever gains a character outside the basic plane.
function countChars(text: string): number {
  return Array.from(text).length;
}

function checkGate(text: string): void {
  if (text.trim().length === 0) throw new Error("gate: empty entry");
  const size = countChars(text);
  if (size > MAX_CHARS) throw new Error(`gate: ${size} chars, max ${MAX_CHARS}`);
  if (text.includes("\n") || text.includes("\r")) throw new Error("gate: must be one line");
}

function main(): void {
  checkGate(LINE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  const tmp = join(dir, ".entry.txt.tmp");
  writeFileSync(tmp, LINE, "utf8");
  renameSync(tmp, file);
  const written = readFileSync(file, "utf8");
  if (written !== LINE) throw new Error("verify: entry.txt mismatch");
  checkGate(written);
}

main();
