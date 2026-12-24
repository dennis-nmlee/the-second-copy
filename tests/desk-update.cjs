'use strict'
// Run against either release. All decisions use the same controls as normal play.
// Set BASE and BROWSER, optionally OUT for screenshots, BASELINE=1 for observation.
const assert=require('node:assert/strict'),pw=require('playwright'),fs=require('node:fs')
const {BASE,OUT,BROWSER='chromium',BASELINE,CHROMIUM}=process.env
const checks=[],answerLog=[]
async function play(){
 const b=await pw[BROWSER].launch(BROWSER==='chromium'&&CHROMIUM?{executablePath:CHROMIUM}:{})
 try{
 const mobile=BROWSER==='webkit',viewport=mobile?{width:375,height:667}:{width:1366,height:768}
 const p=await b.newPage({viewport,hasTouch:mobile,isMobile:mobile,locale:'en-US'})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(6500)
 const sel=(a,i)=>'[data-a="'+a+'"]'+(i!=null?'[data-i="'+i+'"]':'')
 const go=async(a,i)=>p.evaluate(([a,s])=>{let el=(document.querySelector('dialog[open]')||document).querySelector(s);if(!el||el.disabled)throw Error('unavailable '+s);el.click()},[a,sel(a,i)])
 const tap=async(a,i)=>{
  const el=p.locator(sel(a,i)).first()
  await el.scrollIntoViewIfNeeded()
  if(mobile)await el.tap();else await el.click()
 }
 const check=async(label,pred)=>{
  const val=typeof pred==='function'?await p.evaluate(pred):pred
  checks.push([label,!!val])
  console.log(val?'PASS':'OBSERVED GAP',label)
 }
 const shot=async(n,fullPage=false)=>{
  if(!OUT)return
  await p.evaluate(async()=>{await Promise.allSettled([...document.images].map(el=>el.decode()))})
  await p.screenshot({path:OUT+'/'+BROWSER+'-'+n+'.jpg',quality:84,animations:'disabled',fullPage})
 }
 await p.goto(BASE,{timeout:90000})
 await tap('story')
 await check('visible role and stakes on first file',()=>!!document.querySelector('.brief'))
 await tap('take');await p.waitForTimeout(600)
 await check('decision aids come before stamping',()=>document.querySelector('.aids').getBoundingClientRect().top<document.querySelector('.choice').getBoundingClientRect().top)
 await shot('start')
 await go('quick');await go('quick')
 await check('read scene restores future scenes',()=>!pref.quick)
 if(await p.evaluate(()=>pref.quick)){await go('menu');await go('settings');await go('quickmode');await go('close')}
 for(let i=0;i<32;i++){
  if(i===12){
   await p.fill('#answerCount','-2');await go('compare')
   await check('impossible register total can be edited',()=>!!document.querySelector('#answerCount'))
   if(await p.locator('#answerCount').count()){
    await p.fill('#answerCount','17');await p.keyboard.press('Enter')
    await check('register total keyboard submission',()=>!document.querySelector('#answerCount'))
    if(await p.locator('#answerCount').count())await go('compare')
   }
   await go('compared')
  }
  if(i===4){
   await check('active staffing visible outside journal',()=>!!document.querySelector('.duty'))
   await go('inspect');await go('mark',3);await go('mark',0);await go('verify')
   await check('chosen mistake and supported papers labelled',()=>document.querySelectorAll('dialog .paperMark').length>=3)
   await shot('inspection');await go('close')
   await check('returning file link explains prior context',()=>document.querySelector('[data-a=history]').textContent.includes('Lin')||!!document.querySelector('.prior'))
  }
  if(i===8)await check('source of conflicting receipt dates shown',()=>document.querySelector('.dates').textContent.includes('Counter')&&!!document.querySelector('.discrepancy'))
  if(i===24)await shot('appeal',true)
  if(i===31)await shot('payment',true)
  const index=await p.evaluate(i=>H.order(run).indexOf(i===1?1:0),i)
  if(i===0)await tap('answer',index);else await go('answer',index)
  const pos=await p.evaluate(()=>[run.pos,run.phase,run.paid])
  assert.equal(pos[0],i);assert.equal(pos[1],'result')
  answerLog.push(pos)
  if(i===0){
   await check('legible receipt comparison on opening result',()=>document.querySelectorAll('.exhibit b').length>=2)
   await shot('receipt',true)
   await go('book');await go('history',0);await go('photo',0)
   await p.keyboard.press('ArrowRight')
   await check('enlarged art can advance',()=>detail===1)
   await check('return from art to reviewed file',()=>!!document.querySelector('[data-a=backPanel]'))
   if(await p.locator('[data-a=backPanel]').count()){await go('backPanel');assert.equal(await p.evaluate(()=>modal),'history')}
   await p.keyboard.press('Escape')
  }
  if(i===6){
   await go('journal');await check('latest shift first and no empty entries',()=>document.querySelector('dialog').innerText.indexOf('Shift 2')>=0&&document.querySelector('dialog').innerText.indexOf('Shift 2')<document.querySelector('dialog').innerText.indexOf('Shift 1')&&!document.querySelector('dialog p:empty'))
   assert.doesNotMatch(await p.innerText('dialog'),/C17|211 of 211/)
   await go('close')
  }
  if(i===24){
   console.log('first verdict pixel',await p.evaluate(()=>document.querySelector('.stamp').getBoundingClientRect().top))
   await check('appeal verdict visible on arrival',()=>document.querySelector('.stamp').getBoundingClientRect().bottom<innerHeight)
   await go('book');await check('pending 07 shows later resolution',()=>document.querySelector('dialog [data-i="6"]').innerText.includes('$140'))
   await go('close')
   await go('journal');await shot('journal')
   await check('known facts and open questions separated',()=>!!document.querySelector('.inquiry'))
   await go('close')
  }
  if(i===31){
   await check('written breakdown includes two distinct $50 deductions',()=>document.querySelector('.ledger')?.innerText.match(/\$50/g)?.length===2)
   await go('lang');await shot('breakdown',true);await go('lang')
  }
  await go('next')
  if(i%4===3&&i<31){
   if(i!==11){await go('pin',0);await go('pin',1);await go('submit')}
   if(i===3){
    await check('balance and tools beside staffing controls',()=>!!document.querySelector('.breakpage .paper [data-a=tools]'))
    await shot('close',true)
   }
   await go('plan',((i-3)/4+1)%3)
  }
 }
 assert.deepEqual(await p.evaluate(()=>[run.right,run.paid,H.finale(run),H.valid(run)]),[31,3221,1,true])
 await go('home');await go('daily')
 await check('Daily file order distinct from story reference',()=>!!document.querySelector('.dailyRef'))
 await check('mobile menu has accessible name',()=>!!document.querySelector('.nav').getAttribute('aria-label'))
 assert.deepEqual(errors,[])
 console.log(BROWSER,viewport,checks.filter(c=>c[1]).length+'/'+checks.length,'32 reviews / $3221 / Both Copies')
 if(!BASELINE)assert.deepEqual(checks.filter(c=>!c[1]),[])
 }finally{await b.close()}
}
play().catch(e=>{console.error(e);process.exitCode=1})
