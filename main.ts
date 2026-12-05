// The Router's Alibi — make.fun
// Program (harness program/v1): writes one comedic line to /output/entry.txt.
// The text is the whole entry: a single line in the voice of a WiFi router
// giving its alibi for dropping the connection at the worst possible moment.
// No network, no dependencies, fully deterministic.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

// The line, first-person router on the stand: an alibi (blinking green at
// 9:03 p.m.) that swerves into a confession — it dropped the call
// mid-interview on purpose, because it had simply heard enough.
// Punchline lands in the last clause; 116 characters, 120 bytes.
const ENTRY =
  "Your Honor, at 9:03 p.m. I was blinking green \u2014 I dropped the call mid-interview because, frankly, I\u2019d heard enough.";

// Gate mirror: the sealed scorer needs UTF-8 text of 1-140 characters,
// not only whitespace. Fail loudly here rather than shipping an invalid entry.
// The line is kept short on purpose: on an exact Judge win-rate tie the
// smaller text (fewer bytes) places first, so every spare word is cut.
const entryChars = [...ENTRY].length;
if (entryChars < 1 || entryChars > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${entryChars} chars is outside 1-140`);
}

// Output dir from the environment, falling back to /output.
// Never remove the output dir itself (the grader may hand it over as a
// mount point it owns): clear only the entries inside it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(`${outDir}/${name}`, { recursive: true, force: true });
}
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${outDir}/entry.txt (${entryChars} chars, ${Buffer.byteLength(ENTRY, "utf8")} bytes)`);
