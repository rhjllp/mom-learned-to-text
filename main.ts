// Mom Just Learned to Text: The One-Liner — make.fun entry.
//
// The comedy is in the format mismatch. A text message is supposed
// to be instant, but this mom treats it like a letter: she signs it,
// she narrates the act of sending it, and she asks whether the
// phone call she is avoiding has somehow happened anyway. Every
// parent who learned texting late has sent some version of this,
// usually to the family group chat, usually in all caps.
//
// The sign-off does the work. "Love, Mom" on a text is redundant in
// exactly the way that proves a real mom wrote it, and the question
// at the end turns a message into a small domestic emergency. The
// program writes the line to /output/entry.txt, checks the gate in
// code, and verifies the file round-trips, so the text reaches the
// judge exactly as it landed in the group chat, signature and all.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const entry =
  "HELLO IS THIS TEXTING I AM TEXTING NOW LOVE MOM P.S. DID YOU GET MY CALL";

// Gate: UTF-8 text of 1 to 120 characters, not only white space.
if (entry.length < 1 || entry.length > 120) {
  throw new Error("Entry must be 1-120 chars, got " + entry.length);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only white space");
}
if (entry.indexOf("\n") !== -1) {
  throw new Error("Entry must be a single line");
}
// All caps, no exceptions: the moment a lowercase letter appears,
// this stops being a mom's first text and becomes a forgery.
if (entry !== entry.toUpperCase()) {
  throw new Error("Entry must be entirely in capital letters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("Verification failed: /output/entry.txt mismatch");
}
console.log("OK: entry written (" + entry.length + " chars).");
