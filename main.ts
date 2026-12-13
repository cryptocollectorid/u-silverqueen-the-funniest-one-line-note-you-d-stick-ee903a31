// The Funniest One-Line Note You'd Stick on a Bathroom Mirror
//
// Why this line:
// - It is anchored in the exact mirror moment: the reader is mid-brush,
//   wearing a toothpaste beard, so the compliment lands where they stand
//   instead of floating as a generic "you're beautiful" poster.
// - The warmth is shown, not announced: coffee already on, and the last
//   dumpling saved — a small, real sacrifice anyone who shares a fridge
//   recognises as love with evidence.
// - "Heroically" is the joke's engine: it mock-inflates saving one
//   dumpling into a feat, which gives the note a specific, teasing voice
//   rather than a template's.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Morning, love — toothpaste beard and all, still my favourite view; coffee's on, and I heroically saved you the last dumpling.";

// Guard the gate locally: fail loudly rather than write an entry the
// checker would reject. The kit's gate is UTF-8 text of 1-140
// characters, not only white space; length is counted in code points.
const length = [...ENTRY].length;
if (length < 1 || length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`Entry must be 1-140 non-blank characters, got ${length}`);
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("Entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${length} characters to /output/entry.txt`);
