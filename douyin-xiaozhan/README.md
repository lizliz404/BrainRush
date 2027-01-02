# 速算狂飙 · 抖音小站方言 (`douyin-xiaozhan/`)

零 DOM、纯 Canvas 2D 的抖音小站互动内容工程，与 Web 版 `/play/rush/` 和微信版
`wechat-minigame/` **共享同一套核心引擎**（`src/game/simulation.ts`、
`renderer.ts`、`themes.ts`、`progression.ts`、`characterSprites.ts`、
`services/mathService.ts`，经 `src/core.ts` 桥接打包）。本目录只包含平台层：
入口、Feed/详情双场景、宿主接入（安全区/生命周期/云存档/预制音频）。

竖屏 Feed 使用自绘主按钮（`openplay.json`: `customDetailEntryButton: true`），在 Feed 底部安全区内绘制「开始 60 秒挑战」，点击调用 `dy.enterDetail()` 进入详情页；Feed 只做当前题的单击抢答，详情页是完整 60 秒一局（进入即开始，无二次「开始」门槛）。

## 目录结构

```
douyin-xiaozhan/
  index.html              H5 入口（竖屏，SDK 脚本先于业务模块加载）
  main.js                 入口：画布/DPR、生命周期、切场景、安全区、Ready、云存档
  shared.js               双场景共享：建 sim、HUD/题目栏/结算绘制、预制音频、字体/图集注册
  scenes/feed.js          Feed：当前题+答案砖，单击答题即时反馈，点任意处下一题
  scenes/detail.js        详情：完整 60 秒一局（开始→游玩→Canvas 结算→重开）
  openplay.json           详情分包入口声明（detailEntry: scenes/detail.js）
  brainrush-core.js       构建产物（scripts/build.mjs 生成，gitignore，不进仓库）
  src/core.ts             唯一 TS 桥：从仓库共享核心 re-export 供 shared/scenes 消费
  scripts/build.mjs       esbuild 打包 src/core.ts → brainrush-core.js
  scripts/render-sfx.mjs  离线烘焙 SFX（WebAudio 合成配方 → 44.1kHz MP3）
  cloud-progress.js       模板云存档封装（dy.loadArchive/saveArchive，3 秒节流合并）
  layer-cache.js          模板离屏静态层缓存辅助（标准 <canvas>）
  pointer-coordinates.js  模板指针换算：clientX/Y + getBoundingClientRect → UV
  douyin-interact-bridge-sdk.js  抖音小站CLI 官方 SDK（模板生成时拷入，勿手改）
  fonts/                  Alimama ShuHeiTi UI 字体（.ttf）+ 许可证
  assets/                 预制音频（BGM bed + 离线烘焙 SFX）与像素角色图集（PNG）
  scenes/feed.js          Feed：当前题 + 答案砖 + 自绘主按钮 + 自动推进
  scenes/detail.js        详情：进入即开跑的完整 60 秒局 + Canvas 结算
```

## wx → dy API 映射（相对 `wechat-minigame/`）

| 能力 | 微信方言 (`wechat-minigame/src/`) | 抖音方言（本目录） |
| --- | --- | --- |
| 屏幕画布 | `wx.createCanvas()` | `document.querySelector('canvas')` + SDK 适配（H5 工程）；DPR 封顶 2 |
| 尺寸/方向 | `wx.getWindowInfo`、`wx.onWindowResize` | `window.innerWidth/innerHeight`、`dy.onWindowResize`、`openplay-orientation=portrait` |
| 安全区 | `wx.getWindowInfo().safeArea` + 微信胶囊 | `dy.watchSafeArea()` 快照（`safeArea`/`avoidAreas`）；安全框只取 `safeArea`，侧边互动列用 `symmetricBand()` 按元素居中避让，不整块收缩；无快照用容器对称兜底 |
| 触摸 | `wx.onTouchStart/Move/End`（clientX/Y） | 标准 `pointerdown` + 模板 `pointer-coordinates.js` 换算 UV；Feed 只接单击 |
| 生命周期 | `wx.onShow/onHide` | 单一 `dy.onLifecycleChange`（`init/hide/show/scene`），切页保留进度 |
| 首屏就绪 | 无（默认上报） | 同步 `dy.deferFeedReady()` 取回调，首帧画好且可点按后调用一次 |
| 存档 | 本地 KV + `wx.setUserCloudStorage`（好友榜专用） | `dy.loadArchive/saveArchive`（单份 ≤500KB）只存最高分；`cloud-progress.js` 先读后合并再写 |
| 字体 | `wx.loadFont('assets/...ttf')` | `dy.loadFont()` 优先，浏览器模拟器用 `FontFace` 加载同一 `.ttf`，注册名 `Alimama ShuHeiTi` |
| 图片 | `wx.createImage()` | `dy.createImage()`（无则 `new Image()`），同一 `pixel-roster.png` 图集 |
| 音频 | `wx.createWebAudioContext()` 实时合成 + InnerAudio 播 BGM bed | **只播包内预制 MP3**：`dy.createInnerAudioContext()`；原合成音效已离线烘焙（见下） |
| 振动 | `wx.vibrateShort` | `dy.vibrateShort()`（无则用长振动/跳过） |

## 砍掉的能力（小站没有且违规，不做替代）

- **好友榜 / 群排行**（微信 `openDataContext`、`wx.getFriendCloudStorage` /
  `getGroupCloudStorage`、结算超越条）：抖音 SDK 无此能力，砍干净；最高分只走云存档。
- **分享卡裂变**（`wx.shareAppMessage`、`showShareImageMenu`、同题 PK 种子）：
  无分享接口，砍干净。结算只画在 Canvas 内，可截图分享由玩家自行完成。
- **激励视频复活/加时**（`wx.createRewardedVideoAd`）：无广告能力，砍干净。
  60 秒到点即结算，不救场。
- **PC 键盘操作**（A/D、方向键、1-5、Space）：抖音移动端触屏优先；详情页点按
  答案砖是等价操作（`sim.handleArenaTap` 与 Web/微信触屏同一入口）。
- **调音面板 / 语言切换 / 自定义浮层**：Feed 严禁业务弹窗/Toast/二级面板，
  详情结算也在画布内绘制，不引入原生弹窗冒充业务 UI。
- **运行时合成音频**（`audioCore.ts` 的 Oscillator 实时合成）：小站只允许播
  包内预制音频。全部配方已由 `scripts/render-sfx.mjs` 离线渲染成 44.1kHz MP3
  （catch 按连击 1–10 分档、miss、slam、lane-tick、record），BGM 用原有
  `bgm-bed.mp3` 预制床直接打包。

## 常用命令（仓库根目录运行）

```bash
npm run build:dy   # esbuild 打包共享核心 → douyin-xiaozhan/brainrush-core.js
npm run verify:dy  # 抖音小站CLI check（需先在浏览器完成一次授权，见下）
```

无头自检与打包（官方 CLI + Skill 脚本，截图/ZIP 放工程目录外）：

```bash
douyin-interact-bridge-cli check douyin-xiaozhan --json
bash ~/.agents/skills/douyin-interact-bridge-skill/scripts/web-preview.sh selftest douyin-xiaozhan \
  --scene feed --dpr both --actions <工程外目录>/actions.json --evidence <工程外目录>/feed-shots
bash ~/.agents/skills/douyin-interact-bridge-skill/scripts/web-preview.sh selftest douyin-xiaozhan \
  --scene detail --dpr 1 --evidence <工程外目录>/detail-shots
douyin-interact-bridge-cli pack douyin-xiaozhan --out <工程外目录>/brainrush-dy.zip --json
douyin-interact-bridge-cli check <工程外目录>/brainrush-dy.zip --json   # 对最终 ZIP 复核
```

当前阻塞（2026-12-22）：本机 CLI 1.2.1 对 `check`/`preview`/`pack` 要求先登录
（退出码 4「还没登录」），且抖音授权邀请码尚未下发（用户已填申请问卷等待邀请）。
授权完成后重跑上面四条命令即可：`check` 迭代到 errors 清零 → 双 DPR selftest
→ pack 保底 ZIP（ZIP 不进 git）。登录入口由 `douyin-interact-bridge-cli login --json`
生成，用户在浏览器点「确认授权」后回复「已授权」，再由 Agent 执行
`auth wait --json` 核验。**禁止 `upload`/`publish`，待邀请码到位另行处理。**

## Feed / 详情设计要点

- **Feed**（`scenes/feed.js`）：竖屏单文件；刷到即见当前题与答案砖（真
  `renderArena` 渲染真角色/主题/砖块，冻结在生成位）。安全区使用宿主
  `watchSafeArea` 的 `safeArea` + `avoidAreas`：底部 CTA 按对称安全带避让右侧
  互动列，题目/HUD/角色/提示全部留在安全框内；无快照时按容器兜底（侧 20% /
  顶 15% / 底 75%）。单击任一砖即时反馈：符合核心 `resolveQuickAnswer` 的
  分数/连击/欢呼/MISS、粒子爆裂、+1/MISS 浮字、音效与轻震；对：绿描边 + 正确
  反馈，错：红描边所选砖 + 绿描边正确砖 + 正确答案文字。反馈 520ms（答对）/
  1000ms（答错）后自动出下一题；期间单击任意处立即推进，点中新砖可直接连续
  作答（始终是单次独立单击）。底部自绘主按钮「开始 60 秒挑战」调用
  `dy.enterDetail()`（防重复提交），命中区随安全区/避让区重排。无弹窗/Toast/
  输入框/外链/联网。分数写入与详情共用的最高分云存档。
- **详情**（`scenes/detail.js`）：动态导入分包，冷启动独立可达。进入即直接
  开始完整 60 秒 QUICK_60 本地局（无二次开始按钮）：点砖答题
  （`handleArenaTap` 冲刺+slam，真实连击/发烧/粒子/音效/震动）→ 到点 Canvas
  结算卡（得分、答对数、正确率、最高分、新纪录提示）→「再来一局」立即新局。
  尺寸变化只更新画布 backing store 与实时 `env.W/H`，不重建场景、不重开当前局；
  安全区内布局，Feed↔详情往返保留最高分进度。
- **共享核心**：`src/core.ts` 桥接核心（`RushSimulation`、`renderArena`、主题、
  进度、UI primitives）；新增 `stepEffects()` / `resolveQuickAnswer()` 供 Feed
  冻结题面复用同一套手感与分数规则，`chromeInsets` 让生成行避开宿主安全区。
  音频映射：`catch→sfx-catch-<连击>`、`wrong/miss→sfx-miss`、
  `slam→sfx-slam`、`laneSnap→sfx-lane-tick`、破纪录结算→`sfx-record`。
