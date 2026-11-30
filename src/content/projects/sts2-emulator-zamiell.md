---
name: Slay the Spire 2 Emulator
url: "https://github.com/Zamiell/slay-the-spire-2-emulator"
repo: Zamiell/slay-the-spire-2-emulator
author: Zamiell
games: [sts2]
category: simulator
approaches: [rl, tooling]
language: "C#, Python"
license: MIT
status: dormant
summary: "C# emulator of a subset of Slay the Spire 2 combat and run logic, compiled with NativeAOT and loaded in-process from Python via ctypes as Gymnasium environments. Accepts STS2MCP-style command payloads alongside the low-level step API."
---

Covers combat state, turn flow, card effects, buffs, enemy AI, potions, relics, RNG streams, map routing, rewards, shops, events and rests, with generated card, enemy, potion, power and relic definitions. The Python side exposes single-combat and full-run environments with action masks, and scripts for data extraction, patch updates, trace validation and MaskablePPO training. Calling the native library in-process avoids socket and serialization overhead. Last pushed June 2026.
