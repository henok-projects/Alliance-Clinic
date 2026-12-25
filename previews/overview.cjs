const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
;(async()=>{const browser=await chromium.launch({channel:'chrome'})
try{const p=await browser.newPage()
for(const l of ['en','am'])for(const route of ['','/services','/about']){
await p.goto('http://127.0.0.1:3077/'+l+route,{waitUntil:'networkidle'})
if(route!='/about')assert.equal(await p.locator('#directory li').count(),29)
if(route==='/about')assert.equal(await p.locator('main section h3').count()>=3,true)
for(const width of [320,390,1440]){
await p.setViewportSize({width,height:860})
assert.ok(await p.evaluate(()=>document.querySelector('main').scrollWidth<=innerWidth))
if(route!='/services'){
const stats=p.locator('section').filter({hasText:'16k+'}).first()
const band=p.locator('section[class*="stats"]')
await band.scrollIntoViewIfNeeded()
await p.waitForTimeout(1100)
assert.deepEqual(await band.locator('strong > [aria-hidden]').allInnerTexts(),['16k+','15+','98%','5 ★'])
if(!route&&width!==320)await band.screenshot({path:'previews/counters-'+l+width+'.png'})
}
for(const sel of ['header a:has(img)','footer a:has(img)']){
const link=p.locator(sel);await link.hover()
assert.equal(await link.evaluate(el=>getComputedStyle(el).textDecorationLine),'none')
}
assert.equal(await p.locator('footer strong').first().evaluate(el=>getComputedStyle(el).color),'rgb(255, 255, 255)')
}
console.log(l+route,'OK')
}}finally{await browser.close()}})()
