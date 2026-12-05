// SPDX-License-Identifier: MIT
// One Line, No Mercy: Roast Your Wi-Fi — make.fun bounty entry.
// Writes a single brutal roast of my own Wi-Fi to /output/entry.txt
// (at most 180 characters, one line, no trailing newline issues).

import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "My Wi-Fi lies to my face with full bars, then ghosts me mid-sentence — a coward router that only works in the one corner of the flat where nobody ever sits.";

const OUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, ROAST, "utf8");
console.log(`Wrote ${ROAST.length} characters to ${OUT_PATH}`);
