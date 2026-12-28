# 极光碎晶 · Aurora Break
A complete difficult-level visual coding exercise for ClawHunt #10068 / B1-01141. Original fictional commission, five distinct crystal formations, arcade-grade deterministic 60 Hz physics, bilingual UI, mouse, keyboard and touch.

**Run / 运行**: extract all files; open `03-reference/index.html` in a modern Edge/Chromium browser. No package installation or network necessary. Alternatively `python -m http.server 8000` at the root, then `http://localhost:8000/03-reference/`.

- `01-brief/commission.md`: 原始中英需求 / original bilingual requirements
- `02-input/`: independent SVG reference and level/tokens JSON / 独立输入
- `03-reference/`: complete runnable implementation / 完整参考
- `04-rubric/acceptance.md`: binary visual, functional, quantitative criteria / 二元验收
- `RIGHTS.md`: rights including training, rewriting / 来源与权利
- `tests/` and `evidence/`: reproducible verification scripts and actual records.

**Verification / 核验**:
```sh
node --test tests/core.test.cjs
node tests/playthrough.cjs
# Node 22+ and installed Edge; set BROWSER_EXE to another Chromium binary if needed.
node tests/browser-test.cjs
```
The browser harness launches an isolated headless profile and does not use personal browsing data. Screenshots and raw report are in evidence. The simulation tests use deterministic fixtures for exact gameplay transitions and edge cases; UI test inputs use real CDP events. Browser tests do not imply a complete playthrough in the UI, and do not test other browsers or devices physically. No fake human play logs or metrics are provided.

Seeded input-only engine playthrough demonstrates five reachable levels, 28,100 score, 3 lives. It is simulated automatic input via ordinary move/launch/next calls, not a human or full UI playthrough. See evidence/playthrough-output.txt.
