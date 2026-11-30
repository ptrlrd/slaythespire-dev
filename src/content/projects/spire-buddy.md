---
name: Spire Buddy
url: "https://github.com/xzmzm/spire-buddy"
repo: xzmzm/spire-buddy
author: xzmzm
games: [sts2]
category: bot
approaches: [llm]
language: "C#"
license: MIT
status: active
summary: "Self-contained Slay the Spire 2 mod with an in-game chat panel that talks to any OpenAI-compatible endpoint. Reads the live game in-process, validates every action, and looks up enemy and event rules locally. Also on the Steam Workshop."
---

No companion service or browser dashboard is needed: the mod reads state through an in-process adapter and sends requests straight to the configured endpoint. Optional Jev decisions route run strategy, combat or both through TypeSafe's choice API with a separate endpoint and key. Installers for Windows, macOS and Linux build against the game's `sts2.dll`. Version 1.2.114 targets public beta v0.114.0.
