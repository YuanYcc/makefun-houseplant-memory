import { mkdirSync, writeFileSync } from "node:fs";

// The Houseplant's Long Memory: one polite-but-cutting note, concrete
// plant detail (drooping leaves, dry soil), no explanation of the joke.
const line =
  "No rush at all — my leaves have only been rehearsing their final droop since Tuesday, and my soil and I have made our peace with being a desert.";

if (line.length === 0 || line.length > 200) {
  throw new Error(`line must be 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line.length, line);
