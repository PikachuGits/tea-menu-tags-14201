# 茶单价签验收记录

## 1. 一道完整的「设计稿像素级复刻·Visual Coding 参考设计复刻·中等」题：原始需求、输入素材、参考成品、rubric 四部分齐全，放一个目录/仓库。

**是。** 发题材料为 [两轮委托](brief/委托.md)、[输入字段](inputs/字段与画板.md)、[七款构造数据](inputs/case.json)、局部 SVG 和两套可编辑画板。桌面与手机各交一幅原稿、一幅标注、一张基准。原稿的 identity、intro、list、selection 和 position 可单独查看。评测保留 [完整源码](reference/src/)、[锁文件](reference/package-lock.json)、[构建](reference/tools/build.mjs)、[判定表](rubric/README.md)、[独立表值](rubric/oracle.json) 和 [逐事件索引](rubric/index.md)。四目录与根文档同包。发题两目录不依赖评测代码。

## 2. 参考成品能在干净环境启动运行，与原始需求逐条对应，达可交付水准。

### 干净安装与启动

**是。** 环境为 macOS arm64，Node.js 22.22.3、npm 10.9.8，Playwright 1.66.0、Chromium headless shell 1259 / 160.0.8195.19，sRGB、zh-CN、DPR 1、100% 缩放。实测在新建目录进行，未沿用项目 node_modules 或 dist。浏览器安装复用本机缓存。首次在无缓存机器执行时需访问安装源。测试页全程只允许本次本地服务请求。

|复核步骤|通过条件|实测与证据|
|---|---|---|
|根目录 `node verify.mjs`|复制到空目录，排除已装依赖、旧产物与测试缓存；最后返回 0|VERIFY PASS。[全流程日志](rubric/evidence/clean.log)|
|reference 中 `npm ci`、`npx playwright install chromium`|锁定安装，无人工补包，各退出 0|安装 3 包，运行 Chromium 160.0.8195.19，退出 0|
|`npm run build`，检查 dist 及 HTTP 子目录|生成 HTML/CSS/JS、case、字体、插画和字体许可。子目录数据、图像、行为可用|构建退出 0。/tea/ 及每个独立 /fresh/ 实例均加载成功，84 项通过，页面错误和外部请求为 0|
|`PORT=0 npm run preview`、`PORT=0 npm run dev`|回环随机端口，首页及所取输入、脚本、样式、字体和茶枝图均为 HTTP 200|另一次 [干净预览日志](rubric/evidence/preview.log) 记录端口 59803 与 59820，两服务 12 次 GET 全为 200。复验以新打印地址为准|
|分别在 1280×900、390×844 激活第 5 个价签|中心 308，产地福建 · 南平|预览与开发共四次均通过。[桌面预览](rubric/evidence/wide-preview.png) · [手机预览](rubric/evidence/phone-preview.png)|
|`npm test`、`npm run replay`、`npm run audit:files`|无判否项，最终退出 0|全检 84、回放 12，文件和图像均通过。含两张独立预览图在内，共核对 [73 张 RGBA 摘要](rubric/evidence/images.json)|

### 原始委托逐项映射

下表事件键在 [实测 JSON](rubric/evidence/report.json) 的 events 中按 view 和 id 定位。每条包含实际文件名和条件，差分截图可按 [索引](rubric/index.md) 复原。

|原项|实现位置|输入与操作|判是条件|实测与图证|
|---|---|---|---|---|
|R1|[页面](reference/src/index.html) 的 spread、[样式](reference/src/tea.css) 的媒体查询、[输入局部素材](inputs/assets/)|对两幅初始图逐像素对齐，检查构建引用|桌面双栏，手机竖排，图像只作局部装饰。无横向滚动、遮挡，几何差 ≤1 px|是。两端 overflow=0，10 个锚点最大误差各 0。dist 不含画板，控件均为 DOM。[宽](rubric/evidence/wide-initial.png) · [窄](rubric/evidence/phone-initial.png)|
|R2|[tea.js](reference/src/tea.js) 的 start、select 与 .row、.tea、.tag|按原序七项逐一激活，在第三项按空格，第五项测行数和中心|仅一项深绿并有已选文字，详情、价格、产地和选择一致。多行中心偏差 ≤1 px|是。首尾 84、420。第五项桌面 1 行、手机 2 行，均高 56、文字块与按钮中心差 0。[长名](rubric/evidence/phone-apply.png)|
|R3|tea.js 的 quantities、#add、basket 与 dialog|龙井加一、水仙加二，打开并关闭茶篮|可见反馈、数量、合计正确，能继续选茶|是。共 3 壶、合计 154。[加入反馈](rubric/evidence/phone-added.png) · [篮内明细](rubric/evidence/wide-basket.png)|
|R4|tea.js 的 submit 与 select，#menu 和 #y|输入 5 暂停后再确认，另按回车提交 2|草稿不抢先改变选择，提交同步更新实际标签、data-raw 与读数|是。draft 仍 140，apply 为 308，enter 回 140。[确认后](rubric/evidence/wide-apply.png)|
|R5|tea.js 的 #reset 和 clearFeedback|双重置、带错误重置、快速 1→7→5 后重置并等 1350 ms，另从 x=5 冷启|回到本次初值，无旧定时反馈、草稿、错误或茶篮。复原超差像素占比 <0.1%|是。restored、reset-again、clear、stable、clear-invalid 都回 2。全套复原最多 87 个超差像素。reset-custom 回 5。[手机复原](rubric/evidence/phone-restored.png)|
|R6|tea.js 的 validate、loadCase、error|8 种草稿和 9 种损坏配置，各端各测一遍|草稿报 x、保留有效 5 与 308；坏配置指出字段并禁用点单|是。34 个异常场景全部符合。[空输入](rubric/evidence/phone-empty.png) · [产地缺项](rubric/evidence/wide-bad-origin.png)|
|R7|[服务](reference/tools/http.mjs)、[构建](reference/tools/build.mjs)、[像素检查](rubric/pixels.mjs)|双端加载、按局部表框实测，查四块纯色、全图与字形层|相对路径，锚点 ≤1，每块通道差 >2 比例 <0.1%，原值误差 <0.000001|是。8 块共 27,096 像素，全为零差；双端几何和原值误差均 0。[桌面热图](rubric/evidence/wide-heat.png) · [手机热图](rubric/evidence/phone-heat.png)|

## 3. rubric 对视觉、功能、定量结果各有可判定（是/否）的达标条件。

**是。** 判定逐项采用 [视觉 V1–V4、功能 F1–F5、定量 Q1–Q3 与反例 N1](rubric/README.md)。交付快照与新跑结果分离，热图按原始 RGB 重算并逐像素比对。缺证、超时或任一失败均非零退出。

|操作|输入 x|独立期望|两端原始值 / 真实中心 / 显示值|未滚动时视口内中心（桌面 / 手机）|
|---|---:|---:|---|---|
|首开|2|140|140 / 140 / 140|398 / 268|
|确认|5|308|308 / 308 / 308|566 / 436|
|重置|2|140|140 / 140 / 140|398 / 268|

局部原点在桌面 (100,258)、手机 (16,128)。[实测函数](rubric/measure.mjs) 取被按下按钮的矩形顶边加半高，再减表框顶边。另以 [独立期望](rubric/oracle.json) 查表。两端各用三份副本重建后新开浏览器上下文，六次绝对误差均为 0。[桌面 1](rubric/evidence/wide-cold-1.json) · [2](rubric/evidence/wide-cold-2.json) · [3](rubric/evidence/wide-cold-3.json) · [手机 1](rubric/evidence/phone-cold-1.json) · [2](rubric/evidence/phone-cold-2.json) · [3](rubric/evidence/phone-cold-3.json)

整屏平均通道绝对差桌面 0.165031、手机 0.276778，均 <2；通道差 >32 的像素占比分别 0.1559%、0.3114%，均 <1%。桌面与手机文字抗锯齿边缘像素数为 21,758 与 15,855，其中出现任何差值的像素分别为 2,484 与 2,115。再次从源 SVG 导出时观察到桌面 8 个像素变化、手机 0 个。验收固定用首次 PNG，保留边缘差。

`npm run fault` 故意复用旧读数，第二步 [#y 期望 308 实测 140](rubric/evidence/fault.json)。`npm run fault:tag` 仅让价签退回第 2 项，读数已经是 308，第二步 [.tag 期望 5 实测 2](rubric/evidence/fault-tag.json)。临时移走 phone-heat.png 后审计报出缺失路径。三次分别退出 1，见 [实录](rubric/evidence/clean.log)。

## 4. 附素材来源与授权说明（覆盖训练并允许改写）。

**是。** 按 [来源表](SOURCES.md) 逐文件追溯。原创部分按 [许可](LICENSE.md) 覆盖模型训练、评测、改写加工。两款字体子集附 OFL，3 个 npm 依赖的完整许可、通知及内联组件清单共 13 份。运行 `npm run audit:files` 核对锁文件版本、下载源、integrity、已装许可、构建复制、图像还原摘要、热图、日志和反例，条件为零缺项且退出 0。数据为模拟店内菜单，无顾客及实际业务记录。

## 5. 属指定场景与题型，不与其他单重复。

**是。** [独立性对照](rubric/uniqueness.md) 以输入、动作和可观测答案区分十个参照题型。实际选择 5 后，真实价签、文字中心和原始量同时到 308，手机茶名出现两行，详情和茶篮可用。整项可从 [委托](brief/委托.md) 与 [双尺寸标注](inputs/字段与画板.md) 独立推导，符合指定中等难度设计稿复刻场景。
