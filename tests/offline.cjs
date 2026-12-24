'use strict'
// Exercise all offline assets and all story decisions even when the external
// network is unavailable. The checkpoint mode exercises the eight endings.
const path=require('node:path'),{pathToFileURL}=require('node:url'),pw=require('playwright'),assert=require('node:assert/strict')
const url=process.env.OFFLINE||pathToFileURL(path.resolve('../The-Second-Copy.html')).href
const fixtures=require('./fixtures.cjs')
async function check(engine){
 const b=await pw[engine].launch({executablePath:engine==='chromium'?process.env.CHROMIUM||undefined:undefined})
 try{
  const ctx=await b.newContext({offline:engine==='chromium',hasTouch:true,viewport:{width:320,height:568}})
  const p=await ctx.newPage(),errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await ctx.route(/^https?:/i,r=>{errors.push(r.request().url());return r.abort()})
  await p.goto(url)
  const result=await p.evaluate(async()=>{
   for(let i=0;i<161;i++){
    const pic=new Image()
    pic.src=artURL(i<144?i:i<160?'p'+(i-144):'title')
    await pic.decode()
    if(!pic.naturalWidth)throw Error(i)
   }
   const click=(a,i)=>document.querySelector('[data-a="'+a+'"]'+(i===undefined?'':'[data-i="'+i+'"]')).click()
   click('story')
   for(let i=0;i<32;i++){
    if(i===12)click('compared')
    click('answer',H.order(run).indexOf(0))
    if(i%3===0)click('lang')
    click('next')
    if(run.phase==='break'){
     click('pin',0);click('pin',1);click('submit')
     click('plan',Math.floor(i/4)%3)
    }
   }
   return [run.phase,run.paid,H.finale(run),H.valid(run),Vault.available]
  })
  assert.deepEqual(result,['won',3221,1,true,true])
  await p.reload()
  assert.equal(await p.evaluate(()=>H.finale(run)),1)
  for(const [i,s] of fixtures.entries()){
    const n=await p.evaluate(s=>{
     if(!H.valid(s))throw Error('fixture')
     run=d.story=s;render()
     document.querySelector('[data-a=next]').click()
     return H.finale(run)
    },s)
    assert.equal(n,i+1)
  }
  assert.deepEqual(errors,[])
  console.log(engine,b.version(),'single file · all 161 images decoded, 32 verified, $3221, all endings, 0 HTTP requests')
 }finally{await b.close()}
}
;(async()=>{for(const e of ['chromium','webkit'])await check(e)})().catch(e=>{console.error(e);process.exitCode=1})
