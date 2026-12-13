// The Funniest One-Line Note You'd Stick on a Bathroom Mirror
//
// Why this line (revised for glanceability):
// - It is anchored in the exact mirror moment: the reader is mid-brush,
//   wearing a toothpaste beard, so the compliment lands where they stand
//   instead of floating as a generic "you're beautiful" poster. Calling
//   them "my favourite view" also quietly plays on the mirror itself.
// - Three short sentences, one beat each — compliment, coffee, dumpling —
//   so it reads in a single glance with a toothbrush in hand. The first
//   draft buried the coffee behind a semicolon; splitting it out and
//   dropping the redundant "and all" freed room for a closing tag.
// - The warmth is shown, not announced: coffee already on, and the last
//   dumpling saved — a small, real sacrifice anyone who shares a fridge
//   recognises as love with evidence.
// - "Heroically" is the joke's engine: it mock-inflates saving one
//   dumpling into a feat. "No applause needed." extends that inflation
//   one beat further — the writer bowing for an audience of one — which
//   gives the note a specific, teasing voice rather than a template's.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Morning, love — toothpaste beard, still my favourite view. Coffee's on, and I heroically saved you the last dumpling. No applause needed.";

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
// A sticky note has no invisible padding: reject leading/trailing space
// so the written file is exactly the line that was counted above.
if (ENTRY !== ENTRY.trim()) {
  throw new Error("Entry must not have leading or trailing whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${length} characters to /output/entry.txt`);
