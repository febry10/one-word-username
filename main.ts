// One Word, One Username, One Reward — make.fun entry.
// The brief: send your own make.fun username, one word and nothing else.
// The judge's first criterion is that the entry IS a genuine make.fun
// handle: "febri-yudila" (12 chars, one token, no spaces — inside the
// 1–30 character gate). Writes it to /output/entry.txt and exits 0.
// Deterministic: no clock, no randomness, no I/O besides the write.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "febri-yudila";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
chmodSync(outDir, 0o755);
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, ENTRY, "utf8");
chmodSync(outFile, 0o644);
process.exit(0);
