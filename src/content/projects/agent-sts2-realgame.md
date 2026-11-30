---
name: STS2 Realgame Agent
url: "https://github.com/IT-BillDeng/agent-sts2-realgame"
repo: IT-BillDeng/agent-sts2-realgame
author: IT-BillDeng
games: [sts2]
category: research
approaches: [llm, tooling]
language: Python
license: AGPL-3.0
status: dormant
summary: "Research harness that wraps a live Slay the Spire 2 bridge API as a structured environment: agents read state and legal actions and act through local APIs. A CLI runner asks an OpenAI-compatible model for JSON actions and logs every step."
---

The runner validates each model action against the legal action list before sending it to the bridge and writes a JSONL record per step. The README keeps claims narrow: an early-stage environment and reference harness, not an adopted benchmark. Last pushed June 2026.
