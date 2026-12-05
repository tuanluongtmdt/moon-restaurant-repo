// One-Sentence Moon Restaurant Review — entry program.
// Writes the review sentence to /output/entry.txt and verifies the gate:
// UTF-8 text, 1-240 characters, non-blank, exactly one sentence.

const fs = require("fs");
const path = require("path");

const ENTRY =
  "Dinner on the Moon is a grey room with a view of Earth, a waiter in a spacesuit apologising for the dust in everything, and a bill that itemised the oxygen I breathed — at $14 a minute, still the most honest charge of the evening.";

function verify(text) {
  // Gate: UTF-8 text, 1-240 characters, not only whitespace, exactly one sentence.
  if (typeof text !== "string" || text.length === 0) {
    throw new Error("entry is empty");
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.length > 240) {
    throw new Error(`entry is ${text.length} characters, over the 240 limit`);
  }
  // Exactly one sentence: a single terminal period at the very end and no
  // other sentence-ending punctuation anywhere in the text.
  const terminators = text.match(/[.!?]/g) || [];
  if (terminators.length !== 1 || !text.endsWith(".")) {
    throw new Error(
      `entry must be exactly one sentence (found ${terminators.length} sentence terminators)`
    );
  }
  // Round-trip through UTF-8 to prove it is valid UTF-8 text.
  const roundTripped = Buffer.from(text, "utf8").toString("utf8");
  if (roundTripped !== text) {
    throw new Error("entry is not valid UTF-8 text");
  }
}

function main() {
  verify(ENTRY);
  const outDir = "/output";
  const outFile = path.join(outDir, "entry.txt");
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(outFile, ENTRY, "utf8");
  // Re-read and re-verify what was actually written.
  const written = fs.readFileSync(outFile, "utf8");
  verify(written);
  console.log(`Wrote ${outFile} (${written.length} chars, 1 sentence, gate passed)`);
}

main();
