# 速算狂飙 · 微信小游戏方言 (`wechat-minigame/`)

零 DOM、纯 Canvas 2D 微信小游戏构建目标，与 Web 版 `/play/rush/` **100% 共享核心引擎**（`src/game/simulation.ts`、`renderer.ts`、`themes.ts`、`progression.ts`、`characterSprites.ts`、`services/mathService.ts`），总包体严格控制在 `< 350 KB`（实测 ~120 KB）。

## 已落地的渠道化与裂变能力（对齐 `niche-tasks/014` & `015`）

- **零服务端好友榜 + 群排行 + 结算超越提示**：内置 `openDataContext/index.js`，调用 `wx.setUserCloudStorage` + `wx.getFriendCloudStorage` / `wx.getGroupCloudStorage`（显式读取 `nickname` 字段防坑），支持主页好友榜、群卡片排行以及结算页「再多答 N 题超越 XX」刺激条。
- **合规 5:4 分享与同题 PK 裂变**：配 `500×400` 专属星空忍者蛙分享图（`assets/share-5x4.png`），携带 `?ch=...` 同题种子与 `withShareTicket: true`；**严禁**「3 秒返回发奖励」等诱导分享违规逻辑。
- **游戏圈原生入口**：菜单页挂载 `wx.createGameClubButton`，对局/弹窗期间自动 `.hide()`，助力更快达成流量主开通条件。
- **高意愿激励视频救场钩子**：仅在血量用完 / 60 秒结束时提供玩家自选 `▶` 复活/加时按钮（未配置 `WX_REWARDED_AD_ID` 时自动隐藏，绝不强弹）。
- **PC 端键鼠 + 窗口自适应**：`game.json` 开启 `resizable: true`，支持 `A/D`、`←/→`、`1-5`、`Space` 速降。
- **提审中文规范 (`WX_RELEASE_CN=1`)**：强制首页标题严格为注册名 `速算狂飙`，自动门禁拦截 `Brain Rush` / `头脑冲刺` / `脑速狂飙` 泄漏。
- **抽样 WeAnalysis 埋点**：按匿名玩家 ID 做 FNV-1a 确定性抽样，避免打爆免费版 5,000 条/日配额。

## 常用命令（仓库根目录运行）

```bash
npm run build:wechat            # 构建开发版 wechat-minigame/dist/（可直接导入微信开发者工具）
npm run verify:wechat           # 纯净度门禁：0 DOM/BOM/eval、<350 KB、5:4 分享图、openDataContext
npm run test:wechat             # 无头模拟 wx 运行时冒烟测试（含好友榜/群榜/超越条/同题 PK）
npm run upload:wechat:dry-run   # CN 发布构建 + 纯净度门禁 + miniprogram-ci 干跑校验
```

## 真实上传 / 真机预览 (`miniprogram-ci`)

```bash
WX_APPID=wx1234567890abcdef \
WX_PRIVATE_KEY_PATH=~/.agents/secrets/wechat-private.wx1234567890abcdef.key \
WX_REWARDED_AD_ID=adunit-xxxx \
node wechat-minigame/scripts/upload.mjs --preview --qrcode-out preview.jpg
```

未显式传环境变量时，会自动读取 `~/.agents/env/wechat-minigame-test.env`。
