// Defend Your Weirdest Food Combo in One Line: the entry is one sentence,
// written to /output/entry.txt (UTF-8, 1 to 199 characters, no trailing newline).
//
// The line defends peanut butter and dill pickles: the pickle's cold snap cuts
// the peanut butter's sticky sweetness (temperature and contrast), and the
// crunch keeps every bite honest (texture). One tight sentence, no bare list.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Peanut butter and dill pickles belong on the same bread: the pickle's cold snap cuts the peanut butter's sticky sweetness, and the crunch keeps every bite honest.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry is ${LINE.length} characters: the gate takes 1 to 199, not only white space`);
}
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE);
console.log(`wrote ${LINE.length} characters to ${join(out, 'entry.txt')}`);
