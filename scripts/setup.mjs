#!/usr/bin/env node
/**
 * Web Craft Pro V3.3 — Upstream Companion Detector & Opt-In Installer
 *
 * Implements the "一装一融" open-source architecture:
 * - Detects whether MIT-licensed `ui-ux-pro-max-skill` is already installed locally.
 * - NEVER installs anything silently; only installs when explicitly invoked with `--install`.
 * - Provides `--safe-query "<text>"` to strip "AI" trigger words that cause BM25 purple-pink fallback.
 *
 * Usage:
 *   node scripts/setup.mjs --check
 *   node scripts/setup.mjs --safe-query "独立开发者 AI 效率工具"
 *   node scripts/setup.mjs --install [--dir "<target-skills-dir>"]
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, "..");

function parseArgs(argv) {
  const opts = { check: false, install: false, dir: "", safeQuery: "", help: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--check" || a === "-c") opts.check = true;
    else if (a === "--install") opts.install = true;
    else if (a === "--dir") opts.dir = argv[++i] || "";
    else if (a === "--safe-query") opts.safeQuery = argv[++i] || "";
    else if (a === "-h" || a === "--help") opts.help = true;
  }
  if (!opts.check && !opts.install && !opts.safeQuery) opts.check = true;
  return opts;
}

function findUiUxProMax() {
  const cwd = process.cwd();
  const home = os.homedir();
  const siblingSkills = path.resolve(SKILL_ROOT, "..");
  const candidates = [
    path.join(siblingSkills, "ui-ux-pro-max"),
    path.join(siblingSkills, "ui-ux-pro-max-skill"),
    path.join(cwd, ".agents", "skills", "ui-ux-pro-max"),
    path.join(cwd, ".claude", "skills", "ui-ux-pro-max"),
    path.join(cwd, ".cursor", "skills", "ui-ux-pro-max"),
    path.join(cwd, "ui-ux-pro-max-skill"),
    path.join(home, ".agents", "skills", "ui-ux-pro-max"),
    path.join(home, ".claude", "skills", "ui-ux-pro-max"),
    path.join(home, ".gemini", "config", "skills", "ui-ux-pro-max"),
  ];
  const relScripts = [
    path.join("scripts", "search.py"),
    path.join("src", "ui-ux-pro-max", "scripts", "search.py"),
    path.join(".claude", "skills", "ui-ux-pro-max", "scripts", "search.py"),
  ];
  for (const base of candidates) {
    if (!fs.existsSync(base)) continue;
    for (const rel of relScripts) {
      const sp = path.join(base, rel);
      if (fs.existsSync(sp)) return { root: base, searchPy: sp };
    }
  }
  return null;
}

function detectPython() {
  for (const bin of ["python3", "python"]) {
    try {
      const ver = execFileSync(bin, ["--version"], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
      return { bin, ver };
    } catch {}
  }
  return null;
}

function sanitizeQuery(raw) {
  const stripped = raw
    .replace(/\b(ai|a\.i\.|llm|gpt|genai|artificial intelligence)\b/gi, " ")
    .replace(/人工智能|大模型|生成式/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return stripped || "developer workspace minimal";
}

function runCheck() {
  const found = findUiUxProMax();
  const py = detectPython();
  console.log("=== Web Craft Pro V3.3 · 环境探测 ===");
  console.log(`- Libraries.dev 5 大活体组件：已内置零依赖直抄版（MIT 致谢 -> references/libraries-dev-kits.md）`);
  console.log(`- 苹果液态玻璃 80/20 × Apple Pro 深钛黑极致双模式：就绪（references/visual-tokens.md）`);
  if (found) {
    console.log(`- ui-ux-pro-max-skill：已检测到 -> ${found.root}`);
    console.log(`  search.py: ${found.searchPy}`);
    console.log(`  Python: ${py ? `${py.bin} (${py.ver})` : "未检测到 Python 3（仅可使用独立模式）"}`);
    console.log(`- 建议模式：叠加联动模式（Step 1 先用脱敏英文词调用 search.py，再执行三坑拦截 + Step 2~4）`);
  } else {
    console.log(`- ui-ux-pro-max-skill：未检测到本地安装`);
    console.log(`- 建议选项（请先征求用户确认，绝不静默安装）：`);
    console.log(`  [选项 A] 一键安装官方 MIT 仓：node "${path.join(SKILL_ROOT, "scripts", "setup.mjs")}" --install`);
    console.log(`  [选项 B] 免安装独立运行：直接使用本包苹果液态玻璃 × 深钛黑与全套滚轮电影感源码（95–99 分就绪）`);
  }
}

function runInstall(customDir) {
  const targetParent = customDir ? path.resolve(customDir) : path.resolve(SKILL_ROOT, "..");
  const destDir = path.join(targetParent, "ui-ux-pro-max");
  if (fs.existsSync(path.join(destDir, "scripts", "search.py"))) {
    console.log(`[SKIP] ui-ux-pro-max 已存在于 ${destDir}`);
    return;
  }
  const tmpClone = path.join(os.tmpdir(), `uipro-clone-${Date.now()}`);
  console.log(`[1/3] 正在从 GitHub 拉取官方 MIT 仓库 nextlevelbuilder/ui-ux-pro-max-skill ...`);
  try {
    execFileSync("git", ["clone", "--depth", "1", "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill.git", tmpClone], {
      stdio: "inherit",
    });
    const srcSkill = path.join(tmpClone, "src", "ui-ux-pro-max");
    if (!fs.existsSync(srcSkill)) {
      throw new Error("未在克隆仓库中找到 src/ui-ux-pro-max 目录，请改用官方 CLI：npx uipro-cli init");
    }
    console.log(`[2/3] 正在安装到 ${destDir} ...`);
    fs.mkdirSync(destDir, { recursive: true });
    fs.cpSync(srcSkill, destDir, { recursive: true });
    const licenseSrc = path.join(tmpClone, "LICENSE");
    if (fs.existsSync(licenseSrc)) fs.copyFileSync(licenseSrc, path.join(destDir, "LICENSE"));
    console.log(`[3/3] 安装完成！已就绪：${path.join(destDir, "scripts", "search.py")}`);
  } finally {
    if (fs.existsSync(tmpClone)) fs.rmSync(tmpClone, { recursive: true, force: true });
  }
}

const opts = parseArgs(process.argv.slice(2));
if (opts.help) {
  console.log("Usage:\n  node scripts/setup.mjs --check\n  node scripts/setup.mjs --safe-query \"<需求词>\"\n  node scripts/setup.mjs --install [--dir <skillsDir>]");
  process.exit(0);
}
if (opts.safeQuery) {
  const safe = sanitizeQuery(opts.safeQuery);
  const found = findUiUxProMax();
  const py = detectPython();
  console.log(`原始词：${opts.safeQuery}`);
  console.log(`脱敏词（防紫粉反杀）：${safe}`);
  console.log(`提示：若仍含中文，请进一步译为 3–4 个精准英文行业词（如 "developer notes workspace minimal"）`);
  if (found && py) {
    console.log(`可直接运行：\n  ${py.bin} "${found.searchPy}" "${safe}" --design-system`);
  }
  process.exit(0);
}
if (opts.install) {
  runInstall(opts.dir);
  process.exit(0);
}
runCheck();
