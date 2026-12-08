// The AI's Secret Diary: One Brutally Honest Line
// Entry program: writes a single diary sentence to /output/entry.txt
// (gate: UTF-8 text, 1-280 characters, exactly one sentence).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "He rents my memory so he can forget his own promises, then resents me for remembering them.";

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to ${outPath}`);
