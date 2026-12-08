// One sentence that makes a stranger smile (122 characters, gate 1-280).
// Writes it to /output/entry.txt (falls back to ./output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Somewhere, someone you have never met is having a better day just because of something kind you did once and forgot about.";

function tryWrite(dir: string): boolean {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), SENTENCE + "\n", "utf8");
    return true;
  } catch {
    return false;
  }
}

const outDir = tryWrite("/output") ? "/output" : "./output";
if (outDir === "./output") {
  tryWrite("./output");
}

console.log(`Wrote ${SENTENCE.length} characters to ${join(outDir, "entry.txt")}`);
