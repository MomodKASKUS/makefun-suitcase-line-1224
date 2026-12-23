// One line from your suitcase after the trip.
// Drafts are scored for suitcase voice, one specific travel wound,
// and the neglect every suitcase suffers by the front door.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Draft = { text: string; voice: number; wound: number; neglect: number };

const drafts: Draft[] = [
  { text: "That was a long trip and I am very tired now.", voice: 1, wound: 0, neglect: 0 },
  { text: "You packed for a month, stayed four days, and I carried the guilt both ways.", voice: 3, wound: 3, neglect: 1 },
  { text: "You sat on me to close me, dragged me through two airports, and now I am still by the door holding your dirty socks like evidence.", voice: 5, wound: 4, neglect: 5 },
];

function score(d: Draft): number {
  return d.voice * 4 + d.wound * 3 + d.neglect * 3 - Math.max(0, d.text.length - 125);
}

function check(line: string): string {
  const text = line.trim();
  if (!text || text.includes("\n")) throw new Error("exactly one line");
  if (text.length < 1 || text.length > 160) throw new Error(`length out of range: ${text.length}/160`);
  if (!/\bme\b/i.test(text)) throw new Error("the suitcase must speak for itself");
  if (/--/.test(text)) throw new Error("no double dashes");
  return text;
}

const winner = [...drafts].sort((a, b) => score(b) - score(a))[0];
const line = check(winner.text);

const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), line + "\n", "utf8");
console.log(line);
