# 判定表与证据索引

每项只有是与否。判是要求同项全部条件在两端成立。任一条件不满足、缺图、缺日志、超时或脚本异常均判否且非零退出。缺失素材、拿整张基准当页面、改基准掩盖偏差也判否。只允许局部插画、图标和字体。按 [独立期望表](oracle.json) 判，不从被测程序读取答案。待测实现可用不同选择器，评测前将 measure.mjs 与 check.mjs 的定位符映射到等价组件，保持数据、坐标原点、图像和阈值原样。随包脚本直接针对参考成品的 DOM。自动文件审计用于交付快照。

## 逐项判据

|项|操作和输入|判是条件|本次实测与事件键|
|---|---|---|---|
|V1 画面|打开 wide、phone，各和同尺寸设计稿叠合|1280×900 双栏、390×844 单列。品牌、山水、印、七行、茶枝与控件齐全。无横向溢出，标题、价格与读数互不遮挡|是。initial 各 10 个主锚点全部吻合，overflow=0，conflicts 和 clipped 为空；复核 src 无画板引用|
|V2 位置|读取表框、标题、品牌、表头、首价签、详情、加入、校位、输入和读数四边参数，另读每个按钮|每个 x、y、宽、高与输入标注差 ≤1 CSS px。实际价签行高 56，所有按钮能命中|是。两端最大锚点误差 0，每行均为 56，七个 clickable 均真|
|V3 颜色与整屏|把基准与 initial 全图逐像素比较|每块纯色任一 RGB 通道差 >2 的占比 <0.1%。整屏另要求平均通道绝对差 <2，最大通道差 >32 的比例 <1%。两项均不排除文字。独立记录抗锯齿|是。八块全为 0；桌面 0.165031 与 0.1559%，手机 0.276778 与 0.3114%，事件 pixels|
|V4 换行|点第五项并测 Range、多行文本块和按钮|桌面第五项 1 行，手机 2 行，字不越行框，文本块与按钮中心差 ≤1 px，已选标记可见|是。apply 与 pick-5 为 1/2 行，中心差 0|
|F1 编辑选择|首开、填 5、确认。各价签逐一切换，第 3 项用空格；回车提交带空格的 2|草稿不改变选择。确认后编号、产地、茶名、价钱、品鉴句、高亮和 aria-pressed 一致。恰一个深绿实色按钮|是。draft、apply、pick-1…7、enter 逐条符合，杭州转南平|
|F2 点单|加一壶龙井、两壶水仙，开篮、关闭|有“已加入”反馈，件数 3，名称数量正确，合计 154，能回到操作区|是。added、twice、basket、clear 全部符合|
|F3 无效草稿|选 5 后，分别提交空、空白、0、8、2.5、abc、2e0、-1|指明 x，空串明确报空；保留草稿、第五项和 308，改正后无错|是。empty、space、low、high、fraction、text、sci、negative、enter|
|F4 冷启动异常|缺 x、字符串、null、小数、越界、少茶、缺产地、负金额、坏 JSON|停止点单并指向 x、teas、teas[4].origin、teas[2].yuan 或 case.json|是。bad-missing/string/null/decimal/outside/short/origin/amount/broken 两端各 9 次|
|F5 重置与时序|修改后连按两次，另在报错中、加茶后、1→7→5 快选后重置。等 1350 ms 越过反馈的 1200 ms|立即和延时均回初值，数目 0，清空反馈、草稿、错误；与初图最大通道差 >2 的像素 <0.1%。自定义初值 5 重置仍是 5|是。restored、reset-again、clear、rapid、stable、clear-invalid、reset-custom。首次重置桌面 0、手机 26 个超差像素|
|Q1 连续|依次 initial、apply、restored|先读 data-raw，绝对误差严格 <0.000001。再核对真实中心 ≤1 px、显示数值和选中行|是。两端原值、显示、实测均 140 → 308 → 140，原值误差 0|
|Q2 冷启动|分别写出 3 份 case 副本，逐份重建并新开上下文，各尺寸独立做一轮|同 Q1，副本除 x 外与原数据完全相同|是。两端 cold-1/2/3 共 6 份，读数、实测和 Q1 相同|
|Q3 边界|点第 1、第 7 项|首尾局部中心 84 和 420，原值、显示与真实中心同时成立|是。pick-1、pick-7 均吻合|
|N1 反例|运行 fault 与 fault:tag，再在临时副本移走手机热图审计|各返回 1。旧值和旧按钮均在第二步被定位；缺证报具体文件|是。前者期望 308 实测 140，后者期望第 5 实测第 2。缺证指向 phone-heat.png|

## 独立复算与逐像素复查

以下片段只用卷面刻度。在浏览器控制台执行后末行应返回 true。

```js
const samples = [2, 5, 2]
const expected = [140, 308, 140]
const measure = x => 84 + (x - 1) * 56
const actual = samples.map(measure)
actual.every((v,i) => Number.isFinite(v) && Math.abs(v-expected[i]) < 1e-6)
```

真实测量使用按钮外接矩形 top + height / 2 减茶目表 top。图中纵坐标增加向下。表头占第一个 56 px。画面操作后移走指针，再取每个价签左边内缩 4 px、纵向中线上的实际 RGB。选中为 #183F35，其余为纸色。测量另读每条茶名排版行框，避免只更换文字。

热图每像素以 RGB 绝对差最大值 d 映为 (min(255,4d), d, min(255,2d))。以原画板在同一浏览器隐藏非文字层、黑底白字渲染覆盖率遮罩，0 为字外，255 为字心，1…254 为抗锯齿边缘。边缘差仍计入整屏。桌面全图 1,152,000 像素，任意差 19,474，文字边缘 21,758，其中有差 2,484、差 >2 为 2,288。手机全图 329,160，任意差 10,974，文字边缘 15,855，其中有差 2,115、差 >2 为 1,940。

## 查证顺序

1. [日志](evidence/report.json) 的 events 按 view、id 定位。每条含操作、期望、实测、是非与文件名。[事件截图表](index.md) 给出每一条的图。相同 PNG 共用文件。归档 PNG 中，首态、改值、首次恢复、空输入、入篮反馈、茶篮、缺产地、热图和文字遮罩保留整图。其余以同尺寸 initial 为底，透明像素沿用底图，实色为新值。运行 `npm run evidence` 在 .checks/decoded 查看所有完整图，逐个比对 [原始 RGBA 散列](evidence/images.json)。解码不做缩放或插值。
2. [桌面首开](evidence/wide-initial.png) · [改值](evidence/wide-apply.png) · [复原](evidence/wide-restored.png) · [热图](evidence/wide-heat.png) · [字形遮罩](evidence/wide-mask.png) · [茶篮](evidence/wide-basket.png)
3. [手机首开](evidence/phone-initial.png) · [改值](evidence/phone-apply.png) · [复原](evidence/phone-restored.png) · [热图](evidence/phone-heat.png) · [字形遮罩](evidence/phone-mask.png) · [空输入](evidence/phone-empty.png)
4. [旧读数](evidence/fault.json) 对应 [故障画面](evidence/wide-fault-apply.png)，[旧价签](evidence/fault-tag.json) 对应 [故障画面](evidence/wide-fault-tag-apply.png)。这两份报告的第二条 pass 为 false，记录了实际被拒的页面。 [干净复验](evidence/clean.log) 另含缺证检查。归档检验只读；新测试结果写入 reference/.checks。
