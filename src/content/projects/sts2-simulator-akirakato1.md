---
name: Slay the Spire 2 Simulator (Akirakato1)
url: "https://github.com/Akirakato1/Slay-the-Spire-2-Simulator"
repo: Akirakato1/Slay-the-Spire-2-Simulator
author: Akirakato1
games: [sts2]
category: simulator
approaches: [rl, tooling]
language: Rust
license: MIT
status: dormant
summary: "Headless Rust simulator for Slay the Spire 2 patch 103.2 with a play API, observation bridge and C ABI for RL. Game data is imported from a pinned Spire Codex parser checkout. Single-player only; a companion repo holds the RL training side."
---

Implements deterministic RNG streams, map generation, combat flow, effect primitives (damage, block, statuses, orbs, summons), monster move machines and intents, and reward, shop, treasure, rest, ancient and event foundations, with strict parity reporting against live patch objects. The sibling repo Slay-the-Spire-2-RL- owns agent architecture, rollouts, training and evaluation, calling the simulator through its C ABI. Both were last pushed in May 2026.
