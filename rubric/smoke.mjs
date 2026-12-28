import { spawn } from 'node:child_process'
import { writeFile,mkdir } from 'node:fs/promises'
import assert from 'node:assert/strict'
import { root,launch,context,views } from './env.mjs'
const cwd=root+'reference'
const browser=await launch()
console.log('Chromium',browser.version(),'DPR 1')
const isWin=process.platform==='win32'
async function probe(mode){
  const child=spawn('npm',['run',mode],{
    env:{...process.env,PORT:'0'},cwd,detached:!isWin,shell:isWin,stdio:['ignore','pipe','pipe']
  })
  let text='',timer
  try {
    const url=await new Promise((resolve,reject)=>{
      timer=setTimeout(()=>reject(Error('启动超时 '+mode)),15000)
      child.once('error',reject)
      child.once('exit',code=>reject(Error('提前退出 '+code)))
      child.stderr.on('data',chunk=>process.stderr.write(chunk))
      child.stdout.on('data',chunk=>{
        text+=chunk
        const match=text.match(/http:\/\/127\.0\.0\.1:\d+\//)
        if(match) resolve(match[0])
      })
    })
    console.log('PORT=0 npm run',mode,url)
    for (const path of ['', 'case.json','tea.css','tea.js','assets/camellia.svg','assets/serif-han.woff2']){
      const response=await fetch(url+path)
      await response.arrayBuffer()
      console.log('GET /'+path,response.status)
      assert.equal(response.status,200)
    }
    for (const [view,viewport] of Object.entries(views)){
      const ctx=await context(browser,viewport)
      try{
        const page=await ctx.newPage()
        page.setDefaultTimeout(5000)
        await page.goto(url)
        await page.locator('#x').waitFor()
        await page.evaluate(async()=>{await document.fonts.ready})
        await page.locator('.tag').nth(4).click()
        await page.mouse.move(0,0)
        const values=await page.evaluate(()=>{
          const a=document.querySelector('[aria-pressed="true"]').getBoundingClientRect()
          return [innerWidth,innerHeight,devicePixelRatio,a.top+a.height/2-document.querySelector('#menu').getBoundingClientRect().top,document.querySelector('#origin').textContent]
        })
        assert.deepEqual(values,[viewport.width,viewport.height,1,308,'福建 · 南平'])
        console.log(view,'x=5',JSON.stringify(values),'PASS')
        if(mode==='preview'){
          const dir=cwd+'/.checks/smoke/'
          await mkdir(dir,{recursive:true})
          await writeFile(dir+view+'-preview.png',await page.screenshot())
        }
      }finally{await ctx.close()}
    }
  } finally {
    clearTimeout(timer)
    if(child.pid && child.exitCode===null){
      if(isWin) spawn('taskkill',['/pid',String(child.pid),'/t','/f'])
      else process.kill(-child.pid,'SIGTERM')
    }
  }
}
try {await probe('preview');await probe('dev')} finally {await browser.close()}
