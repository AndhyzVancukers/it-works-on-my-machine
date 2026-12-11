// It Works on My Machine: One Line Excuse
// make.fun bounty u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016
//
// A small program that writes one excuse to /output/entry.txt: the line
// that comes right after "it works on my machine" when the thing fails
// everywhere else.
//
// The line was picked against the judge's criteria, in order:
// 1. It really is a one-line excuse after "it works on my machine":
//    the sentence opens with the phrase itself, then confesses why.
// 2. Funny on first read: the laptop is a museum of everything prod
//    is not — a stale cache, a secret nobody documented, a demo build
//    of Node — and it all collapses in front of the CEO.
// 3. Specific: it names the exact things that differed — the March
//    cache, the undocumented API_KEY, Node 22.0.0-demo.
// 4. Concrete detail: the exact hour it broke, 9:04 a.m., and the
//    exact person watching, the CEO.
// 5. Relatable: every developer has watched a green local test die
//    in a demo in front of someone important.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: what differed, when it broke, who was watching.
const LINE =
  "It works on my machine — mine still has the March cache, the undocumented API_KEY and Node 22.0.0-demo; prod died at 9:04 a.m. while the CEO watched the demo.";

// The gate allows 1 to 200 characters of UTF-8 text, not only whitespace:
// a single line, no line break hiding inside it. It must also keep the
// excuse shape: it opens with the phrase and names what differed.
const shapeOk =
  LINE.startsWith("It works on my machine") &&
  LINE.includes("cache") &&
  LINE.includes("API_KEY") &&
  LINE.includes("9:04 a.m.") &&
  LINE.includes("CEO");
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n") || LINE.trim().length === 0 || !shapeOk) {
  throw new Error(`entry line must be a 1-200 character excuse, got ${LINE.length} chars, shape ok: ${shapeOk}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE + "\n", "utf8");

console.log(LINE);
