// Confess the worst advice ever followed, in one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "“Fake it till you make it” worked until payroll asked for the degree I'd faked, in front of everyone I'd fooled.";

const limit = 140;
if (text.length > limit) {
  throw new Error(`text is ${text.length} characters, beyond the ${limit} allowed`);
}

const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), text + "\n", "utf8");

console.log(`confession written: ${text.length} characters`);
