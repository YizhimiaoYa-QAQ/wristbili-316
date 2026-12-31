# NEXT2.md — 第三轮：app.js 首屏解析减负（InputMethod 瘦身 / 按需）

用户已同意做。目标：减少每次打开页面时 app.js 的解析成本。

## 已知事实（可自行复核）
- `build/app.js` 约 518 KB，是全应用共享模块所在（上一轮 05:15 的 refactor 把公共模块都放进了 app.js 的 `globalThis.__wbSharedModules` 共享表）。
- 其中 `./src/components/InputMethod/InputMethod.ux` 一个模块就占约 355 KB（4220 行），是 app.js 的最大头；它被 Search / ChatDetail / PostComment 等页通过共享表使用。
- 另外 `build/common/images/icon.png` 约 263 KB，可以顺手试试无损/有损压缩（看是否被引用、ICO 风格图标别糊）。

## 要做
1. 先弄清楚 app.js 里 InputMethod 为什么这么大：是组件模板/样式/字库/内联数据？能不能在不改变行为的前提下压缩（去掉重复数据、合并样式、精简闲数据）。
2. 尽量把 InputMethod 做成「用才加载」：例如只在用户点输入框时再初始化重数据；若 Vela 运行时支持，从 app.js 里拆出去按需加载（注意 `__wbSharedModules` 与 rspack 的模块加载；页面入口是独立包、共享靠 `globalThis`）。拆不了就做体积瘦身。
3. 保证语法和加载正常（用 Node 模拟 `$app_require$` 加载 app.js 与各页入口验证）。
4. 改完用 `& G:\node\node.exe repack.js` 重新打 rpk，验证 180 条目、META-INF/CERT 还在。
5. 把改动写进 `CHANGES-316.md`，不要 commit/push（我来）。

## 不要做
- 不改 `SPEC-316.md`、不碰 server/。
