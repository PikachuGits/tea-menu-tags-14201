import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
export const root = fileURLToPath(new URL('../',import.meta.url))
const require = createRequire(new URL('../reference/package.json',import.meta.url))
export const {chromium} = require('playwright')
export const {PNG} = require('pngjs')
export const launch = () => chromium.launch({args:['--font-render-hinting=none','--force-color-profile=srgb']})
export const context = (browser,viewport) => browser.newContext({
  viewport,deviceScaleFactor:1, locale:'zh-CN',colorScheme:'light',timezoneId:'Asia/Shanghai'
})
export const views = {wide:{width:1280,height:900},phone:{width:390,height:844}}
