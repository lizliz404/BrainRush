# Backlog

开着的活，按「先做哪个最值」排。做完就删掉这一条，别让它烂在这儿。

## 1. 剩余 4 张海报卡（flappy / afterbell / rewire / holopinch）

`rush` / `pocket` / `trauma` 三张已经按 `scripts/cards/` 的模板出图（1200×630，同时供卡片和 og:image）。剩下四张还是旧卡：图里烤死了 URL 药丸或游戏自己的中文 UI，移动端特别刺眼。

不能脚本直出，因为实时截图自带游戏标题层和中文标签。逐张要的美术方向：

| 游戏 | 需要的画面 |
|---|---|
| Flappy FPV | 刚穿过管道的飞行帧，带速度感；天空占大面积，文字栏压在云上 |
| Afterbell | 关掉开始菜单的夜景走廊，只留光源和角色剪影 |
| Rewire City | 一帧不含 UI 的地铁场景（轨道、积水反光、道具箱） |
| HoloPinch | 全息体拍大（占画面 1/3 以上），深底冷光，不要缩成小图标 |

统一规则：一张卡一种语言（英语）、像素字标 + 一条色杠 + 一句衬线说明 + 一行 byline、没有 URL、没有大写字母间距微标签。

## 2. 游戏页的「独有内容」

现在每个游戏页的说明是同一套模板骨架（是什么 / 怎么玩 / 操作 / 技巧 / 为什么做成这样）。人不讨厌，但也不稀缺。真正只有我们有的数据还没放上去：

- 60 秒成绩真实分布（P25/P50/P90）、各题型正确率
- 玩家错题 Top 10（真实聚合）
- Daily Challenge 当日全球完成率 / 平均分
- `test-feel-tuning`、`test-bot-calibration` 已经在跑，把它们调出来的数字写成人话

## 3. 元数据立场没统一

`robots.txt` 里那串 AI 拦截是 Cloudflare 边缘注入的（仓库里 `robotsTxt()` 只输出 `Allow: /`），但又发着 `llms.txt` 邀请 AI 读。二选一要在 Cloudflare 后台关掉 AI Crawl Control / Managed robots.txt 才生效。

## 4. 待定：iframe 还是 URL 即游戏

现在每个游戏页是「iframe 全屏 + 下方说明」，neal.fun 是 URL 本身就是游戏。前者好维护（7 个独立服务），后者更干净。要不要走 worker 直接把 `/<slug>/` 反代到子服务，属于架构决策，没定之前不动。
