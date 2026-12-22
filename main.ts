import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Again, I jammed on page 47 of 48 and blinked my orange light, because my cyan was 'empty' and your signature page made a perfect hostage.";

function validateEntry(entry: string): number {
  const characterCount = [...entry].length;
  if (characterCount < 1 || characterCount > 160) {
    throw new Error(`Entry must be 1-160 characters, got ${characterCount}.`);
  }
  if (entry.split("\n").length !== 1) {
    throw new Error("Entry must be exactly one line.");
  }
  return characterCount;
}

function outputDir(): string { return process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; }

function writeEntry(entry: string): number {
  const characterCount = validateEntry(entry);
  const directory = outputDir();
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, "entry.txt"), entry, "utf8");
  return characterCount;
}

console.log(`entry.txt written: ${writeEntry(ENTRY)} chars`);
