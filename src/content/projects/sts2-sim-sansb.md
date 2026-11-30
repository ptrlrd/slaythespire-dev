---
name: sts2-sim (Relay the Spire)
url: "https://github.com/sansb/sts2-sim"
repo: sansb/sts2-sim
author: sansb
games: [sts2]
category: simulator
approaches: [search, tooling]
language: "Rust, Python"
license: MIT
status: active
summary: "Combat-only, search-oriented Slay the Spire 2 simulator and solver in Rust from Relay the Spire. Up to about 1M transitions per core per second, 300k typical. Per-build engines (v0.111.0 certified, v0.113.0 in progress)."
---

Simulates single combats from fully specified starting states; it does not model the run around them. The README compares it to iRyougi's full-game C# sim (about 10x slower as of October 2026) and the closed-source Spirebird sandbox. Each game build gets its own engine directory. A certification census replays fights captured from the real game as `.mcr` files to check fidelity, and Python tooling parses `.run` files, reconstructs RNG and maps, and feeds replay and review adapters. No game files included; some tooling needs your own copy.
