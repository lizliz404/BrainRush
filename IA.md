# IA.md — Information Architecture

> 实际代码位置写在这里，方便任何 Agent/人直接跳转；不重复 README 的接入清单。

## 1. 公开 URL 结构（静态站 + Worker）

| 路径 | 角色 | 索引策略 | 生成/渲染 |
| --- | --- | --- | --- |
| `/` | Hub 首页：纸面卡片网格（卡片封面 + 标题 + 单个 genre chip）、底部署名与像素植物 | index | `scripts/build-hub-seo.ts` → `dist/index.html`；React SSR `src/hub/HomePage.tsx` |
| `/<slug>/` | 每款游戏的规范店铺页（Brain Rush 为 `/rush/`），整屏 play stage | index、canonical | `dist/<slug>/index.html`；`src/hub/GamePage.tsx`；数据来自 `src/hub/game-facts.ts` + `game-content.ts` → `catalog.ts` |
| `/rush/` | Brain Rush 店铺页 = 直接挂载可玩壳（`mount: 'direct'`） | index | `renderRushDirectPage` + Vite 产物 `dist/play/rush/`（脚本/CSS/字体/图集同源） |
| `/play/rush/` | Brain Rush 的 noindex 可玩壳（SEO 用 `/rush/` 为规范 URL） | `X-Robots-Tag: noindex, follow` | Vite 输出 `dist/play/rush/index.html`；`index.html` → `index.tsx` → `src/web/main.ts` |
| `/play/<slug>/` | 其他游戏的可玩壳（iframe / 子服务 / 静态内嵌） | noindex | Worker `/play/<slug>/*` 代理或静态回退；见 `worker/index.ts` |
| `/games/<slug>.md` | 每款游戏的双语完整规格（Markdown 替代页） | index | `catalog.ts` 派生，`build-hub-seo.ts` 写出 |
| `/sitemap.xml` · `/robots.txt` · `/llms.txt` | 发现层 | — | 全部由 `catalog.ts` + `gameFacts` 派生（`llms.txt` 禁止手写清单/硬编码数量） |
| `/api/feedback` | 唯一写入接口：玩家主动提交反馈 → GitHub Issue / Telegram | — | `worker/index.ts` |

旧域名/旧路径（`legacyHosts`、`/<slug>/zh`、`/games/<slug>`、裸 `/<slug>` 与 `/play/<slug>`）在 Worker 里 301 到规范 URL；逻辑全部从 `src/hub/game-facts.ts` 派生。

## 2. 渠道壳（同一核心，不同平台方言）

| 渠道 | 目录 | 入口/配置 | 结构 |
| --- | --- | --- | --- |
| Web | 仓库根：`index.html`、`index.tsx`、`src/web/`、`vite.config.ts` | `/play/rush/`，base `/play/rush/` | `index.tsx` → `bootWebRush()` → `RushShellController`；懒加载 `services/wordService`、模态、调音面板、`audioCore`、游戏屏/模拟 |
| 微信小游戏 | `wechat-minigame/` | `wechat.config.json`；`npm run build:wechat` | 零 DOM 单包壳（`wechat-minigame/src/`），复用 `src/rush-shell/` + `src/game/`；语音/音频用 `wx.createWebAudioContext`（`src/canvas-kit/audioCore.ts`） |
| 抖音小站 | `douyin-xiaozhan/` | `openplay.json`：`detailEntry: scenes/detail.js`、`orientation/feedOrientation: portrait`、`customDetailEntryButton: true` | `index.html` + `main.js`（单入口/画布/安全区/生命周期/Ready/云存档/场景切换）→ `scenes/feed.js`（Feed 单击抢答 + 自绘主按钮）↔ 按需分包 `scenes/detail.js`（60 秒完整局，进入即开始）；共享 `shared.js`；核心经 `src/core.ts` esbuild 打包为 `brainrush-core.js` |
| Bilibili Toy | `bilibili-toy/` | `toy.config.json`；`npm run build:toy` | `index.html` + `src/main.ts`（`createToyBridge`），`RushShellController` 直接运行，`toyBridge` 提供云存档/安全区/排行榜/容器模式；`toy-kit/runtime` 为桥 |
| TapTap Play | `taptap-play/` | `game.json`、`.taptap-play.json`、`src/main.ts` | `FeedBridge`（`taptap-kit/runtime`）+ 自动演示/玩家局；`xd-i18n.js` 多语言壳；`createFeedBridge` 管理 Demo/开始/暂停/静音/状态上报 |

## 3. Brain Rush 运行时的界面信息架构

```
MENU (GameState.MENU)
├─ 顶部工具条：Settings 齿轮（Web/Toy/TapTap）或 好友榜/静音/调音（微信）
├─ 品牌标题 + 下划线 + 单行状态（最佳成绩 / 连击签到）
├─ 3D 主题方块 + 像素角色舞台（可拖动/点按；两侧/下方世界切换入口收进 Dock）
├─ 指挥卡（唯一主卡片）
│  ├─ 情境微提示（首次/60s/每日/经典）
│  ├─ 学科 segmented：口算 | 单词（Word 首次选中才懒加载词包）
│  ├─ 模式三砖：60 秒冲刺 | 每日挑战 | 经典闯关
│  ├─ 难度四段：简单(4命) | 普通(3命) | 困难(2命) | 地狱(1命)
│  └─ 主 CTA：开始 60 秒冲刺 / 开始每日挑战 / 开始经典闯关
├─ 底部折叠 Dock（48px 一行）：当前角色名 + Style 按钮
│  └─ 展开抽屉（overlay）：Heroes（8 角色）/ Worlds（4 场景）解锁网格
├─ 可选 ?ch= 好友挑战横幅（短横屏时浮在舞台列上）
└─ 调音 overlay（Settings 打开；懒加载 renderTuning）
   └─ 原生 Web 模态：错题本 / 数据导入导出 / 关于与反馈 Info 页（懒加载 nativeModals）
```

**短视口/横屏适配**：`renderMenu.ts` 连续计算布局；`width >= 600 && width > height` 走双栏，`height < 560` 走紧致横屏（单行头部、两栏、所有行高 ≥48px、底部 Dock 上方留白）；竖屏走舞台 + 卡片堆叠。安全区来自 CSS `env(safe-area-inset-*)` 探针（Web）或宿主 safeArea（渠道），左右安全边距参与面板/舞台居中。

```
PLAYING (GameState.PLAYING)
├─ 顶部左：暂停按钮（hud-pause）→ 打开 PAUSED 模态（继续 / 重开 / 返回主页）
├─ 顶部中：合并 HUD 药丸（分数 · 连击×N 火苗 / 生命或倒计时）
├─ 题干板（带 60 秒进度条；横屏高不足时与 HUD 同行右侧）
├─ 竞技场（renderArena）：
│  ├─ 世界背景 + FEVER 边缘光晕（按主题 token）
│  ├─ 凹槽跑道 + 活跃轨道高亮 + 虚线分轨
│  ├─ 下落答案砖（文字自适应换行/缩放，≥12px 可读下限；危险区变色）
│  ├─ 地平线光轨 + 接取准星
│  ├─ 像素角色（idle/run/happy/hurt/miss/fever）+ 影子 + 挤压回弹
│  ├─ 像素爆裂、粒子（≤50）、+1/连击浮字、FEVER 残影
│  └─ 底部 cue：首局触屏一次提示（点中正确答案砖接住）
└─ GAME OVER (GameState.GAME_OVER)：结算卡（分数、正确率、最高分、等级/新纪录、分享同题挑战、错题复仇、再来一局、返回菜单、可选场景/角色装备）
```

状态所有权：
- Shell 状态机：`RushShellController`（`src/rush-shell/state.ts`），`GameState = MENU | PLAYING | PAUSED | GAME_OVER | CUSTOMIZE`（`types.ts` 枚举 + `src/rush-shell/types.ts` 视口/平台适配器类型）。
- 玩法规则：`RushSimulation`（`src/game/simulation.ts`）；Web/微信/渠道的模拟可直接共享；DOM/平台差异只在适配器（`src/web/main.ts`、`wechat-minigame/src/wx-channel.ts`、`bilibili-toy/src/main.ts`、`taptap-play/src/main.ts`、`douyin-xiaozhan/main.js`）。
- 持久化：`src/game/storage.ts`（key 常量）+ `src/game/progression.ts`（进度/解锁/挑战参数）+ `src/rush-shell/persistence.ts`（加载/整包导出/恢复）。所有访问都走 `ShellPlatformAdapter.storage`，Web 用 try/catch 包住 `localStorage`（opaque-origin iframe 安全）。

## 4. 抖音小站 Feed / Detail 信息架构

```
Feed（主包，scenes/feed.js）
├─ 顶部 HUD 药丸：分数 / 最高分（连击≥3 显示 ×N）
├─ 题干板（当前题）
├─ 3 列/2 列冻结答案砖（真实 renderArena 绘制）+ 角色/跑道/星空
├─ 反馈层：答对绿描边/答错红描边+正确绿描边、像素爆裂、+1/MISS 浮字、cue 文案
├─ 底部主 CTA（自绘胶囊按钮「开始 60 秒挑战」，位于 safeArea 内、按对称安全带避让右侧互动列，点击 dy.enterDetail()）
└─ 自动推进：答对 520ms / 答错 1000ms 后出下一题；期间点击任意处立即推进，点中新砖可连续答题（仍为单次独立单击）

Detail（分包，scenes/detail.js，进入即开跑）
├─ 顶部 HUD：分数 / 剩余秒数（≤10s 紧急变色）/ 连击
├─ 题干板 + 60 秒进度条
├─ 完整竞技场（点砖 = 吸附 + 俯冲；真实粒子/狂热/命中顿帧）
└─ 结束结算卡：分数、答对/尝试、正确率、最高分、新纪录、再来一局（≥88px 热区）
```

## 5. 数据与资产落点

- Hub 事实/路由/图标：`src/hub/game-facts.ts`（唯一 slug 清单；`GameSlug`/`WorkerBinding` 类型从这里派生）
- Hub 长文文案/FAQ：`src/hub/game-content.ts`；合并/派生：`src/hub/catalog.ts`
- Worker 路由/重定向/headers/反馈：`worker/index.ts`、`wrangler.jsonc`
- 视觉 token：`src/game/themes.ts`、`src/hub/hub.css`、`DESIGN.md`
- 字体与贴图：`src/assets/fonts/`、`src/assets/pixel-roster.png`、`src/assets/bgm-bed.mp3`；渠道各自 `assets/`
- 生成门禁：`scripts/build-hub-seo.ts`、`scripts/verify-seo-geo.ts`、`scripts/verify-arch-gates.ts`、`scripts/verify-shell-layout.ts`、`scripts/verify-answer-tile-geometry.ts`
- 渠道构建/校验：`npm run build:dy|verify:dy`、`build:toy|verify:toy`、`build:taptap|verify:taptap`、`build:wechat|verify:wechat|test:wechat`；`scripts/run-system-kit.mjs` 负责在隔离 worktree 里定位 `_system` 套件
