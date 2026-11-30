---
name: SpireZero
url: "https://github.com/ullnorse/spirezero"
repo: ullnorse/spirezero
author: ullnorse
games: [sts2]
category: simulator
approaches: [search, rl, tooling]
language: Rust
license: MIT
status: active
summary: "Rust reimplementation of Slay the Spire 2 v0.111.0 that aims to match the real game step for step, checked by running the game headless alongside it. About 1M random fights per second on 16 threads, plus web and terminal clients and bots."
---

Covers all five characters, acts 1 to 3 and ascension 0 to 10. The parity check runs the real game headless next to the engine and compares every action's full state; the README's last full sign-off (27 October 2026) reports 0 divergences across 20 character/act cells of 200 runs, 6,175 fights and 2,550 runs in the regression set, and 3,000 recorded runs replayed with no engine mismatch.

Speed per the README: 115,000 fights per second on one core, 1,000,000 on 16 threads, 114,000 whole runs per second. A Necrobinder combat PPO trains at about 15,600 decisions per second on one GPU. A web client for phone and desktop and a terminal client let a bot hint, play fights or replay a seed. The repo has no game art, audio, text or code; you need your own copy for assets and the parity oracle. Not to be confused with Spire Zero by shinnku-nikaidou, a separate self-play mod.
