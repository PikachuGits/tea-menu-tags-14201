# 茶单价签

1. 一道完整的「设计稿像素级复刻·Visual Coding 参考设计复刻·中等」题：原始需求、输入素材、参考成品、rubric 四部分齐全，放一个目录/仓库。
2. 参考成品能在干净环境启动运行，与原始需求逐条对应，达可交付水准。
3. rubric 对视觉、功能、定量结果各有可判定（是/否）的达标条件。
4. 附素材来源与授权说明（覆盖训练并允许改写）。
5. 属指定场景与题型，不与其他单重复。

## 按五条复核

|条款|交付与操作|输入和判是门槛|实测与证据|
|---|---|---|---|
|1|只发 [brief](brief/委托.md) 和 [inputs](inputs/字段与画板.md)，留存 [reference](reference/README.md) 和 [rubric](rubric/README.md)。在根运行 `node verify.mjs`|[case.json](inputs/case.json)、两套画板及可复用素材齐全，前两部分能单独发题|是。四目录齐，7 款构造茶样，桌面和手机各有可分层原稿、尺寸标注及基准 PNG。[桌面](inputs/boards/wide.png) · [手机](inputs/boards/phone.png) · [干净运行](rubric/evidence/clean.log)|
|2|[原生页面](reference/src/index.html) 与 [构建产物](reference/dist/)。在 reference 内安装、构建，执行 `npm test`、`npm run replay`、`PORT=0 npm run preview`|Node 22，原始 x 为 2，确认 5，重置。R1 至 R7 逐项通过，HTTP 200，原值误差 <0.000001|是。两端连续与冷启动均为 140 → 308 → 140 px。84 条全检、12 条回放通过。[R 项验证](ACCEPTANCE.md) · [服务实录](rubric/evidence/preview.log) · [窄屏长名](rubric/evidence/phone-preview.png)|
|3|按 [独立期望](rubric/oracle.json)、[是非表](rubric/README.md) 运行 `npm test` 和 `npm run fault`|锚点偏差 ≤1 px，纯色每通道差 >2 的占比每区 <0.1%。每个操作、数值和证据均须达标。故障必须被拒|是。10 个锚点每端最大偏差 0，8 块纯色全为 0 超差。旧读数第二步报期望 308、实测 140，退出 1。[逐项实测](rubric/evidence/report.json) · [反例](rubric/evidence/fault.json) · [热图](rubric/evidence/wide-heat.png)|
|4|对照 [逐文件来源](SOURCES.md)、[原创许可](LICENSE.md) 和锁文件，执行 `npm run audit:files`|原创授权须覆盖训练、评测、改写加工；上游条款及文件摘要不得缺项|是。2 个直接依赖与 1 个间接依赖，13 份包许可与通知、2 份字体许可已核对。[上游](rubric/licenses/) · [OFL](inputs/licenses/) · [清单](rubric/files.sha256)|
|5|阅读 [独立性对照](rubric/uniqueness.md)，点击第 5 个价签，运行 `npm run replay`|两端均按独立设计稿还原。茶名在窄屏换成 2 行仍占 56 px，不能与其他题共用输入、操作和答案|是。第五项手机两行、桌面一行，均为福建 · 南平，中心 308 px。[桌面](rubric/evidence/wide-apply.png) · [手机](rubric/evidence/phone-apply.png)|

## 快速查看

按茶舍本地选茶情境制作的模拟委托。样本仅供演示，茶篮在当前页面生效，不连支付或订单服务。在题包根用 Node.js 22.22.3 运行 `node verify.mjs`，会在临时目录完成干净安装与复验。看见两种故障和缺证各退出 1 属预期，最终应打印 VERIFY PASS 并返回 0。首次安装需下载源或已有缓存。手动操作可用以下步骤。

```sh
cd reference
npm ci
npx playwright install chromium
npm run build
npm test
npm run replay
npm run audit:files
PORT=0 npm run preview
```

浏览器打开打印地址。两端均把茶目表左上角当纵坐标零点。数字框写入草稿后点确认，或直接点击价签。中心按首项 84 px、每个完整条目增加 56 px 测量，含表头。可打开茶篮核对数量和合计，重置清空。服务仅在 127.0.0.1 提供静态文件。开发、预览、反例与控制台量法见 [操作说明](reference/README.md)。

|桌面画板|手机画板|
|---|---|
|[分层 SVG](inputs/boards/wide.svg) · [尺寸标注](inputs/boards/wide-marks.svg) · [实测初图](rubric/evidence/wide-initial.png)|[分层 SVG](inputs/boards/phone.svg) · [尺寸标注](inputs/boards/phone-marks.svg) · [实测初图](rubric/evidence/phone-initial.png)|

完整截图索引在 [rubric/index.md](rubric/index.md)。常用图为原幅 PNG，其余透明差分图用 `npm run evidence` 还原。交付基准按 Chromium 160.0.8195.19、DPR 1、100% 缩放、本地字形测得。不同渲染环境可能有边缘像素差别。
