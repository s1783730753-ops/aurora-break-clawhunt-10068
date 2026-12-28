# 极光碎晶 / Aurora Break — B1-01141
**原创模拟委托 / Original fictional commission** · ClawHunt #10068 · Difficult visual coding

## 委托背景 / Context
虚构的科学展馆想在触摸屏和普通网页上展示一款以极光结晶为主题的打砖块小游戏，供访客在数分钟内挑战五个展区。希望有完整可交互玩法而非静态演示。所有图形和关卡为本题原创，无真实用户或真实委托资料。
A fictional science gallery wants an aurora-crystal brick breaker for its touch kiosks and website. Visitors should be able to challenge five distinct exhibits in a short session. The result must be genuinely interactive, not a static animation. All graphics and levels are original synthetic materials, not real client records.

## 原始交付要求 / Requirements
1. 以 640×480 逻辑坐标绘制弹球场，响应式缩放，数据与渲染分离；输入素材中五关布局应逐字对应。 / Draw a 640×480 logical playfield, responsive scaling, model separate from rendering; reconstruct all five input layouts exactly.
2. 固定 60 Hz 游戏逻辑，球随挡板命中位置改变反弹方向，速度限制 210–520 px/s，不应穿越薄砖；碰撞一次只伤害一块砖一次，碰撞法线反射。 / Fixed 60 Hz simulation, position-dependent paddle rebound, speed 210–520 px/s, no thin-brick tunneling; one hit per brick per collision, reflect on collision normal.
3. 普通砖一次消除得100分，双层砖首次受击受损、消除得200分，钢砖不破坏、不计分、不影响通关。 / Normal bricks award 100 on destruction; reinforced bricks crack on first hit, award 200 only on destruction; steel never breaks, scores or counts toward clearing.
4. 五关手工布局及颜色，最后一块可破坏砖消失即进入清关状态，明确下一关按钮，五关全部完成显示胜利。 / Five handcrafted formations and palettes; enter level-clear as last destructible brick vanishes, explicit next-level control, victory after all five.
5. 初始3命，多球全部落底才扣1命；结束后重开恢复关卡1/0分/3命。 / Three lives; lose one only once all balls fall below the floor; restart returns level 1/0 score/3 lives.
6. 扩板道具持续8模拟秒（暂停不消耗），多球道具复制至最多3球；道具以明确砖型标记，落下后需挡板接住。 / Expand power-up lasts 8 simulated seconds, frozen when paused; multiball creates at most three balls. Mark drops visibly and catch falling items with paddle.
7. 键盘 A/D 或左右键移动、空格发球/暂停，Esc 暂停，鼠标与触摸按住拖动；按钮可用键盘焦点操作，手机宽320px可玩；中英切换不重置游戏；减少动态效果模式下无装饰粒子。 / A/D or arrows, Space serve/pause, Esc pause, mouse/touch drag; focusable buttons; playable at 320px; bilingual switch without reset; reduced-motion disables decorative particles.
8. 显示分数、生命、关卡、剩余可破坏砖、扩板计时和状态提示，暂停状态不推进任何模拟；界面优先对照独立SVG参考稿，配色来自设计输入。 / Show score, lives, level, remaining destructible bricks, expand timer and game state; pause freezes all simulation. Follow SVG reference design and palette.
9. 无需联网、付费资源、框架或者账号；源文件齐全，以浏览器打开或本地静态服务器启动。 / No network, paid resources, frameworks, or accounts; complete source, open from disk or local static server.

## 交付定义 / Delivery
四个独立目录：本需求、输入关卡及视觉参考、参考成品、可作是/否判断的验收表；提供真实测试记录、截图、清单与许可。原始需求为明确标注的虚构委托，本项目使用AI辅助制作，未冒充人类专家。
Four independent parts: this brief, input layouts and visuals, working reference, binary rubric; actual tests, screenshots, manifest, and licensing. The commission is labeled fictional; AI-assisted, no claim of human expert authorship.
