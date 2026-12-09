# React / Next.js + Tailwind 落地护栏（V3.3）

> 当你在 **Cursor / Claude Code / Trae / Antigravity** 中开发 React、Next.js 或 Vite + Tailwind 项目时，严禁把纯 HTML 里的 `document.getElementById` 和顶层 `window.addEventListener` 直接裸贴进组件！请遵守以下 5 条工程护栏：

---

## 1. 全局令牌与 `@property` 统一放 `globals.css`
- 将 [visual-tokens.md](./visual-tokens.md) 中的 `@property --beam-angle`、`:root`、`[data-theme="dark"]`、`html`、`body { background: transparent }`、`.ambient-mesh` 与 `@media (prefers-reduced-motion: reduce)` 完整放入 `src/app/globals.css`（或 `src/index.css`）。
- Tailwind v3/v4 项目直接在 `className` 里用任意值调用令牌，例如：`bg-[var(--surface-modal)] border-[var(--glass-stroke)] text-[var(--text-primary)]`，**严禁写死 `bg-white` 导致暗黑模式穿帮**！

## 2. Next.js App Router 客户端指令与 SSR 防护
- 凡涉及 `window`、`IntersectionObserver`、`requestAnimationFrame`、`matchMedia` 或 Canvas 的动效组件，顶部必须加 `'use client';`，且全部副作用必须包在 `useEffect(() => { ... }, [])` 内（绝不在组件渲染体内直接访问 `window`！）。

## 3. 100% 清理监听器、定时器与 `requestAnimationFrame`（零内存泄漏）
```tsx
'use client';
import { useEffect, useRef } from 'react';

export function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      el.classList.add('is-in');
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          el.classList.add('is-in');
          io.disconnect();
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );
    io.observe(el);
    return () => io.disconnect(); // 必须清理！
  }, []);
  return ref;
}
```

## 4. `Sticky Navbar` 与 `Horizontal Scroll` 祖先链检查
- React 布局壳（如 `layout.tsx` / `<main>`）中**严禁在祖先节点写 Tailwind 的 `overflow-x-hidden`**，必须改为 **`overflow-x-clip`**，否则会瞬间杀死所有子组件的 `position: sticky`！

## 5. 图片 0 CLS 标准写法
- 使用 `next/image` 时务必填齐 `width` / `height` 或外层加 `aspect-[16/10] relative overflow-hidden` 配 `fill className="object-cover"`，并在 `onLoad` 时切换 `blur-0 scale-100 opacity-100` 实现零跳动 `Blur-up`！
