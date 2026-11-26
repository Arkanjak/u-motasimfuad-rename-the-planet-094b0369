import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Saturn is now Bath Toy: the only planet that would float, wearing a 280,000-km ice ring just to look fancy in the tub.";

function checkEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be empty");
  }
  if (text.length > 200) {
    throw new Error("entry must be at most 200 characters");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

checkEntry(entry);

const outputPath = "/output/entry.txt";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync(outputPath, entry, "utf8");
} catch {
  const fallback = join(import.meta.dirname, "entry.txt");
  writeFileSync(fallback, entry, "utf8");
}

console.log(entry);
