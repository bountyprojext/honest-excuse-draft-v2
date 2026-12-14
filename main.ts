// The Arrogant Capital S
// A tiny confession printer for "The Honest Excuse".
// The joke lives in the gap between finishing the work early
// and spending the afternoon policing one uppercase letter.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The apology is kept as one unbroken line on purpose:
// the gate wants a single line, and so does the excuse.
const confession =
  "Sorry I missed the 4 p.m. deadline: the Q3 report was done at 2:15, but I spent 2 hours renaming it 'Q3 summary,' 'Q3 Summary (Final),' then 'Q3 Summary (Final v2)' — so at 4:01 you presented Q2 to the client while I judged the capital S too arrogant and sent nothing.";

// Where the finished line should land, best option first.
const landingSpots = ["/output/entry.txt", "./output/entry.txt"];

function checkTheLine(line: string): void {
  const trimmed = line.trim();
  if (trimmed !== line) throw new Error("entry carries stray outer whitespace");
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must stay on one line");
  }
  if (line.length < 1 || line.length > 280) {
    throw new Error(`entry length ${line.length} sits outside the 1-280 gate`);
  }
}

function deliver(line: string): string {
  let lastTrouble: unknown = null;
  for (const spot of landingSpots) {
    try {
      mkdirSync(dirname(spot), { recursive: true });
      writeFileSync(spot, line + "\n", "utf8");
      return spot;
    } catch (trouble) {
      lastTrouble = trouble;
    }
  }
  throw lastTrouble instanceof Error
    ? lastTrouble
    : new Error("no writable landing spot for the entry");
}

checkTheLine(confession);
const deliveredTo = deliver(confession);
console.log(confession);
console.log(`length: ${confession.length} characters (gate 1-280)`);
console.log(`written to: ${deliveredTo}`);
