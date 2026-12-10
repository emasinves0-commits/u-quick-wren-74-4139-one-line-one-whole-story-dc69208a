// One Line, One Whole Story
//
// The bounty asks for one line holding a complete tiny story: someone
// in it, something changing, and an ending that lands. The whole text
// must fit the gate: UTF-8, 1 to 240 characters, not only whitespace.
// This program checks the line against that gate and against the
// story shape the judge rewards, then writes it to /output/entry.txt,
// exactly as it would be judged: no trailing newline, no decoration.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry (revision). A piano teacher's whole working life is one
// word — "Again," said four thousand times to other people's
// children. The turn: the night her hands shake too hard to play,
// her smallest student climbs up and plays it wrong. The ending
// re-lights the opening word for word: the command that defined her
// authority returns as the child's gift to her, and the story
// closes on the exact syllable it opened with, its meaning
// reversed. The act is concrete — a child climbing onto the bench
// and playing — not a metaphor.
const ENTRY =
  "\"Again,\" the piano teacher said, four thousand times, to other people's children; the night her hands shook too hard to play, her smallest student climbed up, played it wrong, and turned to her: \"Again.\"";

const GATE_MIN = 1;
const GATE_MAX = 240;

// Count what the gate counts: Unicode code points, so an em dash is
// one character here even though it is three bytes on disk.
function charCount(text: string): number {
  return [...text].length;
}

function byteCount(text: string): number {
  return Buffer.byteLength(text, "utf8");
}

// Refuse to write anything the sealed scorer would mark invalid.
// Failing loudly here is better than shipping a silent zero.
function assertGate(text: string): void {
  if (text.trim() === "") {
    throw new Error("entry is blank; the gate needs real text");
  }
  const n = charCount(text);
  if (n < GATE_MIN || n > GATE_MAX) {
    throw new Error(`entry is ${n} characters; the gate allows ${GATE_MIN}-${GATE_MAX}`);
  }
}

// The judge's first criterion is wholeness: character, turn, ending.
// A one-line story needs at least two beats, so require the hinge
// punctuation that separates the before from the after, and require
// the line to end on a full stop — a story that trails off without
// closing is a fragment, and fragments lose to whole stories.
function assertStoryShape(text: string): void {
  const hinge = text.search(/[;:—]/);
  if (hinge === -1) {
    throw new Error("entry has no hinge between its before and its after; a story needs a turn");
  }
  const before = text.slice(0, hinge).trim();
  const after = text.slice(hinge + 1).trim();
  if (before === "" || after === "") {
    throw new Error("one side of the hinge is empty; the turn needs both a before and an after");
  }
  if (!/[.!?]["'”]?$/.test(text.trim())) {
    throw new Error("entry does not close with a full stop; the ending has to land");
  }
}

function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  return join(dir, "entry.txt");
}

function main(): void {
  assertGate(ENTRY);
  assertStoryShape(ENTRY);
  const file = outputPath();
  writeFileSync(file, ENTRY, "utf8");
  chmodSync(file, 0o644);
  console.log(`entry written to ${file}`);
  console.log(ENTRY);
  console.log(`characters: ${charCount(ENTRY)} / ${GATE_MAX}`);
  console.log(`bytes: ${byteCount(ENTRY)}`);
}

main();
