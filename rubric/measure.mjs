// Runs in the page. Do not import state, data or arithmetic from the submission.
export function measure(selectors) {
  const get=s=>document.querySelector(s)
  const rect=el=>{
    const {left,top,width,height}=el.getBoundingClientRect()
    return [left,top,width,height]
  }
  const text=s=>get(s).textContent
  const anchors=Object.fromEntries(selectors.map(s=>[s,rect(get(s))]))
  const start=anchors['#menu'][1]
  const y=el=>{const [,t,,h]=rect(el);return t+h/2-start}
  const overlaps=(a,b)=>{
    const A=get(a).getBoundingClientRect(),B=get(b).getBoundingClientRect()
    return A.left<B.right&&A.right>B.left&&A.top<B.bottom&&A.bottom>B.top
  }
  const conflicts=[['h1','#y'],['#name','#price'],['#name','.branch'],['#note','#add'],
    ['#x','#apply'],['#reset','#y'],['.readout label','#y']].filter(pair=>overlaps(...pair))
  const rows=[...document.querySelectorAll('#list li')].map(row=>{
    const tag=row.querySelector('.tag'),title=row.querySelector('.tea'),range=document.createRange()
    range.selectNodeContents(title)
    const lines=[...range.getClientRects()]
    const r=row.getBoundingClientRect(),area=tag.getBoundingClientRect()
    return {
      tag:rect(tag),tagY:y(tag),titleY:y(title),height:r.height,
      name:title.textContent,type:row.querySelector('.type').textContent,
      value:tag.textContent.trim(),ordinal:row.querySelector('.no').textContent,
      chosen:row.classList.contains('chosen'),pressed:tag.getAttribute('aria-pressed'),
      lines:lines.length,inside:lines.every(t=>t.top>=r.top&&t.bottom<=r.bottom&&t.right<=area.left),
      clickable:tag.contains(document.elementFromPoint(area.x+area.width/2,area.y+area.height/2))
    }
  })
  const active=rows.findIndex(r=>r.pressed==='true')
  const el=get('#selected'), box=el.getBoundingClientRect()
  const readable=getComputedStyle(el).visibility==='visible'&&document.elementFromPoint(
    box.left+box.width/2,box.top+box.height/2)===el
  return {anchors,rows,conflicts,readable,dpr:devicePixelRatio,screen:[innerWidth,innerHeight],raw:get('#y').dataset.raw,display:text('#y'),
    input:get('#x').value,active:active+1,measured:rows[active]?.tagY,
    detail:['#selected','#name','#origin','#price','#note'].map(text),error:text('#error'),
    invalid:get('#x').getAttribute('aria-invalid'),basket:text('#count'),feedback:text('#add').trim(),
    overflow:document.documentElement.scrollWidth-innerWidth,
    clipped:[...document.querySelectorAll('#menu,.tea,#name,#price,#note,#position,.edit,.readout')].filter(
      el=>el.scrollWidth>el.clientWidth+1 || el.scrollHeight>el.clientHeight+1).map(el=>el.id||el.className)}
}
