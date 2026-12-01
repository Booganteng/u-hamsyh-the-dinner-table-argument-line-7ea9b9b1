// The Dinner Table Argument Line — make.fun entry (program/v1).
//
// Writes exactly one plain-text sentence — a single line, an unpopular
// food opinion — to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Deterministic: the same fixed line on every run, no input, no network,
// no randomness, no secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line: "just" adds the dismissive punch and "properly" lands the
// insult — the opinion reads like something a guest would actually blurt
// out mid-meal, and it attacks a dish everyone at the table has a stake in.
const LINE =
  "Mashed potatoes are just baby food for adults who never learned to chew properly.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
