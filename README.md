# BrainRush

> [Brain Rush 速算狂飙](https://brainrush.run/rush/) 与一组小型浏览器游戏的集合站。题目在上方，答案从天上掉下来——接对得分，躲开错误；也是 [brainrush.run](https://brainrush.run/) 的 Hub。

![Brain Rush 截图](screenshot.png)

**[在线玩 Brain Rush](https://brainrush.run/rush/)** · **[游戏 Hub](https://brainrush.run/)** · 免费 · 纯前端 · 离线可玩 · 数据只存本地浏览器 · *[English](README.en.md)*

当前契约：[DESIGN.md](./DESIGN.md)（视觉与交互）· [ONTOLOGY.md](./ONTOLOGY.md)（模型、路由与边界）

## 这个仓库是什么

- **Hub**：`brainrush.run/` 是小型浏览器游戏的卡片索引，静态生成。路由与身份事实在 `src/hub/game-facts.ts`，双语长文在 `src/hub/game-content.ts`，`src/hub/catalog.ts` 合并两者并生成 JSON-LD、Markdown 规格、sitemap 与 llms.txt。
- **Brain Rush**：`/rush/` 是直接挂载的 60 秒口算/单词反应游戏，代码在本仓库（`src/`、`services/`、`index.html`），并共享一份零 DOM 的微信小游戏构建（`wechat-minigame/`）。
- **Hub 的挂载层**：`worker/index.ts` 只从 `game-facts.ts` 推导规范 URL、旧域名跳转、`/play/<slug>/` 路由、店铺资源白名单与反馈接口（不把长文打进 Worker）；其余游戏来自同级仓库——Afterbell、Rewire City、Flappy FPV、HoloPinch、Trauma、Pocket Shell 通过 Cloudflare service binding 接入；Paperbag Party 与 Sizzle 的构建产物同步在 `public/play/<slug>/`。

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

### 新增一款游戏（极简）

- [ ] **定 slug 与挂载**：游戏能在 `/play/<slug>/` 下用相对资源路径运行。默认 `mount: 'iframe'`；直接由本仓库挂载用 `direct`（Brain Rush 的 `renderRushDirectPage` 启动壳）；由 Worker 合成店铺页用 `composed`（Pocket Shell）。
- [ ] **选交付方式**：
  - **服务绑定（独立 Worker）**：在 `wrangler.jsonc` 的 `services` 增加 `{ binding, service }`，`game-facts.ts` 里的 `workerBinding` 填同一个名字。子服务在 `/` 提供可玩页面，并可按需提供店铺资源（`favicon*`、`apple-touch-icon.png`、`og.png`/`og-image.png`/`og-share.png`、`manifest.webmanifest`、`brain-rush-social.png`、`audio/bgm.mp3`）；Worker 会剥掉 `/play/<slug>/` 前缀转发，并把 `/<slug>/<asset>` 代理到子服务。
  - **静态内嵌**：把构建产物放进 `public/play/<slug>/`，不需要在 `wrangler.jsonc` 建 service；构建会自动拷贝 `public/play/` 下的每个目录。为让 `/<slug>/` 图标等店铺资源有路由，`game-facts.ts` 仍需填一个 `workerBinding` 令牌（没有对应 env 绑定时运行时自动回退 `ASSETS` 的 `/play/<slug>/`）；若不想加令牌，图标只能用内联 SVG data URI。`/play/<slug>/` 本身同样回退到 ASSETS。
- [ ] **写路由与身份事实**：`src/hub/game-facts.ts` 是唯一 slug 清单。在 `gameFacts` 里加一条 `GameIdentityFacts`：`name`、`zhName`、`altNames`、`cardTitle`、`cardImage`、`image`、`genre`、`seoTitle`、`seoDescription`、`themeColor`、`icons`、`tags`、`mount`，以及需要的 `workerBinding` / `legacyHosts` / `legacyZhRedirect` / `cameraAccess`。`GameSlug` / `WorkerBinding` 类型从这份数据推导，不要手改联合类型；新绑定名直接写在条目的 `workerBinding`。
- [ ] **写内容**：在 `src/hub/game-content.ts` 的 `gameContent` 里按同一 slug 补 `GameContent`（`h1En/h1Zh`、`summary*`、`premise*`、`mechanics`、`tips`、`devNote*`、`controls`、`facts`、`faq`）。`src/hub/catalog.ts` 只负责 `gameFacts + gameContent` 的合并，不需要为单个游戏改它。
- [ ] **放图**：Hub 卡片 `public/cards/<slug>.webp`（800×420，≤50 KB）；分享图 `public/og/<slug>.png`（1200×630，`image` 用 `${siteUrl}/og/<slug>.png`）。构建按 catalog 自动拷贝卡片与 `/og/` 图片；若 `image` 指向游戏自己的 `/<slug>/og*.png`，放进 `public/play/<slug>/` 或子服务。
- [ ] **图标边界**：Hub 首页与 404 使用根图标（`/favicon.ico`、`/brain-rush-icon.svg`、`/apple-touch-icon.png`，规范源在 `public/`，由 `hubIdentity`/`hubIcons` 声明）。游戏店铺页在 `game-facts.ts` 声明自己的 `icons`：href 必须以 `/<slug>/` 开头或为内联 SVG data URI（`data:image/svg+xml,...`）；至少有一个 `rel="icon"`，`apple-touch-icon` 必须是 PNG。**唯一品牌复用例外是 Brain Rush**：`/rush/` 与 Hub 是同一个产品，所以它的店铺图标是 `/rush/favicon.ico`、`/rush/brain-rush-icon.svg`、`/rush/apple-touch-icon.png`，构建会把 `public/` 里的 Brain Rush 品牌图标复制到 `dist/rush/` 与 `dist/play/rush/`；其他游戏不能复用 Hub 标记。
- [ ] **别加重复硬编码**：`worker/index.ts` 从 `game-facts.ts` 推导路由、旧域名跳转、`/zh` 跳转、店铺资源白名单、`composed` 挂载与相机权限；`HomePage`/`Document`/`GamePage` 从 catalog 取 `tags`/`icons`/`themeColor`；`build-hub-seo.ts` 自动拷贝 `public/play/*` 与 `game.image` 指向的 `/og/` 图。正常新增游戏不需要改这些文件。唯一有意保留的独立别名 fixture 是 `scripts/verify-seo-geo.ts` 的 `EXPECTED_GAME_ALIASES`：**每个新 slug 都要加一条**（值为 `zhName` + `altNames`；没有别名写 `[]`），否则新游戏的别名校验会失败。
- [ ] **验收**：跑 `npm run build`（CI 同样跑它）；核对 `/`、`/<slug>/`、`/play/<slug>/`、`/games/<slug>.md`、`/sitemap.xml`、`/llms.txt`、卡片/图标/OG 与 `verify:seo` 输出；上线后可用 `tsx scripts/verify-seo-geo.ts --live https://brainrush.run` 核对真实页面身份。

### 文档更新触发

- 改动公共边界（新增/移除游戏、slug/别名、挂载方式、绑定或旧域名、店铺图标/身份、路由或构建产物、命令/发布/回退）→ 同 PR 更新 README + ONTOLOGY；改到 Hub/店铺视觉或交互规则 → 同时更新 DESIGN；改到协作约束或门禁 → 更新 AGENTS。
- 只改游戏内部、不影响公开 URL、边界、命令或设计契约时，不必改根文档；游戏自己的契约留在各自仓库。

### 发布与回退

- **发布**：PR 到 `main` → GitHub Actions 跑 `npm run build` → Git 触发的 Cloudflare Workers Builds 上线。不要本地 `wrangler deploy`。同级仓库的游戏源码推送不会更新线上页面，必须把构建同步进本仓库（如 `public/play/<slug>/`）；同步后核对线上脚本/样式文件名与本次构建一致。
- **回退**：在 `main` 上 `git revert` 要撤销的合并/同步提交并推送，等 Git 触发的构建完成。**按提交粒度回退**：构建产物与卡片/OG 如果分属不同提交，需要分别 revert；只 revert 构建提交不会同时回退卡片/OG。服务绑定游戏还要在其仓库回退并确认绑定仍指向正确服务。

## 文档更新触发

- 改动公共边界（新增/移除游戏、slug/别名、挂载方式、绑定或旧域名、店铺图标/身份、路由或构建产物、命令/发布/回退）→ 同 PR 更新 README + ONTOLOGY；改到 Hub/店铺视觉或交互规则 → 同时更新 DESIGN；改到协作约束或门禁 → 更新 AGENTS。
- 只改游戏内部、不影响公开 URL、边界、命令或设计契约时，不必改根文档；游戏自己的契约留在各自仓库。

### 发布与回退

- **发布**：PR 到 `main` → GitHub Actions 跑 `npm run build` → Git 触发的 Cloudflare Workers Builds 上线。不要本地 `wrangler deploy`。同级仓库的游戏源码推送不会更新线上页面，必须把构建同步进本仓库（如 `public/play/<slug>/`）；同步后核对线上脚本/样式文件名与本次构建一致。
- **回退**：在 `main` 上 `git revert` 要撤销的合并/同步提交并推送，等 Git 触发的构建完成。**按提交粒度回退**：构建产物与卡片/OG 如果分属不同提交，需要分别 revert；只 revert 构建提交不会同时回退卡片/OG。服务绑定游戏还要在其仓库回退并确认绑定仍指向正确服务。

## 文档

当前契约随代码一起改：[README.md](./README.md) · [README.en.md](./README.en.md) · [DESIGN.md](./DESIGN.md) · [ONTOLOGY.md](./ONTOLOGY.md)。带日期的调研与证据归档在 `docs/`。
