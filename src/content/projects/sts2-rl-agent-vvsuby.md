---
name: sts2-rl-agent (vvsuby)
url: "https://github.com/vvsuby/sts2-rl-agent"
repo: vvsuby/sts2-rl-agent
author: vvsuby
games: [sts2]
category: bot
approaches: [imitation, rl]
language: Python
status: dormant
summary: "End-to-end RL for Slay the Spire 2 in a headless Python sim: behavior cloning on a heuristic baseline, then PPO fine-tuning with action masking. Reports about 9.6% Act 1 win rate in 1M steps, about 10x the sample efficiency of pure RL."
---

Starts from the simulator scaffolding of zhiyue's sts2-rl-agent and adds the BC plus PPO pipeline on top, with an attribution section spelling out what each side contributes. The agent decides combat, map, card rewards, events, shops and rest sites. Last pushed June 2026.
