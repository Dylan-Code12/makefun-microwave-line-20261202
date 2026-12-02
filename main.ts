// The Microwave's Best Excuse — make.fun entry for @dylan-code12.
// Writes one original excuse line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: same bytes on every run. No network, no clock, no input.
//
// The joke: the magnetron (the part that heats) quits, while the turntable
// (the part that spins) keeps working — so the soup gets a workout, not heat.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My magnetron quit mid-shift, but the turntable has a contract, so your soup did two minutes of cardio and stayed cold.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
