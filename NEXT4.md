# NEXT4.md — 第五轮：本地帧缓存只保留最近一部

用户要：手环本地的视频帧缓存只留最近一部视频的帧，其余的删掉（不是播完即删，是只留一部）。

## 现状
- `build/app.js` 的 `framecache.prefetch` 把帧写到 `internal://files/wristbili/<sessionId>/f_00000.jpg...`，开头会先 rmdir 自己的目录；除此之外**没有**任何清理，旧视频的目录一直留着。
- `Video/video.js`、`Fullscreen/fullscreen.js` 都通过 `_framecache.default.prefetch` 缓存。
- 相关 API：`@app-module/system.file`（可 listDir / rmdir recursive / 删目录），可先确认 Vela 上 `internal://files/wristbili/` 的列目录写法能跑通（用 Node 模拟或看文档/现有代码用法）。

## 要做的
1. 在 prefetch 写到一半/完成后，或者在新视频开始缓存时，把 `internal://files/wristbili/` 下除了当前 sessionId 以外其他 session 目录删掉（只留最近一部）。
2. 失败要吞掉，不影响播放；注意别删到正在用的那个目录。
3. 如果本地离线缓存（video.js 里的「离线 N 帧」功能）也存到同一目录，别把离线用途弄坏——先看清离线数据存在哪儿。
4. 改完语法检查、用 `& G:\node\node.exe repack.js` 重打 rpk，验证 180 条目 + META-INF。
5. 写进 `CHANGES-316.md`。不 commit/push。

## 不要做
- 不改 `SPEC-316.md`。
