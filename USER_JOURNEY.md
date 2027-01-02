# USER_JOURNEY.md — 玩家旅程（代码事实版）

> 每条旅程标注真实入口、关键代码和当前验收点；推断/未在真机验证的部分会写明。

## J1 · 第一次从 Hub 来到 Brain Rush（Web）

1. 玩家在 `/` 卡片网格（`src/hub/HomePage.tsx`）点 Brain Rush 卡片 → `/rush/`（规范店铺页，`src/hub/GamePage.tsx` + `renderRushDirectPage`）。
2. HTML 先画出与上次主题匹配的纯色 boot 壳（`index.html` 内联脚本 + `.br-boot` 小圆点，CSS `--br-boot-bg/dot`），没有白屏闪烁；主题来自 `localStorage.brainrush_theme` 或存档 `selectedWorld`（读写都包在 try/catch，opaque-origin iframe 也不炸）。
3. `index.tsx` 引入字体/壳 CSS → `bootWebRush()`（`src/web/main.ts`）。**Frame 0 同步绘制**菜单（`shell.stepAndRender`），随后立刻预热玩法/模拟分块；`audioCore`（13.7KB）、JetBrains Mono（40.4KB）、原生模态、错题/数据/反馈页、词库（`wordService` + `qpack-*`）全部按需懒加载。
4. 菜单在 `375×667`、`390×844`、`844×390`、`768×560`、`1440×900` 下都保证：标题/状态/CTA/Dock 不裁切不重叠；横屏矮视口自动切成两栏紧致布局；所有主控件热区 ≥48px。
5. 默认选中「口算 · 60 秒冲刺 · 普通」；玩家只需点最大的「开始 60 秒冲刺」（桌面可按 Space/Enter）。首次看到的一行微提示说明「选好选项点下方开始 · 左右接住正确答案」。

**成功判据**：不可见 loading 墙；Frame 0 就是可交互菜单；点开始后第一题立即进入，无需等待第二段文案/弹窗。

## J2 · 第一局 60 秒冲刺（Web 触屏 / 键鼠）

1. 点击开始 → `state.startRun(QUICK_60)`：先同步 `audio.unlock()` + 启动 game BGM（保证在用户手势内），再拿已预热的玩法/模拟分块；若词库模式才加载词包（`SelectSubject WORD` 时显示「正在加载词库…」）。
2. 题目在顶部题干板出现，答案砖从跑道上方落下；玩家：
   - 触屏：点答案砖 → 角色立即吸附该轨道并 `triggerSlam` 加速下落；点空白轨道 → 角色移向点击百分比位置；拖动同样移动。
   - 键盘：A/D 或 ←/→ 移动；Space/S/↓ 加速俯冲；1–5 吸附到对应轨道；P/Esc 暂停；M 静音。
3. 接对：+1 分数、连击 +1、像素爆裂（≤50 粒子）、+1 浮字、`catchHitstopMs=24ms` 顿帧、轻微震屏与挤压回弹、音高随连击爬升、手机轻震（`navigator.vibrate`/渠道 vibrate）。连击 3/5/10/15 出现 NICE/FLOW/FEVER/UNSTOPPABLE；连击 5/10 进入 FEVER（金色光晕/残影/更猛爆裂）。首次触屏首波会在底部显示一次「点中正确答案砖接住」。
4. 接错/漏接：连击清零，屏幕轻震变红，弹出 MISS/−1♥；错题写入 `localStorage` 错题本（去重合并，上限 60）；经典模式扣命，60 秒/每日不扣命。
5. 60 秒到点（或经典命耗尽）→ `gameover` 事件 → 结算卡（分数、正确率、最高分、等级、新纪录、分享同题挑战、错题复仇、再来一局、返回菜单）。本地进度与最佳成绩写入 `localStorage`，无网络请求（唯一可选网络请求只有玩家主动提交反馈时的 `POST /api/feedback`）。

**成功判据**：首次点击后 1 秒内看到题干与下落砖；每一下点击/按键在下一帧内出现视觉反馈；错误不会卡死，立刻进入下一波。

## J3 · 每日挑战 / 经典 / 错题复仇 / 好友挑战

- **每日挑战**：`DAILY_60` 用本地日期生成 `getLocalDateSeed()`，同一天所有玩家同题同顺序；完成后记录 `completedDailyDates` 与 `dailyStreak`。首次完成后可解锁小幽灵。
- **经典闯关**：按难度扣命（简单 4 / 普通 3 / 困难 2 / 地狱 1）；Settings 里的口算题型/范围/余数/负数设置只影响经典模式（60 秒与每日保持标准题）。
- **错题复仇**：错题本（原生 dialog，Web）里可按学科查看/清空/一键重刷；`MISTAKE_DRILL` 按队列循环，答对移除、答错留到队尾。
- **好友挑战**：`?ch=<encoded>` 由 `parseChallengeParam` 解析（同题种子 + 目标分 + 角色），菜单顶部出现挑战横幅；接受后 `seedOverride` 强制双方同题。分享出来的链接由 `src/web/share.ts` 复制/系统分享。

## J4 · 回归玩家与本地数据

- 返回时 `loadShellData` 从 `localStorage` 读取：最佳成绩、角色外观、调音设置、手感设置、错题本、60 秒历史榜、解锁进度、静音与语言；`brainrush_theme`/主题选择让 boot 壳颜色与上次世界一致。
- 菜单底部 Dock 收纳 8 个像素角色与 4 个场景皮肤：解锁后点击即切换并写入本地；未解锁点击显示解锁进度 toast。
- Settings 齿轮打开调音面板（懒加载 `renderTuning`）：静音、语言、错题本/数据导入导出/关于反馈（懒加载 `nativeModals`）。数据导出为 JSON 下载；恢复会校验结构；清空数据可撤销一次（toast 上的撤销）。
- 所有本地访问都经 `ShellPlatformAdapter.storage`（Web 层 try/catch），无账号/上传/跨站跟踪；GA4 仅在 top-frame + `brainrush.run` 域名且 `window.self === window.top` 时加载。

## J5 · 抖音小站：Feed 刷到 → 一键进详情 → 60 秒一局

1. **Feed（主包）**：刷到即看到真实竞技场画面（星空/跑道/青蛙/当前题与答案砖），HUD 显示得分与最高分（连击≥3 显示 ×N）。玩家单击任一答案砖即时反馈：
   - 答对：绿描边 + 真实像素爆裂/`+1` 浮字/角色欢呼 + 音效 + 轻震，计分并写入云存档；
   - 答错：所选砖红描边 + 正确砖绿描边 + 正确答案文案 + MISS 浮字 + 错音。
   - 反馈 520ms（答对）/1000ms（答错）后自动出下一题；期间点任意处立即推进，点中新砖则直接连续作答（仍是单次独立单击，无双击/长按/拖动）。
2. **主入口**：底部自绘按钮「开始 60 秒挑战」（`openplay.json` 的 `customDetailEntryButton: true`），位于宿主 `safeArea` 内，并按对称安全带避让右侧互动列/底部作者区（`env.symmetricBand`）；点击调用 `dy.enterDetail()` 并做防重复提交。按钮/提示/玩家/砖块都不会压到顶部导航或底部「用户名/内容由AI生成」。
3. **Detail（分包冷启动可达）**：进入即**直接开始 60 秒局**（没有第二次「开始」按钮），顶部 HUD/题干板/进度条 + 完整下落砖；点砖吸附俯冲，真实连击/狂热/粒子/音效/震动；到点画布结算卡（分数、答对/尝试、正确率、最高分、新纪录），「再来一局」≥88px 热区；返回 Feed 保留最高分。
4. **旋转/尺寸变化**：场景读取实时 `env.W/H`，`resize` 只更新画布 backing store，不重建场景、不重开当前局；安全区快照异步更新后重新校准布局；当前未作答的开局波次会重排到新的题干板下方。
5. **安全区/不透明 iframe 防护**：抖音宿主通过 `dy.watchSafeArea` 提供 safeArea/avoidAreas；无快照时用容器规范的对称兜底（Feed 侧 20%/顶 15%/底 75%；Detail 侧 12%/顶 15%/底 90%），首帧就不压宿主 chrome。Web 在 `sandbox="allow-scripts"` 的 opaque-origin iframe 中已实测可正常启动（`localStorage` 访问全部 try/catch）。
6. **音频**：抖音只播包内预制 MP3（`assets/sfx-*.mp3`、`bgm-bed.mp3`），首次手势 `env.audio.unlock()` 后播放；Feed 点击即时音效 + 轻震。

**待线上验证**：当前版本（自定义 CTA + 详情自动开跑 + Feed 连续节奏）尚未重新上传抖音（禁止外部发布），上线后需观察点击进入详情比例是否从 6.98% 明显抬升，并在真机确认安全区/触感/音效。

## J6 · 其他渠道（Bilibili Toy / TapTap / 微信小游戏）

- **Bilibili Toy**：`bilibili-toy/src/main.ts` 用 `createToyBridge` 接本地/云存档、安全区、排行榜；同一个 `RushShellController` 菜单/玩法；Frame 0 后预热玩法分块，音频核心懒加载；竖屏/横屏/短视口同 Web 布局。已 `verify:toy` 通过（0 warning）。
- **TapTap Play**：`taptap-play/src/main.ts` 通过 `createFeedBridge` 支持 Feed 自动演示（AI 演示自动答题，用于推荐流预览）与玩家局；`xd-i18n.js` 负责语言；`shell.preloadPlayScreens()` 在 boot 时预热，音频核心懒加载；`verify:taptap` 通过（仅 CLI 过期/多语言建议等非阻断 warning）。
- **微信小游戏**：`wechat-minigame/` 复用同一套 `src/rush-shell/` + `src/game/` + `audioCore`（`wx.createWebAudioContext`/`wx.createInnerAudioContext` 桥）；`wechat-minigame/src/wx-channel.ts` 提供榜单/分享/胶囊安全区/震动/激励复活等平台能力；`npm run build:wechat && verify:wechat && test:wechat` 由 `npm run build` 一并跑。**真机矮视口/微信 webview 观感仍按 `TODO.md` 待人拿手机确认。**

## J7 · 异常与无障碍路径

- **离线**：页面/资源由 Cloudflare CDN/浏览器缓存；无后端依赖；断网时玩法、错题、进度全部可用，仅反馈提交失败会提示（`nativeModals` 内处理）。
- **无 localStorage（隐私模式 / 沙箱）**：`createWebStorage` 与 `storage.ts` 都 try/catch 返回 null/忽略写入；页面仍可启动与游玩，只是进度不持久。
- **prefers-reduced-motion**：hub 卡片/植物动画与 boot 点脉冲禁用；Web 震动 API 在 `prefers-reduced-motion: reduce` 下跳过。
- **键盘**：菜单 Space/Enter 开始，1/2 切学科，Esc/P 暂停或关闭弹窗；玩法 A/D/←/→ 移动、Space/S/↓ 速降、1–5 吸附、M 静音；主按钮/弹窗有 `:focus-visible` 样式（Hub 链接）；Canvas 提供 `aria-label` 与屏幕阅读器 live status（开始/暂停/toast 同步播报）。
- **触屏缩放/字体**：Web viewport 使用 `viewport-fit=cover`；原生 dialog 按钮在 `pointer: coarse` 下 ≥44px、输入字号 16px 防 iOS 聚焦缩放（`nativeModals.css`）；`touch-action: none/manipulation` + `-webkit-tap-highlight-color: transparent` 去掉闪灰与双击缩放延迟。

## 验收路径（本仓库实际跑过的）

- Web：`node /tmp/...` CDP 无头 Chromium（`375×667`、`390×844`、`844×390`、`768×560`、`1440×900`）菜单/局内截图 + 像素比例/点击验证；`opaque-origin sandbox iframe` 启动验证。
- 抖音：`verify:dy` 0 error；`web-preview.sh selftest` Feed 首屏/操作（点答案砖 → 反馈 → CTA → 详情自动开跑）通过；详情冷启动通过。
- 抖音之外渠道：`build:toy && verify:toy`、`build:taptap && verify:taptap`、`build:dy && verify:dy`。
- 全量：`npm run build`（typecheck + 数学/单词/手感/模拟/几何/机器人/模态/worker 测试 + shell 布局 + 微信构建/纯净度/测试 + Vite + Hub SSG + SEO）与 `npm run verify:arch` 全部通过。
