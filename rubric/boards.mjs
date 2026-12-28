import { serve } from '../reference/tools/http.mjs'
import { root,launch,context,views } from './env.mjs'
import {mkdir} from 'node:fs/promises'
const output=root+'reference/.checks/boards/'
await mkdir(output,{recursive:true})
const host = await serve(root+'inputs')
const browser = await launch()
try {
  for (const [id,size] of Object.entries(views)) {
    const ctx = await context(browser,size)
    const page = await ctx.newPage()
    const failures=[]
    page.on('requestfailed',r=>failures.push(new URL(r.url()).pathname))
    page.on('response',r=>{if(r.status()!==200) failures.push(new URL(r.url()).pathname)})
    await page.goto(host.url+'boards/'+id+'.svg')
    await page.evaluate(async()=>{await document.fonts.ready})
    if (failures.length || await page.locator('parsererror').count()) throw Error('SVG / asset error '+failures)
    await page.screenshot({path:output+id+'.png'})
    console.log(browser.version(),id,size)
    await ctx.close()
  }
} finally { await browser.close(); await host.close() }
