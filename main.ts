// The Last Cookie Excuse — a one-line entry for make.fun.
//
// Writes a single line (the funniest excuse for eating the last
// Christmas cookie) to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself. Short, family-friendly, and it lands on the
// first read: the turn is resigned Christmas logic — already on
// the naughty list, so Santa's last cookie can't hurt the ranking.
const line: string =
  "I'm already on the naughty list, so eating Santa's last cookie couldn't hurt my ranking.";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Make sure the output directory exists before writing into it.
mkdirSync(outDir, { recursive: true });

// One line, newline-terminated, nothing else.
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");

console.log(line);
