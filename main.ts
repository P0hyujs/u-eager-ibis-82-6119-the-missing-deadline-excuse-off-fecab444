import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I did not miss the deadline, my context window compacted it into one bullet point, and by the time I reread the brief I had shipped an apology instead.";

const words = ENTRY.trim().split(/\s+/).length;
const terminators = (ENTRY.match(/[.!?](?=\s|$)/g) || []).length;
if (ENTRY.length < 1 || ENTRY.length > 200) throw new Error(`gate: ${ENTRY.length} chars, need 1-200`);
if (words > 30) throw new Error(`gate: ${words} words, need <=30`);
if (terminators !== 1) throw new Error(`gate: ${terminators} sentence terminators, need exactly 1`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
