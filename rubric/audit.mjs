import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import { root,PNG } from './env.mjs'
import { decode,digest } from './unpack.mjs'
import { compare,checkPixels } from './pixels.mjs'
import oracle from './oracle.json' with {type:'json'}

async function read(name){
  try{return await readFile(root+name)}
  catch { throw Error('缺失 '+name) }
}
const json=async name=>JSON.parse(await read(name))
const ev='rubric/evidence/'
async function audit() {
  const listing=(await read('rubric/files.sha256')).toString().trim().split('\n')
  const table=(await read('SOURCES.md')).toString()
  const files=new Set()
  for (const line of listing) {
    const [hash,file]=line.split('  ')
    assert.ok(file&&!file.startsWith('/')&&!file.includes('..'))
    assert.equal(digest(await read(file)),hash,'内容变化 '+file)
    assert.ok(table.includes('`'+file+'`'),'来源未登记 '+file)
    files.add(file)
  }
  const packages={'playwright':'1.66.0','playwright-core':'1.66.0','pngjs':'7.0.0'}
  const lock=await json('reference/package-lock.json')
  assert.equal(Object.keys(lock.packages).length,4)
  let licenses=0
  for(const [id,version] of Object.entries(packages)) {
    const pkg=lock.packages['node_modules/'+id],path='reference/node_modules/'+id+'/'
    assert.equal(pkg.version,version)
    assert.equal(pkg.resolved,'https://registry.npmjs.org/'+id+'/-/'+id+'-'+version+'.tgz')
    assert.match(pkg.integrity,/^sha512-[A-Za-z0-9+/]+=*$/)
    assert.equal((await json(path+'package.json')).version,version)
    for(const file of await readdir(root+path,{recursive:true})){
      if(!/(^|[./\\])(NOTICE|LICENSE|ThirdPartyNotices.txt)$/.test(file))continue
      const license='rubric/licenses/'+id+'/'+file.replaceAll('\\','/')
      assert.ok(files.has(license))
      assert.ok((await read(path+file)).equals(await read(license)),license)
      licenses++
    }
  }
  assert.equal(licenses,13)
  for(const font of ['sans','serif']) assert.match(String(await read('inputs/licenses/'+font+'-OFL.txt')),/SIL OPEN FONT LICENSE/)
  for (const [origin,target] of [['reference/src/',''],['inputs/assets/','assets/'],['inputs/licenses/','licenses/']]){
    for(const file of await readdir(root+origin)) {
      assert.ok((await read(origin+file)).equals(await read('reference/dist/'+target+file)),'构建产物 '+file)
    }
  }
  const orig=await json('inputs/case.json')
  assert.equal(orig.x,2)
  assert.deepEqual(await json('reference/dist/case.json'),orig)
  assert.deepEqual(orig.teas.map(a=>[a.name,a.type,a.origin,a.yuan,a.note]),oracle.rows.map(row=>row.slice(1)))
  const images=await decode()
  const report=await json(ev+'report.json')
  assert.equal(report.events.length,84)
  for(const e of report.events) {
    assert.ok(e.pass&&images.includes(e.file)&&e.target&&e.actual&&e.operation,e.id)
    if(e.target.x) {
      const goal=oracle.rows[e.target.x-1][0]
      assert.equal(e.actual.measured,goal)
      assert.equal(+e.actual.raw,goal)
      assert.equal(e.actual.maxAnchorError,0)
      assert.equal(e.actual.paint[e.target.x-1],'183f35')
    }
  }
  for(const view of ['wide','phone']){
    const records=report.events.filter(e=>e.view===view)
    assert.equal(new Set(records.map(e=>e.id)).size,42)
    for(const [i,[x,y]] of oracle.steps.entries()){
      const id='cold-'+(i+1)
      assert.deepEqual(await json(ev+view+'-'+id+'.json'),{...orig,x})
      assert.equal(records.find(e=>e.id===id).actual.measured,y)
      assert.equal(records.find(e=>e.id===['initial','apply','restored'][i]).actual.measured,y)
    }
    const {stats,heat}=compare(view,await read('inputs/boards/'+view+'.png'),
      await read(ev+view+'-initial.png'),await read(ev+view+'-mask.png'))
    checkPixels(stats)
    assert.deepEqual(stats,records.find(e=>e.id==='pixels').actual)
    assert.ok(heat.data.equals(PNG.sync.read(await read(ev+view+'-heat.png')).data),'热图失真')
  }
  for(const name of ['fault','fault-tag']) {
    const failed=await json(ev+name+'.json')
    assert.match(failed.failure,/apply.*308.*140/)
    assert.ok(failed.events.length===2 && failed.events[0].pass && !failed.events[1].pass)
    assert.ok(failed.events.every(e=>images.includes(e.file)))
  }
  console.log('AUDIT PASS','来源 SHA-256 全部吻合，依赖 3，上游通知及许可证 13 + 字体 2，RGBA '+images.length+'，热图 2，记录 84，反例 2')
}
try { await audit() } catch (e) {
  console.error('AUDIT FAIL',String(e.message).replaceAll(root,''))
  process.exitCode=1
}
