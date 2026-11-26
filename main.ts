import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One funny one-line review a dog gives the mailman, in the dog's voice:
// the dog treats guarding the porch as its job and the mailman's daily
// visit as its shift — a small triumph (barking him off the porch) with
// the turn at the end: this is the best part of the dog's working day.
const LINE =
  "Five stars: he visits daily, lets me bark him off my porch like I own the place, and never once fights back. Best part of my shift.";

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, "utf8");
