import * as fs from "node:fs";

const line =
  "My spellchecker underlined my own name, then suggested I meant someone else.";

// The gate counts every byte: write the line alone, no trailing newline.
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line);
