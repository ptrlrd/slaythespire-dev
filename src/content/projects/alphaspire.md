---
name: alphaspire
url: "https://github.com/AlphaSpire2/alphaspire"
repo: AlphaSpire2/alphaspire
author: AlphaSpire2
games: [sts2]
category: bot
approaches: [search, rl]
language: Rust
license: AGPL-3.0
status: active
summary: "AlphaZero-style analysis engine for Slay the Spire 2 built on the sts2sim simulator. Separate macro and combat networks (ONNX) guide a search whose iteration count works like depth in a chess engine. Reads and writes sts2pgn replay files."
---

Packaged releases ship a binary per platform with models as separate ZIP downloads, so running it needs neither Rust nor a simulator checkout. The macro checkpoint decides outside combat and the combat checkpoint guides in-fight search; `--resolver-iterations` sets search effort per decision. Runs are saved as `.sts2pgn` decision scripts, a replay format the project also promotes through a Steam Workshop mod and a replay-sharing site at alphaspire.dev. Compatible with patch v0.107.1 single player, ascension 0 to 10.
