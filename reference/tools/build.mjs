import { cp, mkdir, readdir, rm } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = fileURLToPath(new URL('../', import.meta.url))
export const inputs = resolve(here,'../inputs')
export const dist = resolve(here,'dist')
export const src = resolve(here,'src')

// Build into a new tree for each cold case. Only the small reusable assets ship.
export async function build(destination=dist, inputFile=resolve(inputs,'case.json')) {
  if (destination === dist) await rm(dist,{recursive:true,force:true})
  await mkdir(destination,{recursive:true})
  for (const file of await readdir(src)) await cp(resolve(src,file),resolve(destination,file))
  for (const dir of ['assets','licenses']) await cp(resolve(inputs,dir),resolve(destination,dir),{recursive:true})
  await cp(inputFile,resolve(destination,'case.json'))
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  await build()
  console.log('dist/  静态构建完成')
}
