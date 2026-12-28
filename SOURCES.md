# 来源与授权

本题按真实到店选茶与前端校位流程独立拟制，AI 辅助设计、编写和自动验证。没有使用顾客订单、商户记录、凭证、人物素材或线上业务数据，未假称真实用户试验。山水由矢量折线、渐变、松枝、斜线皴纹、亭舟与雁形组成；茶枝使用自绘锯齿叶脉、花瓣与花蕊。先完成独立 SVG 画板、标注及基准 PNG，再编写网页。局部插画由两者共用。浏览器截图保留了字体呈现效果，所含的原创画面、文字与代码适用 [原创许可](LICENSE.md)，覆盖 AI 模型训练、评测、商用、改写加工与再分发。

## 第三方清单

版本均固定。网页不加载 npm 包。npm 安装树由 reference/package-lock.json 的 registry.npmjs.org 地址与 SHA-512 integrity 锁定。以下三项以开发及验收工具使用，不把 node_modules 打进作品。

|分层|上游来源及版本|用途|完整许可和通知|
|---|---|---|---|
|直接|[Microsoft Playwright 1.66.0](https://registry.npmjs.org/playwright/-/playwright-1.66.0.tgz)|浏览器驱动|Apache-2.0，[许可目录](rubric/licenses/playwright/) 含 LICENSE、NOTICE、ThirdPartyNotices.txt 和三个 lib 下的 .LICENSE|
|间接，由 Playwright 引入|[Microsoft Playwright Core 1.66.0](https://registry.npmjs.org/playwright-core/-/playwright-core-1.66.0.tgz)|浏览器协议与版本选择|Apache-2.0，[许可目录](rubric/licenses/playwright-core/) 含 LICENSE、NOTICE、ThirdPartyNotices.txt 和三个 lib 下的 .LICENSE|
|直接|[pngjs 7.0.0](https://registry.npmjs.org/pngjs/-/pngjs-7.0.0.tgz)|读写和复算像素|[MIT](rubric/licenses/pngjs/LICENSE)|
|随附字形子集|[Noto Serif SC 6.0.0 字体包](https://registry.npmjs.org/@fontsource/noto-serif-sc/-/noto-serif-sc-6.0.0.tgz)|中文简体与拉丁各取 600 normal 的主 WOFF2，子集改名 Qishan serif|[SIL OFL 1.1](inputs/licenses/serif-OFL.txt)|
|随附字形子集|[Noto Sans SC 6.0.0 字体包](https://registry.npmjs.org/@fontsource/noto-sans-sc/-/noto-sans-sc-6.0.0.tgz)|中文简体与拉丁各取 400 normal 的主 WOFF2，子集改名 Qishan sans|[SIL OFL 1.1](inputs/licenses/sans-OFL.txt)|

Playwright 两个包的内联组件沿用所附 .LICENSE 中逐条列出的来源、版本与原文，包括 WebP 编解码器通知。这些文件按原目录层级保留，审计与安装件逐字节比对。[字库版权与版本](inputs/licenses/FONT-NOTICES.txt) 保留字体内部的 Adobe 署名，宋体包附带的 Google 许可抬头也按上游原样保留。字体用 FontTools 4.69.1 和 Brotli 1.2.1 在制作阶段裁取，保留原始版权与 OFL；未将字库程序改授原创许可。接收者可嵌入、使用和加工，须按 OFL 分发字体软件、附原文并遵守保留名称条款，不能单独出售字体。已渲染的文字图像与网页无需改授 OFL。运行时仅需本地静态资源，工具环境使用 Node.js 22.22.3、npm 10.9.8、Chromium headless shell 1259 / 160.0.8195.19。浏览器由 Playwright 安装，上述环境与字体制作工具的程序均未随包分发。

## 逐文件登记

“原创”指本题制作方 AI 辅助自制，版本 1.0.0，授权按 LICENSE.md。原稿和页面导出的图像沿用原创内容许可，字体本身仍适用 OFL。生成副本可追溯到同名源文件。清单自列文件名；rubric/files.sha256 记录除自身外各文件内容摘要。

|文件|作者或上游与版本|形成方式与用途|许可|
|---|---|---|---|
|`ACCEPTANCE.md`|原创 1.0.0|按本题约束撰写的说明或判据文档|原创许可|
|`LICENSE.md`|原创 1.0.0|按本题约束撰写的说明或判据文档|原创许可|
|`README.md`|原创 1.0.0|按本题约束撰写的说明或判据文档|原创许可|
|`SOURCES.md`|原创 1.0.0|按本题约束撰写的说明或判据文档|原创许可|
|`brief/委托.md`|原创 1.0.0|按本题约束撰写的说明或判据文档|原创许可|
|`brief/授权.md`|原创 1.0.0|按本题约束撰写的说明或判据文档|原创许可|
|`inputs/assets/basket.svg`|原创 1.0.0|自绘 SVG，供画板和网页复用|原创许可|
|`inputs/assets/camellia.svg`|原创 1.0.0|自绘 SVG，供画板和网页复用|原创许可|
|`inputs/assets/landscape.svg`|原创 1.0.0|自绘 SVG，供画板和网页复用|原创许可|
|`inputs/assets/pin.svg`|原创 1.0.0|自绘 SVG，供画板和网页复用|原创许可|
|`inputs/assets/plus.svg`|原创 1.0.0|自绘 SVG，供画板和网页复用|原创许可|
|`inputs/assets/reset.svg`|原创 1.0.0|自绘 SVG，供画板和网页复用|原创许可|
|`inputs/assets/ridge.svg`|原创 1.0.0|自绘 SVG，供画板和网页复用|原创许可|
|`inputs/assets/sans-han.woff2`|Adobe / Noto Sans SC 包 6.0.0|字库子集，供本地显示|SIL OFL 1.1|
|`inputs/assets/sans-latin.woff2`|Adobe / Noto Sans SC 包 6.0.0|字库子集，供本地显示|SIL OFL 1.1|
|`inputs/assets/seal.svg`|原创 1.0.0|自绘 SVG，供画板和网页复用|原创许可|
|`inputs/assets/serif-han.woff2`|Adobe / Noto Serif SC 包 6.0.0|字库子集，供本地显示|SIL OFL 1.1|
|`inputs/assets/serif-latin.woff2`|Adobe / Noto Serif SC 包 6.0.0|字库子集，供本地显示|SIL OFL 1.1|
|`inputs/assets/target.svg`|原创 1.0.0|自绘 SVG，供画板和网页复用|原创许可|
|`inputs/assets/tick.svg`|原创 1.0.0|自绘 SVG，供画板和网页复用|原创许可|
|`inputs/boards/phone-marks.svg`|原创 1.0.0|尺寸与坐标标注稿|原创许可|
|`inputs/boards/phone.png`|原创 1.0.0|Chromium 从分层 SVG 导出基准|原创许可|
|`inputs/boards/phone.svg`|原创 1.0.0|独立分层原稿|原创许可|
|`inputs/boards/wide-marks.svg`|原创 1.0.0|尺寸与坐标标注稿|原创许可|
|`inputs/boards/wide.png`|原创 1.0.0|Chromium 从分层 SVG 导出基准|原创许可|
|`inputs/boards/wide.svg`|原创 1.0.0|独立分层原稿|原创许可|
|`inputs/case.json`|原创 1.0.0|独立构造七款茶与初值|原创许可|
|`inputs/licenses/FONT-NOTICES.txt`|Adobe、Google / 字体包 6.0.0|字库原始版权、内部版本与子集改名声明|SIL OFL 1.1|
|`inputs/licenses/sans-OFL.txt`|Adobe / Noto Sans SC 包 6.0.0|上游版权及许可证原件|SIL OFL 1.1|
|`inputs/licenses/serif-OFL.txt`|Adobe / Noto Serif SC 包 6.0.0|上游版权及许可证原件|SIL OFL 1.1|
|`inputs/字段与画板.md`|原创 1.0.0|按本题约束撰写的说明或判据文档|原创许可|
|`reference/.npmrc`|原创 1.0.0|项目配置或构建说明|原创许可|
|`reference/README.md`|原创 1.0.0|按本题约束撰写的说明或判据文档|原创许可|
|`reference/dist/assets/basket.svg`|原创 1.0.0|静态构建复制自 inputs/assets/basket.svg|原创许可|
|`reference/dist/assets/camellia.svg`|原创 1.0.0|静态构建复制自 inputs/assets/camellia.svg|原创许可|
|`reference/dist/assets/landscape.svg`|原创 1.0.0|静态构建复制自 inputs/assets/landscape.svg|原创许可|
|`reference/dist/assets/pin.svg`|原创 1.0.0|静态构建复制自 inputs/assets/pin.svg|原创许可|
|`reference/dist/assets/plus.svg`|原创 1.0.0|静态构建复制自 inputs/assets/plus.svg|原创许可|
|`reference/dist/assets/reset.svg`|原创 1.0.0|静态构建复制自 inputs/assets/reset.svg|原创许可|
|`reference/dist/assets/ridge.svg`|原创 1.0.0|静态构建复制自 inputs/assets/ridge.svg|原创许可|
|`reference/dist/assets/sans-han.woff2`|Adobe / Noto Sans SC 包 6.0.0|静态构建复制自 inputs/assets/sans-han.woff2|SIL OFL 1.1|
|`reference/dist/assets/sans-latin.woff2`|Adobe / Noto Sans SC 包 6.0.0|静态构建复制自 inputs/assets/sans-latin.woff2|SIL OFL 1.1|
|`reference/dist/assets/seal.svg`|原创 1.0.0|静态构建复制自 inputs/assets/seal.svg|原创许可|
|`reference/dist/assets/serif-han.woff2`|Adobe / Noto Serif SC 包 6.0.0|静态构建复制自 inputs/assets/serif-han.woff2|SIL OFL 1.1|
|`reference/dist/assets/serif-latin.woff2`|Adobe / Noto Serif SC 包 6.0.0|静态构建复制自 inputs/assets/serif-latin.woff2|SIL OFL 1.1|
|`reference/dist/assets/target.svg`|原创 1.0.0|静态构建复制自 inputs/assets/target.svg|原创许可|
|`reference/dist/assets/tick.svg`|原创 1.0.0|静态构建复制自 inputs/assets/tick.svg|原创许可|
|`reference/dist/case.json`|原创 1.0.0|静态构建复制自 inputs/case.json|原创许可|
|`reference/dist/index.html`|原创 1.0.0|静态构建复制自 reference/src/index.html|原创许可|
|`reference/dist/licenses/FONT-NOTICES.txt`|Adobe、Google / 字体包 6.0.0|构建复制自 inputs/licenses/FONT-NOTICES.txt|SIL OFL 1.1|
|`reference/dist/licenses/sans-OFL.txt`|Adobe / Noto Sans SC 包 6.0.0|静态构建复制自 inputs/licenses/sans-OFL.txt|SIL OFL 1.1|
|`reference/dist/licenses/serif-OFL.txt`|Adobe / Noto Serif SC 包 6.0.0|静态构建复制自 inputs/licenses/serif-OFL.txt|SIL OFL 1.1|
|`reference/dist/tea.css`|原创 1.0.0|静态构建复制自 reference/src/tea.css|原创许可|
|`reference/dist/tea.js`|原创 1.0.0|静态构建复制自 reference/src/tea.js|原创许可|
|`reference/package-lock.json`|原创 1.0.0|npm 10.9.8 解析生成，安装锁|原创许可|
|`reference/package.json`|原创 1.0.0|项目配置或构建说明|原创许可|
|`reference/src/index.html`|原创 1.0.0|手写原生页面结构、样式或行为|原创许可|
|`reference/src/tea.css`|原创 1.0.0|手写原生页面结构、样式或行为|原创许可|
|`reference/src/tea.js`|原创 1.0.0|手写原生页面结构、样式或行为|原创许可|
|`reference/tools/build.mjs`|原创 1.0.0|独立脚本，用于构建、服务或验收|原创许可|
|`reference/tools/http.mjs`|原创 1.0.0|独立脚本，用于构建、服务或验收|原创许可|
|`reference/tools/serve.mjs`|原创 1.0.0|独立脚本，用于构建、服务或验收|原创许可|
|`rubric/README.md`|原创 1.0.0|按本题约束撰写的说明或判据文档|原创许可|
|`rubric/audit.mjs`|原创 1.0.0|独立脚本，用于构建、服务或验收|原创许可|
|`rubric/boards.mjs`|原创 1.0.0|独立脚本，用于构建、服务或验收|原创许可|
|`rubric/check.mjs`|原创 1.0.0|独立脚本，用于构建、服务或验收|原创许可|
|`rubric/env.mjs`|原创 1.0.0|独立脚本，用于构建、服务或验收|原创许可|
|`rubric/evidence/clean.log`|原创 1.0.0|干净安装、预览与故障实录|原创许可|
|`rubric/evidence/fault-tag.json`|原创 1.0.0|自动采集期望、实测与画面索引|原创许可|
|`rubric/evidence/fault.json`|原创 1.0.0|自动采集期望、实测与画面索引|原创许可|
|`rubric/evidence/images.json`|原创 1.0.0|图像索引及 RGBA 校验摘要|原创许可|
|`rubric/evidence/phone-added.png`|原创 1.0.0|浏览器实测整图|原创许可|
|`rubric/evidence/phone-apply.png`|原创 1.0.0|浏览器实测整图|原创许可|
|`rubric/evidence/phone-bad-amount.png`|原创 1.0.0|浏览器像素无损差分，底图 phone-initial.png|原创许可|
|`rubric/evidence/phone-bad-broken.png`|原创 1.0.0|浏览器像素无损差分，底图 phone-initial.png|原创许可|
|`rubric/evidence/phone-bad-missing.png`|原创 1.0.0|浏览器像素无损差分，底图 phone-initial.png|原创许可|
|`rubric/evidence/phone-bad-origin.png`|原创 1.0.0|浏览器实测整图|原创许可|
|`rubric/evidence/phone-bad-short.png`|原创 1.0.0|浏览器像素无损差分，底图 phone-initial.png|原创许可|
|`rubric/evidence/phone-bad-string.png`|原创 1.0.0|浏览器像素无损差分，底图 phone-initial.png|原创许可|
|`rubric/evidence/phone-basket.png`|原创 1.0.0|浏览器实测整图|原创许可|
|`rubric/evidence/phone-clear.png`|原创 1.0.0|浏览器像素无损差分，底图 phone-initial.png|原创许可|
|`rubric/evidence/phone-cold-1.json`|原创 1.0.0|独立重建用输入副本|原创许可|
|`rubric/evidence/phone-cold-2.json`|原创 1.0.0|独立重建用输入副本|原创许可|
|`rubric/evidence/phone-cold-3.json`|原创 1.0.0|独立重建用输入副本|原创许可|
|`rubric/evidence/phone-draft.png`|原创 1.0.0|浏览器像素无损差分，底图 phone-initial.png|原创许可|
|`rubric/evidence/phone-empty.png`|原创 1.0.0|浏览器实测整图|原创许可|
|`rubric/evidence/phone-enter.png`|原创 1.0.0|浏览器像素无损差分，底图 phone-initial.png|原创许可|
|`rubric/evidence/phone-fraction.png`|原创 1.0.0|浏览器像素无损差分，底图 phone-initial.png|原创许可|
|`rubric/evidence/phone-heat.png`|原创 1.0.0|逐像素差异热图|原创许可|
|`rubric/evidence/phone-high.png`|原创 1.0.0|浏览器像素无损差分，底图 phone-initial.png|原创许可|
|`rubric/evidence/phone-initial.png`|原创 1.0.0|浏览器实测整图|原创许可|
|`rubric/evidence/phone-low.png`|原创 1.0.0|浏览器像素无损差分，底图 phone-initial.png|原创许可|
|`rubric/evidence/phone-mask.png`|原创 1.0.0|字形覆盖率遮罩|原创许可|
|`rubric/evidence/phone-negative.png`|原创 1.0.0|浏览器像素无损差分，底图 phone-initial.png|原创许可|
|`rubric/evidence/phone-pick-1.png`|原创 1.0.0|浏览器像素无损差分，底图 phone-initial.png|原创许可|
|`rubric/evidence/phone-pick-3.png`|原创 1.0.0|浏览器像素无损差分，底图 phone-initial.png|原创许可|
|`rubric/evidence/phone-pick-4.png`|原创 1.0.0|浏览器像素无损差分，底图 phone-initial.png|原创许可|
|`rubric/evidence/phone-pick-5.png`|原创 1.0.0|浏览器像素无损差分，底图 phone-initial.png|原创许可|
|`rubric/evidence/phone-pick-6.png`|原创 1.0.0|浏览器像素无损差分，底图 phone-initial.png|原创许可|
|`rubric/evidence/phone-pick-7.png`|原创 1.0.0|浏览器像素无损差分，底图 phone-initial.png|原创许可|
|`rubric/evidence/phone-preview.png`|原创 1.0.0|浏览器实测整图|原创许可|
|`rubric/evidence/phone-rapid.png`|原创 1.0.0|浏览器像素无损差分，底图 phone-initial.png|原创许可|
|`rubric/evidence/phone-reset-again.png`|原创 1.0.0|浏览器像素无损差分，底图 phone-initial.png|原创许可|
|`rubric/evidence/phone-restored.png`|原创 1.0.0|浏览器实测整图|原创许可|
|`rubric/evidence/phone-sci.png`|原创 1.0.0|浏览器像素无损差分，底图 phone-initial.png|原创许可|
|`rubric/evidence/phone-stable.png`|原创 1.0.0|浏览器像素无损差分，底图 phone-initial.png|原创许可|
|`rubric/evidence/phone-text.png`|原创 1.0.0|浏览器像素无损差分，底图 phone-initial.png|原创许可|
|`rubric/evidence/phone-twice.png`|原创 1.0.0|浏览器像素无损差分，底图 phone-initial.png|原创许可|
|`rubric/evidence/preview.log`|原创 1.0.0|干净安装、预览与故障实录|原创许可|
|`rubric/evidence/report.json`|原创 1.0.0|自动采集期望、实测与画面索引|原创许可|
|`rubric/evidence/wide-added.png`|原创 1.0.0|浏览器实测整图|原创许可|
|`rubric/evidence/wide-apply.png`|原创 1.0.0|浏览器实测整图|原创许可|
|`rubric/evidence/wide-bad-amount.png`|原创 1.0.0|浏览器像素无损差分，底图 wide-initial.png|原创许可|
|`rubric/evidence/wide-bad-broken.png`|原创 1.0.0|浏览器像素无损差分，底图 wide-initial.png|原创许可|
|`rubric/evidence/wide-bad-missing.png`|原创 1.0.0|浏览器像素无损差分，底图 wide-initial.png|原创许可|
|`rubric/evidence/wide-bad-origin.png`|原创 1.0.0|浏览器实测整图|原创许可|
|`rubric/evidence/wide-bad-short.png`|原创 1.0.0|浏览器像素无损差分，底图 wide-initial.png|原创许可|
|`rubric/evidence/wide-bad-string.png`|原创 1.0.0|浏览器像素无损差分，底图 wide-initial.png|原创许可|
|`rubric/evidence/wide-basket.png`|原创 1.0.0|浏览器实测整图|原创许可|
|`rubric/evidence/wide-clear-invalid.png`|原创 1.0.0|浏览器像素无损差分，底图 wide-initial.png|原创许可|
|`rubric/evidence/wide-clear.png`|原创 1.0.0|浏览器像素无损差分，底图 wide-initial.png|原创许可|
|`rubric/evidence/wide-cold-1.json`|原创 1.0.0|独立重建用输入副本|原创许可|
|`rubric/evidence/wide-cold-2.json`|原创 1.0.0|独立重建用输入副本|原创许可|
|`rubric/evidence/wide-cold-3.json`|原创 1.0.0|独立重建用输入副本|原创许可|
|`rubric/evidence/wide-draft.png`|原创 1.0.0|浏览器像素无损差分，底图 wide-initial.png|原创许可|
|`rubric/evidence/wide-empty.png`|原创 1.0.0|浏览器实测整图|原创许可|
|`rubric/evidence/wide-enter.png`|原创 1.0.0|浏览器像素无损差分，底图 wide-initial.png|原创许可|
|`rubric/evidence/wide-fault-apply.png`|原创 1.0.0|浏览器实测整图|原创许可|
|`rubric/evidence/wide-fault-initial.png`|原创 1.0.0|浏览器像素无损差分，底图 wide-initial.png|原创许可|
|`rubric/evidence/wide-fault-tag-apply.png`|原创 1.0.0|浏览器实测整图|原创许可|
|`rubric/evidence/wide-fault-tag-initial.png`|原创 1.0.0|浏览器像素无损差分，底图 wide-initial.png|原创许可|
|`rubric/evidence/wide-fraction.png`|原创 1.0.0|浏览器像素无损差分，底图 wide-initial.png|原创许可|
|`rubric/evidence/wide-heat.png`|原创 1.0.0|逐像素差异热图|原创许可|
|`rubric/evidence/wide-high.png`|原创 1.0.0|浏览器像素无损差分，底图 wide-initial.png|原创许可|
|`rubric/evidence/wide-initial.png`|原创 1.0.0|浏览器实测整图|原创许可|
|`rubric/evidence/wide-low.png`|原创 1.0.0|浏览器像素无损差分，底图 wide-initial.png|原创许可|
|`rubric/evidence/wide-mask.png`|原创 1.0.0|字形覆盖率遮罩|原创许可|
|`rubric/evidence/wide-negative.png`|原创 1.0.0|浏览器像素无损差分，底图 wide-initial.png|原创许可|
|`rubric/evidence/wide-pick-1.png`|原创 1.0.0|浏览器像素无损差分，底图 wide-initial.png|原创许可|
|`rubric/evidence/wide-pick-2.png`|原创 1.0.0|浏览器像素无损差分，底图 wide-initial.png|原创许可|
|`rubric/evidence/wide-pick-3.png`|原创 1.0.0|浏览器像素无损差分，底图 wide-initial.png|原创许可|
|`rubric/evidence/wide-pick-4.png`|原创 1.0.0|浏览器像素无损差分，底图 wide-initial.png|原创许可|
|`rubric/evidence/wide-pick-5.png`|原创 1.0.0|浏览器像素无损差分，底图 wide-initial.png|原创许可|
|`rubric/evidence/wide-pick-6.png`|原创 1.0.0|浏览器像素无损差分，底图 wide-initial.png|原创许可|
|`rubric/evidence/wide-pick-7.png`|原创 1.0.0|浏览器像素无损差分，底图 wide-initial.png|原创许可|
|`rubric/evidence/wide-preview.png`|原创 1.0.0|浏览器实测整图|原创许可|
|`rubric/evidence/wide-rapid.png`|原创 1.0.0|浏览器像素无损差分，底图 wide-initial.png|原创许可|
|`rubric/evidence/wide-restored.png`|原创 1.0.0|浏览器实测整图|原创许可|
|`rubric/evidence/wide-sci.png`|原创 1.0.0|浏览器像素无损差分，底图 wide-initial.png|原创许可|
|`rubric/evidence/wide-stable.png`|原创 1.0.0|浏览器像素无损差分，底图 wide-initial.png|原创许可|
|`rubric/evidence/wide-text.png`|原创 1.0.0|浏览器像素无损差分，底图 wide-initial.png|原创许可|
|`rubric/evidence/wide-twice.png`|原创 1.0.0|浏览器像素无损差分，底图 wide-initial.png|原创许可|
|`rubric/files.sha256`|原创 1.0.0|逐文件 SHA-256 散列|原创许可|
|`rubric/index.md`|原创 1.0.0|按本题约束撰写的说明或判据文档|原创许可|
|`rubric/licenses/playwright-core/LICENSE`|playwright-core 1.66.0|上游原件，安装目录逐字节复制|Apache-2.0 及文件所列上游条款|
|`rubric/licenses/playwright-core/NOTICE`|playwright-core 1.66.0|上游原件，安装目录逐字节复制|Apache-2.0 及文件所列上游条款|
|`rubric/licenses/playwright-core/ThirdPartyNotices.txt`|playwright-core 1.66.0|上游原件，安装目录逐字节复制|Apache-2.0 及文件所列上游条款|
|`rubric/licenses/playwright-core/lib/serverRegistry.js.LICENSE`|playwright-core 1.66.0|上游原件，安装目录逐字节复制|Apache-2.0 及文件所列上游条款|
|`rubric/licenses/playwright-core/lib/utilsBundle.js.LICENSE`|playwright-core 1.66.0|上游原件，安装目录逐字节复制|Apache-2.0 及文件所列上游条款|
|`rubric/licenses/playwright-core/lib/webp_codec.LICENSE`|playwright-core 1.66.0|上游原件，安装目录逐字节复制|Apache-2.0 及文件所列上游条款|
|`rubric/licenses/playwright/LICENSE`|playwright 1.66.0|上游原件，安装目录逐字节复制|Apache-2.0 及文件所列上游条款|
|`rubric/licenses/playwright/NOTICE`|playwright 1.66.0|上游原件，安装目录逐字节复制|Apache-2.0 及文件所列上游条款|
|`rubric/licenses/playwright/ThirdPartyNotices.txt`|playwright 1.66.0|上游原件，安装目录逐字节复制|Apache-2.0 及文件所列上游条款|
|`rubric/licenses/playwright/lib/matchers/expect.js.LICENSE`|playwright 1.66.0|上游原件，安装目录逐字节复制|Apache-2.0 及文件所列上游条款|
|`rubric/licenses/playwright/lib/transform/babelBundle.js.LICENSE`|playwright 1.66.0|上游原件，安装目录逐字节复制|Apache-2.0 及文件所列上游条款|
|`rubric/licenses/playwright/lib/transform/esmLoader.js.LICENSE`|playwright 1.66.0|上游原件，安装目录逐字节复制|Apache-2.0 及文件所列上游条款|
|`rubric/licenses/pngjs/LICENSE`|pngjs 7.0.0|上游原件，安装目录逐字节复制|MIT|
|`rubric/measure.mjs`|原创 1.0.0|独立脚本，用于构建、服务或验收|原创许可|
|`rubric/oracle.json`|原创 1.0.0|按原稿独立列出表值与锚点|原创许可|
|`rubric/pixels.mjs`|原创 1.0.0|独立脚本，用于构建、服务或验收|原创许可|
|`rubric/smoke.mjs`|原创 1.0.0|独立脚本，用于构建、服务或验收|原创许可|
|`rubric/uniqueness.md`|原创 1.0.0|按本题约束撰写的说明或判据文档|原创许可|
|`rubric/unpack.mjs`|原创 1.0.0|独立脚本，用于构建、服务或验收|原创许可|
|`verify.mjs`|原创 1.0.0|独立脚本，用于构建、服务或验收|原创许可|
