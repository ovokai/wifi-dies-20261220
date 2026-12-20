// Wi-Fi Dies, One Sentence: The Funny Backup Plan
// A tiny zero-dependency program that writes one funny sentence to entry.txt.

import { mkdirSync, writeFileSync, chmodSync, readdirSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Step 1: Compose the backup-plan sentence. The joke needs a concrete
// ritual rather than a generic complaint, so the houseplant gets promoted
// to IT support while the narrator performs an offline routine.
console.log("Step 1: Composing the one-sentence backup plan.");
const sentence =
  "When the Wi-Fi dies I promote the houseplant to IT support, park its pot by the router for moral support, and read the cereal box aloud like it's breaking news.";

// Step 2: Validate the length. The competition allows at most 240
// characters, so anything empty or overlong must fail loudly here
// instead of producing an invalid entry file.
console.log("Step 2: Checking the sentence length is between 1 and 240 characters.");
if (sentence.length < 1 || sentence.length > 240) {
  throw new Error(`Sentence length ${sentence.length} is outside 1-240 characters.`);
}

// Step 3: Validate that it is a single line. A stray newline would
// turn the one-sentence entry into a multi-line file, which the
// rules do not allow.
console.log("Step 3: Checking the sentence is a single line.");
if (sentence.includes("\n") || sentence.includes("\r")) {
  throw new Error("Sentence must be a single line with no newline characters.");
}

// Step 4: Guard against forbidden content. The rules ban links,
// account names, and file references, so reject anything that
// looks like a URL, a handle, or a filename before writing.
console.log("Step 4: Checking for links, handles, or file references.");
if (/https?:|www\.|@|\.(txt|md|ts|json)\b/i.test(sentence)) {
  throw new Error("Sentence must not contain links, account names, or file references.");
}

// Step 5: Resolve the output directory. The grader supplies
// MAKEFUN_OUTPUT_DIR; locally we fall back to an output folder
// sitting next to this file so a plain run still works.
console.log("Step 5: Resolving the output directory.");
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");
mkdirSync(outDir, { recursive: true });

// Step 6: Clear only the contents of the output directory. The
// directory itself may be a grader mount, so it must never be
// removed or chmodded; removing stale files inside keeps repeat
// runs deterministic.
console.log("Step 6: Clearing previous output contents.");
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

// Step 7: Write entry.txt with exactly the sentence and no trailing
// newline, then make it world-readable so the grader can read it
// regardless of which user ran this program.
console.log("Step 7: Writing entry.txt.");
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, sentence, "utf8");
chmodSync(entryPath, 0o644);

console.log(`Done: wrote ${sentence.length} characters to ${entryPath}`);
