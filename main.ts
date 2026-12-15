// Running late today, for one very level reason:
// a neighbour's wedding cake had to survive a stuck lift.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const reason =
  "Lift stopped between floors with my neighbor's wedding cake. " +
  "I held it level 40 minutes. My arms think we're married.";

const destination = "/output/entry.txt";
const maximumCharacters = 200;

function guard(text: string): void {
  const count = [...text].length;
  if (count === 0 || text.trim().length === 0) {
    throw new Error("the late excuse cannot be empty");
  }
  if (text !== text.trim()) {
    throw new Error("no stray whitespace at either end of the excuse");
  }
  if (/\s{2,}/.test(text.replace(/[\r\n]/g, " "))) {
    throw new Error("single spaces only between the words");
  }
  if (count > maximumCharacters) {
    throw new Error(`the late excuse runs ${count} characters, over ${maximumCharacters}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("the late excuse must fit on one line");
  }
  if (!text.includes("wedding cake") || !text.includes("40 minutes")) {
    throw new Error("the cake and the forty minutes carry the joke; keep both");
  }
  if (!text.endsWith("married.")) {
    throw new Error("the arms deliver the last word: married");
  }
  const byteCount = Buffer.byteLength(text, "utf8");
  if (byteCount < count) {
    throw new Error("encoded size looks wrong for this text");
  }
}

guard(reason);
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, reason, "utf8");

const echoed = readFileSync(destination, "utf8");
guard(echoed);
if (echoed !== reason) {
  throw new Error("what came back from disk is not the reason that went in");
}
console.log(`entry ready: ${[...echoed].length} characters at ${destination}`);
