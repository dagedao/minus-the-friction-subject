// A reusable cold-email subject-line formula plus one filled example:
// name their real result, then subtract the friction they already feel.
// Three slots, no gimmick, and the example follows the formula exactly.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Formula: [Name]: [specific result they got], minus [specific friction]? Example: Maya: 40% trial signups, minus the week-two drop-off?";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
console.log(text);
