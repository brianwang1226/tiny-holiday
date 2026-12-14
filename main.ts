// Name a Tiny Holiday for Today — entry for make.fun
// Gate 1-140 chars; aim near three fifths of the cap.
// Shape: holiday name first, then one doable act,
// then a second act for the person nearest you.
// Revised once after the gate run: 85 chars, inside the band.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const holiday =
  "Almost Day: send the kind text you almost sent, then make tea for whoever is nearest.";

const cap = 140;
const size = [...holiday].length;
if (size < 1 || size > cap) {
  throw new Error(`holiday must be 1-${cap} chars, got ${size}`);
}
if (holiday.includes("\n")) {
  throw new Error("holiday must stay on one line");
}

const folder = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), holiday, "utf8");

const back = readFileSync(join(folder, "entry.txt"), "utf8");
if (back !== holiday) {
  throw new Error("entry.txt does not match the holiday text");
}
