// The Funniest One-Line Late Excuse — entry for make.fun.
// Writes one single-sentence excuse to /output/entry.txt.

import { writeFileSync } from "node:fs";

const excuse: string =
  "Sorry I'm late — a crossing guard held my bus for one very confident snail and saluted it across like it was late for a meeting too.";

writeFileSync("/output/entry.txt", excuse, "utf8");
