'use strict'
// Calendar coverage, published-checkpoint compatibility and independent
// record recovery. Node.js only, no browser profile or network required.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const H=require('../engine.js')
const root=path.resolve(__dirname,'..')
const json=x=>JSON.parse(JSON.stringify(x))
const stamp=(s,answer=0)=>assert.ok(H.act(s,'answer',H.order(s).indexOf(answer)))
const dayMillis=86400000
const day=serial=>+new Date(serial*dayMillis).toISOString().slice(0,10).replaceAll('-','')
const base=Date.UTC(2027,0,1)/dayMillis
function coverage(legacy){
 const uses=Array(32).fill(0),gap=uses.slice()
 let longest=0
 for(let i=base;i<base+365;i++){
  const seed=day(i)
  const d=H.start(seed,true,legacy?{seed,daily:true,v:2}:null)
  for(let f=0;f<32;f++)if(d.deck.includes(f)){uses[f]++;gap[f]=0}
  else longest=Math.max(longest,++gap[f])
 }
 return [Math.min(...uses),Math.max(...uses),longest]
}
assert.deepEqual(coverage(true),[68,113,109])
assert.deepEqual(coverage(false),[91,92,6])
const first=Math.floor(Date.UTC(2024,0,1)/dayMillis/4)*4
for(let block=0;block<1000;block++){
 const ids=new Set()
 for(let j=0;j<4;j++){
  const seed=day(first+4*block+j)
  const s=H.start(seed,true)
  assert.deepEqual(s,H.start(seed,true))
  assert.equal(s.v,3)
  assert.equal(s.deck.length,8)
  for(const offset of [0,4])assert.deepEqual(s.deck.slice(offset,offset+4).map(i=>H.cases[i].cat).sort(),['integrity','pay','review','terms'])
  for(const id of s.deck)ids.add(id)
  assert.ok(H.valid(json(s)))
 }
 assert.equal(ids.size,32)
}
// Captured through ordinary actions in the published version. This includes
// two kinds of assistance, a break plan, a purchase and a result to continue.
const previous={"v":2,"seed":20261225,"daily":true,"early":false,"log":[["hint"],["scan"],["answer",1],["next"],["answer",2],["next"],["answer",2],["next"],["answer",1],["next"],["next",1],["buy",0],["answer",0]],"peak":47,"deck":[11,15,13,29,17,3,9,22],"pos":4,"phase":"result","trust":47,"coins":74,"earned":104,"used":30,"score":570,"streak":5,"best":5,"right":5,"paid":500,"owned":[0],"hinted":false,"removed":-1,"focus":1,"history":[{"id":11,"choice":0,"correct":true,"points":70,"coins":10,"trust":3,"scan":true,"hint":true},{"id":15,"choice":0,"correct":true,"points":110,"coins":10,"trust":3,"scan":false,"hint":false},{"id":13,"choice":0,"correct":true,"points":120,"coins":13,"trust":3,"scan":false,"hint":false},{"id":29,"choice":0,"correct":true,"points":130,"coins":13,"trust":3,"scan":false,"hint":false},{"id":17,"choice":0,"correct":true,"points":140,"coins":13,"trust":3,"scan":false,"hint":false}],"plan":1,"guard":false,"bonus":0,"healed":0,"packets":[null,null,null,null,null,null,null],"pins":[]}
assert.ok(H.valid(previous))
assert.equal(H.valid({...previous,v:3}),false)
const completed=json(previous)
while(completed.phase!=='won'){
 if(completed.phase==='result')assert.ok(H.act(completed,'next'))
 else stamp(completed)
 assert.ok(H.valid(json(completed)))
}
assert.equal(completed.score,1020)
const retry=H.start(previous.seed,true,completed)
assert.deepEqual(retry.deck,previous.deck)
assert.equal(retry.score,0)
assert.equal(retry.v,2)
assert.equal(H.start(previous.seed+1,true,completed).v,3)
assert.equal(H.start(previous.seed,false,completed).v,2)
for(const r of [previous,retry,H.start(previous.seed,true)]){
 const changed=json(r)
 changed.deck.reverse()
 assert.equal(H.valid(changed),false)
}

const key='the-second-copy.v1'
function openVault(snapshot,backup){
 const map=new Map([[key,JSON.stringify(snapshot)],[key+'.previous',JSON.stringify(backup)]])
 const localStorage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)}
 const init=()=>vm.runInNewContext(fs.readFileSync(path.join(root,'storage.js'),'utf8')+'\nVault',{H,localStorage,navigator:{language:'en'},matchMedia:()=>({matches:false})})
 return {init,map}
}
const baseSave={rev:10,view:'story',story:H.start(10),daily:previous,cards:{},bests:{20261225:570},prefs:{lang:0,quick:false,early:false,sound:false,still:false}}
const latest=json(baseSave)
latest.rev++
stamp(latest.story,1)
const ending=json(require('./fixtures.cjs')[0])
assert.ok(H.act(ending,'next'))
latest.cards[1]=ending
latest.bests[20261224]=400
for(const damage of [
 d=>{d.daily.paid+=1},
 d=>{d.bests.bad=-1},
 d=>{d.cards[7]=json(ending)},
 d=>{d.cards[4]=false},
 d=>{d.prefs.sound=42}
]){
 const damaged=json(latest)
 damage(damaged)
 const {init}=openVault(damaged,baseSave)
 const v=init(),r=v.read()
 assert.equal(v.recovered,true)
 assert.deepEqual(json(r.story),latest.story)
 assert.deepEqual(json(r.daily),previous)
 assert.deepEqual(Object.keys(r.cards),['1'])
 assert.deepEqual(json(r.bests),latest.bests)
 assert.ok(H.act(r.story,'next'))
 assert.ok(v.save(r))
 assert.equal(v.available,true)
 const fresh=init(),saved=fresh.read()
 assert.equal(fresh.recovered,false)
 assert.deepEqual(json(saved),json(r))
 assert.equal(saved.story.paid,80)
 assert.equal(saved.story.pos,1)
}
// Two different damaged records across two saves. Keep the intact games
// without combining incompatible actions or transferring any payout.
const badA=json(latest),badB=json(baseSave)
badA.daily.coins++
badB.story.paid=99
const recovered=openVault(badA,badB).init().read()
assert.deepEqual(json(recovered.story),latest.story)
assert.deepEqual(json(recovered.daily),previous)
// Current Daily result advances while unrelated Story state is corrupt.
const reversed=json(latest)
reversed.view='daily'
reversed.daily=completed
reversed.story.score++
reversed.bests[20261225]=completed.score
const after=openVault(reversed,baseSave).init().read()
assert.deepEqual(json(after.daily),completed)
assert.deepEqual(json(after.story),baseSave.story)
assert.equal(after.bests[20261225],1020)
assert.equal(after.view,'daily')
console.log('Passed 4,000 date seeds. 2027 appearances 68–113 → 91–92 and maximum absence 109 → 6 days.')
console.log('Previous Daily restored and completed at 1,020 points. Same-day retry, new-day upgrade and isolated recovery passed.')

// Optional browser check against BASE with --browser. BASELINE=1 expects the
// pre-update behaviour. Only the fresh, isolated profile's local storage is set.
async function browserTest(){
 const {BASE,BROWSER='chromium',CHROMIUM,BASELINE}=process.env
 assert.ok(BASE,'Set BASE to the URL to test')
 const b=await require('playwright')[BROWSER].launch(BROWSER==='chromium'&&CHROMIUM?{executablePath:CHROMIUM}:{})
 try{
  const p=await b.newPage({viewport:{width:375,height:667},isMobile:true,hasTouch:true,locale:'en-US'})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.clock.setFixedTime(new Date('2026-12-25T11:00:00Z'))
  await p.goto(BASE,{timeout:90000})
  const install=async (snapshot,backup)=>{
   await p.evaluate(([key,d,prev])=>{
    localStorage.setItem(key,JSON.stringify(d))
    localStorage.setItem(key+'.previous',JSON.stringify(prev))
   },[key,snapshot,backup])
   await p.reload({timeout:90000})
  }
  const go=(action,num)=>p.evaluate(([a,i])=>{
   const root=document.querySelector('dialog[open]')||document
   const el=root.querySelector('[data-a="'+a+'"]'+(i==null?'':'[data-i="'+i+'"]'))
   if(!el||el.disabled)throw Error('Control unavailable '+a)
   el.click()
  },[action,num])
  const broken=json(latest)
  broken.daily.paid++
  await install(broken,baseSave)
  const recovered=await p.evaluate(()=>[run.phase,run.history.length,run.paid,run.trust])
  console.log(BROWSER,'Story after corruption of unrelated Daily payment',recovered)
  assert.deepEqual(recovered,BASELINE?['play',0,0,70]:['result',1,80,63])
  assert.match(await p.innerText('#warnings'),/recover|failed validation|restored/i)
  await install({...baseSave,view:'daily'},baseSave)
  assert.deepEqual(await p.evaluate(()=>[run.score,run.paid,run.deck]),[570,500,previous.deck])
  await go('next')
  for(let i=5;i<8;i++){
    await go('answer',await p.evaluate(()=>H.order(run).indexOf(0)))
    await go('next')
  }
  assert.deepEqual(await p.evaluate(()=>[run.score,run.phase]),[1020,'won'])
  await go('restart');await go('confirm')
  assert.deepEqual(await p.evaluate(()=>[run.v,run.deck,run.score,d.bests[run.seed]]),[2,previous.deck,0,1020])
  await p.clock.setFixedTime(new Date('2026-12-26T00:00:00Z'))
  await p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')))
  await go('daily')
  const version=await p.evaluate(()=>run.v)
  assert.equal(version,BASELINE?2:3)
  assert.deepEqual(await p.evaluate(()=>[run.seed,d.bests[20261225]]),[20261226,1020])
  assert.deepEqual(errors,[])
  console.log(BROWSER,'Published Daily resumed at 570, finished at 1020, retry preserved v2. Next day version',version)
 }finally{await b.close()}
}
if(process.argv.includes('--browser'))browserTest().catch(e=>{console.error(e);process.exitCode=1})
