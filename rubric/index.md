# 逐事件截图索引

点击文件可查看原图或透明差分。标有“差分”的文件须经 npm run evidence 还原，在 reference/.checks/decoded 以同名读取整幅。原始记录按视口与事件键定位于 [report.json](evidence/report.json)。

|视口|事件键|操作|实测摘要|结论|文件|
|---|---|---|---|---|---|
|wide|initial|第 1 步 · 首开|选 2，原值 140，中心 140，篮 0 |是|[wide-initial.png](evidence/wide-initial.png)|
|wide|pixels|基准 PNG 对初始截图|MAE 0.165031，纯色无超差|是|[wide-heat.png](evidence/wide-heat.png)|
|wide|draft|输入 5 尚未确认|选 2，原值 140，中心 140，篮 0 |是|[wide-draft.png](evidence/wide-draft.png) 差分|
|wide|apply|第 2 步 · 确认 5|选 5，原值 308，中心 308，篮 0 |是|[wide-apply.png](evidence/wide-apply.png)|
|wide|restored|第 3 步 · 重置|选 2，原值 140，中心 140，篮 0 |是|[wide-restored.png](evidence/wide-restored.png)|
|wide|reset-again|再次重置|选 2，原值 140，中心 140，篮 0 |是|[wide-restored.png](evidence/wide-restored.png)|
|wide|pick-1|点击价签 1|选 1，原值 84，中心 84，篮 0 |是|[wide-pick-1.png](evidence/wide-pick-1.png) 差分|
|wide|pick-7|点击价签 7|选 7，原值 420，中心 420，篮 0 |是|[wide-pick-7.png](evidence/wide-pick-7.png) 差分|
|wide|pick-3|空格激活价签 3|选 3，原值 196，中心 196，篮 0 |是|[wide-pick-3.png](evidence/wide-pick-3.png) 差分|
|wide|pick-4|点击价签 4|选 4，原值 252，中心 252，篮 0 |是|[wide-pick-4.png](evidence/wide-pick-4.png) 差分|
|wide|pick-6|点击价签 6|选 6，原值 364，中心 364，篮 0 |是|[wide-pick-6.png](evidence/wide-pick-6.png) 差分|
|wide|pick-2|点击价签 2|选 2，原值 140，中心 140，篮 0 |是|[wide-pick-2.png](evidence/wide-pick-2.png) 差分|
|wide|pick-5|点击价签 5|选 5，原值 308，中心 308，篮 0 |是|[wide-pick-5.png](evidence/wide-pick-5.png) 差分|
|wide|empty|非法草稿 ""|选 5，原值 308，中心 308，篮 0 x 不能为空|是|[wide-empty.png](evidence/wide-empty.png)|
|wide|space|非法草稿 "   "|选 5，原值 308，中心 308，篮 0 x 不能为空|是|[wide-empty.png](evidence/wide-empty.png)|
|wide|low|非法草稿 "0"|选 5，原值 308，中心 308，篮 0 x 请输入 1 至 7 的整数|是|[wide-low.png](evidence/wide-low.png) 差分|
|wide|high|非法草稿 "8"|选 5，原值 308，中心 308，篮 0 x 请输入 1 至 7 的整数|是|[wide-high.png](evidence/wide-high.png) 差分|
|wide|fraction|非法草稿 "2.5"|选 5，原值 308，中心 308，篮 0 x 请输入 1 至 7 的整数|是|[wide-fraction.png](evidence/wide-fraction.png) 差分|
|wide|text|非法草稿 "abc"|选 5，原值 308，中心 308，篮 0 x 请输入 1 至 7 的整数|是|[wide-text.png](evidence/wide-text.png) 差分|
|wide|sci|非法草稿 "2e0"|选 5，原值 308，中心 308，篮 0 x 请输入 1 至 7 的整数|是|[wide-sci.png](evidence/wide-sci.png) 差分|
|wide|negative|非法草稿 "-1"|选 5，原值 308，中心 308，篮 0 x 请输入 1 至 7 的整数|是|[wide-negative.png](evidence/wide-negative.png) 差分|
|wide|enter|去首尾空白后回车|选 2，原值 140，中心 140，篮 0 |是|[wide-enter.png](evidence/wide-enter.png) 差分|
|wide|added|加入龙井|选 2，原值 140，中心 140，篮 1 |是|[wide-added.png](evidence/wide-added.png)|
|wide|twice|再加两壶水仙|选 5，原值 308，中心 308，篮 3 |是|[wide-twice.png](evidence/wide-twice.png) 差分|
|wide|basket|打开茶篮|3 壶，合计 154|是|[wide-basket.png](evidence/wide-basket.png)|
|wide|clear|反馈中重置|选 2，原值 140，中心 140，篮 0 |是|[wide-clear.png](evidence/wide-clear.png) 差分|
|wide|rapid|1 加入后快速点击 7、5|选 5，原值 308，中心 308，篮 1 |是|[wide-rapid.png](evidence/wide-rapid.png) 差分|
|wide|stable|过期反馈时限后复查|选 2，原值 140，中心 140，篮 0 |是|[wide-stable.png](evidence/wide-stable.png) 差分|
|wide|clear-invalid|清除错误与草稿|选 2，原值 140，中心 140，篮 0 |是|[wide-clear-invalid.png](evidence/wide-clear-invalid.png) 差分|
|wide|cold-1|独立副本、重建、冷启动 x=2|选 2，原值 140，中心 140，篮 0 |是|[wide-initial.png](evidence/wide-initial.png)|
|wide|cold-2|独立副本、重建、冷启动 x=5|选 5，原值 308，中心 308，篮 0 |是|[wide-apply.png](evidence/wide-apply.png)|
|wide|reset-custom|自定义初值恢复|选 5，原值 308，中心 308，篮 0 |是|[wide-pick-5.png](evidence/wide-pick-5.png) 差分|
|wide|cold-3|独立副本、重建、冷启动 x=2|选 2，原值 140，中心 140，篮 0 |是|[wide-initial.png](evidence/wide-initial.png)|
|wide|bad-missing|冷启动非法配置 missing|加载失败 x 缺少|是|[wide-bad-missing.png](evidence/wide-bad-missing.png) 差分|
|wide|bad-string|冷启动非法配置 string|加载失败 x 请输入 1 至 7 的整数|是|[wide-bad-string.png](evidence/wide-bad-string.png) 差分|
|wide|bad-null|冷启动非法配置 null|加载失败 x 请输入 1 至 7 的整数|是|[wide-bad-string.png](evidence/wide-bad-string.png) 差分|
|wide|bad-decimal|冷启动非法配置 decimal|加载失败 x 请输入 1 至 7 的整数|是|[wide-bad-string.png](evidence/wide-bad-string.png) 差分|
|wide|bad-outside|冷启动非法配置 outside|加载失败 x 请输入 1 至 7 的整数|是|[wide-bad-string.png](evidence/wide-bad-string.png) 差分|
|wide|bad-short|冷启动非法配置 short|加载失败 teas 必须为 7 个|是|[wide-bad-short.png](evidence/wide-bad-short.png) 差分|
|wide|bad-origin|冷启动非法配置 origin|加载失败 teas[4].origin 不能为空，最多 8 个字符|是|[wide-bad-origin.png](evidence/wide-bad-origin.png)|
|wide|bad-amount|冷启动非法配置 amount|加载失败 teas[2].yuan 请输入 1 至 99 的整数|是|[wide-bad-amount.png](evidence/wide-bad-amount.png) 差分|
|wide|bad-broken|冷启动非法配置 broken|加载失败 case.json 无法读取|是|[wide-bad-broken.png](evidence/wide-bad-broken.png) 差分|
|phone|initial|第 1 步 · 首开|选 2，原值 140，中心 140，篮 0 |是|[phone-initial.png](evidence/phone-initial.png)|
|phone|pixels|基准 PNG 对初始截图|MAE 0.276778，纯色无超差|是|[phone-heat.png](evidence/phone-heat.png)|
|phone|draft|输入 5 尚未确认|选 2，原值 140，中心 140，篮 0 |是|[phone-draft.png](evidence/phone-draft.png) 差分|
|phone|apply|第 2 步 · 确认 5|选 5，原值 308，中心 308，篮 0 |是|[phone-apply.png](evidence/phone-apply.png)|
|phone|restored|第 3 步 · 重置|选 2，原值 140，中心 140，篮 0 |是|[phone-restored.png](evidence/phone-restored.png)|
|phone|reset-again|再次重置|选 2，原值 140，中心 140，篮 0 |是|[phone-reset-again.png](evidence/phone-reset-again.png) 差分|
|phone|pick-1|点击价签 1|选 1，原值 84，中心 84，篮 0 |是|[phone-pick-1.png](evidence/phone-pick-1.png) 差分|
|phone|pick-7|点击价签 7|选 7，原值 420，中心 420，篮 0 |是|[phone-pick-7.png](evidence/phone-pick-7.png) 差分|
|phone|pick-3|空格激活价签 3|选 3，原值 196，中心 196，篮 0 |是|[phone-pick-3.png](evidence/phone-pick-3.png) 差分|
|phone|pick-4|点击价签 4|选 4，原值 252，中心 252，篮 0 |是|[phone-pick-4.png](evidence/phone-pick-4.png) 差分|
|phone|pick-6|点击价签 6|选 6，原值 364，中心 364，篮 0 |是|[phone-pick-6.png](evidence/phone-pick-6.png) 差分|
|phone|pick-2|点击价签 2|选 2，原值 140，中心 140，篮 0 |是|[phone-reset-again.png](evidence/phone-reset-again.png) 差分|
|phone|pick-5|点击价签 5|选 5，原值 308，中心 308，篮 0 |是|[phone-pick-5.png](evidence/phone-pick-5.png) 差分|
|phone|empty|非法草稿 ""|选 5，原值 308，中心 308，篮 0 x 不能为空|是|[phone-empty.png](evidence/phone-empty.png)|
|phone|space|非法草稿 "   "|选 5，原值 308，中心 308，篮 0 x 不能为空|是|[phone-empty.png](evidence/phone-empty.png)|
|phone|low|非法草稿 "0"|选 5，原值 308，中心 308，篮 0 x 请输入 1 至 7 的整数|是|[phone-low.png](evidence/phone-low.png) 差分|
|phone|high|非法草稿 "8"|选 5，原值 308，中心 308，篮 0 x 请输入 1 至 7 的整数|是|[phone-high.png](evidence/phone-high.png) 差分|
|phone|fraction|非法草稿 "2.5"|选 5，原值 308，中心 308，篮 0 x 请输入 1 至 7 的整数|是|[phone-fraction.png](evidence/phone-fraction.png) 差分|
|phone|text|非法草稿 "abc"|选 5，原值 308，中心 308，篮 0 x 请输入 1 至 7 的整数|是|[phone-text.png](evidence/phone-text.png) 差分|
|phone|sci|非法草稿 "2e0"|选 5，原值 308，中心 308，篮 0 x 请输入 1 至 7 的整数|是|[phone-sci.png](evidence/phone-sci.png) 差分|
|phone|negative|非法草稿 "-1"|选 5，原值 308，中心 308，篮 0 x 请输入 1 至 7 的整数|是|[phone-negative.png](evidence/phone-negative.png) 差分|
|phone|enter|去首尾空白后回车|选 2，原值 140，中心 140，篮 0 |是|[phone-enter.png](evidence/phone-enter.png) 差分|
|phone|added|加入龙井|选 2，原值 140，中心 140，篮 1 |是|[phone-added.png](evidence/phone-added.png)|
|phone|twice|再加两壶水仙|选 5，原值 308，中心 308，篮 3 |是|[phone-twice.png](evidence/phone-twice.png) 差分|
|phone|basket|打开茶篮|3 壶，合计 154|是|[phone-basket.png](evidence/phone-basket.png)|
|phone|clear|反馈中重置|选 2，原值 140，中心 140，篮 0 |是|[phone-clear.png](evidence/phone-clear.png) 差分|
|phone|rapid|1 加入后快速点击 7、5|选 5，原值 308，中心 308，篮 1 |是|[phone-rapid.png](evidence/phone-rapid.png) 差分|
|phone|stable|过期反馈时限后复查|选 2，原值 140，中心 140，篮 0 |是|[phone-stable.png](evidence/phone-stable.png) 差分|
|phone|clear-invalid|清除错误与草稿|选 2，原值 140，中心 140，篮 0 |是|[phone-clear.png](evidence/phone-clear.png) 差分|
|phone|cold-1|独立副本、重建、冷启动 x=2|选 2，原值 140，中心 140，篮 0 |是|[phone-initial.png](evidence/phone-initial.png)|
|phone|cold-2|独立副本、重建、冷启动 x=5|选 5，原值 308，中心 308，篮 0 |是|[phone-apply.png](evidence/phone-apply.png)|
|phone|reset-custom|自定义初值恢复|选 5，原值 308，中心 308，篮 0 |是|[phone-pick-5.png](evidence/phone-pick-5.png) 差分|
|phone|cold-3|独立副本、重建、冷启动 x=2|选 2，原值 140，中心 140，篮 0 |是|[phone-initial.png](evidence/phone-initial.png)|
|phone|bad-missing|冷启动非法配置 missing|加载失败 x 缺少|是|[phone-bad-missing.png](evidence/phone-bad-missing.png) 差分|
|phone|bad-string|冷启动非法配置 string|加载失败 x 请输入 1 至 7 的整数|是|[phone-bad-string.png](evidence/phone-bad-string.png) 差分|
|phone|bad-null|冷启动非法配置 null|加载失败 x 请输入 1 至 7 的整数|是|[phone-bad-string.png](evidence/phone-bad-string.png) 差分|
|phone|bad-decimal|冷启动非法配置 decimal|加载失败 x 请输入 1 至 7 的整数|是|[phone-bad-string.png](evidence/phone-bad-string.png) 差分|
|phone|bad-outside|冷启动非法配置 outside|加载失败 x 请输入 1 至 7 的整数|是|[phone-bad-string.png](evidence/phone-bad-string.png) 差分|
|phone|bad-short|冷启动非法配置 short|加载失败 teas 必须为 7 个|是|[phone-bad-short.png](evidence/phone-bad-short.png) 差分|
|phone|bad-origin|冷启动非法配置 origin|加载失败 teas[4].origin 不能为空，最多 8 个字符|是|[phone-bad-origin.png](evidence/phone-bad-origin.png)|
|phone|bad-amount|冷启动非法配置 amount|加载失败 teas[2].yuan 请输入 1 至 99 的整数|是|[phone-bad-amount.png](evidence/phone-bad-amount.png) 差分|
|phone|bad-broken|冷启动非法配置 broken|加载失败 case.json 无法读取|是|[phone-bad-broken.png](evidence/phone-bad-broken.png) 差分|
