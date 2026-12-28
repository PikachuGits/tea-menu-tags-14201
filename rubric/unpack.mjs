import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir,readFile,writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { root,PNG } from './env.mjs'
const ev=root+'rubric/evidence/'
export const digest=bytes=>createHash('sha256').update(bytes).digest('hex')
export async function decode(output){
  const index=JSON.parse(await readFile(ev+'images.json'))
  if(output) await mkdir(output,{recursive:true})
  const references={}
  for(const [name,entry] of Object.entries(index)){
    assert.match(name,/^(wide|phone)-[a-z0-9-]+\.png$/)
    const image=PNG.sync.read(await readFile(ev+name))
    if(entry.base){
      assert.ok(['wide-initial.png','phone-initial.png'].includes(entry.base))
      const ref=references[entry.base]??=PNG.sync.read(await readFile(ev+entry.base))
      assert.deepEqual([image.width,image.height],[ref.width,ref.height])
      for(let i=0;i<image.data.length;i+=4) {
        if(image.data[i+3]===0) image.data.writeUInt32BE(ref.data.readUInt32BE(i),i)
        else assert.equal(image.data[i+3],255)
      }
    }
    assert.equal(digest(image.data),entry.rgba,name+' 像素不符')
    if(output) await writeFile(output+name,PNG.sync.write(image))
  }
  return Object.keys(index)
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
  const names=await decode(root+'reference/.checks/decoded/')
  console.log('RGBA SHA-256 PASS',names.length,'→ .checks/decoded/')
}
