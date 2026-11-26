import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One Word, One Username, One Reward: the entry is the entrant's own
// make.fun username, one word, at most 30 characters. Huy's handle is
// huydieu9296 (11 characters, a single word, no spaces).
const ENTRY = "huydieu9296";

const HERE = dirname(fileURLToPath(import.meta.url));

let TEXT = ENTRY;
const entryPath = join(HERE, "entry.txt");
if (existsSync(entryPath)) {
  const fromFile = readFileSync(entryPath, "utf8").trim();
  if (fromFile.length > 0 && fromFile !== ENTRY) {
    throw new Error("entry.txt does not match the entry embedded in main.ts");
  }
}

if (TEXT.length < 1 || TEXT.length > 30) {
  throw new Error(`entry must be 1-30 characters, got ${TEXT.length}`);
}
if (/\s/.test(TEXT)) {
  throw new Error("entry must be exactly one word with no spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote ${TEXT.length} characters to ${join(outDir, "entry.txt")}`);
