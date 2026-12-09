# 9 大经典网页动效零依赖源码库（V3.2 · 苹果液态玻璃专精多变体版）

> **V3.2 专精原则（统一苹果液态玻璃语言 × 多结构变体不撞脸）**：
> - 所有动效 100% 采用 **苹果液态玻璃 × Apple Pro 深钛黑** 光学材质语言，同时为高辨识度模块提供 **多套不同交互结构变体（A / B / C）**，告别全网复刻同款造型！
> - 全部 JS 模块 **100% 独立自包含 IIFE**（内置 `isReduced()`，单抄零报错）+ 离屏休眠 + `prefers-reduced-motion` 无障碍降级。
> - **「一屏一主角」克制预算**：呼吸底座（`Sticky Navbar` + `Scroll Reveal`）不占名额；强滚轮主角（`Parallax` 视差 / `iPhone DUO` 模糊卷帘 / `Scrollytelling` / `Horizontal Scroll` / `Libraries.dev` 活体）按每屏 `≤ 1` 个排入不同屏幕，全页推荐 2–5 个核心大招，绝不同屏叠罗汉！（`Libraries.dev` 见 [libraries-dev-kits.md](./libraries-dev-kits.md)。）

---

## 液态玻璃动效变体速查表

| 动效模块 | 变体 A（经典叙事） | 变体 B（苹果产品官网首选 · 不撞脸） | 变体 C（旗舰硬件 / 发布会） |
| :--- | :--- | :--- | :--- |
| **① `Intro Animation`** | 1A 品牌路径描边 + 光学圆弧 | **1B 液态玻璃镜头合焦揭幕（`Lens Focus`）** | **1C 深钛黑 1px 光棱拉升（`Light Wipe`）** |
| **② `Parallax Scroll`** | 2A 四色光雾景深推镜 | **2B 液态玻璃软件 UI Z 轴悬空浮层** | **2C 巨幅玻璃水印字 × 前景玻璃卡** |
| **③ `Scrollytelling`** | 9A 居中 S 弯流光路径 + 晶球 | **9B 左 1px 流光刻度尺 + 右 Sticky 液态玻璃画板** | — |
| **④–⑨ 通用模块** | `Sticky Navbar`（液态玻璃收缩胶囊）· `Hover Mega Menu` · `Scroll Reveal` · `Marquee` · `iPhone DUO 模糊卷帘` · `Horizontal Scroll` |

---

## 模块 1 · `Intro Animation / Preloader` 开场揭幕（≤ 1.3s，三变体任选一）

### 变体 1A · 品牌路径描边 + 光学圆弧揭幕（适合视觉品牌 / 作品集）
```html
<div class="preloader" id="preloader" aria-label="开场品牌路径动画">
  <div class="pre-bloom" aria-hidden="true"></div>
  <div class="pre-stage">
    <svg class="pre-svg" viewBox="0 0 320 110" aria-hidden="true">
      <defs>
        <linearGradient id="preStrokeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#147E52" /><stop offset="55%" stop-color="#F08A3C" /><stop offset="100%" stop-color="#E65C8E" />
        </linearGradient>
      </defs>
      <path class="pre-path-ghost" d="M26,78 C64,14 118,14 148,58 C178,102 232,96 294,28" />
      <path class="pre-path-draw" id="prePathDraw" d="M26,78 C64,14 118,14 148,58 C178,102 232,96 294,28" />
      <circle id="preOrbHead" cx="26" cy="78" r="6" fill="currentColor" />
    </svg>
    <div class="pre-wordmark" id="preWordmark">STUDIO</div>
  </div>
</div>
```
```css
.preloader { position: fixed; inset: 0; z-index: 300; background: var(--bg-base); color: var(--text-primary); display: grid; place-items: center; overflow: hidden; transition: opacity 480ms var(--ease-cinema); }
.preloader.is-done { opacity: 0; pointer-events: none; display: none !important; }
.pre-bloom { position: absolute; inset: 0; z-index: 1; background: radial-gradient(circle at 50% 50%, rgba(242,174,110,0.92) 0%, rgba(84,202,162,0.86) 46%, rgba(17,24,28,0.96) 100%); clip-path: circle(0% at 50% 50%); transition: clip-path 720ms cubic-bezier(0.76, 0, 0.24, 1); }
.preloader.is-blooming .pre-bloom { clip-path: circle(145% at 50% 50%); }
.pre-stage { position: relative; z-index: 2; display: flex; flex-direction: column; align-items: center; gap: 14px; transition: transform 460ms var(--ease-cinema), opacity 340ms ease; }
.preloader.is-blooming .pre-stage { transform: scale(1.08); opacity: 0; }
.pre-svg { width: min(300px, 74vw); height: 104px; overflow: visible; }
.pre-path-ghost { fill: none; stroke: rgba(128, 138, 148, 0.22); stroke-width: 7; stroke-linecap: round; }
.pre-path-draw { fill: none; stroke: url(#preStrokeGrad); stroke-width: 7; stroke-linecap: round; }
.pre-wordmark { font-size: 22px; font-weight: 800; letter-spacing: 0.22em; opacity: 0; transform: translateY(10px); transition: opacity 380ms var(--ease-out), transform 420ms var(--ease-out); }
.pre-wordmark.is-in { opacity: 1; transform: translateY(0); }
```
```js
(() => {
  const el = document.getElementById("preloader");
  const path = document.getElementById("prePathDraw");
  const head = document.getElementById("preOrbHead");
  const word = document.getElementById("preWordmark");
  if (!el || !path) return;
  const isReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function playIntro() {
    if (isReduced()) { el.classList.add("is-done"); return; }
    const len = path.getTotalLength();
    path.style.strokeDasharray = String(len);
    path.style.strokeDashoffset = String(len);
    el.classList.remove("is-done", "is-blooming");
    word?.classList.remove("is-in");
    const t0 = performance.now(), dur = 760;
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - p, 3.2);
      path.style.strokeDashoffset = String((1 - e) * len);
      if (head) { const pt = path.getPointAtLength(e * len); head.setAttribute("cx", pt.x.toFixed(1)); head.setAttribute("cy", pt.y.toFixed(1)); }
      if (p > 0.32) word?.classList.add("is-in");
      if (p < 1) requestAnimationFrame(tick);
      else setTimeout(() => { el.classList.add("is-blooming"); setTimeout(() => el.classList.add("is-done"), 560); }, 160);
    };
    requestAnimationFrame(tick);
  }
  playIntro();
  document.getElementById("replayIntroBtn")?.addEventListener("click", playIntro);
})();
```

### 变体 1B · 液态玻璃镜头合焦揭幕（`Lens Focus Reveal` · 苹果产品官网首选！）
> 整屏覆一层半透明液态光学磨砂，中央一枚厚切液态玻璃品牌透镜从失焦平滑合焦、扫过镜面折射高光后整屏失焦清透显现底层真页面——极度苹果感、绝不撞脸圆弧描边！
```html
<div class="lens-intro" id="lensIntro" aria-label="液态玻璃光学合焦开场">
  <div class="lens-pill">
    <span class="lens-sheen" aria-hidden="true"></span>
    <span class="lens-dot" aria-hidden="true"></span>
    <span class="lens-brand">PRODUCT</span>
    <span class="lens-ver">2.0</span>
  </div>
</div>
```
```css
.lens-intro {
  position: fixed; inset: 0; z-index: 300; display: grid; place-items: center;
  background: rgba(220, 227, 236, 0.42);
  backdrop-filter: blur(44px) saturate(190%); -webkit-backdrop-filter: blur(44px) saturate(190%);
  transition: opacity 540ms var(--ease-cinema), backdrop-filter 540ms var(--ease-cinema);
}
[data-theme="dark"] .lens-intro { background: rgba(5, 6, 8, 0.56); }
.lens-intro.is-clearing { opacity: 0; backdrop-filter: blur(0px) saturate(100%); -webkit-backdrop-filter: blur(0px) saturate(100%); pointer-events: none; }
.lens-intro.is-done { display: none !important; pointer-events: none; }

.lens-pill {
  position: relative; overflow: hidden; display: inline-flex; align-items: center; gap: 12px;
  padding: 18px 34px; border-radius: 999px;
  background: var(--glass-fill); border: 1.5px solid var(--glass-stroke); box-shadow: var(--glass-shadow-lg);
  opacity: 0; filter: blur(18px); transform: scale(0.90);
  transition: opacity 560ms var(--ease-cinema), filter 620ms var(--ease-cinema), transform 620ms var(--ease-cinema);
}
.lens-intro.is-focused .lens-pill { opacity: 1; filter: blur(0); transform: scale(1); }
.lens-intro.is-clearing .lens-pill { opacity: 0; filter: blur(12px); transform: scale(1.06); }
.lens-sheen {
  position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(110deg, transparent 20%, rgba(255, 255, 255, 0.65) 50%, transparent 80%);
  transform: translateX(-130%); transition: transform 740ms cubic-bezier(0.22, 1, 0.36, 1) 180ms;
}
.lens-intro.is-focused .lens-sheen { transform: translateX(130%); }
.lens-dot { width: 10px; height: 10px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 14px var(--accent); }
.lens-brand { font-size: 22px; font-weight: 700; letter-spacing: 0.14em; color: var(--text-primary); }
.lens-ver { font-size: 12px; font-weight: 700; padding: 3px 9px; border-radius: 999px; background: var(--accent-soft); color: var(--accent); font-variant-numeric: tabular-nums; }
```
```js
(() => {
  const el = document.getElementById("lensIntro");
  if (!el) return;
  const isReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let timers = [];
  function play() {
    timers.forEach(clearTimeout);
    timers = [];
    if (isReduced()) { el.classList.add("is-done"); return; }
    el.classList.remove("is-done", "is-focused", "is-clearing");
    void el.offsetWidth;
    requestAnimationFrame(() => el.classList.add("is-focused"));
    timers.push(setTimeout(() => el.classList.add("is-clearing"), 820));
    timers.push(setTimeout(() => el.classList.add("is-done"), 1380));
  }
  play();
  document.getElementById("replayIntroBtn")?.addEventListener("click", play);
})();
```

### 变体 1C · 深钛黑 1px 光棱拉升（`Titanium Light Wipe` · 旗舰硬件 / 默认暗色首选）
```html
<div class="wipe-intro" id="wipeIntro" aria-label="深钛黑镜面光棱开场">
  <div class="wipe-stage">
    <div class="wipe-title">STUDIO PRO</div>
    <div class="wipe-beam"></div>
  </div>
</div>
```
```css
.wipe-intro { position: fixed; inset: 0; z-index: 300; background: #050608; color: #F5F6F8; display: grid; place-items: center; transition: transform 640ms cubic-bezier(0.76, 0, 0.24, 1); will-change: transform; }
.wipe-intro.is-lift { transform: translateY(-102%); }
.wipe-intro.is-done { display: none !important; pointer-events: none; }
.wipe-stage { display: flex; flex-direction: column; align-items: center; gap: 16px; }
.wipe-title { font-size: clamp(22px, 3vw, 34px); font-weight: 300; letter-spacing: 0.24em; opacity: 0; transform: translateY(10px); transition: opacity 420ms var(--ease-out), transform 460ms var(--ease-out); }
.wipe-intro.is-active .wipe-title { opacity: 1; transform: translateY(0); }
.wipe-beam { width: min(260px, 64vw); height: 1px; background: linear-gradient(90deg, transparent, #E2D4B7, transparent); transform: scaleX(0); transition: transform 620ms var(--ease-cinema) 80ms; }
.wipe-intro.is-active .wipe-beam { transform: scaleX(1); }
```
```js
(() => {
  const el = document.getElementById("wipeIntro");
  if (!el) return;
  const isReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let timers = [];
  function play() {
    timers.forEach(clearTimeout);
    timers = [];
    if (isReduced()) { el.classList.add("is-done"); return; }
    el.classList.remove("is-done", "is-active", "is-lift");
    void el.offsetWidth;
    requestAnimationFrame(() => el.classList.add("is-active"));
    timers.push(setTimeout(() => el.classList.add("is-lift"), 760));
    timers.push(setTimeout(() => el.classList.add("is-done"), 1420));
  }
  play();
  document.getElementById("replayIntroBtn")?.addEventListener("click", play);
})();
```

---

## 模块 2 · `Parallax Scroll` 液态玻璃景深视差（三变体任选一，离屏休眠）

### 变体 2A · 四色光雾景深层推镜（适合故事页 / 视觉展厅）
```html
<section class="px-outer" id="sec-parallax">
  <div class="px-sticky">
    <div class="px-layer px-sky" data-depth="0.06" data-scale="0.05"></div>
    <div class="px-layer px-sun" data-depth="0.28" data-scale="-0.14"></div>
    <svg class="px-layer px-far" data-depth="0.14" data-scale="0.07" viewBox="0 0 1440 500" preserveAspectRatio="none"><path fill="#8FA8B8" d="M0,320 Q280,170 580,260 T1160,210 L1440,260 L1440,500 L0,500 Z"/></svg>
    <svg class="px-layer px-mid" data-depth="-0.06" data-scale="0.16" viewBox="0 0 1440 500" preserveAspectRatio="none"><path fill="#486978" d="M0,360 Q360,220 740,320 T1440,280 L1440,500 L0,500 Z"/></svg>
    <div class="px-copy" id="pxCopy"><h1>穿过<strong>多层景深</strong>，进入真实空间</h1><p>滚动与光标驱动远中近景错速推镜</p></div>
    <svg class="px-layer px-near" data-depth="-0.22" data-scale="0.28" viewBox="0 0 1440 420" preserveAspectRatio="none"><path fill="#1E313B" d="M0,310 Q320,210 680,310 T1440,260 L1440,420 L0,420 Z"/></svg>
  </div>
</section>
```
```css
.px-outer { position: relative; height: 185vh; }
.px-sticky { position: sticky; top: 0; height: 100vh; width: 100%; overflow: hidden; background: linear-gradient(180deg, #FDE8C8 0%, #F4B888 42%, #C96A6B 100%); }
[data-theme="dark"] .px-sticky { background: linear-gradient(180deg, #090D14 0%, #141E2C 52%, #233347 100%); }
.px-layer { position: absolute; left: -4%; width: 108%; bottom: 0; will-change: transform; pointer-events: none; }
.px-sky { inset: 0; width: 100%; left: 0; }
.px-sun { top: 18%; left: 50%; width: 180px; height: 180px; margin-left: -90px; border-radius: 50%; background: radial-gradient(circle, #FFF8E6 0%, rgba(255,232,178,0.4) 55%, transparent 72%); }
.px-far { height: 54%; } .px-mid { height: 46%; } .px-near { height: 34%; z-index: 4; }
.px-copy { position: absolute; top: 15%; left: 50%; transform: translateX(-50%); z-index: 3; text-align: center; color: #1B232B; width: min(760px, 90vw); will-change: transform, opacity; }
[data-theme="dark"] .px-copy { color: #F5F5F7; }
```
```js
(() => {
  const outer = document.getElementById("sec-parallax");
  const copy = document.getElementById("pxCopy");
  if (!outer) return;
  const isReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const layers = Array.from(outer.querySelectorAll(".px-layer"));
  let prog = 0, tgtX = 0, curX = 0, visible = true, raf = null;
  const onScroll = () => {
    const travel = Math.max(1, outer.offsetHeight - window.innerHeight);
    prog = Math.max(0, Math.min(1, -outer.getBoundingClientRect().top / travel));
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("pointermove", (e) => {
    if (visible && !isReduced()) tgtX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
  }, { passive: true });
  const loop = () => {
    if (!visible) { raf = null; return; }
    if (isReduced()) { layers.forEach(l => { l.style.transform = "none"; }); raf = null; return; }
    curX += (tgtX - curX) * 0.085;
    layers.forEach((el, idx) => {
      const d = parseFloat(el.dataset.depth || "0");
      const s = parseFloat(el.dataset.scale || "0");
      el.style.transform = `translate3d(${(curX * -(idx + 1) * 9).toFixed(1)}px, ${(prog * d * 420).toFixed(1)}px, 0) scale(${(1 + prog * s).toFixed(3)})`;
    });
    if (copy) {
      copy.style.transform = `translate3d(calc(-50% + ${(curX * -18).toFixed(1)}px), ${(prog * 190).toFixed(1)}px, 0) scale(${(1 - prog * 0.12).toFixed(3)})`;
      copy.style.opacity = String(Math.max(0, 1 - prog * 1.15).toFixed(3));
    }
    raf = requestAnimationFrame(loop);
  };
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible && !raf) raf = requestAnimationFrame(loop); }, { threshold: 0.01 }).observe(outer);
  onScroll();
  raf = requestAnimationFrame(loop);
})();
```

### 变体 2B · 真·滚轮 `165vh` 液态玻璃三层推镜视差（`Liquid Glass Scroll Parallax` · 软件官网首选！）
> 不是只有鼠标微晃！外层 **`165vh` Sticky 滚轮轨道** 锁住首屏，往下滚时：远景目录玻璃卡拉远微缩、中景主液态玻璃工作台稳步前推放大、近景翡翠宝石 AI 浮卡加速错速上浮——滚动 1 秒肉眼拉满电影级空间景深！
```html
<section class="px-ui-outer" id="pxUiOuter">
  <div class="px-ui-sticky">
    <div class="container hero-editorial">
      <div class="px-copy-col" id="pxCopyCol"><!-- 左侧标题与 CTA --></div>
      <div class="ui-depth-stage" id="uiDepthStage">
        <div class="depth-layer depth-back glass-card" data-sx="-36" data-sy="-48" data-scale="-0.08" data-mx="-14"><!-- 远景目录液态玻璃卡 --></div>
        <div class="depth-layer depth-mid" data-sx="0" data-sy="-10" data-scale="0.06" data-mx="0"><!-- 中景厚切主工作台 --></div>
        <div class="depth-layer depth-front hero-color-card field-emerald" data-sx="22" data-sy="-84" data-scale="0.09" data-mx="18"><!-- 近景宝石色场浮卡 --></div>
      </div>
    </div>
  </div>
</section>
```
```css
.px-ui-outer { position: relative; height: 165vh; }
.px-ui-sticky { position: sticky; top: 0; min-height: 100vh; display: flex; align-items: center; padding-top: 76px; overflow: clip; }
.ui-depth-stage { position: relative; min-height: 492px; padding: 24px 16px 64px 26px; }
.depth-layer { will-change: transform; }
.depth-back  { position: absolute; top: 0; left: 0; width: 220px; z-index: 1; }
.depth-mid   { position: relative; z-index: 2; margin-left: 70px; margin-top: 26px; }
.depth-front { position: absolute; right: 0; bottom: 0; width: 274px; z-index: 3; }
@media (max-width: 960px) {
  .px-ui-outer { height: auto; } .px-ui-sticky { position: static; min-height: auto; padding-block: 40px 56px; }
  .ui-depth-stage { padding: 0; min-height: auto; }
  .depth-back, .depth-front { position: static; width: 100%; margin-top: 14px; } .depth-mid { margin: 14px 0 0; }
}
```
```js
(() => {
  const outer = document.getElementById("pxUiOuter");
  const stage = document.getElementById("uiDepthStage");
  const copyCol = document.getElementById("pxCopyCol");
  if (!outer || !stage) return;
  const isReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const layers = Array.from(stage.querySelectorAll(".depth-layer"));
  let prog = 0, tx = 0, ty = 0, cx = 0, cy = 0, visible = true, raf = null;
  const onScroll = () => {
    const travel = Math.max(1, outer.offsetHeight - window.innerHeight);
    prog = Math.max(0, Math.min(1, -outer.getBoundingClientRect().top / travel));
  };
  outer.addEventListener("pointermove", (e) => {
    if (isReduced()) return;
    const r = outer.getBoundingClientRect();
    tx = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
    ty = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
  }, { passive: true });
  outer.addEventListener("pointerleave", () => { tx = 0; ty = 0; });
  window.addEventListener("scroll", onScroll, { passive: true });
  const loop = () => {
    if (!visible) { raf = null; return; }
    if (isReduced() || window.innerWidth <= 960) {
      layers.forEach(l => { l.style.transform = "none"; });
      if (copyCol) copyCol.style.transform = "none";
      raf = null; return;
    }
    cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
    layers.forEach((el) => {
      const sx = parseFloat(el.dataset.sx || "0"), sy = parseFloat(el.dataset.sy || "0");
      const sc = parseFloat(el.dataset.scale || "0"), mx = parseFloat(el.dataset.mx || "0");
      el.style.transform = `translate3d(${(prog * sx + cx * mx).toFixed(1)}px, ${(prog * sy + cy * mx * 0.4).toFixed(1)}px, 0) scale(${(1 + prog * sc).toFixed(3)})`;
    });
    if (copyCol) copyCol.style.transform = `translate3d(0, ${(prog * -26).toFixed(1)}px, 0)`;
    raf = requestAnimationFrame(loop);
  };
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible && !raf) raf = requestAnimationFrame(loop); }, { threshold: 0.01 }).observe(outer);
  onScroll();
  raf = requestAnimationFrame(loop);
})();
```

### 变体 2C · 巨幅光学玻璃水印字 × 前景玻璃主卡（`Typographic Glass Depth`）
```css
.typo-depth-sec { position: relative; overflow: clip; padding-block: clamp(72px, 9vw, 128px); }
.typo-watermark { position: absolute; top: 18%; left: -6%; white-space: nowrap; font-size: clamp(96px, 16vw, 220px); font-weight: 900; letter-spacing: -0.04em; color: var(--text-primary); opacity: 0.045; pointer-events: none; will-change: transform; user-select: none; }
.typo-fg-card { position: relative; z-index: 2; }
```
```js
(() => {
  const sec = document.querySelector(".typo-depth-sec");
  const wm = sec?.querySelector(".typo-watermark");
  if (!sec || !wm) return;
  const isReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const update = () => {
    if (isReduced()) { wm.style.transform = "none"; return; }
    const r = sec.getBoundingClientRect();
    const p = Math.max(-1, Math.min(1, (window.innerHeight - r.top) / (window.innerHeight + r.height) - 0.5));
    wm.style.transform = `translate3d(${(p * -160).toFixed(1)}px, 0, 0)`;
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
})();
```

---

## 模块 3–8 · 导览、呼吸、iPhone DUO 模糊卷帘与横滑（100% 自包含）

### 模块 3 · `Sticky Navbar` 液态玻璃吸顶收缩胶囊
```css
.site-nav {
  position: sticky; top: 14px; z-index: 60; margin: 0 auto; max-width: 1120px; padding: 11px 20px; border-radius: 999px;
  display: flex; align-items: center; justify-content: space-between;
  background: var(--glass-fill); backdrop-filter: blur(30px) saturate(190%); -webkit-backdrop-filter: blur(30px) saturate(190%);
  border: 1px solid var(--glass-stroke); box-shadow: var(--glass-shadow);
  transition: max-width 360ms var(--ease-out), padding 360ms var(--ease-out), background 360ms var(--ease-out);
}
.site-nav.is-compact { max-width: 900px; padding: 8px 16px; background: var(--glass-fill-strong); box-shadow: var(--glass-shadow-lg); }
```
```js
(() => {
  const nav = document.querySelector(".site-nav");
  if (!nav) return;
  const sync = () => nav.classList.toggle("is-compact", window.scrollY > 110);
  window.addEventListener("scroll", sync, { passive: true });
  sync();
})();
```

### 模块 4 · `Hover Mega Menu` 全页虚化悬停液态玻璃大菜单
```css
.mega-backdrop { position: fixed; inset: 0; z-index: 40; background: rgba(10, 14, 22, 0.16); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); opacity: 0; pointer-events: none; transition: opacity 280ms var(--ease-out); }
.mega-backdrop.is-open { opacity: 1; pointer-events: auto; }
.mega-panel { position: fixed; left: 0; right: 0; top: 76px; z-index: 45; padding: 28px 32px; background: var(--surface-modal); backdrop-filter: blur(32px); -webkit-backdrop-filter: blur(32px); border-bottom: 1px solid var(--glass-stroke); box-shadow: var(--glass-shadow-lg); opacity: 0; transform: translateY(-10px); pointer-events: none; transition: opacity 260ms var(--ease-out), transform 300ms var(--ease-out); }
.mega-panel.is-open { opacity: 1; transform: translateY(0); pointer-events: auto; }
```
```js
(() => {
  const trigger = document.getElementById("megaTrigger");
  const panel = document.getElementById("megaPanel");
  const backdrop = document.getElementById("megaBackdrop");
  if (!trigger || !panel || !backdrop) return;
  let timer = null;
  const open = () => { clearTimeout(timer); panel.classList.add("is-open"); backdrop.classList.add("is-open"); };
  const close = () => { timer = setTimeout(() => { panel.classList.remove("is-open"); backdrop.classList.remove("is-open"); }, 140); };
  [trigger, panel].forEach(el => { el.addEventListener("mouseenter", open); el.addEventListener("mouseleave", close); });
  backdrop.addEventListener("click", close);
})();
```

### 模块 5 · `Scroll Reveal` 滚动柔焦渐显（带 `html.js` 门控 + 防白屏兜底）
```css
html.js .reveal-item { opacity: 0; filter: blur(10px); transform: translateY(26px) scale(0.97); transition: opacity 680ms var(--ease-cinema), filter 740ms var(--ease-cinema), transform 740ms var(--ease-cinema); }
html.js .reveal-item.is-in { opacity: 1; filter: blur(0); transform: translateY(0) scale(1); }
.reveal-item[data-delay="1"] { transition-delay: 90ms; }
.reveal-item[data-delay="2"] { transition-delay: 180ms; }
```
```js
(() => {
  document.documentElement.classList.add("js");
  const els = Array.from(document.querySelectorAll(".reveal-item"));
  if (!els.length) return;
  const isReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealAll = () => els.forEach(el => el.classList.add("is-in"));
  if (isReduced() || !("IntersectionObserver" in window)) { revealAll(); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
  }, { threshold: 0.04, rootMargin: "0px 0px -20px 0px" });
  els.forEach(el => io.observe(el));
  const checkVisible = () => els.forEach(el => { if (el.getBoundingClientRect().top < window.innerHeight * 0.96) el.classList.add("is-in"); });
  window.addEventListener("scroll", checkVisible, { passive: true });
  requestAnimationFrame(checkVisible);
})();
```

### 模块 6 · 去边框悬停即停 `Marquee` 跑马灯
```css
.marquee-viewport { overflow: hidden; mask-image: linear-gradient(to right, transparent 0%, #000 14%, #000 86%, transparent 100%); -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 14%, #000 86%, transparent 100%); }
.marquee-track { display: flex; align-items: center; gap: 52px; width: max-content; animation: marqueeMove 28s linear infinite; }
.marquee-viewport:hover .marquee-track { animation-play-state: paused; }
@keyframes marqueeMove { from { transform: translateX(0); } to { transform: translateX(-50%); } }
```

### 模块 7 · **王牌大招：iPhone DUO 翻盖式渐进高斯模糊 `Mask Reveal`**（完整 HTML+CSS+JS 直抄，`inset: -28px` 防黑缝 + 零颤抖）
> 往下滚时，上层亮色旧世界同步施加 `blur(0 → 18px) + scale(1 → 0.94) + brightness(1 → 0.68)` 丝滑退入虚焦，下层深钛黑新世界带着 36px 圆角液态幕布自底向上无缝掀开！
```html
<section class="mask-outer" id="duoMaskSection" aria-label="iPhone DUO 翻盖模糊卷帘对比">
  <div class="mask-sticky">
    <div class="mask-scene-a" id="duoSceneA">
      <!-- 上层（随滚轮渐进高斯模糊 + 微缩退隐）：旧痛点 / 亮色液态玻璃对比屏 -->
      <div class="container">...</div>
    </div>
    <div class="mask-scene-b" id="duoSceneB">
      <!-- 下层（随滚轮从底向上圆角掀开）：Apple Pro 深钛黑旗舰新引擎屏 -->
      <div class="container">...</div>
    </div>
  </div>
</section>
```
```css
.mask-outer { position: relative; height: 220vh; }
.mask-sticky { position: sticky; top: 0; height: 100vh; width: 100%; overflow: hidden; background: #050608; }
.mask-scene-a {
  position: absolute; inset: -28px; z-index: 1; padding: 28px;
  display: grid; place-items: center; will-change: transform, filter;
  background: var(--bg-base);
}
.mask-scene-b {
  position: absolute; inset: 0; z-index: 2;
  display: grid; place-items: center;
  background: radial-gradient(70% 60% at 50% 0%, rgba(226, 212, 183, 0.10), transparent 62%), #050608;
  color: #F5F6F8;
  clip-path: inset(100% 0 0 0 round 38px 38px 0 0);
  will-change: clip-path;
}
```
```js
(() => {
  const outer = document.querySelector(".mask-outer");
  const sceneA = document.querySelector(".mask-scene-a");
  const sceneB = document.querySelector(".mask-scene-b");
  if (!outer || !sceneA || !sceneB) return;
  const isReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const update = () => {
    const max = outer.offsetHeight - window.innerHeight;
    if (max <= 0) return;
    const p = isReduced() ? 1 : Math.max(0, Math.min(1, -outer.getBoundingClientRect().top / max));
    const topPct = ((1 - p) * 100).toFixed(3);
    const radius = Math.round((1 - p) * 38);
    sceneB.style.clipPath = `inset(${topPct}% 0 0 0 round ${radius}px ${radius}px 0 0)`;
    if (!isReduced()) {
      sceneA.style.transform = `translate3d(0, ${(-p * 18).toFixed(2)}px, 0) scale(${(1 - p * 0.055).toFixed(4)})`;
      sceneA.style.filter = `blur(${(Math.pow(p, 0.85) * 18).toFixed(2)}px) brightness(${(1 - p * 0.32).toFixed(3)})`;
    }
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
})();
```

### 模块 8 · `Horizontal Scroll` 竖滑横移画廊（含 `< 768px` 原生横滑降级）
```css
.hscroll-outer { position: relative; height: 260vh; }
.hscroll-sticky { position: sticky; top: 0; height: 100vh; overflow: hidden; display: flex; flex-direction: column; justify-content: center; }
.hscroll-track { display: flex; gap: 24px; padding: 0 48px; width: max-content; will-change: transform; }
@media (max-width: 768px) {
  .hscroll-outer { height: auto; padding: 48px 0; }
  .hscroll-sticky { position: static; height: auto; overflow-x: auto; scroll-snap-type: x mandatory; -webkit-overflow-scrolling: touch; }
  .hscroll-track { transform: none !important; padding: 0 20px; }
  .hscroll-track > * { scroll-snap-align: center; }
}
```
```js
(() => {
  const outer = document.querySelector(".hscroll-outer");
  const track = document.querySelector(".hscroll-track");
  if (!outer || !track) return;
  const update = () => {
    if (window.innerWidth <= 768) { track.style.transform = "none"; return; }
    const max = outer.offsetHeight - window.innerHeight;
    if (max <= 0) return;
    const p = Math.max(0, Math.min(1, -outer.getBoundingClientRect().top / max));
    const maxShift = Math.max(0, track.scrollWidth - window.innerWidth + 72);
    track.style.transform = `translate3d(${(-p * maxShift).toFixed(1)}px, 0, 0)`;
  };
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
})();
```

---

## 模块 9 · `Scrollytelling` 液态玻璃滚动叙事（两套变体任选一）

### 变体 9A · 居中 S 弯流光路径 + 晶球行者（适合路线图 / 品牌历程）
```html
<div class="story-road-wrap" id="storyRoadWrap">
  <svg class="story-road-svg" viewBox="0 0 1020 760" aria-hidden="true">
    <defs>
      <linearGradient id="storyRoadGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#2EA868" /><stop offset="52%" stop-color="#F08A3C" /><stop offset="100%" stop-color="#E65C8E" />
      </linearGradient>
    </defs>
    <path class="road-bg-stroke" d="M510,56 C290,145 290,265 510,360 C730,455 730,590 510,704" />
    <path class="road-active-stroke" id="storyRoadPath" d="M510,56 C290,145 290,265 510,360 C730,455 730,590 510,704" />
    <circle class="road-traveler" id="storyTraveler" cx="510" cy="56" r="10" />
  </svg>
  <div class="story-milestones">
    <div class="milestone-row is-lit" data-threshold="0.02"><div class="glass-card milestone-card"><h3>01 · 第一阶段</h3><p>真实业务节点说明。</p></div><div class="milestone-node-col"><span class="milestone-dot tabular">01</span></div><div></div></div>
    <div class="milestone-row" data-threshold="0.38"><div></div><div class="milestone-node-col"><span class="milestone-dot tabular">02</span></div><div class="glass-card milestone-card"><h3>02 · 第二阶段</h3><p>随滚轮点亮对侧节点。</p></div></div>
    <div class="milestone-row" data-threshold="0.72"><div class="glass-card milestone-card"><h3>03 · 第三阶段</h3><p>抵达终点完成闭环。</p></div><div class="milestone-node-col"><span class="milestone-dot tabular">03</span></div><div></div></div>
  </div>
</div>
```
```css
.story-road-wrap { position: relative; max-width: 1020px; margin: 48px auto 0; padding: 24px 0 40px; }
.story-road-svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 0; overflow: visible; }
.road-bg-stroke { fill: none; stroke: rgba(128, 138, 148, 0.18); stroke-width: 12; stroke-linecap: round; }
.road-active-stroke { fill: none; stroke: url(#storyRoadGrad); stroke-width: 12; stroke-linecap: round; }
[data-theme="dark"] .road-active-stroke { stroke: #E2D4B7; }
.road-traveler { fill: #FFFFFF; stroke: var(--accent); stroke-width: 4; }
.story-milestones { position: relative; z-index: 2; display: flex; flex-direction: column; gap: 92px; }
.milestone-row { display: grid; grid-template-columns: 1fr 72px 1fr; align-items: center; gap: 16px; }
.milestone-node-col { display: flex; justify-content: center; }
.milestone-dot { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; background: var(--glass-fill-strong); border: 2px solid var(--glass-stroke); font-size: 13px; font-weight: 800; color: var(--text-muted); transition: transform 400ms var(--ease-out), background 280ms ease; }
.milestone-row.is-lit .milestone-dot { transform: scale(1.16); background: var(--ink-btn); color: var(--ink-btn-fg); }
.milestone-card { padding: 22px 24px; opacity: 0.34; transform: translateY(20px); transition: opacity 520ms var(--ease-cinema), transform 520ms var(--ease-cinema); }
.milestone-row.is-lit .milestone-card { opacity: 1; transform: translateY(0); }
@media (max-width: 760px) { .milestone-row { grid-template-columns: 44px 1fr; } .milestone-row > div:empty { display: none; } }
```
```js
(() => {
  const roadPath = document.getElementById("storyRoadPath");
  const traveler = document.getElementById("storyTraveler");
  const roadWrap = document.getElementById("storyRoadWrap");
  const milestones = Array.from(document.querySelectorAll(".milestone-row"));
  if (!roadPath || !roadWrap) return;
  const isReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const len = roadPath.getTotalLength();
  roadPath.style.strokeDasharray = String(len);
  const update = () => {
    const r = roadWrap.getBoundingClientRect();
    const p = isReduced() ? 1 : Math.max(0, Math.min(1, (window.innerHeight * 0.62 - r.top) / Math.max(1, r.height * 0.88)));
    roadPath.style.strokeDashoffset = String(((1 - p) * len).toFixed(1));
    if (traveler) { const pt = roadPath.getPointAtLength(p * len); traveler.setAttribute("cx", pt.x.toFixed(1)); traveler.setAttribute("cy", pt.y.toFixed(1)); }
    milestones.forEach(row => row.classList.toggle("is-lit", p >= parseFloat(row.dataset.threshold || "0") || isReduced()));
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
})();
```

### 变体 9B · 左 1px 光学流光刻度尺 + 右 Sticky 液态玻璃实景画板（`Glass Spine Timeline` · 工具官网首选！）
> 注意 `.spine-story` 必须设 `align-items: stretch`，保证右侧 `.spine-sticky-board` 全程稳稳钉在视口中段绝不提前滑走！
```html
<div class="spine-story" id="spineStory">
  <div class="spine-steps">
    <div class="spine-rail" aria-hidden="true"><div class="spine-fill" id="spineFill"></div></div>
    <article class="spine-step is-active" data-scene="0"><span class="spine-time tabular">01 · 捕获</span><h3>快捷键零阻力速记</h3><p>不切窗口，想法秒落本地 .md。</p></article>
    <article class="spine-step" data-scene="1"><span class="spine-time tabular">02 · 串联</span><h3>本地语义自动浮现</h3><p>离线索引把半年前的相关笔记递回手边。</p></article>
    <article class="spine-step" data-scene="2"><span class="spine-time tabular">03 · 归档</span><h3>纯文本直连 Git</h3><p>零私有格式，永远留在你的磁盘里。</p></article>
  </div>
  <div class="spine-visual">
    <div class="spine-sticky-board glass-card">
      <div class="spine-panel is-active" data-panel="0"><!-- 液态玻璃场景 0 --></div>
      <div class="spine-panel" data-panel="1"><!-- 液态玻璃场景 1 --></div>
      <div class="spine-panel" data-panel="2"><!-- 液态玻璃场景 2 --></div>
    </div>
  </div>
</div>
```
```css
.spine-story { display: grid; grid-template-columns: minmax(0, 0.84fr) minmax(0, 1.16fr); gap: clamp(28px, 4.5vw, 60px); align-items: stretch; }
.spine-steps { position: relative; padding-left: 36px; display: flex; flex-direction: column; gap: 124px; padding-block: 28px 72px; }
.spine-rail { position: absolute; left: 8px; top: 28px; bottom: 72px; width: 2px; background: var(--hairline); border-radius: 2px; }
.spine-fill { width: 100%; height: 100%; background: linear-gradient(180deg, var(--beam-c1), var(--beam-c2), var(--beam-c3)); transform-origin: top center; transform: scaleY(0.14); transition: transform 140ms linear; border-radius: 2px; }
.spine-step { position: relative; opacity: 0.36; transition: opacity 340ms var(--ease-out); cursor: pointer; }
.spine-step::before { content: ""; position: absolute; left: -33px; top: 6px; width: 12px; height: 12px; border-radius: 50%; background: var(--glass-fill-strong); border: 2px solid var(--glass-stroke); box-shadow: 0 2px 8px rgba(15,32,48,0.14); transition: background 260ms, border-color 260ms, transform 260ms; }
.spine-step.is-active { opacity: 1; }
.spine-step.is-active::before { background: var(--accent); border-color: var(--accent); transform: scale(1.26); box-shadow: 0 0 0 6px var(--accent-soft); }
.spine-time { display: inline-block; font-size: 12px; font-weight: 700; letter-spacing: 0.14em; color: var(--accent); margin-bottom: 8px; }
.spine-sticky-board { position: sticky; top: 100px; min-height: 410px; }
.spine-panel { position: absolute; inset: 0; padding: 26px; opacity: 0; transform: translateY(14px); pointer-events: none; transition: opacity 420ms var(--ease-cinema), transform 420ms var(--ease-cinema); }
.spine-panel.is-active { position: relative; opacity: 1; transform: translateY(0); pointer-events: auto; }
@media (max-width: 900px) { .spine-story { grid-template-columns: 1fr; } .spine-steps { gap: 44px; padding-block: 12px 24px; } .spine-sticky-board { position: static; min-height: 300px; } }
```
```js
(() => {
  const root = document.getElementById("spineStory");
  const fill = document.getElementById("spineFill");
  if (!root) return;
  const steps = Array.from(root.querySelectorAll(".spine-step"));
  const panels = Array.from(root.querySelectorAll(".spine-panel"));
  const activate = (idx) => {
    steps.forEach((s, i) => s.classList.toggle("is-active", i === idx));
    panels.forEach((p, i) => p.classList.toggle("is-active", i === idx));
  };
  steps.forEach((s, i) => s.addEventListener("click", () => activate(i)));
  const update = () => {
    const r = root.getBoundingClientRect();
    const prog = Math.max(0.08, Math.min(1, (window.innerHeight * 0.46 - r.top) / Math.max(1, r.height - window.innerHeight * 0.32)));
    if (fill) fill.style.transform = `scaleY(${prog.toFixed(3)})`;
    let activeIdx = 0;
    steps.forEach((s, i) => { if (s.getBoundingClientRect().top <= window.innerHeight * 0.52) activeIdx = i; });
    activate(activeIdx);
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
})();
```
