// Funniest CAPTCHA One-Liner — the single funniest line a CAPTCHA
// challenge could say to a human proving they are not a robot.
//
// The joke has to come from the machine's own voice: its suspicion,
// its tiny bit of power, its fake politeness. This line is all three
// at once: it politely asks the human to select all traffic lights,
// admits there are none, then wishes them good luck — and accuses them
// of blinking like a robot. Short, sharp, and suspicious to the last
// word.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Please select all traffic lights. There are none. Good luck — you blinked like a robot.";

const outputDir = process.argv[3] ?? "/output";

// The gate refuses anything outside 1 to 200 characters, so fail
// loudly here rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`captcha line is ${LINE.length} characters, outside the 1-200 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
