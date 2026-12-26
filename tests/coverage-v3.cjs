'use strict'
// Exercise all 96 distinct proposals, both languages and the responsive layouts.
// Run with BASE pointing to a local server or a published copy of this release.
const {CHROMIUM,BASE:url='http://127.0.0.1:8000/',OUT,BROWSER='chromium'}=process.env
const fs=require('node:fs'),pw=require('playwright'),assert=require('node:assert/strict')
const errors=[]
const launch=()=>pw[BROWSER].launch(BROWSER==='chromium'&&CHROMIUM?{executablePath:CHROMIUM}:{})
const amounts=[80,120,0,0,240,90,0,0,0,95,65,120,0,120,70,160,150,100,220,90,0,135,288,0,140,75,90,168,175,0,110,320]
async function check(which,zh){
 const b=await launch()
 try{
 const p=await b.newPage({locale:zh?'zh-CN':'en-US',viewport:zh?{width:375,height:667}:{width:1440,height:900},isMobile:zh,hasTouch:zh,reducedMotion:'reduce'})
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(url,{timeout:90000,waitUntil:'domcontentloaded'})
 const ans=await p.evaluate(({zh,amounts})=>{
   function click(a,i){const e=(document.querySelector('dialog[open]')||document).querySelector('[data-a="'+a+'"]'+(i==null?'':'[data-i="'+i+'"]'));if(!e||e.disabled)throw Error(a+': '+i);e.click()}
   if(pref.lang!==+zh)click('lang')
   click('story');click('quick')
   const spent=[],seen=new Set()
   for(const err of [1,2])for(let shift=0;shift<4;shift++){
    if(spent.length){click('restart');click('confirm')}
    for(let i=0;i<32;i++){
     if(run.phase==='break')click('plan',0)
     if(run.phase!=='play'||run.pos!==i)throw Error('state '+i)
     const choice=(i%4===shift)?err:0
     if(i>=4){click('inspect');click('mark',0);click('mark',1);click('verify');click('close')}
     const slot=H.order(run).indexOf(choice)
     const text=document.querySelector('[data-a=answer][data-i="'+slot+'"] span').textContent
     click('answer',slot)
     if(run.paid!==amounts.slice(0,i+1).reduce((x,y)=>x+y,0))throw Error('money '+i)
     const target=amounts[i]?(zh?'已赔':'Paid')+' $'+amounts[i]:i===8?(zh?'拒赔':'Declined'):(zh?'待核实':'Pending')
     if(!document.querySelector('main .reviewed h2').innerText.startsWith(target)||!document.querySelector('main .proposal').innerText.includes(text)||run.history[i].choice!==choice||run.history[i].correct!==!choice)throw Error('result '+i)
     seen.add([i,choice].join('/'))
     click('next')
    }
    if(!H.valid(run)||run.phase!=='won')throw Error('end check')
    spent.push([run.trust,run.paid,run.right])
   }
   return {spent,num:seen.size}
 },{zh,amounts})
 assert.equal(ans.num,96);console.log('PASS',which,zh?'ZH':'EN',JSON.stringify(ans))
 }finally{await b.close()}
}
const widths=[[320,480],[320,568],[375,667],[390,844],[430,932],[667,320],[768,1024],[1440,900],[290,623],[375,667,1.5]]
async function audit(engine){
 const b=await launch()
 try{
 const p=await b.newPage({viewport:{width:375,height:667},locale:'en-US',isMobile:true,hasTouch:true,reducedMotion:'reduce'})
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(url,{timeout:75000})
 const click=async(a,i)=>p.evaluate(([a,i])=>{let e=(document.querySelector('dialog[open]')||document).querySelector('[data-a="'+a+'"]'+(i==null?'':'[data-i="'+i+'"]'));if(!e||e.disabled)throw Error(a);e.click()},[a,i])
 await click('story')
 let finish=async n=>p.evaluate(n=>{
   function click(a,i) {let e=document.querySelector('[data-a="'+a+'"]'+(i==null?'':'[data-i="'+i+'"]'));if(!e||e.disabled)throw Error(a);e.click()}
   while(run.history.length<n){
     if(run.phase==='break'){click('pin',0);click('pin',1);click('submit');click('plan',run.route.length%3)}
     else if(run.phase==='result')click('next')
     else if(document.querySelector('[data-a=compared]'))click('compared')
     else click('answer',H.order(run).indexOf(0))
   }
   return [run.history.length,run.paid,run.phase]
 },n)
 const rows=[]
 async function check(state){
  for(let [width,height,scale=1] of widths){
   await p.setViewportSize({width,height})
   for(let z of [0,1]){
    const vals=await p.evaluate(([scale,z,state])=>{
     document.documentElement.style.fontSize=(100*scale)+'%'
     if(pref.lang!==z)(document.querySelector('dialog[open]')||document).querySelector('[data-a=lang]').click()
     const doc=document.documentElement;
     const panel=document.querySelector('dialog[open]')
     const stamp=document.querySelector('.stamp')?.getBoundingClientRect()
     const bad=[...(panel||document).querySelectorAll('button')].filter(el=>el.offsetWidth>0&&(el.offsetHeight<43||el.offsetWidth<43)).map(el=>el.dataset.a)
     return {vw:doc.clientWidth,overflow:doc.scrollWidth-doc.clientWidth,panel:panel?panel.scrollWidth-panel.clientWidth:0,bad,stamp:state==='verdict'?Math.round(stamp.bottom):null}
    },[scale,z,state])
    rows.push({width,height,scale,z,state,...vals})
   }
  }
  await p.setViewportSize({width:375,height:667});await p.evaluate(()=>document.documentElement.style.fontSize='100%')
  await click('lang')
 }
 // Opening the date guide must never stamp a recommendation.
 await p.locator('main .dateGuide summary').tap()
 assert.equal(await p.locator('main .dateGuide[open]').count(),1)
 await p.locator('main .dateGuide summary').press('Enter')
 assert.deepEqual(await p.evaluate(()=>[run.history.length,document.querySelector('main .dateGuide').open]),[0,false])
 await click('photo',1)
 await check('before')
 await click('close')
 console.log(engine,await finish(25))
 await check('verdict')
 await click('book');await click('history',24)
 await p.evaluate(async()=>{await Promise.allSettled([...document.querySelectorAll('dialog img')].map(img=>img.decode()))})
 await p.locator('dialog [data-a=photo][data-i="96"]').scrollIntoViewIfNeeded()
 await p.locator('dialog [data-a=photo][data-i="96"]').focus()
 await p.keyboard.press('Enter')
 for(let i=0;i<3;i++)await p.keyboard.press('ArrowRight')
 await p.locator('dialog [data-a=backPanel]').focus();await p.keyboard.press('Enter')
 console.log(engine,'focus after back',await p.evaluate(()=>[document.activeElement.dataset.i,document.activeElement.getBoundingClientRect().top,document.querySelector('dialog').getBoundingClientRect().bottom]))
 assert.equal(await p.evaluate(()=>document.activeElement.dataset.i),'96')
 if(OUT)await p.screenshot({path:OUT+'/'+engine+'-back.jpg',quality:86})
 await check('casebook')
 await click('photo',99);await check('fourth');await click('close')
 await click('next')
 await click('inspect');await click('mark',0);await click('mark',5);await click('verify')
 await check('mixed');await click('close')
 console.log(engine,await finish(32))
 await check('breakdown')
 // Enter on the calculation should expand it without leaving the review.
 await p.locator('main .math summary').press('Enter')
 assert.deepEqual(await p.evaluate(()=>[run.phase,!!document.querySelector('main .math[open]')]),['result',true])
 await click('lang')
 console.log(engine,'formula open after switch',await p.evaluate(()=>document.querySelector('main .math').open))
 await click('lang')
 if(OUT)fs.writeFileSync(OUT+'/'+engine+'-sizes.json',JSON.stringify(rows,null,1))
 assert.equal(rows.length,120)
 assert.deepEqual(rows.filter(x=>x.overflow>1||x.panel>1||x.bad.length||x.stamp>x.height),[])
 assert.equal(await p.evaluate(()=>document.querySelector('main .math').open),true)
 console.log(engine,'total',rows.length,'layout exceptions',rows.filter(x=>x.overflow>1||x.panel>1||x.bad.length),'stamp below fold',rows.filter(x=>x.stamp>x.height))
 }finally{await b.close()}
}

;(async()=>{
 await audit(BROWSER)
 for(const zh of [false,true])await check(BROWSER,zh)
 assert.deepEqual(errors,[])
})().catch(e=>{console.error(e);process.exitCode=1})
