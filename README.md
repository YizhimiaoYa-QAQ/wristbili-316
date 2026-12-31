# 腕上哔哩 WristBili · 3.1.6 基线优化版

在智能手环（Vela 快应用）上看 B 站的第三方客户端。本仓库是对官方 WristBili 3.1.6 Pro 的编译产物（`build/`）做性能与稳定性优化的版本，改动明细见 [CHANGES-316.md](CHANGES-316.md)、需求见 [SPEC-316.md](SPEC-316.md)。

## 来源与署名

- 上游项目：**Velvetine13245/WristBili** — https://github.com/Velvetine13245/WristBili （AGPL-3.0）
- 安装包来源：**AstroBox 资源仓** — https://github.com/Velvetine13245/astrobox-resource-com.example.band.bilibili.lite （`com.example.band.bilibili.lite`）
- 基线：`WristBili3.1.6Pro.rpk` 解包产物；原作者与版权归原作者所有。
- 本仓库的改动：见 `CHANGES-316.md`（帧率/预取、直播自家服务器、列表与 timer 清理、资源压缩、打包签名修复等）。`repack.js` 为重新签名打包脚本（`& G:\node\node.exe repack.js`）。

## 许可

- 代码沿用上游的 **GNU AGPL-3.0**（见 [LICENSE](LICENSE)），衍生作品必须保持同一许可证。
- 作者声明：**仅供个人学习、研究与交流使用，请勿用于任何商业用途**；请支持原作者。
