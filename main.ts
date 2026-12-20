// The funniest text a dog would send: a scheduled crime, announced
// two minutes early, with the countdown already running.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "heads up: at 4:19 i eat the whole treat bag on the counter. it is 4:17. u have 2 minutes to talk me out of it. good luck";

// Gate self-check: UTF-8 text, 1-160 characters, a single line,
// not only white space. Fail loudly rather than ship a dead entry.
const chars = [...line];
if (chars.length < 1 || chars.length > 160) {
  throw new Error(`entry is ${chars.length} characters, gate allows 1-160`);
}
if (/[\r\n]/.test(line) || line.trim().length === 0) {
  throw new Error("entry must be one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Read back and verify the exact bytes landed: no trailing newline,
// no encoding drift between what we printed and what the judge reads.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== line) {
  throw new Error("read-back mismatch: /output/entry.txt differs from the line");
}

console.log(line);
