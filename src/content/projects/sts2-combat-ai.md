---
name: Sts2CombatAI
url: "https://github.com/ing-gom/sts2-combat-ai"
repo: ing-gom/sts2-combat-ai
author: ing-gom
games: [sts2]
category: bot
approaches: [search, rules]
language: "C#"
license: MIT
status: dormant
summary: "Combat-decision core for Slay the Spire 2 as a Harmony mod: a planner, simulator and scorer evaluate card and target sequences and pick the one minimising expected HP loss. Its first mode replaces the Whispering Earring relic's auto-play."
---

The core is trigger-agnostic, so other modes can call the same decision logic. Card triggers are read from an embedded JSON catalog and decisions are logged to an NDJSON ring buffer for diagnosis. Last pushed August 2026.
