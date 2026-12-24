'use strict'
// Start a static server from the project root. Set BASE to its URL or the published build.
const assert=require('node:assert/strict'), pw=require('playwright'), cases=require('../cases.js')
const {BASE='http://127.0.0.1:8421/',BROWSER='chromium',CHROMIUM,OUT}=process.env
async function main(){
 const browser=await pw[BROWSER].launch(BROWSER==='chromium'&&CHROMIUM?{executablePath:CHROMIUM}:{})
 try{
  const viewport=BROWSER==='webkit'?{width:375,height:667}:{width:320,height:480}
  const p=await browser.newPage({viewport,locale:'en-US',hasTouch:true,isMobile:true,reducedMotion:'reduce'})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.clock.setFixedTime(new Date('2027-04-15T12:30:00Z')) // 25 appears before 07
  await p.goto(BASE,{timeout:90000})
  const go=(a,i)=>p.evaluate(([a,i])=>{
   const el=(document.querySelector('dialog[open]')||document).querySelector('[data-a="'+a+'"]'+(i==null?'':'[data-i="'+i+'"]'))
   if(!el||el.disabled)throw Error('unavailable '+a+' '+i)
   el.click()
  },[a,i])
  const answer=async()=>go('answer',await p.evaluate(()=>H.order(run).indexOf(0)))
  const book=async daily=>{
   await go('book')
   for(let lang=0;lang<2;lang++){
    const footer=await p.innerText('dialog .inside>p:last-child')
    if(daily){
     assert.match(footer,lang?/按出题顺序编号.*独立判断/:/numbered in play order.*on its own/)
     assert.doesNotMatch(footer,/linked|关联/)
    }else assert.match(footer,lang?/关联复核/:/linked reviews/)
    await go('lang')
   }
   await go('close')
  }
  await go('story')
  const multi=[]
  let visited=0
  for(let id=0;id<32;id++){
   if(await p.locator('#answerCount').count()){await go('showCount');await go('compared')}
   // Derive every expected reference independently of the production links array.
   const expected=cases.slice(0,id).flatMap((c,n)=>c.avatar===cases[id].avatar?[n]:[])
   if(expected.length>1)multi.push(id+1)
   for(let lang=0;lang<2;lang++){
    const rows=await p.locator('#file .prior').evaluateAll(els=>els.map(el=>{
     const r=el.getBoundingClientRect()
     return {n:+el.dataset.i,title:el.querySelector('span').firstChild.textContent,date:el.querySelector('small').textContent,
      fits:r.height>=44&&r.left>=0&&r.right<=innerWidth&&el.scrollWidth<=el.clientWidth+1}
    }))
    assert.deepEqual(rows.map(r=>r.n),expected,'File '+(id+1))
    for(const {n,title,date,fits} of rows){
     const dest=cases[n], [y,m,d]=dest.dates[0].split('-').map(Number)
     const calendar=lang?(y%100)+'年'+m+'月'+d+'日':d+' '+(m===12?'Dec':'Jan')+' '+y
     assert.ok(fits,title)
     assert.equal(title,(lang?'档案 ':'File ')+String(n+1).padStart(2,'0')+' · '+dest.title[lang])
     assert.equal(date,(n===23?['As entered','原录就诊日']:['Service','就诊'])[lang]+' · '+calendar)
     const row=p.locator('#file .prior[data-i="'+n+'"]')
     if(id===8&&!lang)await row.tap()
     else await go('history',n)
     assert.equal(await p.innerText('dialog[open] .facts h3'),dest.title[lang])
     assert.equal(await p.innerText('dialog .dates>div:first-child strong'),calendar)
     assert.equal(await p.evaluate(()=>detail),n)
     await go('close')
     visited++
    }
    if(id===31||id===8){
     if(OUT)await p.locator('#file').screenshot({path:OUT+'/'+BROWSER+'-'+(id+1)+'-'+lang+'.png'})
     await p.evaluate(()=>document.documentElement.style.fontSize='150%')
     assert.ok(await p.evaluate(()=>[...document.querySelectorAll('#file .prior')].every(el=>el.getBoundingClientRect().right<=innerWidth&&el.scrollWidth<=el.clientWidth+1)))
     await p.evaluate(()=>document.documentElement.style.fontSize='')
    }
    await go('lang')
   }
   await answer()
   if(id===31)await book(false)
   await go('next')
   if(id%4===3&&id<31)await go('plan',0)
  }
  assert.deepEqual(multi,[22,26,27,28,29,30,31,32])
  assert.equal(visited,58)
  assert.equal(await p.evaluate(()=>run.paid),3221)
  await go('home');await go('daily')
  const deck=await p.evaluate(()=>run.deck.map(n=>n+1))
  assert.ok(deck.indexOf(25)>=0&&deck.indexOf(25)<deck.indexOf(7),deck.toString())
  for(let i=0;i<8;i++){
   assert.equal(await p.locator('.prior').count(),0)
   await answer();await book(true)
   await go('book');await go('history',i)
   assert.equal(await p.locator('dialog .fileLinks').count(),0)
   await go('close');await go('next')
   if(i===3)await go('plan',0)
  }
  assert.deepEqual(errors,[])
  console.log(BROWSER,viewport,'PASS',visited,'bilingual reference visits. Multiple links on',multi.join(', '),'Daily order',deck.join(', '),'Both footers verified.')
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
