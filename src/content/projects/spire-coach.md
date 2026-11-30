---
name: Spire Coach
url: "https://github.com/r33hab/spire-coach"
repo: r33hab/spire-coach
author: r33hab
games: [sts2]
category: tool
approaches: [search, tooling]
language: Python
status: active
summary: "Offline coach for Slay the Spire 2 that reads the game through STS2MCP, tree-searches each combat decision in a local simulator and floats the best move above the game, grading yours from Best to Blunder. Ironclad Act 1, v0.107.1, macOS."
---

Everything runs locally; the panel's server binds to 127.0.0.1. It depends on forked branches of STS2MCP and a separate simulator repo with an engine service, all built on Apple silicon with the .NET 9 SDK and uv. Scope is explicitly narrow for now and the README lists known limits.
