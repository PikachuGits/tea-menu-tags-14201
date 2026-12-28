import assert from 'node:assert/strict'
import { PNG,views } from './env.mjs'
import expected from './oracle.json' with {type:'json'}

// In a separate document render only the artboard's glyphs in white on black.
// Their partial coverage isolates antialiased edges from ALL other pixels.
export async function textMask(ctx, url) {
  const page = await ctx.newPage()
  try {
    await page.goto(url)
    await page.evaluate(async()=>{
      await document.fonts.ready
      const svg=document.documentElement
      svg.style.background='#000'
      svg.querySelectorAll('image,rect,path').forEach(el=>el.style.display='none')
      svg.querySelectorAll('text').forEach(el=>el.style.fill='#fff')
    })
    return await page.screenshot()
  } finally { await page.close() }
}
export function compare(view,before,after,mask) {
  const {width,height} = views[view]
  const total = width*height
  const [a,b,m] = [before,after,mask].map(buffer=>PNG.sync.read(buffer))
  for(const img of [a,b,m]) assert.deepEqual([img.width,img.height],[width,height])
  const heat = new PNG({width,height})
  const blank=()=>({count:0,changed:0,over2:0,over32:0,absSum:0,max:0})
  const all=blank(), edge=blank(), solidGlyph=blank(), outside=blank()
  function add(g,d,sum) {
    g.count++; g.changed+=+(d>0); g.over2+=+(d>2); g.over32+=+(d>32)
    g.absSum+=sum; g.max=Math.max(g.max,d)
  }
  for(let i=0;i<total*4;i+=4){
    const r=Math.abs(a.data[i]-b.data[i]),g=Math.abs(a.data[i+1]-b.data[i+1]),bl=Math.abs(a.data[i+2]-b.data[i+2])
    const d=Math.max(r,g,bl)
    const sub=m.data[i]===0?outside:m.data[i]===255?solidGlyph:edge
    add(all,d,r+g+bl); add(sub,d,r+g+bl)
    heat.data[i]=Math.min(255,d*4)
    heat.data[i+1]=d
    heat.data[i+2]=Math.min(255,d*2)
    heat.data[i+3]=255
  }
  const patches=expected[view].patches.map(([x,y,w,h,color])=>{
    let over2=0,max=0
    for(let row=y;row<y+h;row++) for(let col=x;col<x+w;col++){
      const i=4*(row*width+col)
      assert.equal(a.data.toString('hex',i,i+3),color,view+' 基准非纯色')
      let d=0
      for(let c=i;c<i+3;c++) d=Math.max(d,Math.abs(a.data[c]-b.data[c]))
      max=Math.max(max,d)
      if(d>2) over2++
    }
    return {x,y,w,h,color,pixels:w*h,over2,max,ratio:over2/(w*h)}
  })
  return {stats:{all,edge,solidGlyph,outside,patches,mae:all.absSum/(3*total),ratio32:all.over32/total},heat}
}
export function checkPixels(stats) {
  assert.ok(stats.edge.count>1000 && stats.solidGlyph.count>1000,'缺文字遮罩')
  for(const p of stats.patches) assert.ok(p.ratio<.001,'纯色区超差 '+JSON.stringify(p))
  assert.ok(stats.ratio32<.01 && stats.mae<2,'全图不符 '+JSON.stringify(stats.all))
}
export function paint(img,rect) {
  const [x,y,w,h]=rect.map(Math.round)
  const i=4*((y+Math.floor(h/2))*img.width+x+4)
  return img.data.toString('hex',i,i+3)
}
