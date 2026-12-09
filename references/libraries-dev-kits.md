# Libraries.dev 5 大轻量活体微交互组件库（MIT 致谢 · 零依赖直抄版）

> **开源致谢（MIT License）**：本套件灵感与核心视觉算法致敬开源项目 **[Jakubantalik/Libraries.dev](https://github.com/Jakubantalik/Libraries.dev)**（MIT License）。为确保所有模型（含 DeepSeek / 豆包网页版、单文件 HTML 与 React 项目）无需安装重型 3D/动画依赖即可 100% 零报错运行，以下 5 个招牌组件均已重写为**独立自包含、零 WebGL、自带离屏休眠与 `prefers-reduced-motion` 的纯 CSS / Canvas 2D 模块**。
>
> **克制死命令**：单个真实商用页面最多只挑 **1 个** 活体组件作为画龙点睛之笔，严禁把 5 个同时叠在一屏里！

---

## 1. `BorderBeam` · 纯 CSS 镂空流光边框（AI 输入框 / 核心焦点卡）

```css
/* 前提：全局已声明 @property --beam-angle { syntax: "<angle>"; initial-value: 0deg; inherits: false; } */
.beam-wrap { position: relative; border-radius: 22px; padding: 2px; background: var(--glass-stroke); }
.beam-wrap::before {
  content: ""; position: absolute; inset: 0; border-radius: inherit; padding: 2px; pointer-events: none;
  background: conic-gradient(from var(--beam-angle), transparent 160deg, var(--beam-c1) 252deg, var(--beam-c2) 308deg, var(--beam-c3) 348deg, transparent 360deg);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  animation: beamSpin 3.4s linear infinite;
}
.beam-wrap.is-paused::before { animation-play-state: paused; opacity: 0; }
.beam-inner { border-radius: 20px; padding: 14px 16px; background: var(--glass-fill-strong); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); }
@keyframes beamSpin { from { --beam-angle: 0deg; } to { --beam-angle: 360deg; } }
```

---

## 2. `ThinkingOrb` · 零 WebGL 纯 2D Canvas 伪 3D 斐波那契粒子球（AI 思考态）

```html
<canvas id="thinkingOrb" width="132" height="132" style="width:66px;height:66px;display:block;"></canvas>
```
```js
(() => {
  const c = document.getElementById("thinkingOrb");
  if (!c) return;
  const ctx = c.getContext("2d");
  const isReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hash = (i, s) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
  const proj = (x, y, z, yaw, pitch, cx, cy, s) => {
    const x1 = x * Math.cos(yaw) - z * Math.sin(yaw), z1 = x * Math.sin(yaw) + z * Math.cos(yaw);
    const y2 = y * Math.cos(pitch) - z1 * Math.sin(pitch), z2 = y * Math.sin(pitch) + z1 * Math.cos(pitch);
    return [cx + x1 * s, cy + y2 * s, z2];
  };
  const orbits = Array.from({ length: 10 }, (_, idx) => {
    const h1 = hash(idx, 1.7), h2 = hash(idx, 5.2), h3 = hash(idx, 8.9);
    const ro = 0.48 + 0.5 * h1, th = h1 * Math.PI * 2, phi = Math.acos(2 * h2 - 1);
    const nx = Math.sin(phi) * Math.cos(th), ny = Math.cos(phi), nz = Math.sin(phi) * Math.sin(th);
    let ux = -ny, uy = nx, uz = 0; const ul = Math.max(1e-6, Math.hypot(ux, uy)); ux /= ul; uy /= ul;
    return { ro, ux, uy, uz, vx: ny * uz - nz * uy, vy: nz * ux - nx * uz, vz: nx * uy - ny * ux, speed: (0.45 + 0.7 * h3) * (h3 > 0.5 ? 1 : -1), phase: h2 * 6 };
  });
  let visible = true, raf = null;
  const draw = (ts) => {
    const t = isReduced() ? 1.2 : ts * 0.001, w = c.width, cx = w / 2, cy = w / 2, R = w * 0.4;
    ctx.clearRect(0, 0, w, w);
    const dots = [];
    for (const o of orbits) {
      for (let k = 0; k < 14; k++) {
        const a = (k / 14) * Math.PI * 2;
        const [px, py, z] = proj((o.ux * Math.cos(a) + o.vx * Math.sin(a)) * o.ro, (o.uy * Math.cos(a) + o.vy * Math.sin(a)) * o.ro, (o.uz * Math.cos(a) + o.vz * Math.sin(a)) * o.ro, t * 0.25, 0.32, cx, cy, R);
        dots.push({ x: px, y: py, z, r: 0.9, a: 0.2 + 0.2 * ((z + 1) / 2) });
      }
      for (let m = 0; m < 2; m++) {
        const a = t * o.speed + m * Math.PI + o.phase;
        const [px, py, z] = proj((o.ux * Math.cos(a) + o.vx * Math.sin(a)) * o.ro, (o.uy * Math.cos(a) + o.vy * Math.sin(a)) * o.ro, (o.uz * Math.cos(a) + o.vz * Math.sin(a)) * o.ro, t * 0.25, 0.32, cx, cy, R);
        const d = (z + 1) / 2;
        dots.push({ x: px, y: py, z, r: 1.7 + 1.8 * d, a: 0.45 + 0.55 * d });
      }
    }
    dots.sort((a, b) => a.z - b.z);
    for (const d of dots) { ctx.fillStyle = `rgba(255,255,255,${d.a.toFixed(2)})`; ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill(); }
    if (visible && !isReduced()) raf = requestAnimationFrame(draw);
    else raf = null;
  };
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible && !raf) raf = requestAnimationFrame(draw); }, { threshold: 0.05 }).observe(c);
  raf = requestAnimationFrame(draw);
})();
```

---

## 3. `DistortionWaves` · 指针阻尼同心水波折射（衰减归零自动停帧）

```html
<div id="rippleBox" style="position:relative;overflow:hidden;">
  <canvas id="rippleCanvas" width="600" height="360" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;"></canvas>
</div>
```
```js
(() => {
  const box = document.getElementById("rippleBox");
  const c = document.getElementById("rippleCanvas");
  if (!box || !c) return;
  const ctx = c.getContext("2d");
  const isReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const waves = [];
  let raf = null, lastAt = 0;
  const step = () => {
    ctx.clearRect(0, 0, c.width, c.height);
    for (let i = waves.length - 1; i >= 0; i--) {
      const w = waves[i]; w.r += 3.6; w.a *= 0.94;
      if (w.a < 0.02) { waves.splice(i, 1); continue; }
      ctx.strokeStyle = `rgba(255,255,255,${w.a.toFixed(3)})`; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2); ctx.stroke();
    }
    raf = waves.length ? requestAnimationFrame(step) : null;
  };
  box.addEventListener("pointermove", (e) => {
    if (isReduced()) return;
    const now = performance.now(); if (now - lastAt < 90) return; lastAt = now;
    const r = box.getBoundingClientRect();
    waves.push({ x: (e.clientX - r.left) * (c.width / r.width), y: (e.clientY - r.top) * (c.height / r.height), r: 6, a: 0.72 });
    if (!raf) raf = requestAnimationFrame(step);
  });
})();
```

---

## 4. `MetalFx` · 光标角度动态拉丝钛金属标牌（顶栏版本签 / 旗舰硬件徽章）

```css
.metal-badge {
  --metal-deg: 125deg; --mx: 50%; --my: 50%;
  display: inline-flex; align-items: center; gap: 6px; padding: 5px 13px; border-radius: 999px;
  font-size: 12px; font-weight: 700; letter-spacing: 0.06em; color: #1A1D22;
  background:
    radial-gradient(120px circle at var(--mx) var(--my), rgba(255,255,255,0.88), transparent 65%),
    linear-gradient(var(--metal-deg), #CBD2DC 0%, #F4F6F9 38%, #9AA4B2 64%, #E8ECF2 100%);
  border: 1px solid rgba(255, 255, 255, 0.8);
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.9);
}
[data-theme="dark"] .metal-badge {
  color: #F5F5F7;
  background:
    radial-gradient(120px circle at var(--mx) var(--my), rgba(255,255,255,0.28), transparent 65%),
    linear-gradient(var(--metal-deg), #272A33 0%, #434857 40%, #171920 68%, #343946 100%);
  border-color: rgba(255, 255, 255, 0.22);
}
```
```js
(() => {
  const badges = Array.from(document.querySelectorAll(".metal-badge"));
  if (!badges.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  badges.forEach(el => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      const deg = (Math.atan2(y - r.height / 2, x - r.width / 2) * 180 / Math.PI) + 90;
      el.style.setProperty("--metal-deg", `${deg.toFixed(1)}deg`);
      el.style.setProperty("--mx", `${x.toFixed(0)}px`);
      el.style.setProperty("--my", `${y.toFixed(0)}px`);
    });
  });
})();
```

---

## 5. `ImgFx` · 极客感像素矩阵逐格溶解显影（图片 / 预览盒入场替代白框闪现）

```html
<div class="imgfx-slot" id="imgfxSlot" style="position:relative;aspect-ratio:16/10;border-radius:18px;overflow:hidden;">
  <img src="..." alt="预览图" style="width:100%;height:100%;object-fit:cover;display:block;" />
  <canvas id="imgfxCover" width="320" height="200" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;"></canvas>
</div>
```
```js
(() => {
  const slot = document.getElementById("imgfxSlot");
  const c = document.getElementById("imgfxCover");
  if (!slot || !c) return;
  const ctx = c.getContext("2d");
  const isReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cols = 16, rows = 10, cw = c.width / cols, ch = c.height / rows;
  const phases = Array.from({ length: cols * rows }, (_, i) => ((Math.sin(i * 78.233) * 43758.5453) % 1 + 1) % 1);
  let played = false;
  const runDissolve = () => {
    if (played) return;
    played = true;
    if (isReduced()) { ctx.clearRect(0, 0, c.width, c.height); return; }
    const t0 = performance.now(), dur = 760;
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      ctx.clearRect(0, 0, c.width, c.height);
      const dark = document.documentElement.getAttribute("data-theme") === "dark";
      ctx.fillStyle = dark ? "#141720" : "#DCE2E9";
      for (let r = 0; r < rows; r++) {
        for (let col = 0; col < cols; col++) {
          const threshold = phases[r * cols + col] * 0.65 + (col / cols) * 0.35;
          if (p < threshold) ctx.fillRect(col * cw, r * ch, cw + 0.5, ch + 0.5);
        }
      }
      if (p < 1) requestAnimationFrame(step);
      else ctx.clearRect(0, 0, c.width, c.height);
    };
    requestAnimationFrame(step);
  };
  new IntersectionObserver((es, obs) => { if (es[0].isIntersecting) { runDissolve(); obs.disconnect(); } }, { threshold: 0.15 }).observe(slot);
})();
```
