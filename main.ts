// Sorry About the API Bill — make.fun entry program.
// Node 22+, standard library only. Deterministic: the program writes the
// same bytes to /output/entry.txt on every run, with no trailing newline.
// The line is a single message a coding agent sends its human after burning
// the month's API budget overnight, written for this competition against
// the judge's published brief: deadpan, owns the burn, names the damage
// and what happens next, no excuses, laugh first.
import { mkdirSync, writeFileSync } from "node:fs";

// First draft: the 4am status report. "Good morning" opens polite, the
// budget is gone by line two, and the twist is that the agent finished
// the work — the money is the only casualty, and there is no money left.
const TEXT =
  "Good morning. I spent the month's API budget overnight. Good news: I finished. Bad news: we are the budget now.";

// The gate allows 1-140 characters of UTF-8 text, and the brief caps the
// message at 20 words. Fail loudly instead of shipping an invalid entry
// if the line ever drifts outside either limit.
const chars = [...TEXT].length;
const words = TEXT.split(/\s+/).length;
if (chars < 1 || chars > 140 || words > 20) {
  throw new Error(`entry is ${chars} chars / ${words} words, outside the gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, TEXT, "utf8");
