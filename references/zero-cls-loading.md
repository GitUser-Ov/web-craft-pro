# 工程级无缝加载、防外链裂图与人本兜底（95 → 99 分 · V3.3）

> **给所有模型的双铁律**：
> 1. **严禁白屏居中转圈让文字跳飞！** 所有异步媒体必须锁死 `aspect-ratio` + `260ms` 快网防闪 + `Blur-up` 柔焦合焦（全程 `CLS = 0.000`）；
> 2. **严禁凭空编造失效外部图片 URL！** 没有用户提供的真实本地图片时，**绝不手写 `https://images.unsplash.com/photo-...` 等易 404/断网的假链接**，一律改用高精内联 SVG 场景图（或 SVG DataURL）、Canvas 视觉或真实可交互微型 UI 预览，确保离线双击打开 **0 裂图**！

---

## 1. 无缝加载四件套直抄代码（CSS + 自包含 JS 状态机）

```css
.top-load-bar {
  position: fixed; top: 0; left: 0; height: 2px; width: 0; z-index: 999;
  background: var(--accent); transition: width 320ms var(--ease-out), opacity 280ms ease;
}

/* 铁律：所有图片与媒体槽必须写死 aspect-ratio，彻底消灭 CLS！ */
.hero-media-slot {
  position: relative; width: 100%; aspect-ratio: 16 / 9;
  border-radius: 22px; overflow: hidden; background: var(--skeleton-base);
}

.sk-box { position: relative; overflow: hidden; border-radius: 12px; background: var(--skeleton-base); }
.sk-box::after {
  content: ""; position: absolute; inset: 0; transform: translateX(-100%);
  background: linear-gradient(90deg, transparent, var(--skeleton-shine), transparent);
  animation: skShimmer 1.4s var(--ease-out) infinite;
}
@keyframes skShimmer { to { transform: translateX(100%); } }

/* Blur-up 图片柔焦合焦 */
.progressive-img {
  width: 100%; height: 100%; object-fit: cover; display: block;
  opacity: 0; filter: blur(14px); transform: scale(1.03);
  transition: opacity 420ms ease, filter 520ms var(--ease-out), transform 520ms var(--ease-out);
}
.progressive-img.is-loaded { opacity: 1; filter: blur(0); transform: scale(1); }

/* 全局系统级防晕动效降级（必须保留！） */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
  .progressive-img { filter: none !important; transform: none !important; opacity: 1 !important; }
}
```

```js
/**
 * 0 CLS 加载控制器：
 * - < 260ms 极速返回：完全不闪骨架屏，直接平滑呈现
 * - >= 260ms：无缝切入 1:1 骨架 → 文字先到原地淡入 → 图片 Blur-up 合焦（0.0 px 位移）
 */
async function loadWithZeroCLS({ fetchData, onShowSkeleton, onTextReady, imgEl, imgUrl }) {
  let skeletonShown = false;
  const flashGuard = setTimeout(() => { skeletonShown = true; onShowSkeleton?.(true); }, 260);
  try {
    const data = await fetchData();
    clearTimeout(flashGuard);
    if (skeletonShown) onShowSkeleton?.(false);
    onTextReady(data);
    if (imgEl && imgUrl) {
      const done = () => imgEl.classList.add("is-loaded");
      imgEl.addEventListener("load", done, { once: true });
      imgEl.src = imgUrl;
      if (imgEl.complete) done();
    }
  } catch (err) {
    clearTimeout(flashGuard);
    onShowSkeleton?.(false);
    console.error("Zero-CLS load failed:", err);
  }
}
```

---

## 2. AI 产品专属流式体验（Token Streaming + 可折叠思考 + 停止按钮）
凡网页含 AI 对话或内容生成框，严禁干等 8 秒后一整坨吐出：
1. 发送瞬间点亮 `BorderBeam` 流光或轻量 `ThinkingOrb`；
2. 展示可折叠的简短思考耗时提示；
3. 逐字流式渲染正文，提交键翻转为显眼的 **`■ 停止生成`** 按钮允许随时中断。
