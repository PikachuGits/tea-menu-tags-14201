# 本地构建与复验

使用 Node.js 22.22.3 与 npm 10.9.8。在此目录执行下列命令。初装需要 npm 与 Playwright 下载源或相应的本机缓存。Linux 须具备 Chromium 的系统共享库。无需账户、数据库和设计应用。网页只读取同源文件。

```sh
npm ci
npx playwright install chromium
npm run build
npm test
npm run replay
npm run audit:files
PORT=0 npm run preview
```

在浏览器打开打印出的 127.0.0.1 地址，试选第 5 项、加入茶篮、打开茶篮、关闭、重置。用 Ctrl+C 结束本次服务。开发时执行 `PORT=0 npm run dev`，读取 src 与相邻 inputs 目录，改动后手动刷新。省略 PORT 时，预览和开发的默认端口分别为 4173 和 5173。PowerShell 可在执行前写 `$env:PORT='0'`。预览读取 dist。dist 可完整复制到 HTTP 静态子目录，勿用 file 协议打开页面。

- `npm run build` 从 src、inputs/assets、inputs/licenses 和 inputs/case.json 重新生成 dist，移除旧构建。其余目录不参与网页展示。
- `npm test` 运行双尺寸真实浏览器全套回放和交付文件核对。单独 `npm run replay` 做 12 项连续与冷启动验证。每种模式均覆盖自己的 .checks 子目录，随包证据保持只读。
- `npm run fault` 与 `npm run fault:tag` 各自应在第二步以状态 1 退出。前者篡改读数，后者保留旧按钮。两次故障都仅发生在临时页面中。
- `npm run boards` 从输入 SVG 独立生成 .checks/boards 下的 PNG。基准固定用随附初次导出文件，二次光栅化可能有少量边缘像素差异。不要用网页截图替换基准。
- `npm run evidence` 恢复全部归档图到 .checks/decoded 并逐像素核对散列。`npm run audit:files` 检查交付快照，依赖已安装、dist 已构建时运行。试改样本或代码请使用工作副本，原包完整性核对会识别修改。
- 从题包根运行 `node verify.mjs` 会在临时新目录中安装、构建、测试、实启两个服务、验证预期失败，结束后清理该临时目录。

现场测量可在页面控制台运行以下片段。改选后再次执行，读取原值、按钮中心相对表框的距离及布局视口内的中心纵坐标。

```js
(() => {
  const a = document.querySelector('.tag[aria-pressed=true]').getBoundingClientRect()
  const y = a.top + a.height / 2
  return {
    raw: Number(document.querySelector('#y').dataset.raw),
    local: y - document.querySelector('#menu').getBoundingClientRect().top,
    viewport: y
  }
})()
```
