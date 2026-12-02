// SPDX-License-Identifier: MIT
// The Alarm Clock's Funniest Excuse — make.fun bounty entry.
// Writes one line: the excuse an alarm clock gives its owner for
// failing to wake them up. Gate: /output/entry.txt, UTF-8, 1-100 chars.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I rang. You mumbled 'five more minutes' in your sleep, so I took it as a direct order.";

// Gate guard: the entry must be a single line of 1-100 characters.
if (EXCUSE.length < 1 || EXCUSE.length > 100 || EXCUSE.includes("\n")) {
  throw new Error(`Entry violates the gate: ${EXCUSE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`Wrote ${EXCUSE.length} characters to /output/entry.txt`);
