# 苹果液态玻璃（Apple Liquid Glass 80/20）× 深钛黑 极致材质令牌（V3.2 专精版）

> **专精铁律（把一套做到 100 分，绝不发散！）**：
> - 本规范**唯一且极致**地服务于 **「亮色 · 反泛白苹果液态玻璃 80/20」** 与 **「暗色 · Apple Pro 深钛黑秩序」** 双模式。
> - 严禁退回惨白灰底、复古纸片风或紫粉霓虹风；每一张卡片都必须具备**真实光学厚度**（底层四色弥散柔光穿透 + 双层折光高光棱边 + 135° 镜面斜向光泽薄膜）。

---

## 1. 通用零阻塞底座 CSS（必须完整复制，0 删减）

```css
/* 本地思源字体栈优先（零网络阻塞秒开，严禁阻塞型 Google Fonts @import，严禁闭源系统字体回退！） */
@property --beam-angle {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

/* CRITICAL:
   ① overflow-x 必须 clip（禁止 hidden 杀掉 position: sticky）
   ② background 只能写在 html 上，body 必须 transparent（否则四色散景层会被整块盖住变死灰！） */
html {
  font-family: var(--font-sans);
  background: var(--bg-base);
  color: var(--text-primary);
  overflow-x: clip;
  scroll-behavior: smooth;
  transition: background 380ms var(--ease-out), color 380ms var(--ease-out);
}
body {
  font-family: var(--font-sans);
  background: transparent;
  color: var(--text-primary);
  line-height: 1.62;
  overflow-x: clip;
  position: relative;
  z-index: 0;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
a { color: inherit; text-decoration: none; }
button, input, textarea, select { font-family: inherit; color: inherit; }
button { background: none; border: none; cursor: pointer; }
img, svg { display: block; max-width: 100%; }
.tabular { font-variant-numeric: tabular-nums; }
section[id] { scroll-margin-top: 96px; }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 10px; }

/* 暗色模式下内嵌 SVG 图表/节点语义类（严禁在 <svg> 内硬编码 fill="#ffffff" 做底块！） */
.svg-surface { fill: var(--glass-fill-strong); stroke: var(--glass-stroke); }
.svg-ink     { fill: var(--text-primary); }
.svg-muted   { fill: var(--text-muted); }
.svg-accent  { fill: var(--accent); }
```

---

## 2. 亮色 · 反泛白苹果液态玻璃（Apple Liquid Glass 80/20）

```css
:root {
  --font-sans: "Noto Sans SC", "Source Han Sans SC", sans-serif;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-cinema: cubic-bezier(0.16, 1, 0.3, 1);

  /* ① 反泛白灵魂底座：冷银灰底 + 四色光学弥散光场（透过玻璃呈现温润水彩折射） */
  --bg-base: #DCE3EC;
  --mesh-1: rgba(242, 174, 110, 0.66);  /* 暖琥珀 */
  --mesh-2: rgba(84, 202, 162, 0.62);   /* 翡翠薄荷青 */
  --mesh-3: rgba(232, 148, 190, 0.56);  /* 柔瑰粉 */
  --mesh-4: rgba(108, 168, 232, 0.66);  /* 晴空蓝 */

  /* ② 80% 静谧液态玻璃材质：通透渐变体 + 顶部高光棱 + 底部微暗厚度 + 镜面斜光 */
  --glass-fill: linear-gradient(150deg, rgba(255, 255, 255, 0.64) 0%, rgba(255, 255, 255, 0.28) 100%);
  --glass-fill-strong: rgba(255, 255, 255, 0.76);
  --glass-fill-subtle: rgba(255, 255, 255, 0.30);
  --glass-stroke: rgba(255, 255, 255, 0.90);
  --glass-inner-hi: rgba(255, 255, 255, 0.98);
  --glass-inner-lo: rgba(15, 30, 46, 0.08);
  --glass-sheen: linear-gradient(132deg, rgba(255, 255, 255, 0.44) 0%, rgba(255, 255, 255, 0.08) 38%, transparent 62%);
  --glass-shadow:
    0 18px 44px rgba(15, 32, 48, 0.11),
    0 1px 2px rgba(15, 32, 48, 0.07),
    inset 0 1.5px 1px var(--glass-inner-hi),
    inset 0 -1.5px 2px var(--glass-inner-lo);
  --glass-shadow-lg:
    0 32px 72px rgba(15, 32, 48, 0.16),
    0 2px 6px rgba(15, 32, 48, 0.08),
    inset 0 1.5px 1px var(--glass-inner-hi),
    inset 0 -1.5px 2px var(--glass-inner-lo);
  --surface-modal: rgba(246, 249, 253, 0.92);
  --hairline: rgba(18, 28, 36, 0.09);
  --r-glass: 28px;
  --r-pill: 999px;

  /* ③ 高对比墨色字阶（保证在光学散景之上 ≥ 7:1 清澈可读） */
  --text-primary: #11181C;
  --text-secondary: #43525B;
  --text-muted: #5F6F78;

  /* ④ 交互与强调令牌 */
  --ink-btn: #11181C;
  --ink-btn-fg: #FFFFFF;
  --accent: #147E52;
  --accent-soft: rgba(20, 126, 82, 0.12);
  --accent-border: rgba(20, 126, 82, 0.28);
  --beam-c1: #2EA868;
  --beam-c2: #F08A3C;
  --beam-c3: #E65C8E;
  --skeleton-base: rgba(15, 32, 48, 0.09);
  --skeleton-shine: rgba(255, 255, 255, 0.84);
}
```

---

## 3. 暗色 · Apple Pro 深钛黑（Titanium Obsidian · 零霓虹、零白底穿帮）

```css
[data-theme="dark"] {
  --bg-base: #050608;
  --mesh-1: rgba(255, 255, 255, 0.055);
  --mesh-2: rgba(226, 212, 183, 0.042);
  --mesh-3: rgba(184, 206, 236, 0.046);
  --mesh-4: rgba(255, 255, 255, 0.028);

  --glass-fill: linear-gradient(155deg, rgba(255, 255, 255, 0.068) 0%, rgba(255, 255, 255, 0.022) 100%);
  --glass-fill-strong: rgba(15, 17, 22, 0.90);
  --glass-fill-subtle: rgba(255, 255, 255, 0.032);
  --glass-stroke: rgba(255, 255, 255, 0.11);
  --glass-inner-hi: rgba(255, 255, 255, 0.24);
  --glass-inner-lo: rgba(0, 0, 0, 0.45);
  --glass-sheen: linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, transparent 48%);
  --glass-shadow:
    0 20px 52px rgba(0, 0, 0, 0.62),
    inset 0 1px 0 var(--glass-inner-hi);
  --glass-shadow-lg:
    0 34px 86px rgba(0, 0, 0, 0.78),
    inset 0 1px 0 rgba(255, 255, 255, 0.28);
  --surface-modal: #111319;
  --hairline: rgba(255, 255, 255, 0.09);

  --text-primary: #F5F6F8;
  --text-secondary: #A1A6B2;
  --text-muted: #767C89;

  --ink-btn: #F5F6F8;
  --ink-btn-fg: #090A0D;
  --accent: #E2D4B7;                    /* 温润香槟钛金 */
  --accent-soft: rgba(226, 212, 183, 0.12);
  --accent-border: rgba(226, 212, 183, 0.28);
  --beam-c1: #FFFFFF;
  --beam-c2: #DFC9A4;
  --beam-c3: #94A3B8;
  --skeleton-base: rgba(255, 255, 255, 0.06);
  --skeleton-shine: rgba(255, 255, 255, 0.15);
}
```

---

## 4. 极致液态玻璃组件类（光学折射 + 镜面微光跟随 + 20% 宝石色场）

```css
/* 四色光学散景底板（紧跟 <body> 第一行：<div class="ambient-mesh" aria-hidden="true"></div>） */
.ambient-mesh {
  position: fixed;
  inset: -14%;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(52% 48% at 14% 16%, var(--mesh-1) 0%, transparent 72%),
    radial-gradient(48% 46% at 86% 14%, var(--mesh-3) 0%, transparent 70%),
    radial-gradient(54% 50% at 18% 84%, var(--mesh-2) 0%, transparent 74%),
    radial-gradient(52% 50% at 84% 82%, var(--mesh-4) 0%, transparent 72%);
  filter: blur(34px);
}

/* 80% 静谧液态玻璃主卡（带 132° 镜面光泽薄膜 + 顶部高光棱） */
.glass-card {
  position: relative;
  overflow: hidden;
  background: var(--glass-fill);
  backdrop-filter: blur(30px) saturate(190%);
  -webkit-backdrop-filter: blur(30px) saturate(190%);
  border: 1px solid var(--glass-stroke);
  border-radius: var(--r-glass);
  box-shadow: var(--glass-shadow);
  transition: transform 360ms var(--ease-out), box-shadow 360ms var(--ease-out), border-color 360ms var(--ease-out);
}
.glass-card::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--glass-sheen);
  pointer-events: none;
  z-index: 0;
}
.glass-card > * { position: relative; z-index: 1; }

/* 镜面指针光斑跟随（可选：给大卡加 .glass-specular 类 + 下方 10 行 JS，不抖文字只动折射光！） */
.glass-specular::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  z-index: 0;
  opacity: 0;
  background: radial-gradient(280px circle at var(--gx, 50%) var(--gy, 50%), rgba(255, 255, 255, 0.34), transparent 68%);
  transition: opacity 280ms var(--ease-out);
}
[data-theme="dark"] .glass-specular::after {
  background: radial-gradient(280px circle at var(--gx, 50%) var(--gy, 50%), rgba(226, 212, 183, 0.14), transparent 68%);
}
.glass-specular:hover::after { opacity: 1; }

/* 20% 饱满宝石色场主角卡（全页克制仅用 1–2 个，暗色自动退为深钛黑 + 顶部 1px 强微光边！） */
.hero-color-card {
  position: relative;
  overflow: hidden;
  border-radius: var(--r-glass);
  border: 1.5px solid rgba(255, 255, 255, 0.72);
  padding: 26px;
  color: #FFFFFF;
  backdrop-filter: blur(28px) saturate(180%);
  -webkit-backdrop-filter: blur(28px) saturate(180%);
  box-shadow: 0 24px 56px rgba(15, 32, 48, 0.16), inset 0 1.5px 1px rgba(255, 255, 255, 0.86);
}
.hero-color-card::before {
  content: "";
  position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: 0;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.30) 0%, rgba(255, 255, 255, 0.05) 38%, transparent 62%);
}
.hero-color-card > * { position: relative; z-index: 1; }
.field-emerald { background: radial-gradient(92% 84% at 48% 58%, rgba(12, 134, 84, 0.94) 0%, rgba(20, 160, 100, 0.84) 52%, rgba(40, 182, 126, 0.72) 100%); }
.field-amber   { background: radial-gradient(92% 84% at 50% 58%, rgba(214, 92, 28, 0.94) 0%, rgba(236, 126, 48, 0.84) 54%, rgba(244, 160, 78, 0.74) 100%); }
.field-rose    { background: radial-gradient(90% 88% at 50% 60%, rgba(196, 46, 102, 0.94) 0%, rgba(224, 82, 134, 0.84) 55%, rgba(236, 118, 162, 0.74) 100%); }

[data-theme="dark"] .field-emerald,
[data-theme="dark"] .field-amber,
[data-theme="dark"] .field-rose {
  background:
    radial-gradient(85% 70% at 50% 0%, rgba(228, 214, 188, 0.14) 0%, rgba(255, 255, 255, 0.025) 56%, transparent 100%),
    linear-gradient(180deg, rgba(24, 26, 32, 0.92) 0%, rgba(11, 12, 16, 0.96) 100%);
  border-color: rgba(255, 255, 255, 0.11);
  border-top-color: rgba(255, 255, 255, 0.30);
  color: var(--text-primary);
  box-shadow: var(--glass-shadow-lg);
}
[data-theme="dark"] .hero-color-card::before { opacity: 0.25; }

/* 弹窗通用容器（亮暗 100% 绑定语义令牌，零白底穿帮） */
.modal-surface {
  background: var(--surface-modal);
  color: var(--text-primary);
  backdrop-filter: blur(36px) saturate(180%);
  -webkit-backdrop-filter: blur(36px) saturate(180%);
  border: 1px solid var(--glass-stroke);
  border-radius: var(--r-glass);
  box-shadow: var(--glass-shadow-lg);
}
```
```js
/* 可选：镜面指针光斑跟随（仅更新光斑坐标，文字零位移零模糊） */
(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll(".glass-specular").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--gx", `${(e.clientX - r.left).toFixed(0)}px`);
      card.style.setProperty("--gy", `${(e.clientY - r.top).toFixed(0)}px`);
    }, { passive: true });
  });
})();
```

---

## 5. 反预制菜非对称版式骨架 & 中文防孤字标尺

```css
.container { max-width: 1160px; margin: 0 auto; padding: 0 24px; }
.section { padding-block: clamp(68px, 8.5vw, 120px); position: relative; }

/* 骨架 A · 42/58 苹果编辑感首屏（左极简轻重混排大字，右活体液态玻璃主角） */
.hero-editorial { display: grid; grid-template-columns: minmax(0, 0.88fr) minmax(0, 1.12fr); gap: clamp(28px, 4vw, 54px); align-items: center; }

/* 骨架 B · 苹果 Bento 非对称看板（禁用 repeat(3, 1fr) 等宽三白卡！） */
.bento-asym { display: grid; grid-template-columns: 1.22fr 1.22fr 1fr; gap: 16px; align-items: stretch; }
.bento-right-stack { display: flex; flex-direction: column; gap: 16px; }

/* 骨架 C · 主次分明 3 屏展台（中卡放大 1.16 倍为主角，两侧退让） */
.spotlight-trio { display: grid; grid-template-columns: 0.92fr 1.16fr 0.92fr; gap: 18px; align-items: stretch; }

@media (max-width: 900px) {
  .hero-editorial, .bento-asym, .spotlight-trio { grid-template-columns: 1fr; }
}
```

### 中文排版标尺（实测零孤字）
- **双栏 `42/58` 首屏左标**：`font-size: clamp(32px, 3.5vw, 48px); font-weight: 300; letter-spacing: -0.03em; line-height: 1.18;`（每行 `≤ 9` 个汉字，核心 2–4 字用 `<strong>` 加粗到 `700`）；
- **单栏居中主标**：`font-size: clamp(36px, 4.8vw, 58px); font-weight: 300;`；
- **软件假窗口顶栏**：严禁画红黄绿三彩圆点，改用真实路径 + 单色状态胶囊（或 `MetalFx` 拉丝钛金属徽章）。
