# CHANGES-316.md

> 基线：官方 WristBili 3.1.6 Pro rpk 解包产物（`build/`）；保留 AGPL-3.0 署名、LICENSE 与原作者信息。
> 每次改动按时间追加；不 commit/push。

## 2027-01-01（上一轮 + 本轮续作）

### 1. 点播服务器模式提帧率（目标 15fps）

- `server/video-frame-server.js`
  - 对齐 3.1.6 协议：`POST/GET /api/frames`（支持表单体 bvid/cid/url/cookie 与直链 url）、`GET /api/status/{sid}`、`GET /api/frames/{sid}`（状态别名）、`GET /api/frames/{sid}/batch?start=&count=`（返回 base64 data URI 数组，减少请求数）、`GET /api/frame/{sid}/{index}`（单帧 JPEG，1 起始）。
  - 状态/建会话返回 `fps` 字段；`/api/health` 增加 `fps` / `liveFps`。
  - 默认出帧率 `FRAME_RATE=15`（环境变量可调，1~60），帧数上限默认跟随 120 秒（至少 600 帧，可用 `MAX_FRAMES` 覆盖）；`FRAME_WIDTH`/`FRAME_HEIGHT`/`JPEG_QUALITY` 可调。
  - ffmpeg 增加 `-start_number 1`，支持 `FFMPEG_PATH`；单帧响应带 `Content-Length`；帧文件读取加校验与 `no-store`。
  - 批量接口 count 上限 60；对会话 id 做字符集校验。
  - 直播部分见第 2 节。
- `build/Fullscreen/fullscreen.js`
  - `frameDelay` 下限从 40ms 降到 16ms（上限约 60fps），按服务器返回 fps 精确计算（15fps → 67ms），新增 `applyServerFps` / `noteSlowFrame` / `noteSmoothFrame` 自适应降级与恢复：慢帧时逐步放宽延迟（最高约 1s），稳定后逐步回到服务器 fps。
  - 预取槽从 5 个扩到 8 个（`SLOT_COUNT=8`，模板新增 frame5~7 及 opacity5~7），`readySlotAhead`/`reconcilePrefetch` 等同步按 8 槽计算；`frameDelay=33` 的转码/图片帧模式保持。
  - `framecache` 批量拉帧 `batchSize 30 → 40`，单帧并发回退 `4 → 6`。
  - `onHide` 清帧/卡顿 timer 并暂停弹幕；`onShow` 恢复播放与弹幕；`onDestroy` 保持完整清理。
  - 进度/卡顿：`startStallWatch` 改为按当前帧间隔动态计算（500~3000ms），停顿时记录慢帧；`playToken`/`lastSwapAt` 记录用于防重入。
  - 静态封面占位改为缩略图（`@336w_189h_1e_1c.jpg`），避免先拉原图。
- `build/Video/video.js`
  - 同步服务器 fps 自适应逻辑（`applyServerFps` / `noteSlowFrame` / `noteSmoothFrame`）与 `frameDelay` 精确切帧；8 槽预取（模板新增 frame5~7 及事件）。
  - `onHide` 清帧/卡顿 timer；`onShow` 恢复；`onDestroy` 原有 `cleanupPlayback` 保留。
  - 静态封面/占位改为缩略图（`@312w_176h_1e_1c.jpg`），图片帧模式不再先拉原图；`buildCoverFrameList` 只保留带 `@…` 的裁切变体。
- `build/Search/search.js`
  - 搜索封面统一缩略图并在追加后缀前去掉已有的 `@…` 片段。

### 2. 直播套用帧序列播放（目标 5fps）

- `server/video-frame-server.js`
  - 直播默认 `LIVE_FPS=5`（可调 1~30），`LIVE_WIDTH`/`LIVE_HEIGHT`/`LIVE_QUALITY`/`LIVE_BUFFER_FRAMES` 可调。
  - 直播会话保留环形帧缓冲（默认 60 帧，带 seq/时间戳）；`/api/live/status` 返回 `fps`/`seq`/`buffered`/`oldestSeq`；`/api/live/frame?room_id=&seq=` 按 seq 取帧（兼容不带 seq 返回最新帧），`/api/live/stop` 保留。
  - 直播状态/帧请求刷新 `lastAccess`，空闲 30 秒自动停 ffmpeg。
- `build/Live/live.js`
  - 读取 `bili_server_addr`（与 ServerConfig 同一个 key，做地址规范化与 query 参数保留）；配置了自家服务器且不是旧第三方 host 时走自家 `/api/live/status`、`/api/live/frame?room_id=&seq=`、`/api/live/stop`。
  - 自家服务器模式改为「seq 序列 + 5 槽预取」：按 seq 顺序拉，先在缓冲中积累再显示，落后超过 6 帧自动跳帧（重置前端 seq 并清旧槽），坏帧/404 跳过并追进度，自适应延迟（200ms 起，不稳最高放慢到 ~500ms，稳定后回落），状态轮询节流到 100ms 并即时补槽。
  - 未配置服务器/配置为旧第三方 host 时保留原第三方 `/live/start`、`/live/frame`、`/live/stop` 逻辑；失败或未开播仍显示原「手环上看直播 / 前往直播间 / 手机上看」按钮与提示。
  - `onHide`/`onDestroy` 清理 live timer、watchdog、状态 in-flight 标记并请求停流。

### 3. 动画/滑动卡顿与页面 timer 清理

- `build/Home/home.js`
  - 修复封面懒加载：`pendingPics` 此前从未填充导致 20 张封面同时加载；现先显示 `cover_loading.png` 占位，首屏先上 3 张、其余每 55ms 分批替换；隐藏时暂停、显示时续传。
  - 首页 `spinDeg` 动画 timer（100ms，模板实际未使用）停止空转；隐藏时停 spinner/图片/预加载 timer，`onShow` 恢复；`onDestroy` 原有清理保留。
  - 封面/头像/直播图统一缩略图并先去掉已有 `@…`；帧预载不再加载原图，改为 336w/208w 缩略图并防止重复 timer。
- `build/Search/search.js`
  - 光标 timer 改为 `startCursorTimer`/`clearCursorTimer`，`onHide` 停止、`onShow`/`onInit` 恢复；`spinDeg` 未使用 timer 停止空转；`back`/`onDestroy` 统一清理。
- `build/My/my.js`
  - 二维码轮询 timer、二维码失败重试 timeout 统一记录（`clearQrTimers`/`scheduleQrRetry`），`onHide`/`onDestroy` 清理、`onShow` 恢复轮询或在需要时重新取码；增加 `profileLoaded`/`qrLoading` 防重复取码。
- `build/FavHistory/favhistory.js`
  - 收藏/历史 20 条封面改为分批加载（首 3 张立即、其余 55ms 一张），隐藏暂停、显示续传、`back`/`onDestroy` 清理。
- `build/Messages/messages.js`
  - 私信头像缩略图从 `@360w_360h` 降到 `@80w_80h`（列表头像显示 40×40）。
- `build/WatchLater/watchlater.js`
  - 封面缩略图去掉已有 `@…` 后统一使用 `@336w_210h_1e_1c.jpg`（与 300×162 显示尺寸匹配）。
- `build/DownloadProgress/downloadprogress.js`
  - 下载进度页封面占位从原图改为 `@160w_96h_1e_1c.jpg` 缩略图。
- `build/ChatDetail/chatdetail.js`
  - 光标 timer 与 10s 新消息轮询统一 `startTimers`/`clearTimers`，`onHide` 停止、`onShow` 恢复、`onDestroy` 清理。
- `build/Manga/manga.js`
  - 光标 timer 改为 `startCursorTimer`/`stopCursorTimer`，`onHide` 停止、`onShow` 恢复，`back`/`onDestroy` 清理。
- `build/PostComment/postcomment.js`
  - 光标 timer 改为 `startCursorTimer`/`stopCursorTimer`，`onHide` 停止、`onShow` 恢复，`back`/`onDestroy` 清理。
- `build/PhoneFrames/phoneframes.js`
  - 播放 timer 在 `onHide` 暂停并记录播放状态，`onShow` 恢复，`stopPlay`/`back`/`onDestroy` 清理。
- `build/Splash/splash.js`
  - 5 秒跳转 timeout 改 `scheduleSplash`/`onHide` 剩余时间计算/`onShow` 恢复；启动图引用改 `.jpg`。
- `build/Cache/cache.js`
  - 清缓存后 300ms 重算 timeout 记入 `calcTimer`，`onHide`/`onDestroy` 清理、隐藏期间待重算的显示时补上。
- `build/Fullscreen/fullscreen.js`
  - 弹幕解析结果缓存：`dm_316_<cid>` 保存 `{ts,list}`（30 分钟有效），`loadDanmakuV2` 优先读缓存，XML/Protobuf 解析成功都写入；仍保留 `toggleDanmaku` 开关与 70 条解析上限；`tick` 65ms、同屏上限 14、原地更新数组保持。

### 4. 资源体积（旧优化思路搬运）

- `build/common/images/splash/splash_01..10.png` → `splash_01..10.jpg`（复用旧 fork 已压缩版本，336×480 JPEG，合计 1,612,159 B → 333,116 B）；更新 `build/Splash/splash.js`、`build/SelectSplash/selectsplash.js` 引用；删除原 10 个 png。
- `build/common/images/icon_back.jpg`：164,698 B → 4,180 B（复用旧 fork 1920×1920 → 128×128 q85；显示约 24~26px）。
- 删除全仓无引用的 `build/common/images/loading.jpg`、`vid_pause.jpg`、`splash.jpg`（共 143,146 B）。
- `build/common/images/icon.png` 保持 512×512 原文件未动（TASK 要求）。
- 未删除 `level_bili_0..6.png`（代码动态拼接引用）及 `components/InputMethod/assets/*`（输入法动态资源）。

### 验证

- 已修改的全部 JS 文件用 `node --check`（ESM 模式检查 rspack 产物，server 用 CommonJS 模式）通过。
- 启动 `server/video-frame-server.js` 本地验证：`/api/health` 返回 `fps:15, liveFps:5`；`POST /api/frames` 空参返回 400；未知 sid 的 `/api/frames/:sid`、`/batch`、`/api/status/:sid` 均返回 404。
- 全仓图片引用扫描：无失效引用；原有静态资源引用均存在。
- 重新打包成功：`dist/com.example.band.bilibili.lite.debug.3.1.6.rpk`，大小约 1.26 MB（优化前约 2.76 MB）。
- 未连真机验证（本机无手环），帧率/滑动观感由真机验收。

## 2027-01-01（打包修复：META-INF/CERT 缺失导致手环打不开）

### 根因

- 本项目只有编译产物 `build/`，没有 `src/`，无法跑完整的 `aiot build`。
- 之前直接跑 `aiot-toolkit bin.js resign`：`ZipUtil.createRpk → SignUtil.signPackage` 只负责「按优先级排序 + 压缩 + 签名」，**不会**执行 `UxAfterCompile.copyResource → genMetaFiles` 去生成 `META-INF/build.txt` 和 `META-INF/CERT`（内含 `hash.json` 的 SHA-256 摘要）；`signPackage` 里 `getFileBuffer('META-INF/CERT')` 取不到就直接跳过 CERT 签名。结果 rpk 完全没有 `META-INF`（连 `CERT`、`build.txt` 都没有），和官方 3.1.6 / 可用的 2.1.0 包结构不一致，手环装后打不开。

### 修复

- 新增 `repack.js`（一键重打脚本，不新增 npm 依赖，复用旧 fork 已有 `aiot-toolkit`）：
  1. 按 `aiotpack` 的 `UxAfterCompile.genMetaFiles` 逻辑生成 `build/META-INF/build.txt`（与 `ZipUtil.createComment` 同源的打包信息）；
  2. 用 `ZipUtil.getSortedFiles` 取得与打包完全一致的文件顺序（包含 `build.txt`，不含 `CERT`），对所有文件算 SHA-256，写入 `build/META-INF/CERT`（内嵌 `hash.json` 的 zip）；
  3. 用与 `bin.js resign` 完全相同的参数调用 `ZipUtil.createRpk`，对 CERT 和整包签名后输出 `dist/com.example.band.bilibili.lite.debug.3.1.6.rpk`。
- 以后改完 `build/` 直接执行（在项目根目录）：
  `& G:\node\node.exe repack.js`
  （不要再直接跑 `bin.js resign`，否则 `build/META-INF/CERT` 缺失或摘要不随文件更新；`repack.js` 每次都会重新生成 CERT/build.txt。）
- 已重新生成 `build/META-INF/build.txt`（122 B）与 `build/META-INF/CERT`（6666 B 原始 zip，重签后包内为 9642 B）。

### 验证

- 新包 `dist/com.example.band.bilibili.lite.debug.3.1.6.rpk` 大小 **1,271,420 字节**（旧无 META-INF 包 1,261,905 字节）。
- 条目结构：共 **180 条目**（140 文件 + 40 目录），与可用的 2.1.0 包完全一致（2.1.0 同为 180 条目：140 文件 + 40 目录）。
  - 排序前 12 项与 2.1.0 逐项一致：`META-INF/`、`META-INF/CERT`、`manifest-watch.json`、`manifest.json`、`app.js`、`Splash/`、`Splash/splash.js`、`common/`…；`META-INF/build.txt` 同在第 116 项（各页 JS 之后、`components/` 之前）；`META-INF/` / `META-INF/CERT` / `META-INF/build.txt` 索引均为 0 / 1 / 116。
  - 与 2.1.0 的文件集合差异仅业务资源本身：3.1.6 多 `common/images/cover_loading.png`，2.1.0 多 `common/images/settings_server.jpg`。
- 包内 `META-INF/CERT` 可正常解压出 `hash.json`：算法 `SHA-256`，**139** 个文件摘要（覆盖除 `META-INF/CERT` 外全部包内文件，含 `META-INF/build.txt`）；与包内实际文件逐字节复算：缺失 0、多余 0、摘要不匹配 0。
- `build/META-INF/build.txt` 与包内 `META-INF/build.txt` 内容一致；时间戳与 CERT/包注释一致；签名使用 toolkit 默认 debug 证书。
- 未连真机验证（本机无手环），需真机安装确认打开。

## 2027-01-01（第二轮：底层结构优化）

### 1. 跨页公共模块抽取（rpk 模块加载机制）

- 复核 3.1.6 产物发现：页面 JS 由 rspack 各自打成独立入口，`__webpack_require__` 是每页私有模块缓存；但 app.js 与所有页面共享同一个 `globalThis`（页面依赖 app.js 写入的 `$translateStyle$` 可证）。据此在 `build/app.js` 暴露 `__webpack_require__.g.__wbSharedModules = __webpack_modules__`，页面侧用极薄的 delegate 模块把重复实现转发到 app.js 中的公共模块定义（仍传入页面自己的 `__webpack_require__`，因此 fetchbridge 等实例仍按页隔离，不改变原有状态机/请求行为）。
- 抽出的公共模块（app.js 中各保留一份）：
  - `InputMethod.ux` + `dic.js` + `dicUtil.js`：原先在 `Search`、`ChatDetail`、`PostComment`、`Manga` 各内联一整份（单份约 360 KB+23 KB），现四页共用一份源码定义；同时把词典 `py2hz`/`py2hz2` 初始化改为首次查询时懒构建，页面初始化不再同步扫描整本拼音字典。
  - `fetchbridge.js`：原先在 `AiSummary`、`Bridge`、`Comments`、`Fullscreen`、`PostComment`、`ServerConfig`、`Settings`、`Video` 8 个页面各内联一份（约 37 KB/份），现共用一份模块定义，各页仍各自持有独立状态实例（与原来一致）。
  - `segmentserver.js`：原先在 `Fullscreen`、`ServerConfig`、`Video` 各一份，现共用。
  - `framecache.js`：放到公共定义，供 `Fullscreen` 与 `Video` 共用。
  - 新增公共 `cachestore.js`（TTL + 内存 + storage 分片持久化）与 `playerbase.js`（Video/Fullscreen 完全一致的 55 个帧播放/预取/槽位/基础请求方法，约 30 KB 的重复方法只保留一份）。
- 19 个页面/app 的 JS 原始体积合计：**3,554,898 B → 2,045,638 B（-1,509,260 B，约 -42.5%）**；重新打包的 rpk 从 **1,271,420 B → 约 1,125,429 B（约 -145,991 B）**（CERT/build.txt 含时间戳，字节数会有几字节浮动）。
- 抽取公共小工具到 app.js `globalThis.__wbUtil`（保持原实现语义）：`cleanImageUrl`（7 页）、`getCookieValue`（ChatDetail/UpHome；Video/Fullscreen 走 playerbase）、`normalizeServerBase`（Live）、`serverKey`（ServerConfig）、`formatNum`（Search/My/UpHome）；其余页面里语义不同（如带不同裁切后缀）的 `cleanImageUrl`/`compressCover` 保持原样，避免改变缩略图行为。

### 2. Video 接入批量帧缓存（framecache）

- `build/Video/video.js`：`buildServerFrameList` 与全屏页一致，拿到服务器 sessionId 后调用 `framecache.prefetch`（`/api/frames/{sid}/batch` 批量拉帧 → 写入 `internal://files/wristbili/<sid>/f_*.jpg`），进度更新到 `frameInfoText`；批量失败自动退回远程帧列表，不再逐帧走 `frame` 地址。`_framecache` 通过公共模块 delegate 引入。

### 3. 生命周期、定时器与内存泄漏清理

- `build/Video/video.js` / `build/Fullscreen/fullscreen.js`：
  - 将 like/coin/fav 重试、服务器建会话重试、首帧兜底延迟统一改为 `scheduleRetry`（记录 timer id），`cleanupPlayback` / `fullCleanup` 调用 `clearRetryTimers` 一次性清掉；全屏 `fullCleanup` 同时递增 `playToken`，页面销毁后旧回调不会继续发起请求或持有页面 VM。
- `build/Bridge/bridge.js`：切换状态后的 100ms 刷新 timeout 记录并在 `onDestroy` 清理；`onStatusChange` 监听在 `onDestroy` 置空，避免 fetchbridge 状态回调持有已销毁页面。
- `build/ChatDetail/chatdetail.js`：滚动定位 150ms/消息重试 2s timeout 记录为 `scrollTimer`/`retryTimer`，`onDestroy` 清理并加 `_destroyed` 守卫。
- `build/DownloadProgress/downloadprogress.js`：构建帧 300ms timeout 与震动 500ms timeout 记录，`back`/新增 `onDestroy` 统一清理。
- `build/Home/home.js`：直播列表失败重试 timeout 记录为 `liveRetryTimer`，`onDestroy` 清理；网络回调加 `_alive` 守卫，销毁后不再调度重试或改页面数据。
- `build/Live/live.js`：直播间信息失败重试 timeout 记录为 `loadRetryTimer`，`back`/`onBackPress`/`onDestroy` 清理并停止；回调加 `_alive` 守卫。
- `build/Cache/cache.js`：清理缓存的 300ms 重算 timeout 上一轮已记录，此轮接入 `cacheStore.clearAll()`。

### 4. cacheStore 统一（新增缓存 key 可被 Cache 页清掉）

- 新增公共模块 `./src/common/scripts/cachestore.js`（定义内嵌在 app.js 共享模块表，不新增包内文件；沿用旧 fork 思路：内存命中优先、storage 按 240 字符分片、TTL、索引 key `bc1_index`、任何 storage 异常只当未命中）。
- `Fullscreen` 弹幕缓存 `dm_316_<cid>` 改走 `cacheStore.get/set`（30 分钟 TTL，分片持久化）；首次读取时兼容上一轮直接写在 `dm_316_<cid>` 的旧缓存，命中后迁移到 cacheStore 并删除旧 key。
- `Cache` 页「清除缓存」调用 `cacheStore.clearAll()`，通过索引删除所有分片和内存缓存；页面原有 4 个 key 的展示/清理逻辑保持不变（不改变 UI 与登录数据保护行为）。

### 5. 初始化减负与死代码清理

- `build/Home/home.js`：`onInit` 不再预拉直播列表（默认显示推荐/热搜时用户看不到直播），切到直播 tab 时 `switchTab` 原有 `if (!this.l1RoomId) this.loadLiveList()` 会懒加载；去掉未使用的 `spinDeg`、`goLiveUpBlocked` 字段。
- `build/Search/search.js`：去掉未使用的 `spinDeg` 字段。
- `build/Video/video.js`：删除未被模板/逻辑调用的死字段（`playerTip`/`playStatus`/`likedText`/`coinText`/`favText`/`followText`/`aiText`）、死方法 `toggleFollow`/`saveOfflineData`，以及 `segmentserver.start` 从未调用的 `cachedProgress` 回调参数。
- `build/app.js` 中 `dicUtil.js` 词典初始化延迟到首次拼音查询（见第 1 节）。

### 验证

- 所有改动过的 JS（app.js、18 个页面/公共入口）用 `node --input-type=module --check` 语法检查通过。
- 用 Node 模拟 `$app_require$`（storage/brightness/fetch/router/file 等）按 Vela 包装函数加载 app.js 与 13 个页面入口：全部成功，`__wbSharedModules` 9 个公共模块可被页面 delegate 解析，Video/Fullscreen 的 116/111 个方法（含 playerbase mixin）存在；InputMethod 组件工厂可正常产出 template/style；`__wbUtil` 的 `cleanImageUrl`/`formatNum` 返回值与原实现一致。
- cacheStore 模拟 storage 验证：写入 `dm_316_12345` 生成 `bc1_<hash>` 分片与 `bc1_index`，再次读取命中内存/持久化缓存；调用 Cache 页 `doClearCache` 后 `bc1_*` 与索引全部清除，原 `phone_frame_*`/`bili_watchlater` 保持原清理方式。
- 重新执行 `& G:\node\node.exe repack.js`：成功生成 `dist\com.example.band.bilibili.lite.debug.3.1.6.rpk`（1,125,429 字节），共 180 条目，`META-INF/CERT`（139 个文件摘要）与 `META-INF/build.txt` 均存在且排在正确位置（索引 1 / 116）。
- 未连真机验证；风险点：① app.js 从 43 KB 增至约 518 KB，首屏启动解析成本上升，换页解析成本下降，需真机确认启动耗时；② 公共模块依赖 app.js 与页面共享 `globalThis`（与官方 `$translateStyle$` 机制一致），若某些运行环境每页隔离 global 会加载失败，需真机确认；③ Video 接入 framecache 后首次播放需先把帧写入本地文件，进度文案会显示缓存进度，弱网/存储不足时会自动退回远程帧列表；④ 弹幕缓存改为分片 key，旧 `dm_316_*` 仅在再次加载对应视频时迁移清理。

## 2027-01-01（第三轮：app.js 首屏解析减负 / InputMethod 瘦身）

### 1. 先定位 app.js / InputMethod 为什么大

- 基线体积（按 UTF-8 字节）：`build/app.js` 518,128 B，共 6,781 行；其中 `InputMethod.ux` 一个共享模块 **359,744 B**（占 app.js 约 69%），`dic.js` 37,816 B、`dicUtil.js` 2,438 B。
- `InputMethod.ux` 359,744 B 的构成：
  - `$app_template$` 模板：**319,208 B（88.7%）**；
  - `$app_style$` 样式：16,486 B（只有 18 条 class 规则）；
  - `$app_script$` 脚本/数据：23,585 B。
- 模板解析（mock `aiot.__ce__/__ci__/__cf__` 遍历）实际只有 **175 个元素**（58 div / 56 image / 41 text / 6 input / 4 list / 4 list-item / 4 scroll / 2 progress）、233 个 `aiot` 调用，键盘键位大多已通过 `keys["full"/"sign"/"sign62"/"full62"/"t9"]` 循环生成；**没有大块内联字库、图片 base64 或重复键盘数据**。
- 真正的体积大头是 rspack 未压缩产物里的格式化空白：整个 app.js 仅行首缩进就有 378,463 个字符（约总字符数的 75%），模板里大量换行/多层缩进。字库 `dic.js` 实际只有 404 个拼音 key、7,449 个汉字字符（去重后 6,763 个），本身很小。
- 因此不需要删功能/改模板结构，重点做「去掉无意义空白 + 模板调用去重 + 字库延迟初始化」。

### 2. 改动内容

- `build/app.js`：
  - 用 Terser 做**仅空白/换行压缩**（`compress:false, mangle:false`，不改写任何表达式、不混淆变量/属性/方法名），整文件 518,128 B → **115,484 B（-402,644 B，-77.7%）**。
  - `globalThis.__wbSharedModules` 仍为 9 个共享模块，模块 key、导出、`__wbUtil`、`$translateStyle$` 等均保持不变。
- `InputMethod.ux` 模板瘦身：
  - 在 `$app_template$` 顶部增加 3 个本地 helper：`__e(tag, opts, children)` → `aiot.__ce__(tag, {__vm__:_vm_, __opts__:opts}, children)`、`__i(opts, fn)` → `aiot.__ci__(...)`、`__f(opts, fn)` → `aiot.__cf__(...)`。
  - 把 233 处重复的 `aiot.__ce__/__ci__/__cf__` 包装调用改为 helper 调用，输出节点对象与参数结构完全一致（`aiot` 仍作为方法调用，`this` 不变）。
  - 模板块 319,208 B → **33,843 B（-89.4%）**；整个 `InputMethod.ux` 模块 359,744 B → **44,182 B（-87.7%）**；样式块 16,486 B → 4,012 B，脚本块 23,585 B → 6,056 B。
- 字库按需初始化（用才加载）：
  - `dicUtil.js` 删除模块顶层的 `var _dic = __webpack_require__("./src/components/InputMethod/assets/dic.js");`，改为在 `SimpleInputMethod.initDict()` 内首次调用时再 require。
  - 打开 Search / ChatDetail / PostComment / Manga 时不再执行 404 个拼音 key 的 `dic.js` 字典模块构造；`getSingleHanzi/getHanzi` 首次查询时才加载并构建 `py2hz`/`py2hz2`（`py2hz2` 原本已是懒构建），外部 API 与查询结果不变。
- 未从 app.js 拆出独立文件，原因：
  - 3.1.6 rpk 的模块由 manifest 路由的页面入口 + app.js 组织，`$app_require$` 只解析 `@app-module/*` 系统模块；没有可用的动态脚本/eval 加载机制（页面入口是独立包、共享靠 `globalThis`）。
  - 新增一个共享 JS 文件会使 rpk 条目从 180 变为 181，不符合本轮「验证 180 条目」要求；且 InputMethod 在页面模板中以隐藏状态注册，拆文件后仍会在打开页面时加载。
  - 因此保留共享表位置，改为体积/解析减负 + 重数据（字典）首次查询才初始化。
- `build/common/images/icon.png`（尝试压缩，最终保持原文件）：
  - 确认引用：`manifest.json`/`manifest-watch.json` 的应用图标，以及 15+ 个页面中头像/封面加载失败时的默认占位图，属于全局兜底图标。
  - 原图 512×512 RGBA、262,981 B、64,897 种 RGBA 颜色、含透明圆角。用 pngjs 做无损重编码最好结果 261,986 B（仅 -995 B，约 -0.4%），原图已接近无损极限；有损调色板量化会损伤渐变和线条清晰度，未采用。

### 3. 验证

- 语法：`node --input-type=module --check` 与复制为 `.mjs` 的 `node --check` 检查新 `build/app.js` 通过。
- Node 模拟 `$app_require$` 按 Vela 包装加载：
  - 新 app.js 正常返回 handler，`__wbSharedModules` 9 个共享模块齐全，全部可 require；`manifest` 与 `__wbUtil` 一致。
  - 全部 29 个页面 JS（含 19 个页面入口/公共入口）在新 app.js 下加载成功，无语法/依赖错误。
  - InputMethod 工厂正常产出 `template`/`style` 和 20 个组件键；新旧 `style`、`props`/`data`、组件方法 arity 完全一致。
  - 模板结构对比：在 9 组状态（circle/rect/pill-shaped × QWERTY/T9 × cn/en × numFlag/downFlag/结果列表等）下，新旧模板生成的完整节点树、条件、循环、样式、事件点击调用序列逐项 JSON 相等。
  - 字典：新旧 `getHanzi` 对 `a/ni/nihao/zhongguo/xian/lv/abc/q/zhuang` 等结果一致；计数验证 `dic.js` 模块在 InputMethod 模块加载后执行次数为 0，首次 `getHanzi` 后为 1（原来打开即 1）；经 Search 页 `getResultByWord("nihao")` 路径同样得到 22 个相同候选字。
- 重新执行 `& G:\node\node.exe repack.js`：
  - 生成 `dist\com.example.band.bilibili.lite.debug.3.1.6.rpk`，大小 **1,113,440 B**（上一版 1,125,429 B，-11,989 B；因旧 app.js 的空白在 zip 中本身可压缩，rpk 体积降幅不大，主要收益是**未压缩 JS 的解析/内存成本**）。
  - 共 **180 条目**（140 文件 + 40 目录）；索引 0/1/116 分别为 `META-INF/`、`META-INF/CERT`、`META-INF/build.txt`；包内 `app.js` 115,484 B。
  - `META-INF/CERT` 内 `hash.json` 算法 SHA-256、139 个文件摘要，与包内文件逐字节复算：缺失 0、多余 0、不匹配 0。
- 风险点：
  - app.js 变成单行压缩产物，源码可读性下降；但未混淆、未压缩语义，模块 key/方法名/字符串均保留，可用原始 6,781 行版本对照排查。
  - 模板 helper 依赖 `aiot.__ce__/__ci__/__cf__` 现有参数形状，输出已做多状态等价对比，仍需真机验证输入法弹出/触摸渲染。
  - 字典首次拼音查询时多一次模块首次执行（构建 404 个 key 对象 + py2hz2），首次按键可能有极短延迟（毫秒级），属预期懒加载权衡。
  - 未连真机验证；未做 app.js 拆分（受 rpk 机制与 180 条目约束）。

## 2027-01-01（第四轮：设置页加「帧率」选项）

### 1. 设置页新增「帧率」

- `build/Settings/settings.js`
  - 照现有设置行（`setting-card` + 图标 + `setting-title` + `setting-value`）新增「帧率」行，放在「转码画质」之后；图标复用现有 `settings_quality.png`，不新增资源文件（保持 180 条目）。
  - 选项按 `15 → 20 → 25 → 30 → 15` 循环切换，默认 `20 fps`，与 `server/video-frame-server.js` 的 `FRAME_RATE` 默认 20 对齐；点击即写入 `@system.storage` 的 `bili_frame_rate`（存数值字符串如 `"20"`），并更新状态文案。
  - `onInit` 调用 `loadFrameRate()` 读取已存值，只接受 15/20/25/30，异常或未设置时回退默认 20；新增 `updateFrameRate` / `switchFrameRate`。

### 2. 客户端请求携带 fps 并使用服务端返回 fps

- `build/app.js`（共享 `playerbase.js` 内的 `framesQuery`）
  - 在 `bvid/cid/url/cookie` 之后追加 `&fps=<frameRate>`（仅当 `this.frameRate` 在 1~30 内），即自有服务器 `POST/GET /api/frames` 请求会带上所选帧率；`applyServerFps` 仍按服务端返回的 `fps` 计算播放间隔，现有自适应逻辑不变。
  - 未改 `segmentserver.js` 的 `/prepare?...&sharecode=` 远端路径，远端 segment 服务器不受此次改动影响。
- `build/Video/video.js`
  - 新增 `frameRate: 20` 与 `loadRequestedFrameRate(cb)`：进入服务器模式请求前读取 `bili_frame_rate`（默认 20、clamp 1~30），再发起原有 `/api/frames` 请求。
- `build/Fullscreen/fullscreen.js`
  - 新增 `frameRate: 20` 与 `loadRequestedFrameRate(cb)`；`loadServerFrames` 保持先判断远端 segment 服务器分支不变，仅自有服务器路径在请求前读取 `bili_frame_rate`。

### 3. 服务器按请求 fps 出帧

- `server/video-frame-server.js`
  - `GET/POST /api/frames` 接受 `fps` 参数（GET query 或 POST 表单），覆盖该会话默认帧率，clamp 到 1~30；缺省/非法时仍用 `FRAME_RATE`（默认 20）。
  - 会话对象记录 `fps` 与 `maxFrames`：ffmpeg `-vf fps=<sessionFps>` 按会话帧率出帧；帧数上限未显式设置 `MAX_FRAMES` 时按 `max(600, fps * 120)` 随会话帧率计算，显式 `MAX_FRAMES` 仍优先。
  - `/api/frames`（新建/复用会话）、`/api/status/:sid`、`/api/frames/:sid`、`/api/frames/:sid/batch` 返回的 `fps` 改为会话自身 fps；同 cid 会话复用条件增加 fps 相同，避免不同帧率误用旧会话；`/api/health` 仍返回默认 `FRAME_RATE` / `LIVE_FPS`。

### 验证

- 语法：`server/video-frame-server.js` 用 `node --check`，`build/app.js`、`build/Settings/settings.js`、`build/Video/video.js`、`build/Fullscreen/fullscreen.js` 用 `node --input-type=module --check` 全部通过。
- 本地启动 `server/video-frame-server.js`（`PORT=3999`）实测：
  - `/api/health` 返回 `fps=20, liveFps=5`；
  - `POST /api/frames` 带 `fps=25` 返回 `fps:25`，`GET /api/status/:sid` 同样返回 `fps:25`；
  - `fps=99` → 返回 `30`；`fps=0` → 返回 `1`；不带 `fps` → 返回默认 `20`；缺少 `bvid/cid/url` 仍返回 400。
- 执行 `& G:\node\node.exe repack.js`：生成 `dist\com.example.band.bilibili.lite.debug.3.1.6.rpk`（1,113,980 字节）。
  - 共 **180 条目**（140 文件 + 40 目录）；索引 0/1/116 分别为 `META-INF/`、`META-INF/CERT`、`META-INF/build.txt`；包内 `app.js` 115,546 B。
  - 包内 `META-INF/CERT`（9,640 B）可解出 `hash.json`：`SHA-256`、**139** 个文件摘要；与包内文件逐字节复算：缺失 0、多余 0、摘要不匹配 0。
- 未连真机验证；设置页新增行在长页面中的滚动/可点击性、15/25/30fps 实际流畅度需真机确认。

## 2027-01-01（第五轮：本地帧缓存只保留最近一部）

### 1. `build/app.js` 共享模块 `framecache.js` 增加旧会话目录清理

- 在 `framecache` 模块级维护 `CACHE_ROOT = internal://files/wristbili/`、`latestSession` 与 `activeCount`。
- `prefetch` 开始时会更新 `latestSession` 并给当前 `sessionId` 计数；自身目录 `rmdir` + `mkdir` 完成后调用 `cleanupOthers()`；`finish` 成功/失败都会释放计数并再次调用 `cleanupOthers()`。
- `cleanupOthers()` 通过 `@app-module/system.file` 的 `listDir({ uri: 'internal://files/wristbili/' })` 列出根目录，对除以下目录外的条目执行 `rmdir({ recursive: true })`：
  - 当前/最近一次 `prefetch` 的 `sessionId` 目录；
  - 仍在活跃缓存中的其他 `sessionId` 目录（并发或重复 `prefetch` 时用计数保护，结束后才允许被清理）。
- 兼容 `listDir` 返回项为字符串、完整 `internal://...` URI、或含 `name`/`uri`/`path` 的对象；会自动去掉根前缀与首尾斜杠并只取顶层目录名，拼成 `internal://files/wristbili/<name>/` 再删除。
- 所有清理逻辑用 `try/catch` 包裹，`listDir`/`rmdir` 的 `fail`、`complete` 回调均为空实现，任何失败都吞掉，不影响播放与缓存主流程；不会删除当前 `sessionId` 目录。

### 2. 离线缓存确认不受影响

- 实际检查：`DownloadProgress/downloadprogress.js` 的 `saveOfflineData` 把离线数据（含 `frameList` 的远程图片 URL）写入 `@system.storage` 的 `bili_offline_<bvid>`；`Video/video.js`、`Fullscreen/fullscreen.js` 的离线模式也从该 storage key 读取，不落本地 `internal://files/wristbili/`。
- 因此清理只作用于 `internal://files/wristbili/<sessionId>/` 下的服务端帧缓存目录，离线观看功能不受影响。

### 3. 验证

- 语法：将 `build/app.js` 复制为 `.mjs` 后 `node --check` 通过。
- Node 模拟 `@app-module/system.file` 与 `fetchbridge` 加载 `framecache` 模块验证通过：
  - 普通 `fileList` 字符串、完整 URI、对象三种返回形态都能识别并删除旧目录、保留当前 `sessId`；
  - 两个会话并发 `prefetch` 时活跃目录不会在运行中被删，旧会话结束后因不是最新才被清理，最终只留最新目录；
  - `listDir` 抛异常时 `prefetch` 下载/写入/成功回调仍正常完成。
- 执行 `& G:\node\node.exe repack.js`：生成 `dist\com.example.band.bilibili.lite.debug.3.1.6.rpk`（**1,114,444 字节**）。
  - 共 **180 条目**；索引 0/1 为 `META-INF/`、`META-INF/CERT`，索引 2 为 `manifest-watch.json`，另含 `META-INF/build.txt`（122 B）；包内 `app.js` 116,835 B。
  - 包内 `META-INF/CERT`（9,639 B）可解出 `hash.json`：`SHA-256`、**139** 个文件摘要；与包内文件逐字节复算：缺失 0、多余 0、摘要不匹配 0。
- 风险/待真机确认：Vela `system.file.listDir` 返回结构按 `data.fileList` 兼容处理（另兼容 `list/files/data` 与对象项），若真机返回形态特殊或 `listDir` 不可用，清理会静默跳过；未在真机验证实际目录清空效果。
