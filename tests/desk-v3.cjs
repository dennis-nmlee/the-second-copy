'use strict'
// Use disposable Playwright contexts against BASE (public or local server).
const assert=require('node:assert/strict')
const {BASE='http://127.0.0.1:8000/',BROWSER='chromium',CHROMIUM,OUT}=process.env
const pw=require('playwright')
const engine=require('../engine.js')
const selector=(a,i)=>'[data-a="'+a+'"]'+(i===undefined?'':'[data-i="'+i+'"]')
async function run(browser,phone){
 const p=await browser.newPage({viewport:phone?{width:375,height:667}:{width:1440,height:900},hasTouch:phone,isMobile:phone,locale:'en-US',reducedMotion:'reduce'})
 const errors=[]
 p.on('pageerror',err=>errors.push(err.message))
 p.setDefaultTimeout(9000)
 const click=async(a,i,real=false)=>{
  const sel=selector(a,i)
  if(real){
   const el=p.locator((await p.locator('dialog[open]').count()?'dialog[open] ':'')+sel+':visible').first()
   await p.waitForTimeout(340)
   await el.scrollIntoViewIfNeeded()
   if(phone)await el.tap()
   else await el.click()
   await p.waitForTimeout(100)
  }else await p.evaluate(s=>{
    const el=(document.querySelector('dialog[open]')||document).querySelector(s)
    if(!el||el.disabled)throw Error('Missing control '+s)
    el.click()
  },sel)
 }
 const shot=async n=>{if(OUT)await p.screenshot({path:OUT+'/'+BROWSER+'-'+(phone?'phone-':'desk-')+n+'.jpg',quality:83,animations:'disabled'})}
 const answer=async(opt,actual=false)=>{
  const slot=await p.evaluate(opt=>H.order(run).indexOf(opt),opt)
  if(actual&&!phone)await p.keyboard.press('abc'[slot])
  else await click('answer',slot,actual)
 }
 const stats=()=>p.evaluate(()=>[run.trust,run.paid,run.phase,run.pos,run.right,H.valid(run)])
 try{
  await p.goto(BASE,{timeout:90000})
  await click('story',undefined,true)
  for(let i=1;i<=9;i++){
   await answer(i<=6?1:0)
   await click('next')
   if(i%4===0)await click('plan',2)
  }
  assert.equal((await stats())[0],17)
  assert.match(await p.innerText('.risk'),/17/)
  await click('inspect',undefined,true)
  await click('mark',0);await click('mark',1);await click('verify',undefined,true)
  await click('close',undefined,true)
  assert.equal((await stats())[0],19)
  assert.equal(await p.locator('.risk').count(),0)
  assert.match(await p.innerText('main .papers'),/✓/)
  assert.match(await p.locator('main .papers').getAttribute('aria-label'),/checked/i)
  await p.locator('main .papers').scrollIntoViewIfNeeded()
  await shot('trust')
  await click('inspect')
  assert.equal(await p.locator('[data-a=verify]').count(),0)
  await click('lang')
  await click('close')
  assert.match(await p.innerText('main .papers'),/已查验/)
  await click('lang')
  await answer(1,true);await click('next')
  assert.equal((await stats())[0],2)
  assert.equal((await stats())[3],10)
  // When still at risk, the visible trust value must change too.
  await click('inspect');await click('mark',0);await click('mark',1);await click('verify');await click('close')
  assert.match(await p.innerText('.risk'),/Trust 4 /)
  await click('menu');await click('restart');await click('confirm')
  for(let i=1;i<=25;i++){
   if(i===13){
    for(const n of ['', '-2','1.5','229']){
     await p.fill('#answerCount',n);await p.keyboard.press('Enter')
     assert.equal(await p.locator('#answerCount').count(),1)
    }
    await p.fill('#answerCount','0')
    await click('lang');assert.equal(await p.inputValue('#answerCount'),'0');await click('lang')
    await p.keyboard.press('Tab')
    await p.locator('#answerCount').press('Enter')
    await p.reload({timeout:90000})
    assert.equal(await p.evaluate(()=>run.comparisonValue),'0')
    await click('compared')
   }
   await answer(0)
   if(i===25)break
   await click('next')
   if(i===4){
    const wallet=()=>p.evaluate(()=>[run.coins,document.querySelector('.wallet').textContent,document.querySelector('.credit').textContent])
    for(const n of [66,74,44]){
     const [amount,budget,credit]=await wallet()
     assert.equal(amount,n);assert.ok(budget.includes(n)&&credit.includes(n))
     if(n===66){await click('pin',0);await click('pin',1);await click('submit')}
     if(n===74){await p.locator('.wallet').evaluate(e=>e.click());await click('buy',0);await click('close')}
    }
   }
   if(i%4===0)await click('plan',1)
  }
  await click('book');await click('history',24)
  for(const changeLanguage of [false,true]){
   const first=p.locator('dialog [data-a=photo][data-i="96"]')
   await first.scrollIntoViewIfNeeded()
   await first.focus();await p.keyboard.press('Enter')
   for(let j=0;j<3;j++)await p.keyboard.press('ArrowRight')
   assert.match(await p.innerText('dialog .zoom small'),/4 \/ 4/)
   if(changeLanguage)await click('lang')
   await p.locator('dialog [data-a=backPanel]').press('Enter')
   const target=await p.evaluate(()=>{
    const el=document.activeElement,r=el.getBoundingClientRect()
    return [el.dataset.i,r.top>=panel.querySelector('.pophead').getBoundingClientRect().bottom-1,r.top<panel.getBoundingClientRect().bottom-1]
   })
   assert.deepEqual(target,['96',true,true])
   if(changeLanguage)await click('lang')
   else await shot('focus')
  }
  await click('backPanel');assert.equal(await p.evaluate(()=>modal),'book')
  await p.keyboard.press('Escape')
  // Replay each proposal from a valid file-32 checkpoint.
  const end=engine.start(533)
  while(end.pos<31){
   const ok=end.phase==='play'?engine.act(end,'answer',engine.order(end).indexOf(0)):
    engine.act(end,'next',end.phase==='break'?0:undefined)
   assert.ok(ok)
  }
  end.compared=true
  for(const proposal of [0,1,2]){
   for(const old of [false,true]){
    const s=structuredClone(end)
    if(old)engine.act(s,'answer',engine.order(s).indexOf(proposal))
    else s.priorReviews=0
    assert.ok(engine.valid(s))
    await p.evaluate(s=>{
     const k='the-second-copy.v1',v=JSON.parse(localStorage.getItem(k))
     v.story=s;v.view='story';localStorage.setItem(k,JSON.stringify(v))
    },s)
    await p.reload({timeout:90000})
    if(!old)await answer(proposal)
    const before=await stats()
    assert.equal(before[1],3221)
    assert.equal(await p.locator('main .math[open]').count(),0)
    await p.locator('main .math summary').click()
    for(let i=0;i<2;i++){
     await click('lang')
     assert.deepEqual(await stats(),before)
     assert.ok(await p.locator('main .math[open] p').isVisible())
     assert.deepEqual(await p.locator('main .ledger b').allTextContents(),['$600','−$50','−$100','−$50','$400','$320'])
    }
    await click('book');await click('history',31);await p.locator('dialog .math summary').click()
    await click('lang');assert.equal(await p.locator('dialog .math[open]').count(),1)
    await click('lang');await click('close')
    assert.equal(await p.locator('main .math[open]').count(),1)
   }
  }
  assert.deepEqual(errors,[])
  console.log('PASS',BROWSER,phone?'touch':'desktop','risk 17→19→2→4, markers, wallet 66→74→44, zero, restored focus, all current and previous formulas')
 }finally{await p.close()}
}
;(async()=>{
 const b=await pw[BROWSER].launch(BROWSER==='chromium'&&CHROMIUM?{executablePath:CHROMIUM}:{})
 try{for(const phone of [true,false])await run(b,phone)}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
