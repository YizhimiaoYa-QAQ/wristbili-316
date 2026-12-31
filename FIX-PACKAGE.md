# FIX-PACKAGE.md — 手环上打不开

用户把 `dist\com.example.band.bilibili.lite.debug.3.1.6.rpk` 装到手环（Vela 快应用）上打不开。

## 已查到的事实

- 官方能正常运行的包 `G:\coopanion\data\tmp\wristbili-official\WristBili3.1.6Pro.rpk` 里有：
  `META-INF/CERT`(9716B)、`META-INF/ANDROID.RSA`、`META-INF/ANDROID.SF`、`META-INF/MANIFEST.MF`、`META-INF/build.txt`。
- 我们重新打包的 3.1.6 rpk（177 条目）**完全没有 META-INF**（没有 CERT 也没有 build.txt），只有 177 个普通条目（还带目录条目）。
- 旧 fork 2.1.0 的、能在手环上跑的包 `G:\projects\wristbili-optimize\dist\com.example.band.bilibili.lite.debug.2.1.0.rpk` 有 `META-INF/CERT`(9640B) 和 `META-INF/build.txt`，没有 ANDROID.RSA 那几项。它是用 `aiot build` 全量构建出来的。
- 我们现在的打包命令是 `& G:\node\node.exe G:\projects\wristbili-optimize\node_modules\aiot-toolkit\lib\bin.js resign`（cwd=本项目），走 aiotpack 的 ZipUtil.createRpk → SignUtil.signPackage。signPackage 里 `getFileBuffer('META-INF/CERT')` 拿不到就跳过 CERT，所以签出来没 META-INF。正确产物应像 2.1.0 那样带 `META-INF/CERT` + `META-INF/build.txt`（签名后的 rpk）。
- 旧 fork 的 build 目录/其源码里可能有 META-INF 或 hash.json 的生成逻辑可以参考（`G:\projects\wristbili-optimize\build`、`node_modules\@aiot-toolkit\aiotpack\lib` 下的 ZipUtil/SignUtil/UxCompileUtil）。

## 要做的

1. 搞清楚 3.1.6 这种「只有编译产物 build/」的项目怎么签出带 META-INF/CERT 的合法 rpk（补 CERT/build.txt 后重签，或找到正确的 toolkit 命令/参数），让 rpk 能被手环安装并打开。
2. 产出新的 `dist\com.example.band.bilibili.lite.debug.3.1.6.rpk`，检查里面条目和 2.1.0 那个可用包的结构一致（排序：manifest.json、app.js…，META-INF/CERT、build.txt）。
3. 把打包方式写进 CHANGES-316.md 或单独脚本，方便以后一键重打。
4. 中文回复：根因、你怎么修、新 rpk 大小和条目校验结果。不要 commit/push。

工作目录 G:\projects\wristbili-316；先读 SPEC-316.md 与 TASK.md 了解背景。
