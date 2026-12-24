'use strict'
// Run in a disposable profile with a local HTTP host or with BASE set.
const pw=require('playwright'), assert=require('node:assert/strict')
const {BASE,BROWSER='chromium',CHROMIUM}=process.env
async function check(){
 const b=await pw[BROWSER].launch(BROWSER==='chromium'&&CHROMIUM?{executablePath:CHROMIUM}:{})
 try{
  const p=await b.newPage({hasTouch:true,isMobile:true,viewport:{width:320,height:568},locale:'en-US'})
  const reject=route=>route.abort()
  await p.route(/story\.js(?:\?.*)?$/,reject)
  await p.goto(BASE,{timeout:90000})
  const retry=p.locator('#arrival button')
  await retry.waitFor()
  await p.unroute(/story\.js(?:\?.*)?$/,reject)
  await retry.tap()
  await p.locator('[data-a=story]').waitFor({timeout:90000})
  await p.evaluate(()=>{
   document.querySelector('[data-a=story]').click()
   for(let n=1;n<=7;n++){
    document.querySelector('[data-a=answer][data-i="'+H.order(run).indexOf(n===7?1:0)+'"]').click()
    if(n<7)document.querySelector('[data-a=next]').click()
    if(n===4)document.querySelector('[data-a=plan]').click()
   }
   const key='the-second-copy.v1',d=JSON.parse(localStorage.getItem(key))
   delete d.story.priorReviews
   localStorage.setItem(key,JSON.stringify(d))
  })
  await p.reload({timeout:90000})
  assert.equal(await p.innerText('.proposal'),'You chose Pay $140')
  await p.locator('[data-a=next]').click()
  await p.locator('[data-a=book]').first().evaluate(el=>el.click())
  await p.locator('dialog [data-a=history][data-i="6"]').evaluate(el=>el.click())
  assert.equal(await p.innerText('dialog .proposal'),'You chose Pay $140')
  await p.locator('dialog [data-a=lang]').evaluate(el=>el.click())
  assert.match(await p.innerText('dialog .proposal'),/140/)
  assert.equal(await p.evaluate(()=>H.valid(run)),true)
  console.log('PASS',BROWSER,'missing story script, retry, legacy 07 proposal after reload, Casebook and language switch')
 }finally{await b.close()}
}
check().catch(e=>{console.error(e);process.exitCode=1})
