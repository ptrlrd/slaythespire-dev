---
name: ClaudePlaysTheSpire / HermesBridge
url: "https://github.com/hiKareeem/ClaudePlaysTheSpire"
repo: hiKareeem/ClaudePlaysTheSpire
author: hiKareeem
games: [sts2]
category: interface
approaches: [llm, tooling]
language: "C#"
license: MIT
status: dormant
summary: "Slay the Spire 2 mod that writes game state to a JSON file after every change and accepts typed commands back through the file system, plus a SKILL.md that lets a coding agent such as Claude Code drive a run without wrapper scripts."
---

The mod writes `state.json` (run, combat, hand, map, rewards, screens) to an IPC directory and reads `commands.json` with a monotonic id and a typed command such as PlayCard, EndTurn or SelectMapNode, replying with `result.json`. A documented Act 1 Necrobinder run was driven by Claude Opus 4.7. The README calls it experimental (v0.1.1), validated end to end only for Necrobinder, and notes that smaller models reliably failed the autopilot skill. Last pushed May 2026.
