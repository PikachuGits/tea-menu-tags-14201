import { build,dist,inputs } from '../reference/tools/build.mjs'
import { serve } from '../reference/tools/http.mjs'
import { context,launch,root,views,PNG } from './env.mjs'
import { checkPixels,compare,paint,textMask } from './pixels.mjs'
import { measure } from './measure.mjs'
import expected from './oracle.json' with {type:'json'}
import assert from 'node:assert/strict'
import { readFile,writeFile,mkdir,rm,mkdtemp,copyFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { createHash } from 'node:crypto'

const mode=process.argv[2] || 'full'
assert.ok(['full','fault','replay','fault-tag'].includes(mode))
const full=mode==='full'
const destination=root+'reference/.checks/'+mode+'/'
await rm(destination,{force:true,recursive:true})
await mkdir(destination,{recursive:true})
const temp=await mkdtemp(tmpdir()+'/qishan-')
const original=JSON.parse(await readFile(inputs+'/case.json','utf8'))
const write=(name,data)=>writeFile(destination+name,data)
const report={mode,node:process.version,platform:process.platform,arch:process.arch,events:[]}
const pictures=new Map()
const host=await serve(dist,0,'/tea/')
const design=await serve(inputs)
const browser=await launch()
report.browser=browser.version()
let view,stepId,page,ctx,failures,firstImage,base,mask
const urlPath=s=>new URL(s).pathname
const shot=async key=>{
  await page.mouse.move(0,0)
  await page.evaluate(async()=>{await document.fonts.ready})
  const buffer=await page.screenshot()
  const hash=createHash('sha256').update(buffer).digest('hex')
  if(!pictures.has(hash)){
    const file=view+'-'+key+'.png'
    await write(file,buffer)
    pictures.set(hash,file)
  }
  return {file:pictures.get(hash),buffer}
}
function log(id,operation,target,actual,file) {
  const event={view,id,operation,target,actual,file,pass:false}
  report.events.push(event)
  return event
}
function pass(event) {
  assert.deepEqual(failures,[],'页面异常或外部请求')
  event.pass=true
}
async function open(server,invalid=false) {
  ctx=await context(browser,views[view])
  ctx.setDefaultTimeout(6000)
  failures=[]
  page=await ctx.newPage()
  page.on('pageerror',e=>failures.push(e.message))
  page.on('response',r=>{if(r.status()!==200) failures.push(urlPath(r.url()))})
  await page.route('**/*',route=>{
    if(route.request().url().startsWith(server.url))return route.continue()
    failures.push('非本地资源');return route.abort()
  })
  const response=await page.goto(server.url)
  assert.equal(response.status(),200)
  await page.locator(invalid?'#fatal':'#x').waitFor()
  await page.evaluate(async()=>{await document.fonts.ready})
}
const click=s=>page.locator(s).click()
const tag=x=>page.locator('.tag').nth(x-1)
async function edit(x,keyboard=false){
  await page.locator('#x').fill(x)
  if(keyboard) await page.locator('#x').press('Enter')
  else await click('#apply')
}
async function inspect(id,operation,x,options={}) {
  stepId=id
  const [y,name,,origin,yuan,note]=expected.rows[x-1]
  const spec=expected[view].anchors
  const {buffer,file}=await shot(id)
  const a=await page.evaluate(measure,Object.keys(spec))
  const detail=['已选 / 0'+x,name,origin,'¥ '+yuan,note]
  const target={x,y,detail,input:options.draft??String(x),error:options.error??'',count:options.count??'0',feedback:options.feedback??'加入茶篮'}
  const img=PNG.sync.read(buffer)
  a.paint=a.rows.map(r=>paint(img,r.tag))
  const event=log(id,operation,target,a,file)
  // Order matters: fail at the first stale output, even if label and prose look correct.
  assert.ok(a.raw!=='' && Number.isFinite(Number(a.raw)) && Math.abs(Number(a.raw)-y)<1e-6,
    '价签中心纵坐标 #y[data-raw] 期望 '+y+' 实测 '+a.raw)
  assert.equal(a.active,x,'选中价签 .tag 期望 '+x+' 实测 '+a.active+'，中心期望 '+y+' 实测 '+a.measured)
  assert.ok(Math.abs(a.measured-y)<=1,'真实按钮中心 期望 '+y+' 实测 '+a.measured)
  assert.equal(a.display,String(y))
  assert.deepEqual(a.detail,detail)
  assert.equal(a.input,target.input)
  assert.equal(a.error,target.error)
  assert.equal(a.invalid,String(Boolean(target.error)))
  assert.equal(a.basket,target.count)
  assert.equal(a.feedback,target.feedback)
  assert.equal(a.overflow,0)
  assert.deepEqual(a.conflicts,[])
  assert.deepEqual(a.clipped,[])
  a.maxAnchorError=Math.max(...Object.entries(spec).flatMap(([k,v])=>v.map((value,i)=>Math.abs(a.anchors[k][i]-value))))
  assert.ok(a.maxAnchorError<=1,'锚点超差 '+a.maxAnchorError)
  assert.equal(a.rows.length,7)
  a.rows.forEach((row,i)=>{
    const [center,label,type,,amount]=expected.rows[i]
    assert.deepEqual([row.name,row.value,row.type,row.ordinal],[label,'¥ '+amount,type,'0'+(i+1)])
    assert.equal(row.chosen,i+1===x)
    assert.equal(row.pressed,String(i+1===x))
    assert.equal(a.paint[i],i+1===x?'183f35':'f6f3e9','价签真实填色 #'+(i+1))
    assert.equal(row.lines,view==='phone'&&i===4?2:1)
    assert.ok(row.clickable && row.inside,'价签遮挡或文字越界 #'+(i+1))
    assert.equal(row.height,56)
    assert.ok(Math.abs(row.tagY-center)<=1 && Math.abs(row.titleY-row.tagY)<=1)
    assert.ok(row.tag.every((v,k)=>Math.abs(v-spec['.tag'][k]-(k===1?i*56:0))<=1))
  })
  if(id==='initial') firstImage=img
  assert.equal(a.dpr,1)
  assert.deepEqual(a.screen,[views[view].width,views[view].height])
  assert.ok(a.readable,'已选文字被遮挡')
  if(options.same){
    let max=0,over2=0
    for(let i=0;i<img.data.length;i+=4){
      const d=Math.max(...[0,1,2].map(k=>Math.abs(img.data[i+k]-firstImage.data[i+k])))
      if(d>2) over2++
      max=Math.max(max,d)
    }
    a.restoredPixels={max,over2}
    assert.ok(over2<.001*img.width*img.height,'复原后像素未恢复 '+JSON.stringify(a.restoredPixels))
  }
  pass(event)
  console.log(view,id,'x='+x,'raw='+a.raw,'DOM='+a.measured,'PASS',file)
  return buffer
}
async function visual(render){
  stepId='pixels'
  base=await readFile(inputs+'/boards/'+view+'.png')
  mask=await textMask(ctx,design.url+'boards/'+view+'.svg')
  await write(view+'-mask.png',mask)
  const {stats,heat}=compare(view,base,render,mask)
  const file=view+'-heat.png'
  await write(file,PNG.sync.write(heat))
  const e=log('pixels','基准 PNG 对初始截图','分区超差率 <0.001 且全图 MAE <2、Δ>32 比例 <0.01',stats,file)
  checkPixels(stats)
  pass(e)
  console.log(view,'pixels',stats.all.count,'MAE',stats.mae.toFixed(5),'Δ>32',stats.all.over32,'AA',stats.edge.count)
}
async function sequence(){
  const [[first],[next],[last]]=expected.steps
  await open(host)
  const start=await inspect('initial','第 1 步 · 首开',first)
  if(full) await visual(start)
  await page.locator('#x').fill(String(next))
  if(full) await inspect('draft','输入 5 尚未确认',first,{draft:'5'})
  await click('#apply')
  if(mode==='fault'){
    const stale=report.events[0].actual.raw
    await page.locator('#y').evaluate((el,old)=>{el.dataset.raw=old;el.value=old},stale)
  }
  if(mode==='fault-tag') {
    await page.locator('.tag').evaluateAll((buttons,old)=>{
      buttons.forEach((button,i)=>{
        button.setAttribute('aria-pressed',String(i===old-1))
        button.closest('li').classList.toggle('chosen',i===old-1)
      })
    },first)
  }
  await inspect('apply','第 2 步 · 确认 5',next)
  await click('#reset')
  await inspect('restored','第 3 步 · 重置',last,{same:true})
  if(full) {
    await click('#reset')
    await inspect('reset-again','再次重置',first,{same:true})
    for(const x of [1,7,3,4,6,2,5]){
      if(x===3) await tag(3).press('Space')
      else await tag(x).click()
      await inspect('pick-'+x,(x===3?'空格激活':'点击')+'价签 '+x,x)
    }
    for(const [key,draft] of Object.entries({empty:'',space:'   ',low:'0',high:'8',fraction:'2.5',text:'abc',sci:'2e0',negative:'-1'})){
      await edit(draft)
      await inspect(key,'非法草稿 '+JSON.stringify(draft),5,{draft,error:draft.trim()?'x 请输入 1 至 7 的整数':'x 不能为空'})
    }
    await edit(' 2 ',true)
    await inspect('enter','去首尾空白后回车',2)
    await order()
    await click('#reset')
    await inspect('clear','反馈中重置',2,{same:true})
    await tag(1).click()
    await click('#add')
    await tag(7).click()
    await tag(5).click()
    await inspect('rapid','1 加入后快速点击 7、5',5,{count:'1'})
    await click('#reset')
    await page.waitForTimeout(1350)
    await inspect('stable','过期反馈时限后复查',2,{same:true})
    await edit('')
    await click('#reset')
    await inspect('clear-invalid','清除错误与草稿',2,{same:true})
  }
  await ctx.close()
}
async function order(){
  await click('#add')
  await inspect('added','加入龙井',2,{count:'1',feedback:'已加入'})
  await tag(5).click()
  await click('#add');await click('#add')
  await inspect('twice','再加两壶水仙',5,{count:'3',feedback:'已加入'})
  await click('#basket')
  const {file}=await shot('basket')
  const actual=await page.locator('dialog').innerText()
  const target=['西湖龙井  1 壶','武夷山慧苑坑老枞水仙  2 壶','合计 ¥ 154']
  const event=log('basket','打开茶篮',target,actual,file)
  for(const t of target) assert.ok(actual.includes(t),t)
  pass(event)
  await click('dialog button')
  await page.locator('dialog').waitFor({state:'hidden'})
  await click('#add')
}
async function cold(){
  for(const [i,[x,y]] of expected.steps.entries()){
    stepId='cold-'+(i+1)
    const current=temp+'/'+view+'-'+stepId
    const input=current+'/case.json'
    await mkdir(current)
    await copyFile(inputs+'/case.json',input)
    const copy=JSON.parse(await readFile(input))
    copy.x=x
    await writeFile(input,JSON.stringify(copy,null,2))
    await write(view+'-'+stepId+'.json',await readFile(input))
    await build(current+'/dist',input)
    assert.deepEqual(JSON.parse(await readFile(current+'/dist/case.json')),copy)
    const server=await serve(current+'/dist',0,'/fresh/')
    try {
      await open(server)
      await inspect(stepId,'独立副本、重建、冷启动 x='+x,x,{same:x===2})
      assert.equal(Number(report.events.at(-1).actual.raw),y)
      if(i===1&&full){
        await tag(1).click();await click('#reset')
        await inspect('reset-custom','自定义初值恢复',5)
      }
    } finally { await ctx.close(); await server.close() }
  }
}
async function invalidCases(){
  for(const [id,change,field] of [
    ['missing',data=>delete data.x,'x'],['string',data=>data.x='2','x'],
    ['null',data=>data.x=null,'x'],['decimal',data=>data.x=1.1,'x'],
    ['outside',data=>data.x=8,'x'],['short',data=>data.teas.pop(),'teas'],
    ['origin',data=>delete data.teas[4].origin,'teas[4].origin'],
    ['amount',data=>data.teas[2].yuan=-1,'teas[2].yuan'],
    ['broken',()=>{},'case.json']
  ]){
    stepId='bad-'+id
    const data=structuredClone(original)
    change(data)
    const input=temp+'/invalid.json'
    await writeFile(input,id==='broken'?'{':JSON.stringify(data))
    await build(temp+'/invalid',input)
    const server=await serve(temp+'/invalid')
    try{
      await open(server,true)
      const {file}=await shot(stepId)
      const a={message:await page.locator('#fatal').innerText(),blocked:await page.locator('#experience').isHidden()&&await page.locator('#basket').isDisabled()}
      const e=log(stepId,'冷启动非法配置 '+id,field+' + 停止点单',a,file)
      assert.ok(a.blocked && a.message.includes(field))
      pass(e)
    }finally{await ctx.close();await server.close()}
  }
}
try {
  assert.equal(report.browser,'160.0.8195.19')
  for(view of Object.keys(views)) {
    await sequence()
    await cold()
    if(full) await invalidCases()
  }
  assert.ok(!mode.startsWith('fault'),'反例未被识别')
  console.log(mode,'PASS',report.events.length)
} catch(error) {
  report.failure=[view,stepId,error.message.replaceAll(root,'').replaceAll(temp,'tmp')].join(' ')
  console.error('FAIL',report.failure)
  process.exitCode=1
} finally {
  await write('report.json',JSON.stringify(report,null,2)+'\n')
  await browser.close(); await host.close(); await design.close()
  await rm(temp,{recursive:true,force:true})
}
