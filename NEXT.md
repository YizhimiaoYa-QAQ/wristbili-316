# NEXT.md — 第二轮：底层代码逻辑与结构优化

上一轮（见 CHANGES-316.md）已做了帧率、预取、资源压缩等。这一轮用户要的是**底层代码逻辑/结构层面**的优化（不是再加新功能）。

现状事实（可自行复核）：
- `build/Search/search.js` 542KB、`build/ChatDetail/chatdetail.js` 475KB、`build/PostComment/postcomment.js` 465KB、`build/Manga/manga.js` 458KB、`build/Home/home.js` 257KB、`build/Video/video.js` 224KB、`build/Fullscreen/fullscreen.js` 216KB。
- 这些是 rspack 编译产物，单文件里可能有重复逻辑、大块内联数据、每页各自一份的相同工具函数、内存/定时器泄漏、无效计算等。

要做的（按收益排序，先读代码再动手，别猜）：
1. 找出这些大文件里真正的结构问题：重复代码/重复的公共逻辑（如 多页各写一份的请求、缓存、时间格式化、缩略图 URL 处理）、可以抽公共模块的地方（注意：每个页面的 js 是独立入口，跨页共享要靠 `common/` 或 rpk 的模块机制，先弄清 3.1.6 的模块加载方式再决定能不能抽）、无用/死代码、超大内联数据。
2. 看有没有在 `onInit`/`onReady` 时做得太多太重的事（比如一次性构建大数组、同步扫描大 JSON），能推迟/懒做/缓存结果的就改。
3. 内存与生命周期：页面 `onDestroy` 后仍被闭包/定时器/事件监听持有的引用、重复注册的监听；上一轮没做完的 `cacheStore` 统一（Cache 页清缓存也能清掉新增 key）。
4. `Video` 页走全屏页那套批量帧缓存（framecache），别单帧拉。
5. 每改一处用 `node --check`（ESM 模式：`node --input-type=module --check` 之类）验证；改完用 `& G:\node\node.exe repack.js` 重打 rpk 并确认 `dist\com.example.band.bilibili.lite.debug.3.1.6.rpk` 生成、META-INF 还在。
6. 把改动写进 CHANGES-316.md（新增一节「第二轮：底层结构优化」），中文回复：改了什么、为什么、风险。不要 commit/push，不要动 SPEC-316.md。行为必须与现在一致（别改变用户可见功能）。
