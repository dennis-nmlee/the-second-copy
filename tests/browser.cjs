'use strict'
const pw=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
const cases=require('../cases'), H=require('../engine'),{SCENES,ENDS}=require('../story'),fixtures=require('./fixtures.cjs')
const engine=process.env.BROWSER||'chromium',lang=engine==='webkit'?1:0
const url=process.env.BASE||pathToFileURL(path.resolve('index.html')).href
const offline=process.env.OFFLINE||pathToFileURL(path.resolve('../The-Second-Copy.html')).href
const widths=[[320,480],[320,568],[375,667],[390,844],[430,932],[667,320],[768,1024],[1440,900],[290,623],[375,667,1.5]]
const shots=process.env.SHOTS==='1'
const suffix=lang?'zh':'en'
const errors=[],chk=p=>p.evaluate(()=>[run?.pos,run?.phase,run?.right,run?.paid,run?.trust,Vault.available])
const sel=(a,i)=>'[data-a="'+a+'"]'+(i!=null?'[data-i="'+i+'"]':'')
async function shot(p,n,fullPage=false){
 if(!shots)return
 await p.evaluate(async()=>{await Promise.all([...document.images].map(el=>el.decode().catch(()=>{})));await document.fonts.ready})
 await p.screenshot({path:'shots/'+n+'-'+suffix+'.jpg',quality:88,fullPage,animations:'disabled'})
}
async function page(b,w,h,mobile,target=url){
 const p=await b.newPage({viewport:{width:w,height:h},hasTouch:mobile,isMobile:mobile,locale:lang?'zh-CN':'en-US',reducedMotion:'reduce'})
 p.mobileTest=mobile
 p.on('pageerror',e=>{errors.push(e.message);console.log('page error',e.message)})
 p.setDefaultTimeout(5000)
 await p.goto(target)
 if(await p.evaluate(()=>pref.lang)!==lang)await p.locator(sel('lang')).first().click()
 assert.equal(await p.evaluate(()=>pref.sound),false)
 assert.equal(await p.evaluate(()=>pref.still),true)
 return p
}
async function fit(p,name){
 const o=await p.evaluate(()=>{
 const e=document.documentElement,q=document.querySelector('dialog[open]')
 return [e.scrollWidth-e.clientWidth,q?q.scrollWidth-q.clientWidth:0,Array.from(document.querySelectorAll('button')).filter(t=>t.offsetWidth>0&&(t.offsetHeight<43||t.offsetWidth<43)).map(t=>t.dataset.a)]
 })
 assert.ok(o[0]<2&&o[1]<2,name+': overflow '+o)
 assert.deepEqual(o[2],[],name+' touch targets')
}
async function go(p,a,i,real=false){
 const l=p.locator((await p.locator('dialog[open]').count()?'dialog ':'')+sel(a,i)).first()
 if(real){
  if(p.mobileTest)await p.waitForTimeout(345)
  if(p.mobileTest){
   await l.scrollIntoViewIfNeeded()
   await l.tap()
   // Wait for native touch dispatch, never send a second tap.
   if(a!=='take')await l.waitFor({state:'detached',timeout:2000})
  }
  else await l.click()
 }else await l.evaluate(el=>{if(el.disabled)throw Error('disabled '+el.outerHTML);el.click()})
}
async function full(b,mobile){
 const p=await page(b,mobile?390:1440,mobile?844:900,mobile)
 await shot(p,mobile?'mobile-title':'title')
 await go(p,'story',null,true)
 await shot(p,mobile?'mobile-arrival':'desk')
 await fit(p,'opening')
 assert.equal(await p.evaluate(()=>pref.lang),lang)
 await go(p,'take',null,true)
 assert.equal(await p.evaluate(()=>document.activeElement.id),'file')
 if(mobile)await shot(p,'mobile-claim')
 await go(p,'hint')
 await go(p,'sound')
 assert.equal(await p.evaluate(()=>pref.sound),true)
 for(let i=0;i<32;i++){
  if(i===12){
    if(await p.locator('#answerCount').count()){
     await p.fill('#answerCount','17')
     await go(p,'compare')
    }
    await go(p,'compared')
  }
  assert.deepEqual((await chk(p)).slice(0,2),[i,'play'])
  await fit(p,'file '+i)
  if(i===2)await go(p,'scan')
  if(i===4&&!mobile)await shot(p,'return',true)
  if(i===7){
   await go(p,'journal')
   assert.doesNotMatch(await p.innerText('dialog'),/C17/)
   if(!mobile)await shot(p,'journal')
   await p.keyboard.press('Escape')
  }
  if(i>=4){
   await go(p,'inspect')
   await fit(p,'papers '+i)
   if(i===30&&!mobile)await shot(p,'inspection')
   if(i===4){await go(p,'mark',3);await go(p,'mark',3)}
   await go(p,'mark',0)
   if(i===12){await p.reload();await go(p,'inspect');assert.equal(await p.locator('button.picked').count(),1)}
   await go(p,'mark',i===5?3:1)
   await go(p,'verify')
   assert.equal(await p.evaluate(()=>run.checks[run.pos].correct),i!==5)
   await p.keyboard.press('Escape')
  }
  const index=await p.evaluate(miss=>H.order(run).indexOf(miss?2:0),i===0)
  if(mobile)await go(p,'answer',index,true)
  else await p.keyboard.press('abc'[index])
  const state=await chk(p)
  assert.equal(state[1],'result','file '+(i+1));assert.equal(state[5],true)
  assert.equal(state[3],cases.slice(0,i+1).reduce((a,c)=>a+c.paid,0))
  await fit(p,'result '+i)
  if(i===0){
   if(!mobile)await shot(p,'correction')
   await go(p,'lang')
   assert.ok((await p.innerText('main')).includes(SCENES[0].out[2][1-lang]))
   await p.reload()
   assert.deepEqual(await chk(p),state)
   await go(p,'lang')
   await go(p,'book');await go(p,'history',0)
   assert.ok((await p.innerText('dialog')).includes(SCENES[0].out[2][lang]))
   await p.keyboard.press('Escape')
   await go(p,'sound')
  }
  if(i===24&&mobile)await shot(p,'call',true)
  if(i===31&&!mobile)await shot(p,'final-file',true)
  if(mobile)await go(p,'next',null,true)
  else await p.keyboard.press('Enter')
  if(i%4===3&&i<31){
   const k=i>>2
   assert.equal((await chk(p))[1],'break')
   if(i===3&&!mobile)await shot(p,'shift-plan',true)
   if(i===3){
    await go(p,'tools');await go(p,'buy',0);await p.keyboard.press('Escape')
    assert.ok(await p.evaluate(()=>run.owned.includes(0)))
   }
   if(k!==2||!mobile){
    await go(p,'pin',0);await go(p,'pin',1);await go(p,'submit')
    if(k===0){const c=await p.evaluate(()=>run.coins);await p.reload();assert.equal(await p.evaluate(()=>run.coins),c)}
   }
   await go(p,'plan',k%3)
  }
 }
 assert.deepEqual((await chk(p)).slice(1,4),['won',31,3221])
 assert.equal(await p.evaluate(()=>H.finale(run)),1)
 await go(p,'gallery');await go(p,'card',1);await p.keyboard.press('Escape')
 await go(p,'home');await go(p,'daily')
 for(let i=0;i<8;i++){
  if(i===4)await go(p,'plan',1)
  assert.equal(await p.locator('.film,.pair,[data-a=inspect]').count(),0)
  const slot=await p.evaluate(()=>H.order(run).indexOf(0))
  if(mobile){
   await go(p,'answer',slot,true)
   await go(p,'next',null,true)
  }else{
   await p.keyboard.press('abc'[slot])
   await p.keyboard.press('Enter')
  }
 }
 assert.equal((await chk(p))[1],'won')
 await go(p,'home');await go(p,'story')
 assert.equal(await p.evaluate(()=>H.finale(run)),1)
 await p.close()
 console.log(engine,mobile?'touch':'keyboard','Story and Daily completed')
}
async function matrix(b){
 const p=await page(b,320,480,true)
 for(const [w,h,scale=1] of widths){
  await p.setViewportSize({width:w,height:h})
  await p.evaluate(scale=>{document.documentElement.style.fontSize=(scale*100)+'%'},scale)
  await fit(p,w+' title')
  await go(p,'story')
  for(let lang=0;lang<2;lang++){
   await fit(p,w+' opening '+lang)
   for(const k of ['settings','help','gallery','badges']){
    await go(p,'menu');await go(p,k);await fit(p,w+' '+k);await p.keyboard.press('Escape')
   }
   await go(p,'lang')
  }
  if(!await p.locator('.film').count())await go(p,'quick')
  await go(p,'quick');assert.equal(await p.locator('.film').count(),0)
  await go(p,'quick');assert.equal(await p.locator('.film').count(),1)
  await go(p,'menu');await go(p,'home')
 }
 await p.close()
 console.log(engine,'viewport matrix',widths.length)
}
async function endings(b){
 const p=await page(b,lang?390:1440,lang?844:900,!!lang)
 await go(p,'story')
 for(let i=0;i<8;i++){
  await p.evaluate(s=>{if(!H.valid(s))throw Error('bad checkpoint');const k='the-second-copy.v1',v=JSON.parse(localStorage.getItem(k));v.story=s;localStorage.setItem(k,JSON.stringify(v))},fixtures[i])
  await p.reload()
  assert.equal((await chk(p))[1],'result')
  await go(p,'next')
  assert.equal(await p.evaluate(()=>H.finale(run)),i+1)
  assert.ok((await p.innerText('main')).includes(ENDS[i].title[lang]))
  await fit(p,'end '+i)
  await shot(p,'ending-'+(i+1),true)
 }
 await go(p,'gallery')
 assert.equal(await p.locator('button[data-a=card]:enabled').count(),8)
 await p.close()
}
async function standalone(b){
 const ctx=await b.newContext({offline:engine==='chromium'})
 await ctx.route(/^https?:/i,r=>r.abort())
 const p=await ctx.newPage();let req=0
 p.on('request',r=>{if(/^https?:/.test(r.url()))req++})
 await p.goto(offline)
 await go(p,'story')
 assert.ok(await p.evaluate(async()=>{await Promise.all([...document.images].map(x=>x.decode()));return document.images.length>=4}))
 await go(p,'answer',0);await p.reload()
 assert.equal((await chk(p))[1],'result')
 assert.equal(req,0)
 await ctx.close()
 const f=await page(b,390,844,true)
 await f.route(/\.webp(\?.*)?$/,route=>route.abort())
 await go(f,'story');await go(f,'answer',0);assert.equal((await chk(f))[1],'result')
 await f.close()
 console.log(engine,'offline and missing-art fallback passed')
}
;(async()=>{
 const b=await pw[engine].launch(engine==='chromium'&&process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{})
 try{
 console.log(engine,b.version(),url)
 await matrix(b);await standalone(b)
 await full(b,false);await full(b,true);await endings(b)
 assert.deepEqual(errors,[])
 console.log('PASS',engine)
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

