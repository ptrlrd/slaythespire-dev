---
name: OstyAI
url: "https://github.com/maximoley/OstyAI"
repo: maximoley/OstyAI
author: maximoley
games: [sts2]
category: bot
approaches: [search, rl]
language: "Rust, Python"
status: active
summary: "Necrobinder Ascension 10 combat agent for Slay the Spire 2: a modified Rust simulator, a policy/value transformer, Gumbel search with belief draws and AlphaZero-style training, built on spire-mentor. Plus a PPO-only full-run track."
---

The approach trains a strong, fast combat model first, with a run-decision model for pathing, rewards, shops and deck building to follow. It ships the step-6500 model, training code, frozen benchmarks and results through step 6,800, and proposes a shared human-run combat benchmark. The README states plainly that current results do not establish superhuman play. Credits Thomas Friedel's spire-mentor for the simulator, MCTS and belief-draw implementation.
