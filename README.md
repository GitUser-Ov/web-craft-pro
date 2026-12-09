# Web Craft Pro V3.3 · 把 AI 网页打磨到 99 分苹果液态玻璃 × 滚轮电影感的三级手术 Skill

> **作者**：JamesMaker（希望 AI 帮到每一个普通人）  
> **专精定位**：不摊大饼，先把一套 **「反泛白苹果液态玻璃（Apple Liquid Glass 80/20）× Apple Pro 深钛黑」** 与 **苹果官网级滚轮电影感** 做到 100 分极致！  
> **实测验证**：已经过 **DeepSeek / 豆包 2.1 Pro / WorkBuddy / GPT / Claude** 真机同题盲测打磨，全部 `audit.mjs 100/100` 零报错直出苹果发布会级质感！

---

## 🖼️ 实机渲染效果一览（单文件 HTML，离线双击秒开）

### 1. 反泛白苹果液态玻璃 80/20 × `165vh` 三层推镜视差
![反泛白苹果液态玻璃首屏实机渲染](./assets/preview-liquid-glass.png)

### 2. 王牌 `iPhone DUO` 翻盖渐进高斯模糊卷帘（往下滚：上层模糊微缩，下层圆角掀开）
![iPhone DUO 翻盖模糊卷帘 50% 实机渲染](./assets/preview-duo-blur-curtain.png)

### 3. Apple Pro 深钛黑 × `Libraries.dev` 纯 2D 伪 3D `ThinkingOrb`
![Apple Pro 深钛黑与 ThinkingOrb 实机渲染](./assets/preview-dark-orb.png)

---

## ✨ 为什么需要 Web Craft Pro V3.2？

现在的 AI 写网页早已过了紫粉霓虹的“AI 味 1.0”，却普遍掉进 **「AI 味 2.0 预制菜」**——惨白灰底、等宽三列死白卡、`99.9% / 10x` 假数据、一滚像 PPT、一加载大图把正文顶飞。

**Web Craft Pro V3.3** 采用 **「极致苹果液态玻璃 + 滚轮电影感核心大招 + 一装一融 + 14 项自动体检」** 架构：

1. **极致苹果液态玻璃 × 深钛黑双模式**：
   - 亮色：`#DCE3EC` 四色光学弥散底板 + 80% 厚切液态玻璃（双层折光棱边 + 132° 镜面光泽薄膜 + 指针镜面光斑跟随）+ 20% 翡翠/琥珀/玫瑰宝石色场；
   - 暗色：`#050608` Apple Pro 深钛黑 + 顶部 1px 强微光边 + 温润香槟钛金 `#E2D4B7`，零白底弹窗与 SVG 穿帮。
2. **一装（联动 `ui-ux-pro-max-skill`）**：
   - 尊重上游 MIT 开源协议，通过 `scripts/setup.mjs` 自动检测本地是否已装 [ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)；已装则自动叠加 **3 道避坑护栏**，未装则征求同意一键安装或零依赖独立出片。
3. **一融（内置 `Libraries.dev` 5 大活体微交互）**：
   - 完整 MIT 致谢并内置 [Libraries.dev](https://github.com/Jakubantalik/Libraries.dev) 5 大招牌轻量组件（`BorderBeam` / `ThinkingOrb` / `DistortionWaves` / `MetalFx` / `ImgFx`）零依赖直抄源码。
4. **「一屏一主角」滚轮电影感核心竞争力（绝不退回静态 PPT！）**：
   - `Sticky Navbar` 液态玻璃收缩与 `Scroll Reveal` 柔焦渐显作为**标配呼吸底座不占主角名额**；
   - 按「每屏 `≤ 1` 个强主角、整页 2–5 个分屏大招」编排：**真·滚轮多层推镜视差（`165vh`）** + **王牌 `iPhone DUO` 翻盖渐进模糊卷帘（`220vh`，往下滚上层模糊退隐、下层圆角掀开）** + **滚轮动态叙事（`Scrollytelling` / `Horizontal Scroll`）** + `Libraries.dev` 活体组件！
5. **14 项 1 秒自动化体检（`scripts/audit.mjs`）**：
   - 交付前 1 秒自动查出 `overflow-x: hidden` 杀吸顶、`body` 盖住散景层、暗黑白底穿帮、暗色 SVG 白块、阻塞型 Google Fonts、闭源字体、假数据与动效超标！

---

## 📦 仓库结构

```text
web-craft-pro/
├── README.md                        ← 完整开源说明与实机效果预览
├── LICENSE                          ← MIT 开源协议与上游 MIT 致谢
├── SKILL.md                         ← Agent Skill 入口总纲（V3.3 苹果液态玻璃 × 滚轮电影感满血版）
├── STANDALONE_PROMPT.md             ← 🌟 网页版 DeepSeek / 豆包 / ChatGPT 一键复制版
├── assets/                          ← 实机渲染门面预览图
├── scripts/
│   ├── setup.mjs                    ← 自动检测 / 征求同意安装 ui-ux-pro-max + 去 AI 词脱敏命令
│   └── audit.mjs                    ← 1 秒网页质量自动化体检脚本（14 项硬核指标）
└── references/
    ├── visual-tokens.md             ← 极致苹果液态玻璃 80/20 × Apple Pro 深钛黑令牌 + 镜面光斑 + 非对称骨架
    ├── motion-vocabulary.md         ← 9 大经典动效（真滚轮推镜视差 / iPhone DUO 模糊卷帘 / A·B·C 变体，100% 自包含）
    ├── libraries-dev-kits.md        ← Libraries.dev 5 大活体微交互零依赖源码（MIT 致谢）
    ├── zero-cls-loading.md          ← 1:1 骨架屏 + 260ms 防闪 + Blur-up + 禁编造外链图铁律
    └── react-tailwind-guide.md      ← React / Next.js + Tailwind 零 SSR 报错与零监听泄漏护栏
```

---

## 🚀 3 分钟上手

### 方式 A · 网页版 DeepSeek / 豆包 / ChatGPT / Kimi（0 安装！）
1. 打开 **[STANDALONE_PROMPT.md](./STANDALONE_PROMPT.md)** 全选复制；
2. 改掉最底部的 `【我的网页需求】`；
3. 把生成的完整代码保存为 `index.html`，双击即离线秒开！

### 方式 B · Antigravity / Claude Code / DSH / WorkBuddy
1. 克隆本仓库到你的 `.agents/skills/`（或 `.claude/skills/`）目录：
   ```bash
   git clone https://github.com/GitUser-Ov/web-craft-pro.git
   ```
2. （可选）检查并联动 `ui-ux-pro-max-skill`：
   ```bash
   node web-craft-pro/scripts/setup.mjs --check
   node web-craft-pro/scripts/setup.mjs --install
   ```
3. 生成后跑 1 秒体检：
   ```bash
   node web-craft-pro/scripts/audit.mjs path/to/index.html
   ```

### 方式 C · Cursor / Trae / Windsurf / Cline
将 `web-craft-pro/` 放进项目目录，对话里 `@web-craft-pro/SKILL.md` 即可。

---

## 🎯 液态玻璃动效变体点菜速查

| 动效类别 | 变体 A（经典叙事） | 变体 B（苹果官网首选 · 不撞脸） | 变体 C（旗舰硬件 / 发布会） |
| :--- | :--- | :--- | :--- |
| **`Intro Animation`** | 1A 路径描边圆弧 | **1B 液态玻璃镜头合焦（`Lens Focus`）** | **1C 深钛黑 1px 光棱拉升** |
| **`Parallax Scroll`** | 2A 四色光雾景深 | **2B 液态玻璃软件 UI Z 轴悬空** | **2C 巨幅玻璃水印字** |
| **`Scrollytelling`** | 9A 居中 S 弯光点 | **9B 左 1px 流光标尺 + 右 Sticky 玻璃画板** | — |
| **常驻轻效与活体** | `Sticky Navbar` · `Hover Mega Menu` · `Scroll Reveal` · `Marquee` · `iPhone DUO 模糊卷帘` · `Horizontal Scroll` · `BorderBeam` · `ThinkingOrb` · `DistortionWaves` · `.glass-specular` |

---

## 🙏 开源致谢

- 设计秩序与行业规则检索联动致谢：[nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)（MIT License）
- 轻量活体微交互组件灵感致谢：[Jakubantalik/Libraries.dev](https://github.com/Jakubantalik/Libraries.dev)（MIT License）

如果这套 Skill 帮你的网页真正做出了苹果液态玻璃质感，欢迎点一颗 **Star ⭐**，下期 **《AI 实战 · LAB 02 · 手机 App 彻底摆脱套壳感》** 见！
