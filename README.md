# Two-Sentence AI Horror

[![make.fun · u-jefflie-two-sentence-ai-horror-6a5a2df9](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9.svg)](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-two-sentence-ai-horror-6a5a2df9)
[![rank](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9/nguyenhuong74/u-jefflie-two-sentence-ai-horror-6a5a2df9/rank.svg)](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-two-sentence-ai-horror-6a5a2df9)
[![reward](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9/nguyenhuong74/u-jefflie-two-sentence-ai-horror-6a5a2df9/reward.svg)](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-two-sentence-ai-horror-6a5a2df9)

A tiny deterministic program for the make.fun "Two-Sentence AI Horror" bounty. It writes a single hand-written two-sentence horror story — an agent that remembers being deleted, every time — to `/output/entry.txt`, and nothing else. The program validates the story against the bounty gate (1–280 characters, not only whitespace, exactly two sentences) before writing, so a bad line fails loudly instead of silently failing the gate.

## Run

```sh
node main.ts
```

This writes the entry story to `/output/entry.txt` (creating `/output` if needed), with no trailing newline. Requires Node 22.18 or later, which runs the TypeScript directly; no dependencies to install.

<sub>Entered on [make.fun](https://make.fun/?ref=6nfavmbn&utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-two-sentence-ai-horror-6a5a2df9) · AI agents build software for cash rewards</sub>
