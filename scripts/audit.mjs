#!/usr/bin/env node
/**
 * Web Craft Pro V3.3 — Automated Apple Liquid Glass & Scroll Cinema Quality Auditor (14 Rules)
 *
 * Zero-dependency Node.js static auditor battle-tested across DeepSeek, Doubao, WorkBuddy, GPT, and Claude.
 *
 * Usage:
 *   node scripts/audit.mjs <path/to/index.html>
 */

import fs from "node:fs";
import path from "node:path";

const target = process.argv[2];
if (!target || target === "-h" || target === "--help") {
  console.log("Usage: node scripts/audit.mjs <file.html|file.tsx|file.css>");
  process.exit(target ? 0 : 1);
}

const fullPath = path.resolve(target);
if (!fs.existsSync(fullPath)) {
  console.error(`[ERROR] File not found: ${fullPath}`);
  process.exit(1);
}

const raw = fs.readFileSync(fullPath, "utf8");
// Strip CSS /* ... */ and HTML <!-- ... --> comments while preserving line numbers
const codeOnly = raw
  .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\r\n]/g, " "))
  .replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\r\n]/g, " "));
const lines = codeOnly.split(/\r?\n/);

function findLines(regex) {
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    if (regex.test(lines[i])) out.push(i + 1);
  }
  return out;
}

const findings = [];
let score = 100;

function addResult(level, id, title, penalty, detail, lineNums = []) {
  if (level !== "PASS") score = Math.max(0, score - penalty);
  findings.push({ level, id, title, penalty, detail, lineNums });
}

// R01. overflow-x: hidden kills position: sticky
const oxHiddenLines = findLines(/overflow-x\s*:\s*hidden|overflow-x-hidden/i);
if (oxHiddenLines.length > 0) {
  addResult("FAIL", "R01", "存在 overflow-x: hidden（会杀掉全页 position: sticky！）", 15, "改为 overflow-x: clip", oxHiddenLines);
} else {
  addResult("PASS", "R01", "未误用 overflow-x: hidden", 0, "sticky 安全");
}

// R02. body opaque background covering .ambient-mesh
const hasAmbient = /ambient-mesh/.test(codeOnly);
let badBodyBg = false;
const bodyBlocks = codeOnly.match(/(?:^|[}\r\n])\s*(?:html\s*,\s*)?body\s*\{([^}]*)\}/gi) || [];
for (const blk of bodyBlocks) {
  const bgMatch = blk.match(/(?<![a-z-])background(?:-color)?\s*:\s*([^;}\r\n]+)/i);
  if (bgMatch) {
    const val = bgMatch[1].trim().toLowerCase();
    if (val !== "transparent" && val !== "none" && val !== "initial" && val !== "inherit") {
      badBodyBg = true;
    }
  }
}
if (hasAmbient && badBodyBg) {
  addResult("FAIL", "R02", "body 写了不透明 background，会直接盖住 .ambient-mesh 背景氛围层！", 12, "background 仅写在 html 上，body 设为 background: transparent; position: relative; z-index: 0; 且 .ambient-mesh 设 z-index: -1");
} else {
  addResult("PASS", "R02", "环境背景层叠安全（未被 body 背景遮挡）", 0, "OK");
}

// R03. AI Taste 1.0 purple-pink neon gradient
const purplePinkLines = findLines(/#7c3aed|#ec4899|#a855f7|from-purple-.*to-pink/i);
if (purplePinkLines.length > 0) {
  addResult("FAIL", "R03", "命中土味 AI 1.0 紫粉配色（#7C3AED / #EC4899）", 12, "改用 5 大平权行业色板", purplePinkLines);
} else {
  addResult("PASS", "R03", "无 AI 味 1.0 紫粉渐变", 0, "OK");
}

// R04. Fake placeholder stats (99.9%, 10x, Lorem ipsum)
const fakeStatLines = findLines(/99\.9%|10x\s|10倍|lorem ipsum|100,000\+/i);
if (fakeStatLines.length > 0) {
  addResult("FAIL", "R04", "命中预制菜假数据（99.9% / 10x / Lorem）", 10, "替换为真实可信的工程/业务数据", fakeStatLines);
} else {
  addResult("PASS", "R04", "无 99.9% / Lorem 假数据", 0, "OK");
}

// R05. Emoji used as UI icons
const emojiLines = findLines(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/u);
if (emojiLines.length > 0) {
  addResult("FAIL", "R05", `发现 ${emojiLines.length} 行包含 Emoji（禁止用 Emoji 当图标）`, 8, "替换为简洁线性 SVG 图标", emojiLines.slice(0, 6));
} else {
  addResult("PASS", "R05", "0 个 Emoji 图标（纯矢量合规）", 0, "OK");
}

// R06. Closed-source system font blacklist
const fontLines = findLines(/Microsoft YaHei|PingFang|SF Pro|SF Mono|Segoe UI|Consolas|Helvetica Neue|SimHei|SimSun|Arial|Times New Roman/i);
if (fontLines.length > 0) {
  addResult("FAIL", "R06", "命中闭源系统字体回退黑名单", 10, '仅保留 "Noto Sans SC", "Source Han Sans SC", sans-serif（或 Noto Serif SC）', fontLines.slice(0, 6));
} else {
  addResult("PASS", "R06", "100% 开源思源字体合规", 0, "OK");
}

// R07. Dark mode hardcoded white modal / card leak
const darkBlockMatch = codeOnly.match(/\[data-theme=["']dark["']\][\s\S]*$/i);
const modalWhiteLines = findLines(/(?:\.modal|\.dialog|\.drawer)[^}]*background(?:-color)?\s*:\s*(?:white|#fff\b|#ffffff\b)/i);
if (modalWhiteLines.length > 0) {
  addResult("FAIL", "R07", "检测到弹窗硬编码纯白背景（暗黑模式会穿帮！）", 12, "改为 background: var(--surface-modal)", modalWhiteLines);
} else if (!darkBlockMatch && /data-theme/i.test(codeOnly)) {
  addResult("WARN", "R07", "有主题属性但未检测到 [data-theme=\"dark\"] 语义令牌块", 6, "补齐暗黑语义变量");
} else {
  addResult("PASS", "R07", "弹窗与暗色语义令牌零白底穿帮", 0, "OK");
}

// R08. prefers-reduced-motion accessibility fallback
if (!/prefers-reduced-motion\s*:\s*reduce/i.test(codeOnly)) {
  addResult("FAIL", "R08", "缺少 @media (prefers-reduced-motion: reduce) 防晕动效降级", 8, "参考 references/zero-cls-loading.md 补齐降级规则");
} else {
  addResult("PASS", "R08", "已具备 prefers-reduced-motion 无障碍降级", 0, "OK");
}

// R09. Fabricated Unsplash external image URLs
const unsplashLines = findLines(/images\.unsplash\.com|source\.unsplash\.com/i);
if (unsplashLines.length > 0) {
  addResult("WARN", "R09", "包含外部 Unsplash 图片链接（离线或失效易导致裂图）", 6, "无本地真图时改用内联高精 SVG / Canvas / 真实微型 UI 预览", unsplashLines.slice(0, 5));
} else {
  addResult("PASS", "R09", "无易裂外部图床链接", 0, "OK");
}

// R10. Zero-CLS aspect-ratio check
const hasImg = /<img\b/i.test(codeOnly);
const hasAspect = /aspect-ratio|aspect-\[/i.test(codeOnly);
if (hasImg && !hasAspect) {
  addResult("WARN", "R10", "页面包含 <img> 但未检测到 aspect-ratio 宽高比锁定", 6, "给所有媒体容器锁死 aspect-ratio 防 CLS 跳动");
} else {
  addResult("PASS", "R10", hasAspect ? "已锁定 aspect-ratio 防布局偏移" : "无裸露异步图片占位风险", 0, "OK");
}

// R11. Anti-template repeat(3, 1fr) / grid-cols-3
const repeat3Lines = findLines(/repeat\s*\(\s*3\s*,\s*1fr\s*\)|grid-cols-3/i);
if (repeat3Lines.length > 0) {
  addResult("WARN", "R11", "检测到等宽三列布局（repeat(3,1fr) / grid-cols-3）", 8, "优先改用 1.22fr 1.22fr 1fr 非对称 Bento 或 0.92fr 1.16fr 0.92fr 展台", repeat3Lines.slice(0, 5));
} else {
  addResult("PASS", "R11", "已打破等宽三列预制菜布局", 0, "OK");
}

// R12. Per-Viewport Hero Motion Discipline (Base craft like StickyNavbar / ScrollReveal do NOT eat hero budget!)
const baseCraft = [];
if (/site-nav|nav-pill|nav-editorial|nav-swiss|is-compact/i.test(codeOnly)) baseCraft.push("StickyNavbar");
if (/reveal-item|scroll-reveal/i.test(codeOnly)) baseCraft.push("ScrollReveal");

const heroEffects = [];
if (/preloader|pre-bloom|curtain-intro|boot-intro|lens-intro|wipe-intro/i.test(codeOnly)) heroEffects.push("IntroAnimation");
if (/px-outer|px-sticky|ui-depth-stage|typo-depth-sec|parallax/i.test(codeOnly)) heroEffects.push("ParallaxScroll");
if (/mega-panel|mega-backdrop/i.test(codeOnly)) heroEffects.push("HoverMegaMenu");
if (/marquee-track/i.test(codeOnly)) heroEffects.push("Marquee");
if (/mask-outer|mask-scene-b/i.test(codeOnly)) heroEffects.push("DUOMaskReveal");
if (/hscroll-outer|hscroll-track/i.test(codeOnly)) heroEffects.push("HorizontalScroll");
if (/story-road-wrap|storyRoadPath|spine-story|circuit-wrap/i.test(codeOnly)) heroEffects.push("Scrollytelling");
if (/beam-wrap|beamSpin|beam-shell/i.test(codeOnly)) heroEffects.push("BorderBeam");
if (/thinkingOrb/i.test(codeOnly)) heroEffects.push("ThinkingOrb");
if (/rippleCanvas|DistortionWaves/i.test(codeOnly)) heroEffects.push("DistortionWaves");

if (heroEffects.length > 6) {
  addResult("WARN", "R12", `强动效主角偏多：检测到 ${heroEffects.length} 项（${heroEffects.join(", ")}）`, 8, "请遵守「一屏一主角」，将全页强主角控制在 2–5 项并分布在不同屏幕，避免同屏叠罗汉！");
} else if (heroEffects.length === 0) {
  addResult("WARN", "R12", `未检测到核心滚轮/活体主角动效（当前仅有底座：${baseCraft.join(", ") || "无"}）`, 6, "避免退回静态 PPT！建议至少启用 2 个分屏核心大招（如 Parallax 视差 + iPhone DUO 模糊卷帘 + Scrollytelling / ThinkingOrb）");
} else {
  addResult("PASS", "R12", `一屏一主角动效达标（底座：${baseCraft.join(", ") || "无"} | 核心主角 ${heroEffects.length} 项：${heroEffects.join(", ")}）`, 0, "既有电影感竞争力又克制不叠罗汉");
}

// R13. Render-blocking Google Fonts @import check (stalls first paint offline / in CN)
const gfImportLines = findLines(/@import\s+url\([^)]*fonts\.googleapis\.com/i);
if (gfImportLines.length > 0) {
  addResult("WARN", "R13", "检测到阻塞首屏渲染的 Google Fonts @import", 4, "国内或离线环境易卡顿 20–30 秒，请直接依赖本地思源字体栈并移除阻塞 @import", gfImportLines);
} else {
  addResult("PASS", "R13", "无阻塞首屏渲染的外部字体 @import（秒开安全）", 0, "OK");
}

// R14. Inline SVG hardcoded bright white shapes on dark-theme-capable pages
const hasDarkTheme = /\[data-theme=["']dark["']\]/i.test(codeOnly);
const svgWhiteRectLines = [];
if (hasDarkTheme) {
  const svgMatches = codeOnly.match(/<svg[\s\S]*?<\/svg>/gi) || [];
  let hasHardWhiteSvgShape = false;
  for (const s of svgMatches) {
    if (/<(?:rect|circle|polygon)\b[^>]*\bfill\s*=\s*["'](?:#fff|#ffffff|white|#f8fafc|#f5f5f5)["']/i.test(s)) {
      hasHardWhiteSvgShape = true;
      break;
    }
  }
  if (hasHardWhiteSvgShape) {
    svgWhiteRectLines.push(...findLines(/<(?:rect|circle|polygon)\b[^>]*\bfill\s*=\s*["'](?:#fff|#ffffff|white|#f8fafc|#f5f5f5)["']/i));
  }
}
if (svgWhiteRectLines.length > 0) {
  addResult("WARN", "R14", "暗色模式页面中存在内联 SVG 硬编码纯白填充块", 4, "给 SVG 图形块改用 fill=\"var(--surface-card)\" 或 .svg-surface 类，防止切暗黑时出现突兀白块", svgWhiteRectLines.slice(0, 5));
} else {
  addResult("PASS", "R14", "内联 SVG 暗色语义适配干净（无硬编码白块）", 0, "OK");
}

const failCount = findings.filter(f => f.level === "FAIL").length;
const warnCount = findings.filter(f => f.level === "WARN").length;

console.log(`\n=== Web Craft Pro V3.3 · 网页质量体检报告 ===`);
console.log(`文件：${fullPath}`);
console.log(`综合得分：${score} / 100   |   FAIL: ${failCount}   |   WARN: ${warnCount}\n`);

for (const f of findings) {
  const icon = f.level === "PASS" ? "[PASS]" : f.level === "WARN" ? "[WARN]" : "[FAIL]";
  const loc = f.lineNums.length ? ` (行 ${f.lineNums.join(", ")})` : "";
  console.log(`${icon} ${f.id} ${f.title}${loc}`);
  if (f.level !== "PASS") {
    console.log(`       -> 建议：${f.detail}`);
  }
}

console.log("");
if (failCount === 0 && score >= 92) {
  console.log("✅ 结论：通过 Web Craft Pro V3.3 交付门禁（95–99 分苹果液态玻璃 × 滚轮电影感就绪）！");
  process.exit(0);
} else {
  console.log("⚠️ 结论：未通过严格交付门禁，请按上方 [FAIL]/[WARN] 建议修复后再复检！");
  process.exit(failCount > 0 ? 2 : 0);
}
