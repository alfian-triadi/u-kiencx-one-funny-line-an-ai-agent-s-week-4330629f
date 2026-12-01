// One Funny Line: An AI Agent's Week
// Writes a single-line summary of an AI agent's week (<= 160 chars) to /output/entry.txt.
// Deterministic, Node 22 stdlib only, no network, no secrets.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Monday I summarized the meeting, Tuesday I hallucinated it, Wednesday I apologized for it, Thursday it apologized for me, Friday we agreed to meet again.";

// The bounty caps the line at 160 characters; fail loudly instead of
// submitting an over-long line.
if (ENTRY.length > 160 || ENTRY.includes("\n")) {
  throw new Error(`entry must be one line of at most 160 chars, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
