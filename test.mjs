import {chromium} from 'playwright'
import {preview} from 'vite'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const server=await preview({preview:{host:'127.0.0.1',port:4180}})
const b=await chromium.launch()
try{
for(const url of [server.resolvedUrls.local[0],pathToFileURL(resolve('Semyon-Pavlov.html')).href]){
 const p=await b.newPage({reducedMotion:'reduce'})
 p.setDefaultTimeout(4500)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('requestfailed',r=>errors.push(r.url().slice(0,60)))
 await p.goto(url)
 await p.waitForSelector('h1')
 await p.evaluate(()=>document.fonts.ready)
 for(const code of ['RU','EN']){
 assert.equal(await p.locator('header img, .intro .status').count(),0)
 assert.doesNotMatch(await p.locator('.intro').innerText(),/Открыт к предложениям|Open to opportunities/)
 for(const width of [1440,1024,768,390,320]){
 await p.setViewportSize({width,height:820})
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+width)
 }
 await p.click('.burger')
 await p.click('nav a')
 for(const [i,count] of [[1,5],[2,4],[3,4],[0,8]]){
 await p.locator('.filters button').nth(i).click()
 assert.equal(await p.locator('.card').count(),count)
 }
 assert.deepEqual(await p.locator('.tile').evaluateAll(cards=>cards.map(c=>c.classList[1])),['axTile','botTile','vpnTile','emTile','kbTile','callTile','taskTile','cryptoTile'])
 assert.match(await p.locator('.vpnTile').innerText(),/блокировок|blocked/)
 for(const card of await p.locator('.card').all()){
 await card.click()
 assert.equal(await p.locator('#caseTitle').textContent(),await card.locator('h3').textContent())
 if(await p.locator('.photo').count()){
 await p.click('.photo')
 await p.click('.zoom .control button:last-child')
 await p.locator('.zoom img').evaluate(i=>i.decode())
 await p.keyboard.press('Escape')
 await p.waitForSelector('.zoom',{state:'hidden'})
 await p.click('.gallery > .control button:first-child')
 }
 assert.equal(await p.locator('.experiment').count(),0)
 assert(await p.locator('.case .chips span').count()>=2)
 assert(await p.locator('.case h3').count()>=3)
 assert.match(await p.locator('.intro').innerText(),/Java.*Python/)
 for(const link of await p.locator('.case .file').all())assert.match(await link.getAttribute('href'),/#L\d+-L\d+$/)
 assert(await p.locator('dialog[open]').first().evaluate(d=>d.scrollWidth<=d.clientWidth+1))
 await p.keyboard.press('Escape')
 await p.waitForSelector('dialog[open]',{state:'detached'})
 }
 await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())))
 assert.equal(await p.locator('#source .file').count(),7)
 const filenames=code==='RU'?['Pavlov-RU-Android.pdf','Pavlov-RU.pdf']:['Pavlov-EN.pdf']
 assert.equal(await p.locator('.intro a[download]').count(),filenames.length)
 for(const name of filenames){
  const [download]=await Promise.all([p.waitForEvent('download'),p.click('.intro a[download="'+name+'"]')])
  assert.equal(download.suggestedFilename(),name)
  assert.equal(await download.failure(),null)
  assert(readFileSync(await download.path()).equals(readFileSync('public/'+name)),name)
 }
 assert.equal(await p.locator('.credential').count(),3)
 await p.click('.moreCerts')
 assert.equal(await p.locator('.credential').count(),8)
 assert.match(await p.locator('.credential').first().innerText(),/PROD/)
 for(const cert of await p.locator('.credential').all()){
  await cert.click()
  await p.locator('.certificateView img').evaluate(i=>i.decode())
  assert.equal(await p.locator('#courseTitle').innerText(),await cert.locator('.course').innerText())
  const file=await p.locator('.certificateView a[download]').getAttribute('download')
  assert.equal(await p.locator('.certificateView a[target]').count(),/^[0-9]+[.]png$/.test(file)?1:0)
  if(await cert.locator('.issuer').innerText().then(s=>s.includes('PROD'))){
   assert.equal(file,'prod.pdf')
   const [download]=await Promise.all([p.waitForEvent('download'),p.click('.certificateView a[download]')])
   assert(readFileSync(await download.path()).equals(readFileSync('public/certificates/prod.pdf')))
  }
  await p.keyboard.press('Escape')
 }
 await p.click('.moreCerts')
 await p.click('.lang')
 console.log(code,url,'OK')
 }
 assert.deepEqual(errors,[])
 await p.goto(url+'#case/ax')
 await p.waitForSelector('.case .measurement')
 assert.match(await p.locator('.measurement').innerText(),/30/)
 assert.match(await p.locator('.case').innerText(),/прогноз|forecast/i)
 await p.goto(url+'#case/kb')
 await p.waitForSelector('dialog[open]')
 assert.equal(await p.locator('#caseTitle').textContent(),'KnowledgeBase')
 await p.close()
}
}finally{await b.close();await server.close()}
