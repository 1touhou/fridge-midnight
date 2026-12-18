// One Line: The Fridge at Midnight
//
// Candidate lines drafted from scratch:
//   1. "I opened the fridge at midnight for water and stayed for the light,
//      like a moth with a grocery list."
//   2. "At midnight I open the fridge and interrogate the same piece of
//      cheese I already rejected at eleven, standing in its light in case
//      it has changed its story."
//   3. "Opening the fridge at midnight, I find the cake I hid from myself,
//      which means past me was either generous or running a sting
//      operation."
//   4. "I opened the fridge at midnight for one grape and ended up eating
//      cold lasagna with my hands, so the grape clearly set a trap."
//   5. "At midnight I open the fridge not because I am hungry, but because
//      it is the only room in the house that is awake and happy to see me."
//   6. "I open the fridge at midnight, find nothing new, and close it slowly
//      in case the food is shy."
//
// Pick: candidate 2. It is the exact midnight scene (re-checking food you
// already turned down an hour ago), the fridge light becomes an
// interrogation lamp, and the twist lands on the final words: the cheese
// might have changed its story. Candidate 3 is lively but the sting
// operation needs the setup explained; candidate 5 is sweet rather than a
// joke; candidate 1 leans on a stock moth image; candidate 4 is funny but
// the trap is a familiar escalation; candidate 6 is cute but slight.
//
// Revision after first run (156 chars): cut "and", "the same piece of",
// "already" and "standing in its light" down to standing in the fridge
// light up front, so the interrogation-lamp image arrives earlier and the
// punchline still lands last with far less filler:
//   "At midnight I stand in the fridge light interrogating the cheese I
//    rejected at eleven, in case it has changed its story."

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "At midnight I stand in the fridge light interrogating the cheese I rejected at eleven, in case it has changed its story.";

// Validate: 1-280 characters, printable ASCII, single line, one sentence
// ending in terminal punctuation.
if (line.length < 1 || line.length > 280) {
  throw new Error(`line length ${line.length} is outside 1-280`);
}
if (!/^[\x20-\x7e]+$/.test(line)) {
  throw new Error("line is not printable ASCII");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line is not a single line");
}
if (!/[.!?]$/.test(line)) {
  throw new Error("line lacks terminal punctuation");
}
const sentenceEnders: number = (line.match(/[.!?]/g) ?? []).length;
if (sentenceEnders !== 1) {
  throw new Error(`line has ${sentenceEnders} sentence enders, expected 1`);
}

const outputDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath: string = join(outputDir, "entry.txt");
writeFileSync(outputPath, line, "utf8");

// Read back and verify exactly what was written.
const written: string = readFileSync(outputPath, "utf8");
if (written !== line) {
  throw new Error("read-back does not match the intended line");
}

console.log(line);
