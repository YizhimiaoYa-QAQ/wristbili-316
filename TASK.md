# 任务：WristBili 3.1.6 基线优化（第一批）

工作目录 `G:\projects\wristbili-316`。先读 `SPEC-316.md`，本次按它的第 1、2、4 节做第一批改动。

## 基线是什么

- `build\` 是官方 WristBili 3.1.6 Pro rpk 解包出来的**编译产物**（rspack 输出的 js，可读、带缩进）：`app.js`、各页 `<Page>/<page>.js`、`common/`、`components/`、`manifest.json`。**它就是本项目的源码**，直接改这些 js，改完保持原有格式/缩进，不要美化整体文件。
- 旧的 2.1.0 fork 在 `G:\projects\wristbili-optimize`（有 src/*.ux 源码），**只作参考**（比如旧优化怎么写的），不要往那边改。
- `server\` 是从旧 fork 拷来的自家服务器代码（node），可以改。
- 不要动 `SPEC-316.md`、`TASK.md`。

## 打包（改完必跑）

```
cd G:\projects\wristbili-316
& G:\node\node.exe G:\projects\wristbili-optimize\node_modules\aiot-toolkit\lib\bin.js resign
```

产出 `dist\com.example.band.bilibili.lite.debug.3.1.6.rpk`。这条已经验证过能跑通。

## 第一批要做的（按优先级）

1. **点播服务器模式提帧率 → 目标 15fps**
   - 客户端 `build\Fullscreen\fullscreen.js`：`frameDelay = Math.max(40, Math.round(1000/(fps||4)))` 等帧延迟/播放循环要能跟到 15fps（≥66ms/帧）——检查和放低节流下限；五槽预取在 15fps 下够不够，必要时加槽/加批量；卡了要能自适应降级。
   - `server\video-frame-server.js`：对齐 3.1.6 的服务器协议（`/api/frames/{sid}`、`/api/frames/{sid}/batch?start=&count=`、status 返回 `fps` 字段等，先在 3.1.6 的 js 里读清楚它期待什么），默认出帧率提到 15fps，`FRAME_RATE` / `LIVE_FPS` 环境变量可调。
2. **直播套用视频帧序列那套 → 目标 5fps**
   - `build\Live\live.js` 现在写死了第三方 `LIVE_SERVER`（`a109fb79c16339b34.app.workbuddy.host`），每帧一个请求、≥900ms 才换帧。
   - 改成走自家服务器（ServerConfig 的地址）：服务器持续解直播流按序产帧，手环端按 seq 顺序拉、多槽缓冲预取、落后跳帧。没有服务器时保留原来的按钮/提示兜底，不能变成必须有服务器。
3. **动画/滑动卡顿**（SPEC 第 4 节）：先排查 3.1.6 实际代码里列表页（Home/Search/My/Dynamic 等）的问题，能改的就改；图片封面缩略图前缀、页面 `onHide`/`onDestroy` 停 timer、弹幕 tick 降频等。做不完的记下来。
4. **旧优化思路搬运**（SPEC 第 3 节）：资源体积那套（png→jpg 压缩、删未引用资源、`icon.png` 保持 512×512 不动）可以照做；其余（弹幕节流、缓存层、timer 清理）时间够就对照重做。

## 硬约束

- 不删功能、不改 UI 布局、不引入新依赖、不加 npm 包。
- 每次改完把改了什么写进 `CHANGES-316.md`（追加，带时间）。改完跑一次打包，确认 rpk 生成成功。
- **不要 git commit / push**，我（大肥鱼）来提交。
- 完成后用中文汇报：改了哪些文件、怎么验证的、哪些没做/拿不准。
