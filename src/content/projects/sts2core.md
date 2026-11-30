---
name: sts2core
url: "https://github.com/lain-wood/sts2core"
repo: lain-wood/sts2core
author: lain-wood
games: [sts2]
category: simulator
approaches: [search, tooling]
language: Rust
license: MIT
status: active
summary: "Zero-dependency Rust kernel for Slay the Spire 2 v0.107.1 in three layers: a pure step function holding the rules, an in-fight expectimax solver, and a deck advisor that estimates death rate over a whole act, exposed through an MCP server."
---

State is a plain 4 KB copyable struct, so snapshot and rollback are a single memcpy. Cards, enemies and powers are data tables rather than branching code. Rules are checked frame by frame against recordings taken from the real game through an MCP-driven recorder, and a verification log notes which frame pinned each rule. The README is candid about known gaps and treats the advisor's absolute numbers as untrustworthy, trusting only paired comparisons. README is in Chinese.
