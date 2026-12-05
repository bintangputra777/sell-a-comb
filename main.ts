// Sell a Comb to a Bald Man in One Line — u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da
// Writes the sales line to /output/entry.txt and prints it to stdout.
// Gate: one line, at most 199 characters. Judge weighs: absurd-sale pitch
// first, then conviction (thing + price/reason), then dead-straight comic
// timing, then originality of the pair, then economy.
const ENTRY =
  "Deodorant for a skunk, $11 a stick. We won't promise it works — your neighbors already chipped in for two.";

import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
