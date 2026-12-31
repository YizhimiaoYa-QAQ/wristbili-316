#!/usr/bin/env node
/*
 * 一键重打 WristBili 3.1.6 的 rpk。
 *
 * 背景：本项目只有编译产物 build/，没有 src/ 源码，不能跑 `aiot build`。
 * 直接跑 `aiot-toolkit resign` 只会把 build/ 里的文件压缩+签名，不会生成
 * META-INF/build.txt 与 META-INF/CERT（内含 hash.json 摘要），导致产物缺
 * META-INF，手环安装后打不开。
 *
 * 这个脚本复刻 aiotpack 在 UxAfterCompile.copyResource -> genMetaFiles 里的逻辑：
 *   1. 生成 build/META-INF/build.txt；
 *   2. 对 build/ 下所有文件（含 build.txt，不含 CERT）算 SHA-256，写入
 *      build/META-INF/CERT（一个内嵌 hash.json 的 zip）；
 *   3. 调 aiotpack 的 ZipUtil.createRpk 重签并输出到 dist/。
 *
 * 用法（在项目根目录）：
 *   & G:\node\node.exe repack.js
 *
 * 依赖已有旧 fork 的 node_modules（不新增 npm 依赖），可用环境变量覆盖：
 *   $env:AIOT_NODE_MODULES = 'G:\projects\wristbili-optimize\node_modules'
 */
'use strict';

const fs = require('fs');
const path = require('path');

const projectPath = __dirname;
const nodeModules = process.env.AIOT_NODE_MODULES || 'G:\\projects\\wristbili-optimize\\node_modules';
const aiotpackRoot = path.join(nodeModules, '@aiot-toolkit', 'aiotpack');

function requireToolkit(relativePath) {
  return require(path.join(aiotpackRoot, 'lib', relativePath));
}

const ZipUtil = requireToolkit('compiler/javascript/vela/utils/ZipUtil').default;
const UxFileUtils = requireToolkit('utils/ux/UxFileUtils').default;
const CompileMode = requireToolkit('compiler/enum/CompileMode').default;
const BuildNameFormatType = requireToolkit('compiler/javascript/vela/enum/BuildNameFormatType').default;
const { CommonUtil } = require(path.join(nodeModules, '@aiot-toolkit', 'shared-utils'));

async function main() {
  const buildPath = path.join(projectPath, 'build');
  if (!fs.existsSync(path.join(buildPath, 'manifest.json'))) {
    throw new Error(`找不到 build/manifest.json：${buildPath}`);
  }

  // 与 aiot-toolkit/lib/bin.js 的 resign 命令保持完全一致的参数
  const param = {
    signRoot: 'sign',
    mode: CompileMode.DEVELOPMENT,
    outputPath: 'build',
    releasePath: 'dist',
    projectPath,
    buildNameFormat: BuildNameFormatType.DEFAULT,
    sourceRoot: 'build',
  };

  const metaDir = path.join(buildPath, 'META-INF');
  const buildTxtPath = path.join(metaDir, 'build.txt');
  const certPath = path.join(metaDir, 'CERT');
  fs.mkdirSync(metaDir, { recursive: true });

  // 先生成 build.txt，再对文件列表算摘要；旧的 CERT 必须先删掉，避免旧 hash 污染
  if (fs.existsSync(certPath)) {
    fs.unlinkSync(certPath);
  }
  const comment = ZipUtil.createComment(param);
  const buildTxtContent = Object.keys(comment).map(key => `${key}=${comment[key]}`).join('\n');
  fs.writeFileSync(buildTxtPath, buildTxtContent);

  // 与 UxAfterCompile.genMetaFiles 相同的文件顺序与摘要算法
  const manifest = UxFileUtils.getManifestInfo(projectPath, param.sourceRoot);
  const files = ZipUtil.getSortedFiles(buildPath, param, manifest);
  const digestDic = {};
  for (const file of files) {
    const absPath = path.join(buildPath, file);
    digestDic[file] = CommonUtil.calcDataDigest(fs.readFileSync(absPath)).toString('hex');
  }
  const hashJson = [{
    path: ZipUtil.DIGEST_HASH_JSON,
    content: JSON.stringify({
      algorithm: 'SHA-256',
      digests: digestDic,
    }),
  }];
  const certBuffer = await ZipUtil.createZipBufferFromFileList(hashJson, JSON.stringify(comment));
  fs.writeFileSync(certPath, certBuffer);

  console.log(`已生成 META-INF/build.txt 与 META-INF/CERT（${Object.keys(digestDic).length} 个文件摘要）`);

  // createRpk: 按优先级排序 -> 打包 -> 对 CERT/整包签名 -> 写入 dist/
  const fileName = await ZipUtil.createRpk(buildPath, param);
  if (!fileName) {
    throw new Error('createRpk 未生成 rpk（请检查 build/ 是否为空）');
  }
  const rpkPath = path.join(projectPath, 'dist', fileName);
  const stat = fs.statSync(rpkPath);
  console.log(`已生成 ${rpkPath}（${stat.size} 字节）`);
}

main().catch(err => {
  console.error(err && err.stack ? err.stack : err);
  process.exit(1);
});
