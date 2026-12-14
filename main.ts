// The Funniest Excuse You Overslept With — winning variant A (alarm union).
// One line of comedy, max 120 characters, judged head-to-head.
import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  "I set three alarms; they formed a union, went on strike, and my bed was their picket line.";

const trimmed: string = line.trim();
if (trimmed.length === 0) {
  throw new Error("Entry line must be non-empty.");
}
if (/[\r\n\t]/.test(trimmed) || trimmed.includes("  ")) {
  throw new Error("Entry line must be a single clean line.");
}
if (trimmed.length > 120) {
  throw new Error(`Entry line is ${trimmed.length} characters; max is 120.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", trimmed + "\n", "utf8");
console.log(trimmed);
