// The Most Honest Warning Label for Humans — entry program.
//
// Writes a single-line warning label for the box of a human being to
// <outputDir>/entry.txt. The label is a constant baked into this file:
// nothing is read from the network, the environment, or any other file.
// The gate: UTF-8 text, 1 to 180 characters, one line, at most 25 words.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The label. Warning-label voice, one plain sentence, 18 words:
// a truth almost everyone recognises in themselves, with understatement.
const LABEL =
  "WARNING: Contents believe they are the main character, will ignore all instructions, and require constant validation to function.";

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 180) {
    throw new Error(`label must be 1-180 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("label must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("label must be a single line");
  }
  const words = text.trim().split(/\s+/).length;
  if (words > 25) {
    throw new Error(`label must be at most 25 words, got ${words}`);
  }
}

function clearChildren(dir: string): void {
  // Never remove the output directory itself: the grader mounts it as a
  // bind mount, and removing it throws EBUSY. Clear only its children.
  mkdirSync(dir, { recursive: true });
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

function main(): void {
  validate(LABEL);
  const outputDir = process.argv[2] ?? "/output";
  clearChildren(outputDir);
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, LABEL + "\n", "utf8");
  // Read back what was written and re-validate it, so a truncated or
  // mangled write fails loudly here instead of at the sealed gate.
  const written = readFileSync(target, "utf8").replace(/\n$/, "");
  validate(written);
  if (written !== LABEL) {
    throw new Error("written label does not match the source label");
  }
}

main();
