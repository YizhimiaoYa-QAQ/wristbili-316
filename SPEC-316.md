# WristBili 3.1.6 基线优化 · 需求（草稿 2027-01-01）

## 0. 基线

- 新项目目录 `G:\projects\wristbili-316`，以 **官方 3.1.6 Pro rpk 的编译产物**为唯一源码基线：
  - `build/` = 解包出来的 `app.js`、各页 `*.js`、`common/`、`components/`、`manifest.json`（全是 rspack 编译后的 js，可读，无 sourcemap）。
  - 旧 fork `G:\projects\wristbili-optimize`（基于上游开源 2.1.0 源码）留作参考，不再往里加功能。
- 构建/打包：改 `build/*.js` → 在项目根执行
  `node G:\projects\wristbili-optimize\node_modules\aiot-toolkit\lib\bin.js resign`
  → 产出 `dist/com.example.band.bilibili.lite.debug.3.1.6.rpk`（用 toolkit 自带 debug 证书重签名）。**已实测**：重新签名后的包文件与官方 Pro 包逐一对应（只多了目录项），能正常生成。
- 真机侧载仍走 AstroBox（`G:\AstroBox\AstroBox-ng.exe`）。
- 约束照旧：普通用户只装这一个应用、**默认不依赖服务器**、不删功能、每次改完 commit+push；保留 AGPL 署名与原作者信息；服务器端改动放在我们自己的 `server/`（从旧 fork 带过来）。
- 改完的每处都写进 `CHANGES-316.md`。

## 1. 视频（点播）帧率提高

**3.1.6 现状（读出来的）**
- 服务器模式约 8fps：服务器回 `fps` 字段，客户端 `frameDelay = max(40, round(1000 / (fps || 4)))`。
- 帧按 `/api/frames/{sid}/batch?start=&count=` 批量拉，5 个槽预取（五缓冲）。
- 服务器自家 `server/video-frame-server.js`（旧 fork）默认 `FRAME_RATE=2`，和官方 3.1.6 的服务器协议不一定对得上——**先对齐协议**。

**要求**
1. 目标帧率：**越高越好**（他 2027-01-01 03:53：「越高越好」）——不设硬上限，以真机上稳定流畅为准；服务器能出多高就出多高，客户端跟到上限，卡了就自适应降。
2. 客户端：
   - 放低/去掉 `frameDelay` 下限 40ms（25fps 上限），帧延迟按服务器 fps 精确切。
   - 预取槽数/批量大小可调（例如 5 槽 → 8 槽，batch count 调大），保证高帧率下不卡顿不掉帧。
   - 出现慢帧时降级（丢帧跳过 / 自动降 fps），不要卡死或内存暴涨。
3. 服务器（`server/video-frame-server.js`）：
   - 提高 ffmpeg 出帧 fps；帧尺寸/JPEG 质量做成参数权衡带宽。
   - 对齐 3.1.6 的接口（`/api/frames/{sid}`、`/batch`、`/status`、`fps` 字段）。
   - `batch` 一次返回多帧，减少请求次数。
4. 验收：真机上 8fps → 目标帧率肉眼流畅；断网/慢网能退回；内存稳定；包体不显著变大。

## 2. 直播：套用「播放视频」的那套办法

**3.1.6 现状（读出来的）**
- 直播页写死了第三方服务器 `LIVE_SERVER = https://a109fb79c16339b34.app.workbuddy.host` + `SHARE_CODE`：`/live/start?room=` 启动，然后 `/live/frame?room=&t=` **每帧一个请求**取最新帧。
- 5 个 image 槽（frame0..4）预加载，距上次换帧 ≥900ms 才切（watchdog 1s）→ 实测约 1fps，官方说约 3fps。

**要求**
1. 直播改走**我们自己服务器**的取帧（像点播服务器模式那样：服务器 ffmpeg 持续解直播流→按编号产帧），不再依赖那个写死的第三方 host。
2. 客户端用「帧序列 + 多槽缓冲预取」的方式连续播放（同点播的帧槽机制）：按 seq 顺序拉、先缓冲几帧再显示、落后了就跳。
3. 目标帧率：**越高越好**（同上），按手环/网络能承受的最高来；不稳定就自动降级。
4. 没有服务器时直播页仍要能用（保留「前往直播间」「手机上看」等原按钮/兜底），不能变成必须有服务器。
5. 设置里服务器地址沿用现有 ServerConfig（含清空/规范化），直播也读同一个地址。

## 3. 旧优化思路能搬到 3.1.6 吗（2027-01-01 他问）

**能搬思路，不能直接搬代码**（3.1.6 只有编译产物，行号和代码都变了）：

| 旧优化（旧 fork） | 搬法 |
|---|---|
| 资源体积：png→jpg 压缩、删未引用图片/文件、`icon.png` 保留 512×512 | ✅ 直接照搬：改 build 包里的资源和引用即可 |
| 弹幕：同屏上限、解析量减半、解析结果缓存、滚动 tick 降频、原地修改数组 | 🔁 在 3.1.6 的 `Fullscreen/fullscreen.js` 里对照重做 |
| 帧播放循环：合并/节流 timer、预加载槽复用 | 🔁 3.1.6 已有五槽预加载，在其上重做（与第 1 条合并） |
| 网络层：直连优先 + 缓存 | 🔁 3.1.6 有 `fetchbridge`，在其上重做 |
| 页面/timer 清理：onHide/onDestroy 清 timer | 🔁 逐个审计重做 |
| 缓存层 `cacheStore`（视图/弹幕/快照缓存 + 清缓存走它） | 🔁 3.1.6 有 Cache 页，要对照重接 |
| 默认播放源、占位小封面、直播关键帧刷新 | 3.1.6 已有自己的做法（转码/服务器/五槽），不照搬，按第 1、2 条走 |

## 4. 待他确认

- [ ] 点播服务器模式目标 fps（12 / 15）
- [ ] 直播目标 fps（3 / 5）
- [ ] 新仓库名（`YizhimiaoYa-QAQ/wristbili-316`？）
- [ ] 服务器默认地址：沿用旧 fork 的地址格式，还是只本机/局域网
