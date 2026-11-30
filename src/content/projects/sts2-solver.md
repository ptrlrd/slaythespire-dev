---
name: Spire Solver (sts2-solver)
url: "https://github.com/rank-Yu/sts2-solver"
repo: rank-Yu/sts2-solver
author: rank-Yu
games: [sts2]
category: bot
approaches: [search]
language: "C#"
license: MIT
status: active
summary: "Single-player combat solver mod for Slay the Spire 2. It reads the current fight and real RNG state, searches whole battle lines, and plays cards and potions through the game's own inputs. Supports v0.111.1 standard mode, five characters."
---

Builds on CombatSolver's search strategy and position scoring but redesigns the simulation kernel as a compact contiguous block of memory for faster search; a technical blog explains the design. Correctness was checked by replaying thousands of fights generated with iRyougi's sts2-sim against the game action by action. In the README's head-to-head on 126 v0.113.1 fights, it won 103 to CombatSolver's 102 with slightly lower HP loss where both won (17.7 vs 18.7). The UI follows all 16 of the game's languages. README is in Chinese with an English version.
