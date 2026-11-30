// One Word Monday — entry program.
//
// Writes the single word summing up Monday to /output/entry.txt so the
// judge can score exactly one word, nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry word. It must stay verbatim — one word, no spaces, no
// punctuation. Monday is waking up back at the start of the level after
// the weekend: respawned.
const LINE = "Respawned";

// Gate: the bounty only accepts 1 to 16 characters, exactly one word (or
// one emoji). Check both limits before writing, because a word that is too
// long — or two words joined by a space — would be rejected by the judge
// outright. Better to fail loudly here than to submit an invalid entry.
// The trim check also guards against a word that is only whitespace, which
// would count as characters but say nothing.
const MIN_CHARS = 1;
const MAX_CHARS = 16;
if (LINE.length < MIN_CHARS || LINE.length > MAX_CHARS || LINE.trim().length === 0) {
  throw new Error(
    `entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${LINE.length}`,
  );
}
if (/\s/.test(LINE)) {
  // Any whitespace means it is not one word any more, even if the length
  // still fits — the judge counts words, not just characters.
  throw new Error(`entry must be exactly one word, got ${JSON.stringify(LINE)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
