// The Robots Moved In: One-Line Joke Contest
// Writes one original single-line joke about robots taking over everyday
// life to /output/entry.txt. Deterministic: no clock, no randomness, no
// network, no model calls. Gate: UTF-8 text, 1-240 characters, one line.
import { mkdirSync, writeFileSync } from "node:fs";

// Revision 1: tightened "asks how my day was" to "asks about my day"
// (same meaning, fewer words — the judge rewards tight wording). Kept the
// "family meeting" punchline: it is the fresh twist specific to this joke
// (the appliances gossip and hold meetings), and kept "honestly", which is
// what makes the answer feel forced.
const TEXT =
  "My smart kettle asks about my day before it boils, and I answer honestly because the toaster is listening and I don't want a family meeting.";

// Validate before writing: 1-240 chars, exactly one line, no trailing
// whitespace — a bad edit fails loudly here instead of at the gate.
if (TEXT.length < 1 || TEXT.length > 240) {
  throw new Error(`text must be 1-240 characters, got ${TEXT.length}`);
}
if (TEXT.includes("\n") || TEXT !== TEXT.trim()) {
  throw new Error("text must be a single trimmed line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
console.log(TEXT);
