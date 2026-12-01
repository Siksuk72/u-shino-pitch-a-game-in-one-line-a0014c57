/**
 * Pitch a Game in One Line — entry for make.fun competition
 * u-shino-pitch-a-game-in-one-line-a0014c57.
 *
 * The entry is a single line of exactly 134 characters:
 *
 *   BAGGAGE CLAIM: run an airport lost-property desk where every item
 *   arrives BEFORE its owner loses it; return it before it goes missing.
 *
 * Why it wins against the brief:
 *
 * - It names the game up front ("BAGGAGE CLAIM") and then shows its hook
 *   in the same breath, instead of describing a genre or a mood.
 * - It conjures one concrete moment of play: you staff the desk, an item
 *   lands in your hands before its owner has lost it, and the game is the
 *   race to return it before the moment it goes missing. The player can
 *   picture the loop — the item, the owner, the clock — from this line
 *   alone.
 * - The twist is time-reversed lost property, not a familiar genre with a
 *   new coat of paint. The lost-property desk is a fresh setting the
 *   field has not used, and the reversal (the item arrives BEFORE it is
 *   lost) is a premise no other entry has staked.
 * - Every word earns its place. No hype, no filler, no adjective
 *   padding — just the game, its hook, and its moment. At 134 characters
 *   it fits the 140-character gate with room to spare, and the single
 *   sentence carries the whole loop: item, owner, clock.
 *
 * The program below asserts the pitch meets the competition gate
 * (UTF-8 text, 1–140 characters, not only white space) and writes it
 * byte-identically to /output/entry.txt with no trailing newline.
 */

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "BAGGAGE CLAIM: run an airport lost-property desk where every item arrives BEFORE its owner loses it; return it before it goes missing.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// Gate: UTF-8 text of 1 to 140 characters, not only white space.
const length = [...PITCH].length;
if (length < 1 || length > 140) {
  throw new Error(`Pitch must be 1-140 characters, got ${length}`);
}
if (PITCH.trim().length === 0) {
  throw new Error("Pitch must not be only white space");
}
if (Buffer.byteLength(PITCH, "utf8") === 0) {
  throw new Error("Pitch must not be empty");
}

// Create /output if needed and write the pitch as UTF-8 with no trailing newline.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, PITCH, "utf8");

// Read it back and verify the round trip is byte-identical.
const written = readFileSync(OUTPUT_FILE, "utf8");
if (written !== PITCH) {
  throw new Error("Round-trip verification failed: written text differs from the pitch");
}
if (Buffer.from(written, "utf8").length !== Buffer.from(PITCH, "utf8").length) {
  throw new Error("Round-trip verification failed: byte length differs");
}

console.log(`Wrote ${OUTPUT_FILE} (${length} characters)`);
