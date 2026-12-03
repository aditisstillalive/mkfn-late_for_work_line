// One Line Only: The Late-for-Work Excuse Contest
// Entry program: the single funniest line excusing being late to work. Checks
// the gate (1..120 chars, UTF-8, not blank, one line) and writes the line to
// /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 120;
const SAFE_CHARS = 110; // margin under the gate's tight cap

// Pass 1 candidates, ranked against the brief: on-subject late-for-work excuse,
// twist or absurd escalation (no pun on "late"), sounds said at the office door
// with one concrete detail, one breath, fresh angle.
const candidates: { text: string; note: string }[] = [
  {
    text: "Sorry I'm late, a kid at the bus stop kept asking 'why' and I'd only just got him to the Big Bang.",
    note: "escalation, concrete, relatable, fresh",
  },
  {
    text: "Sorry I'm late, my smart fridge locked me in the kitchen until I finished the yogurt that expired Tuesday.",
    note: "absurd and concrete, twist is mid-line",
  },
  {
    text: "Sorry I'm late, my Roomba got stuck under the bed and the hostage negotiations ran long.",
    note: "short, the hostage frame is familiar",
  },
  {
    text: "Sorry I'm late, a pigeon took my seat on the train and honestly I didn't have the standing to argue.",
    note: "pun-adjacent, weaker",
  },
  {
    text: "Sorry I'm late, self-checkout flagged an unexpected item in the bagging area and it turned out to be my whole personality.",
    note: "over the cap with margin; cut",
  },
];

// Pass 2, after re-reading the brief: criteria 1 and 3 want the lateness itself
// named with one concrete detail, so "three buses" now ties the whys to the
// missed commute and measures the escalation to the Big Bang.
const revised =
  "Sorry I'm late, a kid at the bus stop kept asking 'why' and it took three buses to get him to the Big Bang.";

const chosen = revised;

function checkEntry(text: string): void {
  const len = [...text].length;
  if (text.trim().length === 0) throw new Error("entry is blank");
  if (len > SAFE_CHARS || len > MAX_CHARS) throw new Error(`entry is ${len} chars, over ${SAFE_CHARS}`);
  if (/[\r\n]/.test(text)) throw new Error("entry is more than one line");
}

checkEntry(chosen);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), chosen, "utf8");
console.log(`wrote ${[...chosen].length} chars: ${chosen}`);
