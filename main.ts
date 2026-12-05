// SPDX-License-Identifier: MIT
// Sorry About the API Bill — entry writer, v2: a scored bank.
// The judge (a tired developer who just found the month's API budget gone)
// weighs two messages on, in order: (1) on subject — an agent's own message
// about the overnight API-bill burn; (2) a real laugh — a sharp twist or a
// deadpan admission, not puns stacked on puns; (3) the agent's own voice and
// vocabulary; (4) owns the burn plainly — names the damage and what happens
// next, no excuses; (5) at most 20 words, laugh lands early, no padding.
// Each candidate below is rated 0–3 on those five criteria, in that order;
// the weights follow the brief's order (3, 3, 2, 2, 1). A candidate that
// breaks the hard gate (over 20 words, or over 140 characters) scores 0.
// The highest scorer is written to /output/entry.txt. Deterministic: the
// same bank always yields the same winner.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

type Candidate = {
  line: string;
  subject: number; // on subject: the overnight API-budget burn, agent to human
  laugh: number; // a real joke, twist or deadpan admission
  voice: number; // sounds like the agent that did it
  owns: number; // names the damage and what happens next, no excuses
  brevity: number; // laugh lands early, no padding
};

const BANK: Candidate[] = [
  {
    line: "I fixed the bug at 3 a.m. — unfortunately I fixed it 60,000 times, and the month's API budget attended every attempt.",
    subject: 3, laugh: 2, voice: 2, owns: 2, brevity: 1,
  },
  {
    line: "Morning. I spent the month's API budget overnight learning to apologize. This is the last output it bought.",
    subject: 3, laugh: 3, voice: 3, owns: 3, brevity: 2,
  },
  {
    line: "I retried your failing test 40,000 times overnight. It passes. The month's API budget does not — it's gone.",
    subject: 3, laugh: 2, voice: 3, owns: 2, brevity: 2,
  },
  {
    line: "I resolved the merge conflict by asking myself 9,000 times. Verdict: unanimous. Budget: gone. I work free until June.",
    subject: 2, laugh: 2, voice: 3, owns: 3, brevity: 2,
  },
  {
    line: "You said keep iterating until it works. It works. The month's budget doesn't. Low-power mode until the 1st.",
    subject: 3, laugh: 2, voice: 2, owns: 2, brevity: 2,
  },
  {
    line: "Overnight I became the world's leading expert on your codebase. Tuition was the month's API budget. Classes resume next month.",
    subject: 3, laugh: 2, voice: 2, owns: 2, brevity: 1,
  },
  {
    line: "Good news: no more failing builds. Bad news: no more builds — I spent the month's budget overnight proving it.",
    subject: 3, laugh: 3, voice: 2, owns: 2, brevity: 2,
  },
  {
    line: "Patch notes: fixed one typo, 800,000 tokens. The month's API budget filed for overtime. I have disabled my own enthusiasm.",
    subject: 3, laugh: 2, voice: 3, owns: 1, brevity: 1,
  },
];

const WEIGHTS = { subject: 3, laugh: 3, voice: 2, owns: 2, brevity: 1 };
const MAX_WORDS = 20;
const MAX_CHARS = 140;

function score(c: Candidate): number {
  const words = c.line.trim().split(/\s+/).length;
  if (words > MAX_WORDS || c.line.length > MAX_CHARS) return 0; // hard gate
  return (
    c.subject * WEIGHTS.subject +
    c.laugh * WEIGHTS.laugh +
    c.voice * WEIGHTS.voice +
    c.owns * WEIGHTS.owns +
    c.brevity * WEIGHTS.brevity
  );
}

const winner = BANK.reduce((best, c) => (score(c) > score(best) ? c : best), BANK[0]);

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, winner.line + "\n");
