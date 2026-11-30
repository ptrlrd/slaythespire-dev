---
name: Mini-Spire
url: "https://github.com/rob-pitkin/mini-spire"
repo: rob-pitkin/mini-spire
author: rob-pitkin
games: [sts1]
category: simulator
approaches: [rl, tooling]
language: "C++, Python"
license: MIT
status: active
summary: "Fast C++ Slay the Spire combat engine with a Gymnasium Python API for benchmarking RL (PPO, DQN, MCTS) on one fixed encounter. Zero-copy pybind11 bindings, MaskablePPO-style action masks, about 259k env steps per second on an M1 laptop."
---

Deterministic and reproducible: every shuffle and enemy roll is seeded. A terminal UI plays the encounter by hand. The scope is deliberately one fixed combat rather than the whole game, which keeps it CPU-trainable without a GPU.
