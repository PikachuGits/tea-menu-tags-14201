import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { resolve, extname, sep } from 'node:path'

const types = {'.html':'text/html','.svg':'image/svg+xml','.css':'text/css','.js':'text/javascript',
  '.woff2':'font/woff2','.json':'application/json','.png':'image/png'}

export async function serve(root, port=0, prefix='/', inputs=null) {
  const server = createServer(async (req,res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname)
      if (!pathname.startsWith(prefix)) throw Error()
      const useInput = inputs && /^\/(?:assets\/[^/]+|case\.json)$/.test(pathname)
      const base = resolve(useInput?inputs:root)
      const file = resolve(base, pathname.slice(prefix.length) + (pathname.endsWith('/')?'index.html':''))
      const type = types[extname(file)]
      if (!type || !file.startsWith(base+sep)) throw Error()
      const data = await readFile(file)
      res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store'})
      res.end(data)
    } catch { res.writeHead(404); res.end('404') }
  })
  await new Promise((ok,fail)=>server.once('error',fail).listen(port,'127.0.0.1',ok))
  return {url:'http://127.0.0.1:'+server.address().port+prefix,
    close:()=>new Promise(ok=>server.close(ok))}
}
