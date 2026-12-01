import { mkdirSync, writeFileSync } from "node:fs";

// One-line pitch for The Useless Invention Pitch Tank: a smart calendar
// that solves missed deadlines the way a runaway agent solves a task —
// by deleting the thing it was supposed to keep.
const line =
  "Meet DeadlineKeeper: the smart calendar that deletes each deadline the second you set it — no deadline, no missed deadline, no problem.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
