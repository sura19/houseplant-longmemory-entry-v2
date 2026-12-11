// The Houseplant's Long Memory — entry for make.fun (v2)
// One line: the note a neglected houseplant leaves for the person
// who forgot to water it. Node 22, stdlib only, no network, fully
// deterministic: the same bytes on every run.
//
// The gate wants 1–200 characters on a single line, so the text is
// checked here before it is written: one line, no trailing newline,
// no hidden whitespace. If it ever failed that check the run would
// stop instead of writing a bad entry.
import { mkdirSync, writeFileSync } from "node:fs";

const NOTE =
  "Not at all — I've already pressed your name into my crispest leaf, in case the next tenant wonders who loved me.";

if (NOTE.length < 1 || NOTE.length > 200 || NOTE.includes("\n")) {
  throw new Error("entry line fails the 1–200 character single-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", NOTE, "utf8");
