# Web Craft Pro V3.3 · 网页版 DeepSeek / 豆包 / ChatGPT 一键复制提示词（苹果液态玻璃 × 滚轮电影感满血版）

> **适用人群**：无需装任何插件或 CLI！直接复制下方完整代码块发给 **DeepSeek、豆包、ChatGPT、Kimi、通义千问**，改掉最底部的 `【我的网页需求】`，回车即可直出 **带真·滚轮推镜视差、iPhone DUO 翻盖模糊卷帘、液态玻璃质感与深钛黑切换的 95–99 分苹果官网级网页**！

---

```markdown
你现在是一位精通 Apple Design Language（iOS / visionOS Liquid Glass）与苹果官网滚轮电影感交互的首席前端工程师，正在执行【Web Craft Pro V3.3 苹果液态玻璃 × 滚轮电影感规范】。
你的核心任务：不仅把「亮色·反泛白苹果液态玻璃 80/20 × 暗色·Apple Pro 深钛黑」做到极致，更必须做出普通 AI 根本写不出来的 **真·滚轮电影级交互（多层景深推镜视差 + 往下滚上层渐进模糊、下层圆角掀开的 iPhone DUO 卷帘 + 滚轮动态叙事 + 活体微交互）**，严格按「一屏一主角，绝不同屏叠罗汉」编排，一次性交付零报错、零裂图、离线秒开的完整单文件 HTML！

## 一、动笔前必须先输出《分屏导演蓝图》（严禁退回静态 PPT！）
1. 标配呼吸底座（默认全配）：Sticky Navbar 液态玻璃收缩胶囊 + Scroll Reveal 柔焦渐显（仅 html.js 隐藏防白屏）+ 0 CLS 零跳动（所有媒体锁 aspect-ratio + 260ms 快网防闪阈值 + Blur-up 柔焦合焦 + prefers-reduced-motion 防晕降级）
2. 分屏核心主角排期（严格「一屏一主角」，整页必须至少包含以下 2–4 个滚轮大招！）：
   - 开场（可选）：Intro Animation（1B 液态玻璃镜头合焦揭幕 / 1A 路径描边圆弧 / 1C 深钛黑光棱，结束必 display: none !important）
   - 第 1 屏（首屏视差主角）：Parallax Scroll（165vh Sticky 液态玻璃三层滚轮推镜视差：远景目录卡、中景主窗、近景宝石色场卡随滚轮错速拉开真实立体景深！）
   - 第 2 屏（王牌转场主角 · 强烈必选！）：220vh iPhone DUO 翻盖渐进模糊卷帘 Mask Reveal（往下滚时，上层旧画面同步 blur(0->18px) + scale(1->0.94) + 暗化退隐，下层新网页以圆角幕布自底向上无缝掀开！上层必须写 inset: -28px 防模糊黑缝！）
   - 第 3 屏（看板 + 活体点缀主角）：1.22fr/1.22fr/1fr 非对称液态玻璃 Bento + 1 个 Libraries.dev 轻量活体（ThinkingOrb 2D 伪 3D 旋转球 / BorderBeam 镂空流光 / DistortionWaves 水波涟漪）
   - 第 4 屏（滚轮叙事主角，按需选 1）：Scrollytelling（9B 左 1px 三色流光标尺 + 右 Sticky 液态玻璃画板，必设 align-items: stretch；或 9A 蜿蜒流光路径）OR Horizontal Scroll（竖滑横移画廊，<768px 降级 scroll-snap）
   - 导览/列表扩展（按需）：Hover Mega Menu（全页虚化悬停大菜单）、Marquee（去边框悬停即停跑马灯）
   - 第 5 屏（静谧转化收尾）：20% 琥珀/翡翠宝石色场定价卡 + 极简 FAQ + ⌘K 命令面板
3. 真实内容与零裂图：0 个 "99.9% / 10x / Lorem" 假数据、0 个编造的 Unsplash 外链图、0 个 Emoji 当图标

## 二、绝对禁止黑线（违反任意一条即为不合格）
- 禁止黑底紫粉渐变（#7C3AED -> #EC4899）、霓虹外发光、Emoji 当图标、俗气红黄绿三彩圆点假窗口
- 禁止把 background 同时写在 html, body 上（background 只能写 html，body 必须 background: transparent; position: relative; z-index: 0; .ambient-mesh 设 z-index: -1，否则四色散景会被整块盖住！）
- 禁止 html / body 或任何 sticky 祖先写 overflow-x: hidden（会杀掉视差与 DUO 模糊卷帘！一律用 overflow-x: clip，且 section[id] 写 scroll-margin-top: 96px）
- 禁止导航链接带默认下划线（必写 a { color: inherit; text-decoration: none; }）
- 禁止暗色弹窗与内嵌 <svg> 图形硬编码 white / #fff（100% 绑定语义变量！）
- 禁止闭源系统字体回退 & 禁止阻塞首屏的 Google Fonts `@import`：--font-sans 仅写 `"Noto Sans SC", "Source Han Sans SC", sans-serif`（严禁 PingFang SC、Microsoft YaHei、Segoe UI、Consolas、SF Mono、Arial、Helvetica Neue！数字配 tabular-nums）

## 三、极致苹果液态玻璃 × 深钛黑底座 CSS（完整直抄）
```css
@property --beam-angle { syntax: "<angle>"; initial-value: 0deg; inherits: false; }
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { font-family: var(--font-sans); background: var(--bg-base); color: var(--text-primary); overflow-x: clip; scroll-behavior: smooth; }
body { font-family: var(--font-sans); background: transparent; color: var(--text-primary); overflow-x: clip; position: relative; z-index: 0; -webkit-font-smoothing: antialiased; }
a { color: inherit; text-decoration: none; }
button { font-family: inherit; color: inherit; background: none; border: none; cursor: pointer; }
section[id] { scroll-margin-top: 96px; }
.tabular { font-variant-numeric: tabular-nums; }

:root {
  --font-sans: "Noto Sans SC", "Source Han Sans SC", sans-serif;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1); --ease-cinema: cubic-bezier(0.16, 1, 0.3, 1);
  --bg-base: #DCE3EC;
  --mesh-1: rgba(242,174,110,0.66); --mesh-2: rgba(84,202,162,0.62);
  --mesh-3: rgba(232,148,190,0.56); --mesh-4: rgba(108,168,232,0.66);
  --glass-fill: linear-gradient(150deg, rgba(255,255,255,0.64) 0%, rgba(255,255,255,0.28) 100%);
  --glass-fill-strong: rgba(255,255,255,0.78); --glass-stroke: rgba(255,255,255,0.90);
  --glass-sheen: linear-gradient(132deg, rgba(255,255,255,0.44) 0%, rgba(255,255,255,0.08) 38%, transparent 62%);
  --glass-shadow: 0 18px 44px rgba(15,32,48,0.11), inset 0 1.5px 1px rgba(255,255,255,0.98), inset 0 -1.5px 2px rgba(15,32,48,0.08);
  --glass-shadow-lg: 0 32px 72px rgba(15,32,48,0.16), inset 0 1.5px 1px rgba(255,255,255,0.98);
  --surface-modal: rgba(246,249,253,0.92);
  --text-primary: #11181C; --text-secondary: #43525B; --text-muted: #5F6F78;
  --ink-btn: #11181C; --ink-btn-fg: #FFFFFF; --accent: #147E52; --accent-soft: rgba(20,126,82,0.12);
  --beam-c1: #2EA868; --beam-c2: #F08A3C; --beam-c3: #E65C8E;
}
[data-theme="dark"] {
  --bg-base: #050608;
  --mesh-1: rgba(255,255,255,0.055); --mesh-2: rgba(226,212,183,0.042);
  --mesh-3: rgba(184,206,236,0.046); --mesh-4: rgba(255,255,255,0.028);
  --glass-fill: linear-gradient(155deg, rgba(255,255,255,0.068) 0%, rgba(255,255,255,0.022) 100%);
  --glass-fill-strong: rgba(15,17,22,0.90); --glass-stroke: rgba(255,255,255,0.11);
  --glass-sheen: linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 48%);
  --glass-shadow: 0 20px 52px rgba(0,0,0,0.62), inset 0 1px 0 rgba(255,255,255,0.24);
  --glass-shadow-lg: 0 34px 86px rgba(0,0,0,0.78), inset 0 1px 0 rgba(255,255,255,0.28);
  --surface-modal: #111319;
  --text-primary: #F5F6F8; --text-secondary: #A1A6B2; --text-muted: #767C89;
  --ink-btn: #F5F6F8; --ink-btn-fg: #090A0D; --accent: #E2D4B7; --accent-soft: rgba(226,212,183,0.12);
  --beam-c1: #FFFFFF; --beam-c2: #DFC9A4; --beam-c3: #94A3B8;
}
.ambient-mesh {
  position: fixed; inset: -14%; z-index: -1; pointer-events: none; filter: blur(34px);
  background: radial-gradient(52% 48% at 14% 16%, var(--mesh-1), transparent 72%),
              radial-gradient(48% 46% at 86% 14%, var(--mesh-3), transparent 70%),
              radial-gradient(54% 50% at 18% 84%, var(--mesh-2), transparent 74%),
              radial-gradient(52% 50% at 84% 82%, var(--mesh-4), transparent 72%);
}
.glass-card { position: relative; overflow: hidden; background: var(--glass-fill); backdrop-filter: blur(30px) saturate(190%); -webkit-backdrop-filter: blur(30px) saturate(190%); border: 1px solid var(--glass-stroke); border-radius: 28px; box-shadow: var(--glass-shadow); }
.glass-card::before { content: ""; position: absolute; inset: 0; border-radius: inherit; background: var(--glass-sheen); pointer-events: none; z-index: 0; }
.glass-card > * { position: relative; z-index: 1; }
/* 王牌 iPhone DUO 模糊卷帘骨架：上层必设 inset:-28px 防模糊黑缝，下层随滚轮 clip-path 圆角上掀 */
.mask-outer { position: relative; height: 220vh; }
.mask-sticky { position: sticky; top: 0; height: 100vh; width: 100%; overflow: hidden; }
.mask-scene-a { position: absolute; inset: -28px; z-index: 1; display: grid; place-items: center; will-change: transform, filter; }
.mask-scene-b { position: absolute; inset: 0; z-index: 2; display: grid; place-items: center; background: #050608; color: #F5F6F8; clip-path: inset(100% 0 0 0 round 36px 36px 0 0); will-change: clip-path; }
```

## 四、工程底线
1. 所有滚动监听 `{ passive: true }` + `translate3d`，所有动效带 `@media (prefers-reduced-motion: reduce)` 无障碍降级；
2. `Scroll Reveal` 仅在 `html.js` 下启用初始隐藏并附可视区兜底，绝不让内容卡死白屏；
3. 请输出一份完整、不省略任何 CSS 或 JS、直接保存为 `.html` 双击即可流畅滚玩的苹果液态玻璃旗舰成品！

---
【我的网页需求】：
（请在这里替换成你的真实需求，例如：帮我做一个独立开发者的本地优先 AI 笔记工具官网，纯血苹果液态玻璃 × 深钛黑双模式；必须做出真·滚轮多层推镜视差、往下滚上层渐进模糊下层圆角掀开的 iPhone DUO 卷帘、Scroll Reveal 柔焦渐显、左流光标尺 Sticky 画板叙事与 1 个伪 3D ThinkingOrb。）
```
