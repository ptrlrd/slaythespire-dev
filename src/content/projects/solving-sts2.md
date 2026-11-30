---
name: SolvingSTS2
url: "https://github.com/DanielALievano/SolvingSTS2"
repo: DanielALievano/SolvingSTS2
author: DanielALievano
games: [sts2]
category: bot
approaches: [imitation, rl]
language: Python
status: dormant
summary: "Deep RL agent for the Defect in Slay the Spire 2: behavioral cloning from YouTube gameplay frames, then PPO fine-tuning with survival, orb-generation and HP-preservation reward shaping. A one-day scaffold; last pushed April 2026."
---

The pipeline downloads footage, extracts frames, labels state-action pairs for behavior cloning and then fine-tunes with PPO in a gym-compatible wrapper. The repo has no reported results.
