# 用户视角文案审计 — 2026-12-12

Trigger: during a `?ch=` run the screen said **"3 behind rival"** (12px, under the question bar). Liz:
「我完全不知道这样的东西的作用究竟是什么……我如果是用户的话，其实是不大理解这个存在的意义的。」

This audit applies two questions to every string and micro-element on every screen:
**what does a first-time player think this means, and is that meaning worth a pixel of attention right now.**
Default verdict: delete. Nothing new was added to compensate. Evidence frames: `docs/evidence/2026-12-12-user-view/`.

Viewport set: 390×844 (touch) and 1280×800 (pointer), zh and en. Screens: home menu, rival-challenge entry,
gameplay HUD, pause, game over, hero/world dock, settings, mistake book, data panel, About page, share text,
score card. WeChat-only surfaces (friend leaderboard, group-rank share, rescue ad, favorites hint) were read in
source and **not** verified on a device — marked “未实测”.

---

## 1. Home menu — top utility bar
Evidence: `01-home-390-zh.webp`, `23-home-390-en.webp`, `05-home-1280-zh.webp`

| # | 位置 | 现在的文案或形态 | 用户第一眼读到什么 | 判断 | 理由 | 改法 |
|---|---|---|---|---|---|---|
| 1 | `copy.tuneBtn` · 左上 | `Tune` / `设置` | en：音量调节？旁边就是喇叭图标 | 改写 | 面板里是题型+手感，不是音频；且和喇叭同排，“Tune”把用户往错的方向带 | en → `Settings` |
| 2 | `copy.mistakesBtn` · 左上第二 | `Mistakes (31)` / `错题(31)`（金色描边） | “有 31 条报警/待办” | 改写+降级 | 数字只增不减、无法“处理完”，且把功能入口做成了告警；同样的数字在错题本 tab 里有 | 去掉计数，普通配色：`Mistakes` / `错题本` |
| 3 | 喇叭图标按钮 | 只换图标，无文字 | 静音开关 | 保留 | 图标本身就是标准语义，切换态可见 | — |
| 4 | `copy.langToggle` | `中文` / `EN` | 切语言 | 保留 | 显示的是“切到哪”，约定俗成 | — |
| 5 | `copy.feedbackBtn` · 右上 | `Info` / `关于` | en：信息页？帮助？ | 改写 | 页面标题就是 About；`Info` 是名词占位，不承诺内容 | en → `About` |
| 6 | 品牌标题 | `BRAIN RUSH` / `速算狂飙` | 名字 | 保留 | 唯一的品牌面 | — |
| 7 | `copy.tagline`（仅宽屏） | `Solve fast. Catch faster.` / `算得快，接得更爽` | 一句口号 | 保留 | 只在有空间的宽屏出现，且解释了玩法 | — |
| 8 | `copy.bestLabel` · 标题下 | `Best: 6 solved` / `最高纪录：答对 6 题` | 我的最好成绩 | 保留 | 给“再来一局”一个具体对手 | — |
| 9 | `copy.dailyStreak`（条件出现） | `· 1d streak` / `· 连签 1 天` | 连续玩了几天 | 保留 | 只在已达成时出现，是唯一连续记录 | — |
| 10 | 科目切换 | 口算/单词 + 图标 | 玩什么 | 保留 | 图标+文字，一眼可懂 | — |
| 11 | `copy.loadingWord` | `Loading word deck…` / `正在加载词库…` | en：“deck”是什么牌组？ | 改写 | “deck” 是内部数据名 | en → `Loading words…` |

## 2. Home menu — main card
Evidence: `23-home-390-en.webp`, `01-home-390-zh.webp`

| # | 位置 | 现在的文案或形态 | 用户第一眼读到什么 | 判断 | 理由 | 改法 |
|---|---|---|---|---|---|---|
| 12 | `copy.sprint60` 模式块 | `60s Sprint` / `60 秒冲刺` | 一分钟冲分 | 保留 | 主模式，无歧义 | — |
| 13 | `copy.dailyMode` 模式块 | `Daily Challenge` / `每日挑战` | 每天一期 | 保留 | 上一版是 `Daily #41`，期号没人需要；已由菜单 worker 去掉 | — |
| 14 | `copy.classicMode` 模式块 | `Classic` / `经典闯关` | 另一个模式 | 保留 | 游戏惯例词 | — |
| 15 | `copy.difficultyLives` · 难度上方右对齐 | `3 lives` / `3 条命` | 三滴血……给谁？ | **删** | ①脱离分组悬浮；②`60 秒冲刺`（默认高亮模式）**根本没有命**（simulation 只在经典模式扣命），所以它对当前选择是错的；③难度真正影响的还有落速和题目难度，只报命是误导 | 删整行；难度转盘自己说明选择 |
| 16 | 难度转盘 | `‹ Easy ｜Normal｜ Hard ›` + 两端渐隐 | 横向选择器 | 保留 | 中间高亮+箭头可读；地狱难度在右侧，靠箭头可达（能力未丢） | — |
| 17 | 底部 dock 触条 | `Ninja Frog / Starfield`，`换装 ▴` | 当前角色+场景，可点开 | 保留 | 状态+入口合一 | — |
| 18 | `copy.customizeBtn` | `Style ▴` / `换装 ▴` | zh：“换装”只管衣服，里面还有场景 | 改写 | 抽屉里是角色+场景，不是服装 | zh → `外观 ▴` |
| 19 | `copy.heroesTab` / `worldsTab` | `Heroes` / `Worlds`，`像素角色` / `场景皮肤` | 两组可换的东西 | 保留 | 名字与格子里内容一致 | — |
| 20 | 锁定格 | `🔒 面具侠` | 没解锁 | 保留 | 锁 + 名字足够；点击给条件 | — |
| 21 | `copy.unlockToast` | `Goal: Reach 5× streak (2/5)` / `解锁条件：达成 5 连击 (2/5)` | en：“Goal” 是谁的目标？ | 改写 | 它是解锁条件，不是目标；(2/5) 是进度，保留但要说清是解锁 | en `Unlock: reach 5× streak (2/5)`；zh `解锁：达成 5 连击（2/5）` |
| 22 | toast 位置（全站） | 固定在 `height-56`，正好压住 dock 条 | 提示挡住“忍者蛙 · 宇宙星空”、打开抽屉时挡住第二排角色 | 改写（布局） | 提示与常驻控件抢同一块像素，2.2 秒内看起来像坏了 | 菜单态把 toast 抬到 dock 上方（收起 +56，展开 +196） |

## 3. Rival challenge entry（`?ch=` 打开时）
Evidence: `02-home-390-rival-banner.webp`, `30-home-390-rival-banner-zh.webp`

| # | 位置 | 现在的文案或形态 | 用户第一眼读到什么 | 判断 | 理由 | 改法 |
|---|---|---|---|---|---|---|
| 23 | `copy.rivalBannerTitle` | `Rival Duel` / `好友同题挑战` | en：“rival” 是谁？我什么时候有对手了 | 改写 | 挑战链接来自朋友，不是宿敌；用“friend”替代“rival” | en `Friend challenge`；zh `好友挑战` |
| 24 | `copy.rivalBannerSub` | `Target 24 solved (86%) · same seed` / `目标 24 题 (86%) · 同套题PK` | 三个实现事实：目标分、命中率、随机种子 | **删 + 改写** | `same seed` 是**程序员自嗨**：用户不知道 seed 是什么，也不需要；86% 是对方的命中率，局内无法核对、也无法行动；`Target 24 solved` 把“答对 24 题”写成了数据库字段 | 只留玩家能用的两件事：分数目标 + 同一套题 → en `They scored 24 in 60s · same questions`；zh `60 秒答对 24 题 · 同一套题`（标题已含“好友”，不重复） |
| 25 | `copy.acceptDuel` | `Accept 60s Duel` / `接招 · 60 秒同题开冲` | en：“Accept” 像日历邀请 | 改写 | 按钮写动作，不写协议 | en `Take the challenge`；zh 保持 |
| 26 | `copy.dismiss` | `×` | 关掉 | 保留 | — | — |
| 27 | `copy.rivalReceivedToast` | `Rival challenge loaded: beat 24!` / `收到好友同题挑战：目标 24 题！` | 同一句话第二次说 | **删** | 横幅就在同一屏上方，说的完全一样；而且 toast 压住 dock | 删 toast，保留横幅 |

## 4. Gameplay HUD
Evidence: `03b-gameplay-390-rival-ghost-8s.webp`, `18-gameplay-390-zh.webp`, `07-gameplay-1280-en.webp`

| # | 位置 | 现在的文案或形态 | 用户第一眼读到什么 | 判断 | 理由 | 改法 |
|---|---|---|---|---|---|---|
| 28 | 左上 `‹` | 返回 | 退出 | 保留 | — | — |
| 29 | 分数胶囊 | `0` / `0 题`；连击时 `12 🔥×3` | 我的分 | 改写 | zh 的“题”在单词模式里是错的（单词不是题），en 又是裸数字；统一成数字，连击变体已自带含义 | 两种语言都只画数字 |
| 30 | 计时 | `59s`（≤10s 变红） | 还剩多久 | 保留 | 关键决策信息 | — |
| 31 | 经典模式生命 | `♥ 3` | 还剩几条命 | 保留 | 该模式的核心资源 | — |
| 32 | 局内静音按钮 | ~~`SFX` / `Mute`~~ 已由菜单 PR #31 连同按钮一起移除（音效开关只在首页） | — | 已删（#31） | 同一个开关同时出现在首页和局内是重复；#31 已收敛到首页图标 | 无需动作 |
| 33 | 暂停 `❚❚` | 暂停 | 暂停 | 保留 | 标准符号 | — |
| 34 | 题目板 + 4px 进度条 | `19 + 9 = ?` + 金色时间条 | 要算什么、还剩多久 | 保留 | 一屏的核心 | — |
| 35 | **对手幽灵节奏条** | `-3 behind rival` / `与对手持平`（12px，紧贴题目下方） | “rival 是谁？差 3 是什么差 3？我现在能做什么？” | **删** | **纯程序员自嗨**：①它把 `targetScore × elapsed` 这个合成幽灵直接印在玩家视线正中央；②局内无法查看对方、无法核对、无法据此改变任何操作——看到也只是焦虑；③“rival/对手”这个概念只出现在 `?ch=` 链接里，第一次见没有任何定义；④它跨状态泄漏：`0s` 结算后仍画在结算弹窗后面（见 `11-gameover-390-rival.webp`）；⑤结局页已经有一行结算 | 整块删除（`renderGameplay.ts` ghost strip），三个 copy key 一并删除。挑战关系在入口横幅和结算面板各说一次就够 |
| 36 | `copy.hintWasd` / `hintArrows` | `A / D move · Space slam` / `← / → move · Space slam` | 键盘怎么操作 | 保留 | 只在真键盘、非触屏时出现，是真实按键 | — |
| 37 | 触屏提示 | **已无**（菜单 worker 移除） | — | 观察 | 手机上第一次进入没有任何提示；点方块是唯一可操作对象，可自行发现。本轮不新增元素 | 记录，不动作 |

## 5. Pause
Evidence: `19-pause-390-zh.webp`, `08-pause-1280-en.webp`

| # | 位置 | 现在的文案或形态 | 用户第一眼读到什么 | 判断 | 理由 | 改法 |
|---|---|---|---|---|---|---|
| 38 | `copy.pausedTitle` | `Paused` / `已暂停` | 停了 | 保留 | — | — |
| 39 | `copy.pausedSub` | `Tiles are frozen right where you left them.` / `方块已定格在当前位置` | 一句看着就像“已暂停”的解释 | **删** | 它复述用户看得见的事实；玩家真正的疑问是“计时停没停”，这句也没回答。删掉后标题+按钮已经完整 | 删 key、删绘制，弹窗高度 228→200，按钮上移 |
| 40 | `copy.resume`（+`Space`） | `Resume` | 继续 | 保留 | — | — |
| 41 | `copy.restart` | `Restart Run` / `重开本局` | 重来 | 保留 | — | — |
| 42 | `copy.mainMenu` | `Menu` / `返回主页` | 退出到首页 | 保留 | — | — |

## 6. Game over
Evidence: `26-gameover-390-en-classic.webp`, `11-gameover-390-rival.webp`, `27-gameover-1280-en-classic.webp`

| # | 位置 | 现在的文案或形态 | 用户第一眼读到什么 | 判断 | 理由 | 改法 |
|---|---|---|---|---|---|---|
| 43 | `copy.runComplete` / `outOfLives` / `drillComplete` | `Sprint Complete` / `Out of Lives` / `Mistakes Cleared`，`本局结算` / `血量用完` / `错题清零` | 这局怎么结束的 | 改写（zh 一处） | zh“血量”和 HUD 的 ♥、解锁条件里的“命”是三套词 | zh `outOfLives` → `没命了` |
| 44 | 段位名 | `FIRST SPRINT` / `热身起步` | 一个称号 | 保留 | 奖励词汇，和字母印章互补 | — |
| 45 | 段位印章 | `C` | 等级 | 保留 | — | — |
| 46 | `copy.newBest` | `NEW BEST` / `破纪录` | 破纪录了 | 保留 | — | — |
| 47 | 对手结算面板 | `Rival edged you (6 vs 24)` / `惜败对手（6 : 24）` | en：“edged”= 险胜？6 比 24 是惨败 | 改写 | 用词撒谎（4 倍差距不叫 edged），且“rival”仍未定义 | en `Didn't beat it: 6 vs 24` / `You beat it: 24 vs 21`；zh `没超过：6 : 24` / `超过了：24 : 21` |
| 48 | 三列数据 | `SOLVED / ACCURACY / STREAK`（计时）或 `BEST`（经典） | 这局表现 | 保留 | 每列都是玩家会拿来对比的数 | — |
| 49 | `copy.gapToBest` | `Only 4 away from Personal Best!` | 差一点就破纪录 | 保留 | 数字带决策：再来一局 | — |
| 50 | `copy.gapToRank` | `Only 4 more for B-Rank!` | 再答 4 题升级 | 保留 | 同上 | — |
| 51 | 解锁块 | `★ NEW UNLOCK! Sunny Desk [Equip]` | 新东西，可立刻换上 | 保留 | 奖励 + 动作 | — |
| 52 | `copy.revengeDrill` | `Revenge Drill (3 mistakes)` / `错题复仇（3 题）` | 用刚错的题再打一局 | 保留 | 本产品最有价值的下一步（P0 留存路径） | — |
| 53 | `copy.rescueTimed/Classic` | `▶ Watch Ad · +15s Overtime`（未实测） | 看广告续命 | 保留 | 明码标价，无欺骗 | — |
| 54 | `copy.playAgain`（+`Space`） | `Play Again` | 再来 | 保留 | — | — |
| 55 | `copy.duelFriend` | `Duel Friend` / `好友同题 PK` | en：名词还是动词？ | 改写 | 中文是动词短语，英文写成了两个名词 | en `Challenge a friend` |
| 56 | `copy.saveCard` | `Save Card` / `存战绩图` | 存什么卡？ | 改写 | 产物是图片，不是卡 | en `Save image` |
| 57 | `copy.mainMenu` | `Menu` | 回首页 | 保留 | — | — |
| 58 | `copy.cardSavedToast` | `Score card PNG saved!` | “PNG”是什么 | 改写 | 格式名对用户无意义 | en `Image saved.` |
| 59 | `copy.shareCopiedToast` / `shareDoneToast` | `Challenge link copied — send to a friend!` / `同题挑战链接已复制，快发给好友！` | 链接复制好了 | 保留 | 有下一步 | — |
| 60 | `copy.favoritesToast`（微信） | `点右上角「···」添加到我的小程序，明天秒开！` | 加桌面快捷入口 | 保留 | 微信语境正确（未实测） | — |
| 61 | 战绩图 PNG | `BRAIN RUSH · 60S SPRINT · MATH` + 段位 + 三项数据 + 域名 | 一张可发群里的成绩图 | 保留 | 已是最小信息集 | — |

## 7. Settings（`设置` / `Settings`）
Evidence: `13-tuning-390-en.webp`, `28-tuning-1280-en.webp`

| # | 位置 | 现在的文案或形态 | 用户第一眼读到什么 | 判断 | 理由 | 改法 |
|---|---|---|---|---|---|---|
| 62 | `copy.tuningTitle` | `Practice & Arena Feel` / `题型与手感设置` | 两组设置 | 保留 | 两个分区名都在下面 | — |
| 63 | 快捷方案 5 连 | `Balanced / Add ≤20 / Mul/Div / Rem / Signed` | `Rem`、`Signed` 是什么？ | **删 2 + 改写 1** | `Rem`（余数）、`Signed`（负数）是数学缩写，不是玩家词；下面已有「带余数」「含负数」开关，能力未丢 | 只保留 3 个：`Balanced / Add ≤20 / × ÷ ≤20`（`20内乘除`）；删 `presetRemainder`、`presetSigned` |
| 64 | `copy.operations` | `Operations` / `运算类型` | 练什么运算 | 保留 | — | — |
| 65 | `copy.opMixed/opAddSub/opMulDiv` | `Mixed / + − / × ÷` | 三种运算 | 保留 | 符号即语义 | — |
| 66 | `copy.rangeAuto` | `Auto` / `渐进` | en：自动什么？ | 改写 | 真实行为是范围随分数上涨，`Auto` 什么都不说 | en `Adaptive` |
| 67 | `copy.range50` | `50+` | 50 以上还是不止 50？ | 改写 | 枚举真值是 ABOVE_50 | en `Above 50` |
| 68 | `copy.remainders` / `negatives` | `Remainders: OFF` / `Negatives: OFF` | 状态 + 开关 | 保留 | 一按钮同时显示状态和动作 | — |
| 69 | `copy.wordDirection` 行 | `Direction / Mixed / EN → ZH / ZH → EN` | 出题方向 | 保留 | — | — |
| 70 | `copy.feelSection` / `dropPace` / `moveSpeed` | `Arena Feel` / `Drop` / `Move` | 手感三档 | 保留 | — | — |
| 71 | `copy.lanes` | `Lanes: 2 / 2–4 / 3–5` / `道数` | en：“lane”是跑道吗？ | 改写 | 玩家眼里是同时出现几个答案，不是赛道编号；数字 2/2–4/3–5 才有意义 | en `Answers`；zh `答案数` |
| 72 | `copy.slow/normal/fast` | `Chill / Snappy / Turbo`，`舒缓 / 爽快 / 极速` | 三档 | 保留 | 形容词档位，不装术语 | — |
| 73 | `copy.done` | `Done` / `完成` | 关掉 | 保留 | 与 × 重复但符合移动端习惯 | — |

## 8. Mistake book
Evidence: `14-mistakes-390-en.webp`

| # | 位置 | 现在的文案或形态 | 用户第一眼读到什么 | 判断 | 理由 | 改法 |
|---|---|---|---|---|---|---|
| 74 | 标题 / tab | `Mistake Book`，`Math (17)` / `Word (0)` | 我的错题，按科目分 | 保留 | 计数在这里才有意义 | — |
| 75 | 行内“你选的” | `Picked: 24` / `你选了: 24` | 我当时选了什么 | 保留 | — | — |
| 76 | 行内正确答案 | 绿色 `42`，**无标签** | 这个绿数字是什么？ | 改写 | 两个数字并排，只有一个有标签；第一眼要靠颜色猜 | `file: src/web/nativeModals.ts:124-127` → 正确答案加前缀 `Answer` / `答案` |
| 77 | 漏接 | `Picked: Missed` | 我“选”了漏接？ | 改写 | 漏接不是选项 | `file: src/web/nativeModals.ts:122` → `Picked: —`，或直接 `Missed` |
| 78 | 导出 | `Export CSV` / `导出 CSV` | 导出表格 | **删** | 数据面板已有 JSON 备份；CSV 是给表格软件的第二出口，普通玩家不需要，却占了底栏三分之一 | `file: src/web/nativeModals.ts:135-148` 删除该按钮 |
| 79 | 清空 | `Clear` / `清空` | 一键清掉 | 改写 | 无确认、无撤销，误触即失 | `file: src/web/nativeModals.ts:151-159` → 二次确认，或复用 `dataCleared` 式 undo toast |
| 80 | 主按钮 | `Drill Mistakes` / `错题复仇` | 拿这些题再打 | 保留 | 核心回路 | — |
| 81 | 空态 | `Zero mistakes right now. Missed questions land here…` | 现在没错题 | 保留 | 解释了这里将来会出现什么 | — |

## 9. Data panel
Evidence: `16-data-390-en.webp`

| # | 位置 | 现在的文案或形态 | 用户第一眼读到什么 | 判断 | 理由 | 改法 |
|---|---|---|---|---|---|---|
| 82 | 说明句 | `All scores, unlocks, mistakes, and settings stay locally in your browser — nothing is uploaded.` | 数据在这台机器 | 保留 | 一句话说清隐私承诺 | — |
| 83 | 导出 | `Export JSON Backup` / `导出 JSON 备份` | “JSON”是什么 | 改写 | 格式名进按钮 | `file: src/web/nativeModals.ts:192` → `Download backup file` / `下载备份文件` |
| 84 | 重置 | `Reset Local Data` / `重置全部数据` | 清空一切 | 改写 | 破坏性操作没有确认；只有事后 toast | `file: src/web/nativeModals.ts:203-211` → 二次确认（写清不可恢复） |
| 85 | `copy.dataCleared` + `Undo` | `Local data reset.` + 撤销 | 还能撤回 | 保留 | 撤销是这里最便宜的保险 | — |

## 10. About / 关于
Evidence: `15-info-390-en-top.webp`, `15b-info-390-en-feedback.webp`, `25-info-390-zh-top.webp`

| # | 位置 | 现在的文案或形态 | 用户第一眼读到什么 | 判断 | 理由 | 改法 |
|---|---|---|---|---|---|---|
| 86 | 标题 / 目录 | `About`，`Contents` / `关于`，`目录` | 说明页 | 保留 | — | — |
| 87 | 简介 | “六十秒一局的答题小游戏……” | 这是什么 | 保留 | 诚实、有作者口吻 | — |
| 88 | 怎么玩 · 第 1 条 | `One run lasts 60 seconds. Right answers score; a wrong or missed one costs a life.` / `一局 60 秒。接对加分，接错或漏接扣一条命。` | 每局 60 秒，答错扣命 | 改写 | **事实错误**：60 秒模式没有命，经典模式没有 60 秒。说明页把两个模式揉成了一条 | `file: src/web/infoPage.ts:51-55, 81-85` → 拆成两条：`60s Sprint: as many answers as you can in one minute.` / `Classic: three lives — a wrong or missed answer costs one.`（zh 对应） |
| 89 | 怎么玩 · 第 2 条 | 错题进错题本，可复仇 | 错了还能练 | 保留 | — | — |
| 90 | 怎么玩 · 第 3 条 | `A daily set everyone shares, plus duel links…` | 每天同题、可发链接 | 改写（小） | “everyone shares” 说过头了：是同一套题，不是共享行为 | `file: src/web/infoPage.ts:84` → `A daily set with the same questions for everyone, plus duel links…` |
| 91 | 数据与隐私 | 本机存储、GA 只统计访问 | 数据不离开 | 保留 | 唯一需要信任的一段话，写得清楚 | — |
| 92 | 反馈引导 + 输入框占位 | `Tell me what felt off, or what you want next.` + 占位同一句 | 同一句话读两遍 | **删**（其一） | 引导语与占位符逐字重复 | `file: src/web/infoPage.ts:90-92` → 保留引导语，占位改 `Type your message…` / `在这里输入…` |
| 93 | 发送 / 状态 | `Send feedback` / `Sending…` / `Sent — thank you!` | 发出去了 | 保留 | 三态完整 | — |
| 94 | 找到我 | 3 个外链 + 一句注解 | 作者的其他东西 | 保留 | 关于页的正当内容 | — |

## 11. Share output
Evidence: `31-share-text.txt`（脚本调用 `shareOrCopyWebDuel` 取回原文）

| # | 位置 | 现在的文案或形态 | 用户第一眼读到什么 | 判断 | 理由 | 改法 |
|---|---|---|---|---|---|---|
| 95 | en 分享文本 | `Brain Rush 60s Sprint (Math) · A-Rank! 24 solved · 86% accuracy · ×5 streak` + `Beat my score on the exact same questions: …` | 我的成绩 + 同题挑战 | 保留 | **“exact same questions” 才是“same seed”该说的话**，说明这套概念本来就能用人话讲 | — |
| 96 | zh 分享文本 | `速算狂飙 60s Sprint (Math) · A 级！答对 24 题 · 正确率 86% · 最高连击 ×5`（实测，见 `31-share-text.txt`） | 中文消息里夹着两个英文词 | 改写 | `modeTag` 与 `subTag` 在两种语言下都硬编码英文；`appTitle` 已随平台正确变化，说明这条路径本身支持中文 | `file: src/web/share.ts:16-24` → zh 分支用 `60 秒冲刺` / `口算`（`Daily #N` 同步用 `每日第 N 期`） |

## 12. Naming drift（不是元素，是不一致）
| # | 位置 | 现状 | 判断 | 理由 | 改法 |
|---|---|---|---|---|---|
| 97 | 产品名 | 游戏内中文标题 `速算狂飙`；hub 卡片仍 `头脑冲刺` | 改写（交接） | 同一个产品两个名字，用户从首页点进来会以为换了东西 | `src/hub/catalog.ts:324` 改为 `速算狂飙`（或反向统一），与 `wechat-minigame/wechat.config.json` 对齐 |
| 98 | 跑道 vs 答案 | 主菜单已无跑道词，设置里仍有 `lanes` | 见 #71 | — | — |

---

## 判断为「程序员自嗨」的条目（及用户为什么不在乎）

| 条目 | 为什么是自嗨 |
|---|---|
| 局内幽灵条 `-3 behind rival`（#35） | 把 `targetScore × elapsed` 的合成对手画进视线中央。玩家在跑动中无法查看、无法核对、无法据此行动；它存在的理由只是“我们有这个字段”。 |
| `same seed`（#24） | 内部随机数术语。同样的事分享文案已经写成 “the exact same questions”，证明根本不需要这个词。 |
| 对方命中率 `(86%)`（#24） | 局内无法核对对方命中率，看到也不能改变任何操作。 |
| `3 lives` 悬浮在难度上方（#15） | 默认模式（60 秒）不掉命，这个数字对当前选择是假的；它更像是把 `DIFFICULTY_CONFIG.lives` 抄到屏幕上。 |
| `Mistakes (31)` 金色计数（#2） | 一个只增不减的计数器被做成告警徽章；玩家没有“处理完 31 条”的动作。 |
| `Rem` / `Signed` 预设（#63） | 数学缩写直接当作按钮标签；同一面板下方的中文开关已经说清了同样的设置。 |
| `Export CSV`（#78） | 为“数据可导出”这个工程美德加的第二出口，普通玩家不会用表格软件分析错题。 |
| `Score card PNG saved!`（#58） | 格式名进提示语。 |
| `SFX`（#32） | 行业缩写；旁边就是喇叭图标，用户只需要知道“有声/静音”。 |

---

## 这个产品现在到底在说什么

四条，每条只有一个落点：

1. **一分钟，接住正确答案。** → 首页 `60 秒冲刺` 主按钮 + 局内题目板 + 结算 `本局结算`。
2. **错的题会回来找你。** → 结算页 `错题复仇（n 题）` 是主路径；`错题本` 只是它的仓库。
3. **同一套题：今天所有人一样，朋友之间也一样。** → `每日挑战` 与 `好友挑战` 横幅（“同一套题”），分享文案 “the exact same questions”。
4. **你看到的样子是你的。** → dock（忍者蛙 · 宇宙星空 → 外观）。

支撑信息只在需要时出现：最好成绩（首页一行）、数据只在本机（关于页一段）。
不再出现的概念：rival / seed / 命中率 / 跑道 / 命数（在不用命的模式里）。

---

## 落地记录

判决分布（96 个元素行）：**删 8 · 改写 26 · 降级 1 · 保留 60 · 已由 #31 删除 1**（另有 1 条观察不动作）。
“删 8” 之外还连带删掉：2 个预设 chip（#63）、2 个事实字段（#24 的 `(86%)` 与 `same seed`）、1 个重复 toast（#27）。


本轮由我直接改的（`copy.ts` + 幽灵条 + 主菜单 + toast 位置 + 设置面板预设）：
#1 #2 #11 #15 #18 #21 #22 #23 #24 #25 #27 #29 #35 #39 #43 #47 #55 #56 #58 #63 #66 #67 #71

交给路由的（文件、区域、最小改动意图）：
#76 #77 #78 #79 #83 #84（`src/web/nativeModals.ts`）
#88 #90 #92（`src/web/infoPage.ts`）
#96（`src/web/share.ts:18-20`）
#97（`src/hub/catalog.ts:324`）
#36/触屏提示（`renderGameplay.ts` 显示条件）— 记录，不动作

### 复测（改完）

| 项 | 结果 | 证据 |
|---|---|---|
| `npm run check`（tsc） | 通过 | — |
| `npm run build`（check + 全部测试 + hub 构建 + SEO 验证） | 通过 | `/tmp/br-build2.log` |
| 390×844 touch，zh/en：首页 → 60 秒一局 → 暂停 → 结算 | 走通，`window.__errs` 为空 | `after-01/02/04/05/09/10/12/13-*` |
| 1280×800：首页 | 走通 | `after-03-*` |
| 好友挑战入口（zh/en） | 横幅只剩分数目标 + 同一套题；加载时不再弹重复 toast | `after-07/08-*` |
| 局内（rival） | 题目下方已无节奏条，结算后也不再残留 | `after-09-*`、`after-10-*` |
| 设置面板 | 预设 3 个，`Adaptive / Above 50 / Answers` 就位 | `after-06-*` |
| 解锁 toast | 抬到 dock 之上，不再遮挡角色格 | `after-11-*` |

WeChat 专属面（好友榜、群排行分享、看广告复活、收藏提示）只读了源码，未在真机复测。
