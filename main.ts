// The funniest text a dog would send: a scheduled crime, announced
// two minutes early, with the countdown already running.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "heads up: at 4:19 i eat the whole treat bag on the counter. it is 4:17. u have 2 minutes to talk me out of it. good luck";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
