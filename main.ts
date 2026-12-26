// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Meet Dimothy, Santa's backup reindeer: Rudolph's nose, but permanently stuck on power-saving mode.";

const length = [...line].length;
if (length < 1 || length > 160 || line.includes("\n")) {
  throw new Error(`entry line must be one line of 1-160 characters, got ${length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
