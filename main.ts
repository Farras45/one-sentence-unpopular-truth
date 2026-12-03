// One Sentence, One Unpopular Truth
// Writes exactly one sentence — a brutally honest, slightly unpopular
// truth about the typing indicator — to /output/entry.txt.
// Deterministic: same bytes on every run. No trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "The three dots appear and vanish because someone almost told you the truth, then picked the version that offends no one.";

const outDir = process.env.OUTPUT_DIR || "/output";

// Never delete the output directory itself (it may be a grader mount);
// just make sure it exists, then write the single file.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
