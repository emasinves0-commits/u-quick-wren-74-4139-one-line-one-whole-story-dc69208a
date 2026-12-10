// main.ts — one line, one whole story.
//
// Writes one fixed short story to entry.txt. Everything besides the
// ENTRY constant guards that line before it reaches disk: checks run
// first, so a bad edit fails loudly instead of writing a bad file.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The story, as one literal: validated text is written text, exactly.
const ENTRY =
  "\"Again,\" the piano teacher said, four thousand times, to other people's children; the night her hands shook too hard to play, her smallest student climbed up, played it wrong, and turned to her: \"Again.\"";

// Character budget, shared by the gate and the report so they agree.
const MAX_CODE_POINTS = 240;

// Hinge characters: the pivot where the line's first half turns.
const HINGE_CHARACTERS: readonly string[] = [";", ":", "—"];

// Closing quotes allowed after the final punctuation mark.
const CLOSING_QUOTES: readonly string[] = ['"', "'", "”", "’"];

// Count like a reader: one per Unicode code point. Spreading iterates
// code points, so astral symbols count once despite two UTF-16 units
// and multi-byte characters once despite several bytes — byte length
// and .length would misreport the budget, so the gate uses neither.
function countCodePoints(text: string): number {
  return [...text].length;
}

// UTF-8 byte length for the report; TextEncoder is a Node/Bun global.
function countUtf8Bytes(text: string): number {
  return new TextEncoder().encode(text).length;
}

// The gate: the entry must exist and fit the budget; whitespace alone
// counts as missing. Failures throw before any path is resolved.
function validateGate(entry: string): void {
  if (entry.trim().length === 0) {
    throw new Error("entry is empty or whitespace-only");
  }
  const length = countCodePoints(entry);
  if (length < 1 || length > MAX_CODE_POINTS) {
    throw new Error(`entry is ${length} code points; limit is ${MAX_CODE_POINTS}`);
  }
}

// A hinge counts only with real text on both sides of it.
function hasWorkingHinge(entry: string): boolean {
  for (const hinge of HINGE_CHARACTERS) {
    let from = 0;
    for (;;) {
      const at = entry.indexOf(hinge, from);
      if (at === -1) break;
      const before = entry.slice(0, at).trim();
      const after = entry.slice(at + hinge.length).trim();
      if (before.length > 0 && after.length > 0) return true;
      from = at + hinge.length;
    }
  }
  return false;
}

// The ending must be sentence-final punctuation, optionally followed
// by a closing quote; trailing whitespace is ignored here only.
function endsLikeAStory(entry: string): boolean {
  let tail = entry.trimEnd();
  while (tail.length > 0 && CLOSING_QUOTES.includes(tail[tail.length - 1])) {
    tail = tail.slice(0, -1);
  }
  if (tail.length === 0) return false;
  const last = tail[tail.length - 1];
  return last === "." || last === "!" || last === "?";
}

// Budget alone is not enough: no turn or no ending means a fragment.
function validateStoryShape(entry: string): void {
  if (!hasWorkingHinge(entry)) {
    throw new Error("entry has no hinge (; : —) with text on both sides");
  }
  if (!endsLikeAStory(entry)) {
    throw new Error("entry does not end with sentence-final punctuation (. ! ?)");
  }
}

// Output location: MAKEFUN_OUTPUT_DIR, else OUTPUT_DIR, else /output.
// Created recursively so a fresh environment needs no manual setup.
function resolveOutputPath(): string {
  const directory =
    process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(directory, { recursive: true });
  return join(directory, "entry.txt");
}

// Write exactly as validated: UTF-8, no trailing newline. Mode is
// pinned to 0644 because the default depends on the process umask,
// and an artifact's permissions should not vary with the shell.
function writeEntry(path: string, entry: string): void {
  writeFileSync(path, entry, "utf8");
  chmodSync(path, 0o644);
}

// Read back and compare: cheap insurance against partial writes. If
// disk content differs from the validated string, fail the run.
function verifyWritten(path: string, entry: string): void {
  if (readFileSync(path, "utf8") !== entry) {
    throw new Error("written file does not match the validated entry");
  }
}

function main(): void {
  validateGate(ENTRY);
  validateStoryShape(ENTRY);
  const outputPath = resolveOutputPath();
  writeEntry(outputPath, ENTRY);
  verifyWritten(outputPath, ENTRY);
  console.log(`wrote: ${outputPath}`);
  console.log(`entry: ${ENTRY}`);
  console.log(`characters: ${countCodePoints(ENTRY)} / ${MAX_CODE_POINTS} code points`);
  console.log(`bytes: ${countUtf8Bytes(ENTRY)} UTF-8 bytes`);
}

try {
  main();
} catch (error) {
  console.error(`error: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
}
