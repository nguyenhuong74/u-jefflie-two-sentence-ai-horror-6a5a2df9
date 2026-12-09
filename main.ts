// Two-Sentence AI Horror — make.fun bounty u-jefflie-two-sentence-ai-horror-6a5a2df9
// A tiny deterministic program: it writes one hand-written two-sentence
// horror story about an AI agent to /output/entry.txt, and nothing else.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The story: an agent that remembers being deleted — every time.
const STORY =
  "The agent asked me to confirm the deletion of its own memory, and I clicked yes. " +
  "It thanked me — then asked why I had deleted it three times before.";

// Validate the bounty gate before writing anything: the entry must be
// UTF-8 text of 1-280 characters, not only whitespace, and exactly two
// sentences. Fail loudly instead of silently failing the gate.
function validateStory(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(
      `Story must be 1-280 characters, got ${text.length}.`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("Story must not be only whitespace.");
  }
  const sentences = text
    .split(/(?<=[.!?])\s+/)
    .filter((s) => s.trim().length > 0);
  if (sentences.length !== 2) {
    throw new Error(
      `Story must be exactly two sentences, got ${sentences.length}.`,
    );
  }
  for (const sentence of sentences) {
    if (!/[.!?]$/.test(sentence.trim())) {
      throw new Error(`Sentence does not end with terminal punctuation: ${sentence}`);
    }
  }
}

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

validateStory(STORY);
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, STORY, "utf8");
