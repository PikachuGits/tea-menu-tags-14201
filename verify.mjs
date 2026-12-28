import { spawnSync } from 'node:child_process'
import { cp, mkdtemp, rm, rename } from 'node:fs/promises'
import { basename,join } from 'node:path'
import { tmpdir } from 'node:os'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'

const source=fileURLToPath(new URL('./',import.meta.url))
const temp=await mkdtemp(join(tmpdir(),'tea-verify-'))
const work=join(temp,'package')
const cwd=join(work,'reference')
const run=(command,expected=0,pattern=null)=>{
  console.log('$ '+command)
  const [name,...args]=command.split(' ')
  const result=spawnSync(name,args,{cwd,encoding:'utf8',timeout:180000,shell:process.platform==='win32'})
  const output=((result.stdout??'')+(result.stderr??'')).replaceAll(temp,'<clean>').replaceAll(source,'./')
  process.stdout.write(output)
  if(result.error)throw result.error
  assert.equal(result.status,expected,'退出状态错误 '+command)
  if(pattern) assert.match(output,pattern)
  console.log('exit='+result.status+(expected?' 预期拒绝':''))
}
try {
  console.log('Node',process.version,process.platform,process.arch,'clean copy')
  assert.equal(process.versions.node.split('.')[0],'22')
  await cp(source,work,{recursive:true,filter:path=>!['node_modules','.checks','dist','.git'].includes(basename(path))})
  run('npm --version')
  run('npm ci')
  run('npx playwright install chromium')
  run('npm run build')
  run('npm test')
  run('npm run replay')
  run('npm run fault',1,/apply.*期望 308 实测 140/)
  run('npm run fault:tag',1,/apply.*期望 5 实测 2/)
  run('node ../rubric/smoke.mjs')
  run('npm run audit:files')
  console.log('缺证反例，在临时副本移走 phone-heat.png')
  await rename(join(work,'rubric/evidence/phone-heat.png'),join(temp,'removed.png'))
  run('npm run audit:files',1,/缺失.*phone-heat\.png/)
  console.log('VERIFY PASS')
} finally { await rm(temp,{recursive:true,force:true}) }
