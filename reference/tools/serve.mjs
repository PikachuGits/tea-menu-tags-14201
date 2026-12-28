import { serve } from './http.mjs'
import { dist,src,inputs } from './build.mjs'
import { access } from 'node:fs/promises'
const dev = process.argv[2] === 'dev'
const port=Number(process.env.PORT ?? (dev?5173:4173))
if(!Number.isInteger(port)||port<0||port>65535) throw Error('PORT 应为 0…65535 的整数')
if(!dev) await access(dist+'/index.html')
const server=await serve(dev?src:dist,port,'/',dev?inputs:null)
console.log(server.url)
for(const signal of ['SIGINT','SIGTERM']) process.once(signal,()=>server.close())
