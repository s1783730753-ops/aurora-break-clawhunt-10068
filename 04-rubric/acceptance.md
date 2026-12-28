# 二元验收表 / Binary acceptance rubric
每项只判断是/否；如果不可复现或证据缺失则判否。所有必选项都应满足。/ Mark yes/no for each; missing or irreproducible evidence means no. All required rows must pass.

| ID | 验收条件 / Pass condition | 复查方法 / Method |
|---|---|---|
| V1 | 640×480逻辑场、深蓝极光主题、发光球和挡板、普通/双层/钢砖辨识明确；/ logical 640×480 field, navy aurora theme, luminous ball/paddle, distinct normal/reinforced/steel. | Compare desktop playing and input SVG/tokens; inspect each tile. |
| V2 | 1440、390、320宽无横向溢出，场地保持4:3，操作按钮≥44 CSS px（移动覆盖层发球≥36px）；/ no horizontal overflow at all three widths, 4:3 court, controls ≥44px (mobile overlay ≥36px). | Browser viewport and screenshot. |
| F1 | 五关布局与输入 JSON 相同、彼此不同；清除普通/双层/道具砖后显示下一关，钢砖不计，最终胜利。/ Five distinct exact input layouts, clear remaining breakable tiles only, next and final victory. | Node tests 1,10; run seeded input-only playthrough (all five levels, 28,100 score). |
| F2 | 键盘/鼠标/触摸移动，空格发球，Esc暂停，按钮可聚焦，以中英切换且保持游戏。/ Keyboard, pointer and touch; Space launch; Escape pause; focusable controls; language switch preserves state. | CDP browser tests 2–10 and visible focus; language test. |
| Q1 | 固定每秒60逻辑步、子步≤2px，球速210–520；520px/s正向撞击18px砖不穿透。/ Fixed 60Hz, ≤2px substeps, speed 210–520; 520px/s direct hit on 18px brick does not tunnel. | Inspect constants and run core tests 2,3,6. |
| Q2 | 普通砖+100，双层砖首次0/第二次+200且不能重复得分，钢砖0不可破坏。/ normal +100, reinforced first 0 then +200 once, steel 0 unbreakable. | Core 3–5. |
| Q3 | 初始3命；多球最后一球落底才扣1命，零命游戏结束；重置0分/3命/第1关。/ Three lives, only one life when all balls lost, game over at zero, reset 0/3/1. | Core 7,10,11; browser restart. |
| Q4 | 扩板104→160逻辑px并持续8模拟秒，暂停精确冻结，多球不超过3。/ Expand 104→160 for 8 simulation seconds; pause exact freeze; max 3 balls. | Core 8–9; browser paused snapshot. |
| Q5 | 相同固定步输入两次1200步快照一致。/ identical input over 1200 steps yields identical state. | Core 12. |
| R1 | 四部分及许可、实际测试、源代码；匿名可完整获取固定版本；无私密及第三方资源。/ Four parts, rights, actual test evidence, source; publicly retrievable fixed version; no private or third-party assets. | Verify manifest, archive, RIGHTS.md. |
| R2 | 干净环境无需网络、无第三方包及错误；打开 index.html 可玩。/ Clean environment, no network/package dependencies or JS errors; index.html playable. | Actual browser network and runtime check, README commands. |
