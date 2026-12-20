# BrainRush

> [Brain Rush 速算狂飙](https://brainrush.run/rush/) 与一组小型浏览器游戏的集合站。题目在上方，答案从天上掉下来——接对得分，躲开错误；也是 [brainrush.run](https://brainrush.run/) 的 Hub。

![Brain Rush 截图](screenshot.png)

**[在线玩 Brain Rush](https://brainrush.run/rush/)** · **[游戏 Hub](https://brainrush.run/)** · 免费 · 纯前端 · 离线可玩 · 数据只存本地浏览器 · *[English](README.en.md)*

当前契约：[DESIGN.md](./DESIGN.md)（视觉与交互）· [ONTOLOGY.md](./ONTOLOGY.md)（模型、路由与边界）

## 这个仓库是什么

- **Hub**：`brainrush.run/` 是 9 个游戏的卡片索引，静态生成。游戏清单、双语介绍、JSON-LD、Markdown 规格、sitemap 与 llms.txt 全部来自 `src/hub/catalog.ts`。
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

- **操作**：键盘 `A` / `D` 或 `←` / `→` 移动，`Space` / `S` / `↓` 速降，`1`–`5` 吸附到对应轨道；触屏点轨道或拖动角色。
- **学科**：口算（加减乘除、数值范围、余数/负数、快捷模板）与单词（英↔中互译，词库来自 PEP Words 的 `question-kit` 词包）。
- **模式**：`60 秒冲刺`、`每日挑战`（全员同题，按本地日期出种子）、`经典闯关`（按难度扣命）。
- **难度**：Easy 4 条命、Normal 3 条命、Hard 2 条命、Devil 1 条命（经典模式生效）。

### 解锁内容

4 个场景：宇宙星空、暖木像素馆默认解锁；白纸教室累计答对 10 题解锁；霓虹竞速达成 8 连击或单局 25 分解锁。

8 个像素角色（Pixel Adventure CC0 精灵图集）：忍者蛙、赛博小子初始可用；面具侠 5 连击；粉红仔累计答对 15 题；冲刺鸡完成 1 局 60 秒冲刺；蘑菇仔单词模式答对 5 题；跳跳兔 10 连击触发狂热；小幽灵完成 1 次每日挑战或战胜 1 次好友挑战。

### 本地数据与反馈

最高分、错题本、60 秒历史榜、角色/场景、设置和语言都存在 `localStorage`；不登录、不上传、不接外部题库。唯一会发起的网络写入是玩家主动提交反馈时的 `POST /api/feedback`（由部署环境配置 GitHub Issue 或 Telegram 转发）。

## Hub 与单游戏边界

- `/<slug>/` 是可索引的规范店铺页；`/play/<slug>/` 是 `noindex` 的可玩壳。每个游戏只有一个规范 URL，旧域名和 `/games/<slug>` 都会 301 到它。
- Brain Rush 在 `/rush/` 直接挂载；Pocket Shell 由 Worker 把店铺页与游戏运行体合成同一份 HTML；其余游戏由完整视口的 iframe 加载 `/play/<slug>/`。
- Hub 只负责发现、元数据、路由和共享品牌；游戏模拟与渲染归各自仓库。完整双语规格是每页 `<link rel="alternate" type="text/markdown">` 指向的 `/games/<slug>.md`。

## 扩展、发布与回退

**加一个游戏**（按 [ONTOLOGY.md](./ONTOLOGY.md) 的边界）：

1. 在游戏自己的仓库完成构建，确保资源用相对路径、能在 `/play/<slug>/` 下运行。
2. 在 `src/hub/catalog.ts` 添加条目；把封面放进 `public/cards/<slug>.webp`，分享图放进 `public/og/<slug>.png`。
3. 按接入方式补挂载：service binding 在 `wrangler.jsonc` 与 `worker/index.ts` 的 `CHILD_SERVICES` / `GAME_SLUGS` 中登记；静态内嵌则把构建产物同步到 `public/play/<slug>/`，并在 `scripts/build-hub-seo.ts` 的拷贝清单中登记。
4. 补 `worker/index.ts` 的店铺资源白名单与 `scripts/verify-seo-geo.ts` 的别名预言机（如需），跑 `npm run build`。

**发布**：改动走 PR 到 `main`，GitHub Actions 跑 `npm run build`；Cloudflare Workers Builds 由 Git 触发。不要本地 `wrangler deploy`。其他仓库的游戏更新要单独把构建同步进本仓库（如 `public/play/sizzle/`），光推游戏源码不会更新线上页面；同步后核对线上脚本/样式文件名与本次构建一致。

**回退**：在 `main` 上 `git revert` 对应合并提交并推送，等 Git 触发的构建完成；静态内嵌游戏回退同步提交即可同时恢复旧构建与旧卡片。服务绑定游戏需回到各自仓库回退并确认绑定仍指向正确服务。

## 文档

当前契约随代码一起改：[README.md](./README.md) · [README.en.md](./README.en.md) · [DESIGN.md](./DESIGN.md) · [ONTOLOGY.md](./ONTOLOGY.md)。带日期的调研与证据归档在 `docs/`。
