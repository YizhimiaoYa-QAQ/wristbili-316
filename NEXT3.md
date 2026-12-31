# NEXT3.md — 第四轮：设置页加「帧率」选项

用户要：在手环应用的「设置」里加一个帧率选择项，让用户自己挑播放帧率。

## 要做的
1. 先读 `build/Settings/settings.js` 现在的设置项怎么存（@system.storage 的 key、默认值、UI 行样式），照着同样的写法加一项「帧率」。
2. 选项建议：15 / 20 / 25 / 30 fps（默认 20，和 server/video-frame-server.js 的 FRAME_RATE 默认 20 对齐）。存数即可。
3. 用法要接上：Video/Fullscreen 页请求服务器开解码时，把选中的 fps 作为参数带上（改 server/video-frame-server.js 让它接受请求里的 fps 参数，覆盖默认，clamp 1~30），以及播放时 applyServerFps 用服务端返回的 fps（现有逻辑）。
4. 若远端 segment 服务器不支持 fps 参数，就只影响自有服务器；不要弄坏远端路径。
5. 改完用 `& G:\node\node.exe repack.js` 重新打 rpk，验证 180 条目和 META-INF/CERT。
6. 写进 `CHANGES-316.md`。不要 commit/push（我来）。

## 不要做
- 不改 `SPEC-316.md`。
