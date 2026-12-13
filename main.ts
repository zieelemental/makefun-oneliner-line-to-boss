// One Line to Your Boss You'd Never Send — make.fun entry.
// Three exact moments in one breath: my idea presented as his, the nephew
// promoted over it, and the 2 a.m. ping about final_v7_REAL.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bold of you to present my idea, promote your nephew over it, then ping me at 2 a.m. asking why final_v7_REAL still isn't final.";
const GATE_MAX = 200;

function assertValid(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > GATE_MAX) {
    throw new Error(`entry must be 1-${GATE_MAX} characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) throw new Error("entry must not be only white space");
  if (text.includes("\n")) throw new Error("entry must be a single line");
}

assertValid(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
assertValid(readFileSync(outPath, "utf8").replace(/\n$/, ""));
console.log(`entry.txt written (${[...ENTRY].length}/${GATE_MAX} characters)`);
