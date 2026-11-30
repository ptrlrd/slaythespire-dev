---
name: cc-sts
url: "https://github.com/blueif16/cc-sts"
repo: blueif16/cc-sts
author: blueif16
games: [sts2]
category: bot
approaches: [llm]
language: Python
status: dormant
summary: "Slay the Spire 2 agent run from Claude Code over STS2MCP. A planner reads the screen type and spawns a context-free subagent (play-turn, map, shop, event, card-pick) that reasons over 1,100+ game knowledge files, no hardcoded strategy."
---

Subagents share state through files rather than conversation memory. A reflector agent reconstructs fights that lost HP, simulates alternatives and edits the other agents' prompts. Targets Ascension 10 on game v0.102.0. Last pushed June 2026.
