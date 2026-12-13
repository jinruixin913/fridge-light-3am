// Your Fridge Light Saw Everything at 3 A.M. — make.fun entry.
// Writes one line (<=160 chars) spoken by the fridge light at 3 a.m.:
// the leftover, the excuse, and who gets blamed at breakfast — to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const line =
  "3:07 a.m. He eats his roommate's labeled lasagna 'so it won't spoil,' and at breakfast he'll blame the cat, who has an alibi: me.";

if ([...line].length > 160) throw new Error("line over 160 characters");

function writeEntry(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, line + "\n", "utf8");
}
try {
  writeEntry("/output/entry.txt");
} catch {
  writeEntry(join(process.cwd(), "output", "entry.txt"));
}
console.log(line);
