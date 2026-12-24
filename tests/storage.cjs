'use strict'
// Browser integration against a private loopback origin. See docs/storage.md.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const http=require('node:http')
const path=require('node:path')
const pw=require('playwright')
const H=require('../engine.js')
const fixtures=require('./fixtures.cjs')
const root=path.resolve(__dirname,'..')
const key='the-second-copy.v1'
const port=Number(process.env.STORAGE_PORT||8142)
const url='http://127.0.0.1:'+port+'/'
const server=http.createServer((req,res)=>{
  const route=new URL(req.url,url).pathname
  const file=path.resolve(root,'.'+(route==='/'?'/index.html':route))
  const mime={'.js':'text/javascript','.css':'text/css','.html':'text/html','.webp':'image/webp','.wav':'audio/wav'}
  const type=mime[path.extname(file)]
  if(!file.startsWith(root+path.sep)||!type){res.writeHead(404);res.end();return}
  fs.readFile(file,(err,data)=>{
    res.writeHead(err?404:200,{'content-type':type,'cache-control':'no-store'})
    res.end(err?'':data)
  })
})
const selector=(a,n)=>'button[data-a="'+a+'"]'+(n==null?'':'[data-i="'+n+'"]')
const button=(p,a,n)=>p.locator(selector(a,n)+':visible').last()
const press=async(p,a,n)=>button(p,a,n).evaluate(el=>{
  if(el.disabled)throw Error('Cannot activate '+el.dataset.a)
  el.click()
})
const read=(p,k=key)=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),k)
const store=(p,v,k=key)=>p.evaluate(([k,v])=>localStorage.setItem(k,JSON.stringify(v)),[k,v])
const text=(p,id='#main')=>p.locator(id).innerText()
const warning=p=>text(p,'#warnings')
async function opening(p){
  await p.goto(url)
  await button(p,'story').waitFor()
  await press(p,'story')
}
async function answer(p,choice=0){
  const d=await read(p),r=d[d.view]
  assert.equal(r.phase,'play')
  await press(p,'answer',H.order(r).indexOf(choice))
  const after=(await read(p))[d.view]
  assert.equal(after.phase,'result')
  assert.equal(after.history.at(-1).choice,choice)
  assert.ok(H.valid(after))
}
const config={hasTouch:true,isMobile:true,viewport:{width:390,height:844},locale:'en-US',
  timezoneId:'Asia/Shanghai',reducedMotion:'reduce'}
async function check(browser,label,body){
  const c=await browser.newContext(config)
  c.setDefaultTimeout(4500)
  const errors=[]
  c.on('page',p=>p.on('pageerror',e=>errors.push(e.message)))
  const p=await c.newPage()
  try{
    await body(p,c)
    assert.deepEqual(errors,[])
    console.log('  PASS',label)
  }catch(e){
    console.error('  FAIL',label,errors,(await text(p,'body').catch(()=>''))?.slice(0,440))
    throw e
  }finally{await c.close()}
}
async function checkBlocked(p){
  await p.addInitScript(()=>{
    Object.defineProperty(window,'localStorage',{configurable:true,get(){
      throw new DOMException('Simulated blocked storage','SecurityError')
    }})
  })
  await opening(p)
  assert.match(await warning(p),/storage unavailable/i)
  await p.keyboard.press('a')
  assert.match(await text(p),/\$80/)
  await p.keyboard.press('Enter')
  assert.match(await text(p),/Bo He/)
  assert.match(await warning(p),/storage unavailable/i)
}
async function checkQuota(p){
  await opening(p)
  const good=await read(p)
  await p.evaluate(()=>{
    Storage.prototype.setItem=function(){throw new DOMException('Simulated full quota','QuotaExceededError')}
  })
  await p.keyboard.press('b')
  assert.match(await warning(p),/storage unavailable/i)
  await press(p,'next')
  assert.match(await text(p),/Bo He/)
  assert.deepEqual(await read(p),good)
  await p.reload()
  assert.match(await text(p),/Mei Qiao/)
  assert.equal(await warning(p),'')
}
async function checkStale(p,c){
  await opening(p)
  const twin=await c.newPage()
  await twin.goto(url)
  await press(twin,'menu')
  await answer(p)
  const committed=await read(p)
  await twin.waitForFunction(()=>document.querySelector('#warnings').textContent.includes('another tab'))
  assert.equal(await twin.locator('#main').evaluate(el=>el.inert),true)
  assert.equal(await twin.locator('#panel').evaluate(el=>el.open),false)
  await twin.keyboard.press('c')
  assert.deepEqual(await read(twin),committed)
  await Promise.all([twin.waitForEvent('load'),press(twin,'reload')])
  assert.equal(await warning(twin),'')
  assert.match(await text(twin),/\$80/)
  await press(twin,'next')
  await p.waitForFunction(()=>document.querySelector('#warnings').textContent.includes('another tab'))
  assert.equal((await read(p)).story.pos,1)
  assert.equal((await read(p)).story.paid,80)
}
async function checkLease(p){
  await opening(p)
  const committed=await read(p)
  await store(p,{tab:'other',until:Date.now()+1600},key+'.writer')
  await p.keyboard.press('a')
  assert.match(await warning(p),/another tab/i)
  assert.deepEqual(await read(p),committed)
  await store(p,{tab:'other',until:0},key+'.writer')
  await p.reload()
  await answer(p)
  assert.equal((await read(p)).story.paid,80)
  assert.equal(await read(p,key+'.writer'),null)
}
async function checkRecovery(p){
  await opening(p)
  await answer(p,2)
  const after=await read(p)
  assert.equal(after.story.history.length,1)
  assert.equal(after.story.paid,80)
  await p.reload()
  assert.match(await text(p),/Corrected/i)
  assert.deepEqual(await read(p),after)
  await press(p,'lang')
  assert.deepEqual(await read(p,key+'.previous'),after)
  const bad=await read(p)
  bad.story.paid=999999
  bad.story.coins+=100
  await store(p,bad)
  await p.reload()
  assert.match(await warning(p),/failed validation/i)
  assert.match(await text(p),/Corrected/i)
  assert.doesNotMatch(await text(p),/999999/)
  await press(p,'ack')
  await press(p,'next')
  const ok=await read(p)
  assert.ok(H.valid(ok.story))
  assert.equal(ok.story.paid,80)
  assert.equal(ok.story.coins,12)
  assert.equal(ok.story.pos,1)
  assert.deepEqual(await read(p,key+'.previous'),after)
  await answer(p)
  assert.equal((await read(p)).story.paid,200)
  await p.evaluate(k=>{
    localStorage.setItem(k,'{')
    localStorage.setItem(k+'.previous','[]')
  },key)
  await p.reload()
  assert.match(await warning(p),/failed validation/i)
  assert.equal(await button(p,'story').isVisible(),true)
}
async function checkPapers(p){
  await opening(p)
  for(let j=0;j<4;j++){await answer(p);await press(p,'next')}
  assert.equal((await read(p)).story.coins,66)
  await press(p,'pin',0)
  await p.reload()
  assert.deepEqual((await read(p)).story.pins,[0])
  await press(p,'pin',1)
  await press(p,'submit')
  await p.reload()
  assert.equal((await read(p)).story.coins,74)
  assert.equal(await button(p,'submit').count(),0)
  await press(p,'plan',1)
  await press(p,'inspect')
  await press(p,'mark',1)
  await p.reload()
  await press(p,'inspect')
  assert.deepEqual((await read(p)).story.marks,[1])
  await press(p,'mark',0)
  await press(p,'verify')
  await p.reload()
  await press(p,'inspect')
  assert.equal(await button(p,'verify').count(),0)
  assert.equal((await read(p)).story.trust,84)
  await press(p,'close')
  await answer(p)
  await p.reload()
  const state=(await read(p)).story
  assert.equal(state.history.length,5)
  assert.equal(state.trust,87)
  assert.equal(state.paid,440)
  assert.ok(H.valid(state))
}
async function checkModes(p){
  await p.clock.setFixedTime(new Date('2027-01-11T23:59:40Z'))
  await opening(p)
  await answer(p,1)
  const story=(await read(p)).story
  await press(p,'menu');await press(p,'home');await press(p,'daily')
  const original=(await read(p)).daily
  assert.equal(original.seed,20270111)
  assert.equal(new Set(original.deck).size,8)
  for(let i=0;i<8;i++){
    if(i===4)await press(p,'plan',2)
    await answer(p)
    await press(p,'next')
  }
  let data=await read(p)
  assert.equal(data.daily.phase,'won')
  assert.equal(data.bests[20270111],1050)
  assert.deepEqual(data.story,story)
  assert.deepEqual(data.cards,{})
  await press(p,'restart');await press(p,'confirm')
  data=await read(p)
  assert.equal(data.daily.history.length,0)
  assert.deepEqual(data.daily.deck,original.deck)
  assert.equal(data.bests[20270111],1050)
  await answer(p,1)
  await p.clock.setFixedTime(new Date('2027-01-12T00:00:00Z'))
  await p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')))
  data=await read(p)
  assert.equal(data.view,'title')
  assert.match(await warning(p),/new Daily/i)
  await press(p,'daily')
  data=await read(p)
  assert.equal(data.daily.seed,20270112)
  assert.notDeepEqual(data.daily.deck,original.deck)
  assert.equal(data.bests[20270111],1050)
  assert.equal(data.daily.history.length,0)
  await answer(p)
  const latest=(await read(p)).daily
  await press(p,'menu');await press(p,'home');await press(p,'story')
  assert.deepEqual((await read(p)).story,story)
  assert.match(await text(p),/Corrected/i)
  await press(p,'menu');await press(p,'restart')
  await p.keyboard.press('Escape')
  assert.deepEqual((await read(p)).story,story)
  await press(p,'menu');await press(p,'restart');await press(p,'confirm')
  data=await read(p)
  assert.equal(data.story.history.length,0)
  assert.deepEqual(data.daily,latest)
  assert.equal(data.bests[20270112],100)
}
async function checkCards(p){
  await opening(p)
  for(const number of [1,7,8,4,2,3,5,6]){
    const d=await read(p)
    d.story=fixtures[number-1]
    assert.ok(H.valid(d.story))
    await store(p,d)
    await p.reload()
    await press(p,'next')
    const done=await read(p)
    assert.equal(H.finale(done.story),number)
    assert.deepEqual(done.cards[number],done.story)
    await press(p,'restart');await press(p,'close')
    assert.deepEqual(await read(p),done)
    await press(p,'restart');await press(p,'confirm')
    await p.reload()
    const reset=await read(p)
    assert.deepEqual(reset.cards,done.cards)
    assert.equal(reset.story.history.length,0)
  }
  await press(p,'menu');await press(p,'gallery')
  await press(p,'card',7)
  assert.match(await text(p,'#panel'),/Under Supervision/)
  assert.doesNotMatch(await text(p,'#panel'),/C17|228|211/)
  await press(p,'lang')
  assert.match(await text(p,'#panel'),/跟岗/)
  assert.equal(Object.keys((await read(p)).cards).length,8)
}
async function checkSchema(p){
  await opening(p)
  await answer(p)
  const good=await read(p)
  await press(p,'lang')
  for(const [field,bad] of [['cards',[]],['bests',[]],['cards',''],['bests','']]){
    await store(p,{...good,[field]:bad})
    await p.reload()
    assert.match(await warning(p),/failed validation/i,field+' must be a key/value record')
    await press(p,'ack')
    assert.match(await text(p),/Verified/i)
  }
  await press(p,'next')
  assert.equal((await read(p)).story.paid,80)
}
async function checkMalformedLease(p){
  await opening(p)
  await p.evaluate(k=>localStorage.setItem(k+'.writer','{'),key)
  await p.keyboard.press('a')
  assert.equal(await warning(p),'')
  assert.equal((await read(p)).story.paid,80)
  assert.equal(await read(p,key+'.writer'),null)
}
async function checkRace(p,c){
  await opening(p)
  const peer=await c.newPage()
  await peer.goto(url)
  const saved=await read(p)
  const slot=H.order(saved.story)
  const click=(page,id)=>page.evaluate(q=>document.querySelector(q).click(),selector('answer',slot.indexOf(id)))
  await Promise.all([click(p,0),click(peer,1)])
  await p.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).story.phase==='result',key)
  const latest=await read(p)
  assert.equal(latest.rev,saved.rev+1)
  assert.equal(latest.story.history.length,1)
  assert.equal(latest.story.paid,80)
  assert.ok(H.valid(latest.story))
  assert.deepEqual(await read(p,key+'.previous'),saved)
  await p.waitForTimeout(250)
  const stale=await Promise.all([p,peer].map(async page=>/another tab/i.test(await warning(page))))
  assert.ok(stale.some(Boolean),'At least one tab must recognize a competing commit')
  await Promise.all([p.reload(),peer.reload()])
  for(const page of [p,peer]){
    assert.deepEqual(await read(page),latest)
    assert.match(await text(page),latest.story.history[0].correct?/Verified/i:/Corrected/i)
  }
}
async function checkTaps(p){
  await opening(p)
  await p.evaluate(()=>{
    window.taps=[]
    document.addEventListener('click',e=>window.taps.push([e.clientX,e.clientY,performance.now(),e.detail]),true)
  })
  const box=await button(p,'sound').boundingBox()
  const x=box.x+box.width/2,y=box.y+box.height/2
  // The machine can be busy decoding art during the first paint. Use
  // browser-observed intervals. Out-of-window input must toggle twice.
  let fast=false
  for(let i=0;i<4&&!fast;i++){
    await p.waitForTimeout(375)
    await p.evaluate(()=>{window.taps=[]})
    await p.touchscreen.tap(x,y)
    await p.touchscreen.tap(x+3,y+2)
    const touch=await p.evaluate(()=>window.taps)
    assert.equal(touch.length,2)
    assert.ok(touch.every(t=>t[3]>0))
    fast=touch[1][2]-touch[0][2]<320
    assert.equal((await read(p)).prefs.sound,fast)
  }
  assert.ok(fast,'Touch dispatcher could not deliver a pair within 320 ms')
  assert.equal((await read(p)).prefs.sound,true)
  await p.waitForTimeout(360)
  await p.touchscreen.tap(x,y)
  assert.equal((await read(p)).prefs.sound,false)
  // Exact boundary and changed-target test. Synthetic DOM pointer clicks
  // simulate a second tap landing on Continue once the result replaces a file.
  const k=H.order((await read(p)).story).indexOf(0)
  const events=await p.evaluate(k=>{
    const fire=(sel,x)=>document.querySelector(sel).dispatchEvent(new MouseEvent('click',{bubbles:true,detail:1,clientX:x,clientY:371}))
    fire('[data-a=answer][data-i="'+k+'"]',140)
    fire('[data-a=next]',156)
    return window.taps.slice(-2)
  },k)
  assert.ok(events[1][2]-events[0][2]<320)
  const saved=(await read(p)).story
  assert.equal(saved.phase,'result')
  assert.equal(saved.history.length,1)
  assert.equal(saved.paid,80)
  await p.waitForTimeout(350)
  await p.evaluate(()=>document.querySelector('[data-a=next]').dispatchEvent(new MouseEvent('click',{bubbles:true,detail:1,clientX:156,clientY:371})))
  assert.equal((await read(p)).story.pos,1)
  await p.evaluate(()=>{
    const fire=(sel,x)=>document.querySelector(sel).dispatchEvent(new MouseEvent('click',{bubbles:true,detail:1,clientX:x,clientY:371}))
    fire('[data-a=answer]',190)
    fire('[data-a=next]',207)
  })
  assert.equal((await read(p)).story.pos,2)
}
const checks=[
 ['blocked storage',checkBlocked],['quota exhaustion',checkQuota],['stale tabs',checkStale],
 ['foreign lease',checkLease],['recovery',checkRecovery],['papers and review',checkPapers],
 ['modes, restart and UTC rollover',checkModes],['ending collection',checkCards],['touch and duplicate clicks',checkTaps],
 ['simultaneous submissions',checkRace],['malformed collection schema',checkSchema],['malformed lock',checkMalformedLease]
]
async function execute(engine){
  const browser=await pw[engine].launch({headless:true,executablePath:engine==='chromium'?process.env.CHROMIUM||undefined:undefined})
  let failures=0
  console.log(engine,browser.version())
  try{
    for(const [label,test] of checks){
      if(process.env.ONLY&&!label.includes(process.env.ONLY))continue
      try{await check(browser,label,test)}catch(e){console.error(e.stack);failures++}
    }
  }finally{await browser.close()}
  if(failures)throw Error(engine+' failures: '+failures)
}
server.listen(port,'127.0.0.1',async()=>{
  try{
    for(const engine of process.env.BROWSER?[process.env.BROWSER]:['chromium','webkit']){
      try{await execute(engine)}catch(e){console.error(e.message);process.exitCode=1}
    }
  }finally{server.close()}
})
