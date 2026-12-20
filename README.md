# BrainRush

> [Brain Rush 速算狂飙](https://brainrush.run/rush/) 与一组小型浏览器游戏的集合站。题目在上方，答案从天上掉下来——接对得分，躲开错误；也是 [brainrush.run](https://brainrush.run/) 的 Hub。

![Brain Rush 截图](screenshot.png)

**[在线玩 Brain Rush](https://brainrush.run/rush/)** · **[游戏 Hub](https://brainrush.run/)** · 免费 · 纯前端 · 离线可玩 · 数据只存本地浏览器 · *[English](README.en.md)*

当前契约：[DESIGN.md](./DESIGN.md)（视觉与交互）· [ONTOLOGY.md](./ONTOLOGY.md)（模型、路由与边界）

## 这个仓库是什么

- **Hub**：`brainrush.run/` 是小型浏览器游戏的卡片索引，静态生成。游戏清单、双语介绍、JSON-LD、Markdown 规格、sitemap 与 llms.txt 全部来自 `src/hub/catalog.ts`。
- **Brain Rush**：`/rush/` 是直接挂载的 60 秒口算/单词反应游戏，代码在本仓库（`src/`、`services/`、`index.html`），并共享一份零 DOM 的微信小游戏构建（`wechat-minigame/`）。
- **Hub 的挂载层**：`worker/index.ts` 负责规范 URL、旧域名跳转、`/play/<slug>/` 路由、反馈接口；其余游戏来自同级仓库——Afterbell、Rewire City、Flappy FPV、HoloPinch、Trauma、Pocket Shell 通过 Cloudflare service binding 接入；Paperbag Party 与 Sizzle 的构建产物同步在 `public/play/<slug>/`。

更细的请求流和边界见 [ONTOLOGY.md](./ONTOLOGY.md)。

## 快速开始

需要 Node 22（与 CI 一致）。

```bash
npm ci
npm run dev        # 只起 Brain Rush：http://localhost:3000/play/rush/
npm run build      # 类型检查 + 测试 + 微信构建/纯净度 + Vite + Hub SSG + SEO 校验
npm run preview    # 预览 Vite 构建
```

Hub 页面是构建期静态生成的，所以想看首页或 `/<slug>/` 店铺页时先 `npm run build`，再静态预览 `dist/`。

常用单项命令：

```bash
npm run check        # tsc --noEmit
npm run test:worker  # Worker 路由与响应头
npm run build:hub    # 生成 Hub/店铺页/Markdown/sitemap/llms.txt
npm run verify:seo   # 校验生成页面的元数据与结构化数据
npm run verify:arch  # 包体预算、文件行数、遗留文件门禁
npm run build:wechat && npm run verify:wechat && npm run test:wechat
```

## 怎么玩 Brain Rush

题目在顶部，答案方块从空中落下。控制底部角色接住正确答案；经典模式答错或漏接扣命，60 秒模式不扣命、按答对题数计分。

- **操作**：键盘 `A` / `D` 或 `←` / `→` 移动，`Space` / `S` / `↓` 速降，`1`–`5` 吸附到对应轨道；触屏点按目标位置或答案块，或按住拖动角色。
- **学科**：口算（加减乘除、数值范围、余数/负数、快捷模板；题型筛选只作用于经典闯关，60 秒冲刺与每日挑战用标准题）与单词（英↔中互译，出题方向可调；词库来自 PEP Words 的 `question-kit` 词包）。
- **模式**：`60 秒冲刺`、`每日挑战`（全员同题，按本地日期出种子）、`经典闯关`（按难度扣命）；错题本可发起错题复仇。
- **难度**：Easy 4 条命、Normal 3 条命、Hard 2 条命、Devil 1 条命（经典模式生效）。

### 解锁内容

4 个场景：宇宙星空、暖木像素馆默认解锁；白纸教室累计答对 10 题解锁；霓虹竞速达成 8 连击或单局 25 分解锁。

8 个像素角色（Pixel Adventure CC0 精灵图集）：忍者蛙、赛博小子初始可用；面具侠 5 连击；粉红仔累计答对 15 题；冲刺鸡完成 1 局有得分的 60 秒冲刺；蘑菇仔单词模式累计答对 5 题；跳跳兔 10 连击触发狂热；小幽灵完成 1 次有得分的每日挑战或战胜 1 次好友挑战。

### 本地数据与反馈

最高分、错题本、60 秒历史榜、角色/场景、设置和语言都存在 `localStorage`；不登录、不上传、不接外部题库。唯一会发起的网络写入是玩家主动提交反馈时的 `POST /api/feedback`（由部署环境配置 GitHub Issue 或 Telegram 转发）。

## Hub 与单游戏边界

- `/<slug>/` 是可索引的规范店铺页；`/play/<slug>/` 是 `noindex` 的可玩壳。每个游戏只有一个规范 URL，旧域名和 `/games/<slug>` 都会 301 到它。
- Brain Rush 在 `/rush/` 直接挂载；Pocket Shell 由 Worker 把店铺页与游戏运行体合成同一份 HTML；其余游戏由完整视口的 iframe 加载 `/play/<slug>/`。
- Hub 只负责发现、元数据、路由和共享品牌；游戏模拟与渲染归各自仓库。完整双语规格是每页 `<link rel="alternate" type="text/markdown">` 指向的 `/games/<slug>.md`。

## 接入与回退清单

先看版本差异：下文标 **[catalog 驱动后]** 指 `src/hub/catalog.ts` 已有 `mount` / `workerBinding` / `icons` / `tags` / `legacyHosts` 等字段的版本（identity 重构）；这些字段存在时，Worker、构建、校验都以 catalog 为准，不要再加硬编码清单。尚未迁移的 **[当前 main]** 按下述过渡位置同步。

### 新增一款游戏（极简）

- [ ] **定 slug 与挂载**：游戏能在 `/play/<slug>/` 下用相对资源路径运行。默认 `mount: 'iframe'`；直接由本仓库挂载用 `direct`（Brain Rush）；由 Worker 合成店铺页用 `composed`（Pocket Shell）。
- [ ] **选交付方式**：
  - **服务绑定**：游戏是独立 Worker。在 `wrangler.jsonc` 的 `services` 增加 `{ binding, service }`，catalog 填同一个 `workerBinding`。子服务在 `/` 提供可玩页面，并可按需提供 `/<slug>/favicon*`、`/apple-touch-icon.png`、`/og*.png`、`/manifest.webmanifest`、`/audio/bgm.mp3` 等店铺资源；Worker 会把 `/play/<slug>/*` 前缀剥掉后转给它。
  - **静态内嵌**：构建产物放进 `public/play/<slug>/`，无需 `wrangler.jsonc` service。[catalog 驱动后] `scripts/build-hub-seo.ts` 会拷贝 `public/play/` 下所有目录；[当前 main] 还要在 `copyPublicAssets()` 加拷贝块。静态游戏仍需在 catalog 填一个 `workerBinding`（缺该环境绑定时运行时回退 `ASSETS` 的 `/play/<slug>/`），这样 `/<slug>/` 图标等店铺资源才会经 Worker 回退到 `/play/<slug>/`；若不想加绑定名，游戏图标只能用内联 SVG data URI。
- [ ] **加 catalog 条目**：在 `src/hub/catalog.ts` 写文案、`cardImage`、`image`、`themeColor`、`icons`、`tags`、`mount`，以及需要的 `altNames` / `legacyHosts` / `legacyZhRedirect` / `cameraAccess`。
- [ ] **放图**：Hub 卡片 `public/cards/<slug>.webp`（800×420，≤50 KB）；分享图 `public/og/<slug>.png`（1200×630）。[catalog 驱动后] 拷贝清单从 catalog/目录自动推导；[当前 main] 还要把 OG 名加入 `scripts/build-hub-seo.ts` 的 `ogCards`。
- [ ] **图标边界**：Hub 根图标（`/favicon.ico`、`/brain-rush-icon.svg`、`/apple-touch-icon.png`，规范源在 `public/`）只属于 Hub 首页与 404。catalog 驱动后，游戏店铺页声明自己的 `icons`：路径必须在 `/<slug>/` 下或为内联 SVG data URI，`apple-touch-icon` 必须是 PNG，不能复用 Hub 图标；[当前 main] 还没有游戏自有图标字段，不要先在 `Document.tsx` 复制或硬编码 Hub 图标。
- [ ] **避免重复硬编码**：[catalog 驱动后] 若新增绑定名，只需在 `catalog.ts` 的 `WorkerBinding` 联合类型加名字；Worker 路由/旧域名/店铺资源白名单、Home 卡片标签、页面图标/主题色、sitemap/llms/校验别名与图标校验全部从 catalog 推导，不再手写第二份。[当前 main] 仅按下表同步过渡副本：

  | 位置 | [当前 main] 需同步的过渡副本 |
  | --- | --- |
  | `worker/index.ts` | `GAME_SLUGS`、`CHILD_SERVICES`、`LEGACY_HOST_REDIRECTS`、`storefrontAssetMatch`、`/games` 与 `/zh` 正则、`/pocket/` 特判 |
  | `src/hub/HomePage.tsx` | `cardTags` |
  | `src/hub/Document.tsx` | 根 favicon 链接（只在新版本迁移到 catalog 时改） |
  | `scripts/build-hub-seo.ts` | `ogCards`、静态 `public/play/<slug>` 拷贝块 |
  | `scripts/verify-seo-geo.ts` | `EXPECTED_GAME_ALIASES` |

- [ ] **验收**：跑 `npm run build`（CI 同样跑它），核对 `/`、`/<slug>/`、`/play/<slug>/`、`/games/<slug>.md`、`/sitemap.xml`、`/llms.txt`、卡片/图标/OG 与 `verify:seo` 输出。

### 文档更新触发

- 改动公共边界（新增/移除游戏、slug/别名、挂载方式、绑定或旧域名、店铺图标/身份、路由或构建产物、命令/发布/回退）→ 同 PR 更新 README + ONTOLOGY；改到 Hub/店铺视觉或交互规则 → 同时更新 DESIGN；改到协作约束或门禁 → 更新 AGENTS。
- 只改游戏内部、不影响公开 URL、边界、命令或设计契约时，不必改根文档；游戏自己的契约留在各自仓库。

### 发布与回退

- **发布**：PR 到 `main` → GitHub Actions 跑 `npm run build` → Git 触发的 Cloudflare Workers Builds 上线。不要本地 `wrangler deploy`。同级仓库的游戏源码推送不会更新线上页面，必须把构建同步进本仓库（如 `public/play/<slug>/`）；同步后核对线上脚本/样式文件名与本次构建一致。
- **回退**：在 `main` 上 `git revert` 要撤销的合并/同步提交并推送，等 Git 触发的构建完成。**按提交粒度回退**：构建产物与卡片/OG 如果分属不同提交，需要分别 revert；只 revert 构建提交不会同时回退卡片/OG。服务绑定游戏还要在其仓库回退并确认绑定仍指向正确服务。

## 文档

当前契约随代码一起改：[README.md](./README.md) · [README.en.md](./README.en.md) · [DESIGN.md](./DESIGN.md) · [ONTOLOGY.md](./ONTOLOGY.md)。带日期的调研与证据归档在 `docs/`。
