// Haunted server room door sign — make.fun entry.
// Writes the single-line sign to <output dir>/entry.txt, where the output
// dir comes from MAKEFUN_OUTPUT_DIR (the grader sets it to /output).
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sign = "DO NOT EXORCISE WITHOUT A BACKUP — the ghost in Rack 3 is the only soul who knows the production root password.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), sign, "utf8");
console.log(sign);
