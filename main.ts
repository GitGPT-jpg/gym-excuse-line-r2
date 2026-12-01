// The Funniest Gym Excuse — make.fun entry.
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Writes nothing inside this repository: the grading sandbox mounts /bot read-only.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const line =
  "My gym bag filed for divorce, my trainers joined a union, and my membership card expired from sheer embarrassment. I will start Monday. Next Monday. Probably.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Single line, no trailing newline: the scorer counts every byte against the cap.
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
