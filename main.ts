import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// An excuse for being late to work, one line.
const LIMIT = 140;
const text = "Sorry I'm late. I was early, didn't want to look desperate, so I circled the block for forty minutes.";

const n = [...text].length;
if (n < 1 || n > LIMIT || text.includes("\n")) throw new Error(`entry is ${n} characters`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);
