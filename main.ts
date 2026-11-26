import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const line =
  "My smart fridge's camera caught me eating ice cream at 2 a.m. and emailed me the photo with the subject line: 'We need to talk.'";

// The gate requires 1-160 characters; fail loudly instead of shipping an invalid entry.
if (line.length < 1 || line.length > 160) {
  throw new Error(`entry line is ${line.length} characters, must be 1-160`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, line, "utf8");
