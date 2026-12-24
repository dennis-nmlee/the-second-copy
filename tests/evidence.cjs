'use strict'
const assert=require('node:assert/strict')
const H=require('../engine.js')
const {PAPERS,PUZZLES}=require('../papers.js')
const {act,roundTrip:clone}=require('./routes.cjs')
const textPair=t=>{
  assert.ok(Array.isArray(t)&&t.length===2&&t.every(x=>typeof x==='string'&&x.trim().length))
  assert.match(t[0],/[A-Za-z]/)
  assert.match(t[1],/\p{Script=Han}/u)
  const values=x=>(x.match(/\$\d+(?:\.\d+)?/g)||[]).sort()
  assert.deepEqual(values(t[0]),values(t[1]),t.join(' | '))
}
assert.equal(PAPERS.length,32)
assert.deepEqual(PAPERS.slice(0,4),[null,null,null,null])
assert.equal(PUZZLES.length,7)
// Independent source fingerprints. Look up the actual decisive records in
// the authored set before enumerating slots, rather than just checking IDs.
const sourceKeys=[
  [/breakdown.*320.*eligible/i,/deductible ledger.*20/i],
  [/directory.*Elm.*outside/,/access log.*both.*09:00/],
  [/W-184.*R-6 accepted/,/W-184.*R-6 image missing/],
  [/G8.*P8.*220/,/G8.*P3.*120/],
  [/Attendance.*day 30/,/Cover schedule.*day 31/],
  [/declaration.*Kora/,/opinion.*H10.*unrelated/],
  [/I11.*29 Dec 2026/,/2026 closing.*65/],
  [/G8.*220 cancelled/,/Signed.*G8-R.*P3.*120/],
  [/receipt J13.*250/,/intake J13.*missing/],
  [/certificate.*31 Dec/,/endorsement.*1 Jan/],
  [/Alert L15.*listed/,/check L15.*70.*match/],
  [/ledger.*21 Dec.*160/,/ledger.*22 Dec.*60/],
  [/Final bill.*600/,/remittance.*450 settled/],
  [/Signed.*D18.*cash/,/Discharge.*D18.*three/],
  [/opinion.*J13.*necessary/,/J13.*250.*30/],
  [/E9.*90.*F4.*40/,/settlement.*F4 paid.*40/],
  [/eight members.*B8.*timestamp/,/B8.*unresolved/],
  [/E6.*5 Jan.*11 Jan/,/E6.*50 deducted/],
  [/K23.*500.*100.*400/,/K23.*deductible.*40/],
  [/H24.*31 Dec.*year one/,/H24.*Kora.*reason blank/],
  [/Verified.*R-6.*15 Dec/,/Specialist.*17 Dec.*140/],
  [/Signed.*V1.*60/,/Signed.*V2.*75/],
  [/I11.*180.*65/,/correction.*E9.*2026.*90/],
  [/Verified.*H24.*1 Jan/,/H24.*210.*linked/],
  [/network log.*closed.*no alternative/,/outside register.*15:00.*200/],
  [/certificate.*J30.*emergency verified/,/register.*J30.*necessity.*pending/],
  [/Signed.*B8.*110.*L31/,/inventory.*B8.*seven/],
  [/Signed.*600.*50 guest/,/remittance.*100 paid/],
  [/Itemised clinic.*reference/,/Payment receipt.*same reference/],
  [/counter stub.*W-092.*4 Jan/,/Index log.*W-092.*7 Jan/],
  [/Complete.*4 Jan.*all counters.*IDs/,/Linked IDs.*4 Jan.*all counters/],
  [/Sealed dispatch.*C17.*405/,/Depot.*countersigned C17.*405/],
  [/counter copy.*W-184.*R-6/,/manifest.*C17.*W-184.*R-6/],
  [/register.*unique source/,/Versioned export.*repeated B8/],
  [/Reconciled.*inventory.*open IDs/,/Successor.*accepted open IDs.*owners/]
]
const count={inspection:0,puzzle:0}
const questions=[new Set(),new Set()]
const sourceCount=[new Set(),new Set()]
for(const [i,set] of [...PAPERS.slice(4),...PUZZLES].entries()){
  const {q,docs,why}=set
  ;[q,why,...docs].forEach(textPair)
  assert.equal(docs.length,i<8?4:i<20?5:i<28?6:4)
  for(const [key,rx] of sourceKeys[i].entries()){
    const matches=docs.map((t,j)=>rx.test(t[0])?j:-1).filter(j=>j>=0)
    assert.deepEqual(matches,[key],q[0]+' / '+rx)
  }
  for(const lang of [0,1]){
    assert.equal(new Set(docs.map(d=>d[lang])).size,docs.length)
    assert.ok(!questions[lang].has(q[lang]))
    questions[lang].add(q[lang])
    if(i<28)for(const d of docs)sourceCount[lang].add(d[lang])
  }
}
assert.deepEqual(sourceCount.map(x=>x.size),[140,140])
assert.equal(PAPERS.filter(Boolean).flatMap(s=>s.docs).length,140)
assert.equal(PUZZLES.flatMap(s=>s.docs).length,28)

function deny(s,action,i){
  const before=clone(s)
  assert.equal(H.act(s,action,i),false)
  assert.deepEqual(s,before)
}
function solve(s,isBreak,a,b){
  const select=isBreak?'pin':'mark'
  const send=isBreak?'submit':'verify'
  act(s,select,a);act(s,select,b);act(s,send)
}
function check(start,isBreak){
  const select=isBreak?'pin':'mark'
  const send=isBreak?'submit':'verify'
  const kind=isBreak?'puzzle':'inspection'
  const selected=isBreak?'pins':'marks'
  const table=isBreak?'packets':'checks'
  const p=isBreak?H.packetIndex(start):start.pos
  const set=(isBreak?PUZZLES:PAPERS)[p]
  const layout=isBreak?H.papers:H.slips
  const order=layout(start)
  assert.deepEqual(order,layout(clone(start)))
  assert.deepEqual(order.slice().sort(),set.docs.map((_,i)=>i))
  deny(start,send);deny(start,select,-1);deny(start,select,order.length)
  const undone=clone(start)
  act(undone,select,0)
  act(undone,select,1)
  act(undone,select,0)
  assert.deepEqual(undone[selected],[1])
  act(undone,select,1)
  assert.deepEqual(undone,start)
  // Stamp/advance with a half-selected pair. The selection expires and
  // never confers a reward. Attempting to finish after moving is illegal.
  const skip=clone(start)
  act(skip,select,1)
  if(isBreak)act(skip,'next',1)
  else act(skip,'answer',H.order(skip).indexOf(0))
  assert.equal(skip[table]?.[p]??null,null)
  assert.equal(skip[selected]?.length||0,0)
  deny(skip,select,0)
  deny(skip,send)
  const solutions=[0,0]
  for(const lang of [0,1]){
    // Follow displayed, localized records back to their source positions.
    const labels=order.map(i=>set.docs[i][lang])
    const ids=labels.map(text=>set.docs.findIndex(t=>t[lang]===text))
    assert.deepEqual(order,ids)
    for(const a of ids)for(const b of ids){
      if(a===b)continue
      const s=clone(start)
      act(s,select,a)
      deny(s,send)
      const interrupted=clone(s)
      act(interrupted,select,b)
      deny(interrupted,select,ids.find(x=>x!==a&&x!==b))
      const submitted=clone(interrupted)
      act(submitted,send)
      const loaded=clone(submitted)
      assert.ok(H.valid(loaded))
      const correct=(a===1&&b===0)||(a===0&&b===1)
      const gain=correct&&!isBreak?Math.min(2,100-start.trust):0
      const budget=correct&&isBreak?8:0
      if(correct)solutions[lang]++
      assert.deepEqual(loaded[table][p],{ids:[a,b],correct,...(isBreak?{}:{gain})})
      assert.equal(loaded.trust,start.trust+gain)
      assert.equal(loaded.coins,start.coins+budget)
      assert.equal(loaded.earned,start.earned+budget)
      for(const field of ['score','used','right','paid','streak','best','focus'])assert.equal(loaded[field],start[field])
      deny(loaded,send)
      deny(loaded,select,a)
      const forged=clone(loaded)
      forged[table][p].correct=!correct
      assert.equal(H.valid(forged),false)
      const duplicate=clone(loaded)
      duplicate.log.push(duplicate.log.at(-1))
      assert.equal(H.valid(duplicate),false)
      count[kind]++
    }
  }
  assert.deepEqual(solutions,[2,2])
}

const story=H.start(20270111)
for(let p=0;p<32;p++){
  if(story.phase==='break'){
    check(story,true)
    solve(story,true,1,0)
    act(story,'next',1)
  }
  if(p<4){deny(story,'mark',0);deny(story,'verify')}
  else {
    check(story,false)
    solve(story,false,0,1)
  }
  act(story,'answer',H.order(story).indexOf(0))
  deny(story,'mark',1);deny(story,'verify')
  act(story,'next')
}
assert.equal(count.inspection,288*2*2)
assert.equal(count.puzzle,42*2*2)
assert.equal(story.phase,'won')
assert.equal(story.paid,3221)
assert.equal(story.checks.filter(x=>x?.correct).length,28)
assert.equal(H.storyStats(story).packets,7)
assert.equal(H.finale(story),2)
assert.equal(story.earned,500+7*8+7*15)

// Reach 98, 99 and 100 by ordinary choices and prove the exact cap gain.
for(const t of [98,99,100]){
  const s=H.start()
  const correct=()=>{act(s,'answer',H.order(s).indexOf(0));act(s,'next')}
  for(let i=0;i<4;i++)correct()
  act(s,'next',0)
  if(t===98){
    for(let i=0;i<2;i++){solve(s,false,1,0);correct()}
  }else if(t===99){
    solve(s,false,1,0)
    for(let i=0;i<3;i++)correct()
  }else {
    for(let i=0;i<4;i++)correct()
    act(s,'next',0)
    assert.equal(H.storyStats(s).plans[0],2)
  }
  assert.equal(s.trust,t)
  solve(s,false,1,0)
  assert.equal(s.trust,100)
  assert.equal(s.checks[s.pos].gain,100-t)
}
const daily=H.start(20270120,true)
while(daily.phase!=='won'){
  for(const action of ['mark','verify','pin','submit'])deny(daily,action,0)
  if(daily.phase==='play')act(daily,'answer',H.order(daily).indexOf(0))
  else act(daily,'next',1)
}
console.log('Checked 288 inspection pairs and 42 break pairs, both orders in each language.',count)
console.log('Distinct record strings for 140 inspection positions',sourceCount.map(x=>x.size))
