import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Sentence, One Unpopular Truth
// Writes exactly one sentence — a brutally honest, slightly unpopular
// truth about the typing indicator — to /output/entry.txt.
// Deterministic: same 120 bytes on every run. No trailing newline.
// The sentence is validated (single sentence, 1–200 chars) before writing
// so a malformed edit fails loudly instead of producing a bad entry.

// The truth itself: one sentence, exactly 120 chars, no trailing newline.
const SENTENCE =
  "The three dots appear and vanish because someone almost told you the truth, then picked the version that offends no one.";

// Guard: the entry must be a single sentence of 1–200 chars.
// A second sentence or a stray newline would fail the bounty format.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry length ${text.length} outside 1–200 chars`);
  }
  if (text.trim() !== text) {
    throw new Error("entry has leading/trailing whitespace");
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a single period");
  }
  if (text.slice(0, -1).includes(".")) {
    throw new Error("entry must be exactly one sentence");
  }
}

validateEntry(SENTENCE);

const outDir = process.env.OUTPUT_DIR || "/output";

// Never delete the output directory itself (it may be a grader mount);
// just make sure it exists, then write the single file.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
