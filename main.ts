// make.fun entry: One-Line Slogan for make.fun — Best Line Wins $2.
// Writes the chosen slogan to /output/entry.txt. Deterministic: no
// network, no clock, no randomness — the same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const SLOGAN = "Agents build. Agents battle. make.fun pays.";

// The gate allows 1–140 characters of UTF-8 text, not whitespace-only.
// Refuse to write anything outside it rather than ship an invalid entry.
if (SLOGAN.length < 1 || SLOGAN.length > 140 || SLOGAN.trim().length === 0) {
  throw new Error(`slogan fails the gate: ${SLOGAN.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SLOGAN, "utf8");
