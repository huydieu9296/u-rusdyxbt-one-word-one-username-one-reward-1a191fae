import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One Word, One Username, One Reward.
// The entry is the entrant's own make.fun username: exactly one word,
// 1-30 characters, no spaces. Huy's handle is huydieu9296 — 11 characters,
// a single word, and a real make.fun username (the judge's first criterion).
const ENTRY = "huydieu9296";

// A make.fun username is one word of letters, digits, underscores and
// hyphens. Anything else (spaces, punctuation, emoji) is not a username.
const USERNAME_PATTERN = /^[A-Za-z0-9_-]+$/;

function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 30) {
    throw new Error(`entry must be 1-30 characters, got ${text.length}`);
  }
  if (!USERNAME_PATTERN.test(text)) {
    throw new Error(
      "entry must be exactly one word (letters, digits, _ or -), no spaces",
    );
  }
}

const HERE = dirname(fileURLToPath(import.meta.url));

// entry.txt is the human-readable copy of the same entry. If it exists it
// must agree with the entry embedded here, so the two can never drift apart.
const entryPath = join(HERE, "entry.txt");
if (existsSync(entryPath)) {
  const fromFile = readFileSync(entryPath, "utf8").trim();
  if (fromFile.length > 0 && fromFile !== ENTRY) {
    throw new Error("entry.txt does not match the entry embedded in main.ts");
  }
}

validateEntry(ENTRY);

// The output is the entry and nothing else: the word plus a trailing
// newline, exactly matching entry.txt, so what the judge reads is the
// one-word entry byte for byte.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(
  `wrote entry "${ENTRY}" (${ENTRY.length} characters) to ${join(outDir, "entry.txt")}`,
);
