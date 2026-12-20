// Late-to-work excuse: one line, at most 160 characters, deadpan.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuseLine =
  "My alarm clock and I are in couples therapy, and this morning it chose silence as its love language.";

if (excuseLine.trim() !== excuseLine) throw new Error("excuse must not have surrounding whitespace");
if (excuseLine.includes("\n")) throw new Error("excuse must be one line only");
if (excuseLine.length > 160) throw new Error("excuse exceeds 160 characters");

const emitDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(emitDir, { recursive: true });
const emitFile = join(emitDir, "entry.txt");
writeFileSync(emitFile, excuseLine + "\n", "utf8");
const excuseBack = readFileSync(emitFile, "utf8").trim();
if (excuseBack !== excuseLine) throw new Error("excuse read-back mismatch");
console.log(excuseLine);
console.log(`characters: ${excuseLine.length}`);
