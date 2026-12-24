'use strict'
// node tests/recovery-v3.cjs                         (local scripts)
// BASE=https://example.org/game/ BROWSER=webkit node tests/recovery-v3.cjs
// Optional CHROMIUM overrides the executable. PW can name a Playwright install.
// Browser contexts are disposable. Requests to a supplied site are GET only.
// This check covers actual scripts, storage, controls and text, excluding media.
const assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const {PW,BASE,CHROMIUM}=process.env
const pw=require(PW||'playwright')
const H=require('../engine.js'),fixtures=require('./fixtures.cjs')
const root=path.resolve(__dirname,'..'),key='the-second-copy.v1'
const site=BASE?BASE.replace(/\/?$/,'/'):'http://desk.invalid/'
const previousDay='2026-12-27T23:59:10Z',tomorrow='2026-12-28T00:00:01Z'
const before=story=>({rev:90,view:'story',story,daily:null,cards:{},bests:{},prefs:{lang:0,quick:false,early:false,sound:false,still:true}})
const assets=new Map()
async function get(url){
 if(BASE){
  const r=await fetch(url,{credentials:'omit',redirect:'error',signal:AbortSignal.timeout(50000)})
  assert.equal(r.status,200,url)
  return {contentType:r.headers.get('content-type'),body:Buffer.from(await r.arrayBuffer())}
 }
 const file=new URL(url).pathname.slice(1)||'index.html'
 assert.match(file,/^[\w.-]+\.(js|html|css)$/)
 const mime={'.html':'text/html','.css':'text/css','.js':'application/javascript'}
 return {contentType:mime[path.extname(file)],body:fs.readFileSync(path.join(root,file))}
}
async function intercept(route){
 const req=route.request(),url=req.url()
 if(!url.startsWith(site)||req.method()!=='GET'||!['document','stylesheet','script'].includes(req.resourceType()))return route.abort()
 if(!assets.has(url))assets.set(url,get(url))
 return route.fulfill(await assets.get(url))
}
function verifyVault(source){
 const read=(active,backup)=>{
  const vault=vm.runInNewContext(source+'\nVault',{
   H,navigator:{language:'en'},matchMedia:()=>({matches:false}),
   localStorage:{getItem:name=>JSON.stringify(name===key?active:backup)??null}
  })
  const data=vault.read()
  assert.ok(vault.available)
  return JSON.parse(JSON.stringify(data))
 }
 for(const [i,fixture] of fixtures.entries()){
  const n=i+1,s=structuredClone(fixture)
  assert.ok(H.act(s,'next'))
  assert.equal(H.finale(s),n)
  const earlier=before(fixture),terminal=before(s)
  const bad={...terminal,cards:{[n]:{...s,score:s.score+1}}}
  // The terminal proof can be in either checkpoint, even after a restart.
  for(const [active,backup] of [[bad,earlier],[terminal,earlier],[null,bad]])
   assert.deepEqual(read(active,backup).cards[n],s)
  // A restart made on the earlier release can leave a completely valid
  // fresh run and only the unarchived terminal Story in the backup.
  const fresh=before(H.start(9))
  assert.deepEqual(read(fresh,terminal),{...fresh,cards:{[n]:s}})
  assert.deepEqual(read({...fresh,bests:{bad:-1}},terminal).cards[n],s)
  const invalid={...bad,story:{...s,paid:s.paid+1}}
  assert.deepEqual(read(invalid,earlier).cards,{})
  assert.deepEqual(read(fresh,invalid),fresh)
  assert.deepEqual(read(earlier).cards,{})
  const intact={...terminal,cards:{[n]:{...s,priorReviews:3}},bests:{invalid:0}}
  assert.equal(read(intact).cards[n].priorReviews,3)
 }
 console.log('PASS all eight ending proofs, both checkpoints, prior replay preservation, invalid and unconfirmed negative controls')
}
const click=(page,action,i)=>page.evaluate(([a,i])=>{
 const panel=document.querySelector('dialog[open]')||document
 const button=panel.querySelector('[data-a="'+a+'"]'+(i===null?'':'[data-i="'+i+'"]'))
 if(!button||button.disabled)throw Error('Missing or disabled '+a+' '+i)
 button.click()
},[action,i??null])
const read=page=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
async function gallery(p){
 for(const [i,fixture] of fixtures.entries()){
  const n=i+1
  await p.evaluate(([k,record])=>{
   localStorage.removeItem(k+'.previous')
   localStorage.setItem(k,JSON.stringify(record))
  },[key,before(fixture)])
  await p.reload()
  await click(p,'next')
  const earned=await read(p)
  assert.equal(H.finale(earned.story),n)
  assert.deepEqual(earned.cards[n],earned.story)
  // Corrupt just the duplicate immediately after the actual unlock.
  await p.evaluate(([k,n])=>{
   const saved=JSON.parse(localStorage.getItem(k))
   if(n%2)saved.cards[n].score++
   else delete saved.cards[n]
   localStorage.setItem(k,JSON.stringify(saved))
  },[key,n])
  await p.reload()
  const status=await p.evaluate(n=>[Vault.recovered,Vault.available,H.finale(run),
   H.valid(d.cards[n]),d.cards[n]!==run,H.finale(d.cards[n])],n)
  assert.deepEqual(status,[true,true,n,true,true,n])
  await click(p,'ack')
  await click(p,'gallery')
  await click(p,'card',n)
  await click(p,'close')
  await click(p,'restart')
  await click(p,'confirm')
  await p.reload()
  const reset=await read(p)
  assert.equal(reset.story.history.length,0)
  assert.deepEqual(reset.cards[n],earned.cards[n])
  assert.equal(await p.evaluate(()=>Vault.recovered),false)
 }
}
async function rollover(p,ctx){
 await click(p,'menu')
 await click(p,'home')
 await click(p,'daily')
 const stale=await ctx.newPage()
 await stale.clock.setFixedTime(new Date(previousDay))
 await stale.goto(site)
 await click(stale,'menu')
 await click(p,'answer',await p.evaluate(()=>H.order(run).indexOf(0)))
 const saved=await read(p)
 assert.equal(saved.daily.history.length,1)
 assert.equal(saved.bests[20261227],100)
 const reload=stale.locator('#warnings [data-a=reload]')
 await reload.waitFor({state:'visible'})
 await stale.clock.setFixedTime(new Date(tomorrow))
 await stale.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')))
 assert.deepEqual(await read(stale),saved)
 assert.ok(await reload.isVisible(),'A stale Daily tab must retain Reload at the UTC date change')
 assert.ok(await stale.evaluate(()=>Vault.stale&&main.inert&&head.inert))
 await Promise.all([stale.waitForEvent('load'),reload.tap()])
 await stale.locator('[data-a=daily]').first().waitFor()
 await click(stale,'daily')
 const next=await read(stale)
 assert.equal(next.daily.seed,20261228)
 assert.equal(next.daily.history.length,0)
 assert.deepEqual(next.bests,saved.bests)
 assert.deepEqual(next.story,saved.story)
 assert.deepEqual(next.cards,saved.cards)
 assert.ok(await stale.evaluate(()=>!Vault.stale&&Vault.available&&!main.inert&&!head.inert))
}
async function check(name){
 const browser=await pw[name].launch(name==='chromium'&&CHROMIUM?{executablePath:CHROMIUM}:{})
 const errors=[]
 try{
  const ctx=await browser.newContext({locale:'en-US',timezoneId:'Asia/Shanghai',viewport:{width:375,height:667},isMobile:true,hasTouch:true,reducedMotion:'reduce'})
  ctx.setDefaultTimeout(7500)
  ctx.setDefaultNavigationTimeout(90000)
  ctx.on('page',p=>p.on('pageerror',e=>errors.push(e.message)))
  await ctx.route('**/*',intercept)
  const p=await ctx.newPage()
  await p.clock.setFixedTime(new Date(previousDay))
  await p.goto(site)
  const storage=[...assets.keys()].find(k=>new URL(k).pathname.endsWith('/storage.js'))
  assert.ok(storage,'Expected the release site with storage.js')
  verifyVault((await assets.get(storage)).body.toString('utf8'))
  await gallery(p)
  console.log('PASS',name,'all eight cards recovered and replayed, confirmed restart and reload')
  await rollover(p,ctx)
  assert.deepEqual(errors,[])
  console.log('PASS',name,'stale Daily at UTC midnight, functional Reload, next-day Daily, saved best and replay intact')
 }finally{await browser.close()}
}
;(async()=>{for(const name of (process.env.BROWSER||'chromium,webkit').split(','))await check(name)})().catch(e=>{console.error(e);process.exitCode=1})
