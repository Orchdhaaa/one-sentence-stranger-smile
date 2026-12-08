// One sentence that makes a stranger smile — make.fun program/v1 entry.
//
// Writes one warm, witty sentence (1-280 characters) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Somewhere out there, a dog you have never met is already convinced you are the best person it will ever sniff, and that dog has never once been wrong about anyone.";

const MAX_CHARS = 280;

function validateEntry(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${trimmed.length}`,
    );
  }
  if (/\r|\n/.test(trimmed)) {
    throw new Error("entry must be a single sentence on one line");
  }
  if (trimmed.split(/[.!?]+/).filter(Boolean).length !== 1) {
    throw new Error("entry must be exactly one sentence");
  }
  return trimmed;
}

function main(): void {
  const text = validateEntry(SENTENCE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();
