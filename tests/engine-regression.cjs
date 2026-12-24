'use strict'
// Run with node tests/engine-regression.cjs. No external dependencies.
const assert=require('node:assert/strict')
const H=require('../engine.js')
function move(s,action,i){
  assert.ok(H.act(s,action,i),action+' failed at '+s.pos)
  assert.ok(H.valid(JSON.parse(JSON.stringify(s))))
}
function play(s,correct=true){
  move(s,'answer',H.order(s).indexOf(correct?0:1))
  move(s,'next')
}
function until(s,n){
  while(s.pos<n){
    if(s.phase==='break')move(s,'next',1)
    else play(s)
  }
}
function locked(s,i){
  const before=JSON.stringify(s)
  assert.equal(H.canBuy(s,i),false)
  assert.equal(H.act(s,'buy',i),false)
  assert.equal(JSON.stringify(s),before)
}

// Every pattern of first-shift choices reaches the first staffing decision.
// The free-hint and reduced-penalty window closes before the fifth file.
for(let bits=0;bits<16;bits++){
  const game=H.start()
  let correct=0
  for(let i=0;i<4;i++){
    const good=!!(bits&(1<<i)),streak=game.streak
    assert.equal(H.freeHint(game),true)
    move(game,'hint')
    play(game,good)
    const entry=game.history.at(-1)
    assert.equal(entry.trust,good?3:-7)
    assert.equal(entry.points,good?100+10*streak:0)
    if(good)correct++
  }
  assert.equal(game.phase,'break')
  assert.equal(game.trust,42+10*correct)
  move(game,'next',2)
  assert.equal(H.freeHint(game),false)
  const alternate=structuredClone(game)
  move(game,'hint')
  play(game)
  assert.equal(game.history.at(-1).points,70+10*alternate.streak)
  play(alternate,false)
  assert.equal(alternate.history.at(-1).trust,-17)
}
// Verify a reachable three-upgrade route for every UTC date in ten years.
// Buy two tools before case five. Defer one for a category yet to appear.
for(const d=new Date('2024-01-01');d.getUTCFullYear()<2034;d.setUTCDate(d.getUTCDate()+1)){
  const daily=H.start(Number(d.toISOString().slice(0,10).replaceAll('-','')),true)
  until(daily,4)
  const defer=H.current(daily).cat==='review'?1:2
  for(const i of [0,1,2])if(i!==defer)move(daily,'buy',i)
  assert.equal(daily.owned.length,H.crewTarget(daily)-1)
  play(daily)
  move(daily,'buy',defer)
  assert.equal(daily.owned.length,H.crewTarget(daily))
}
const story=H.start()
until(story,12)
for(const i of [0,1,2])move(story,'buy',i)
assert.equal(story.owned.length,H.crewTarget(story)-1)
move(story,'buy',3)
assert.equal(story.owned.length,H.crewTarget(story))

// Coaching still grants a scan. The follow-on upgrade cannot activate in
// Daily. Inserting a purchase into the ledger without a matching transition fails.
const late=H.start(20261224,true)
until(late,6)
move(late,'buy',8)
assert.equal(late.focus,2)
assert.ok(late.coins>=70)
assert.ok(H.futureOnly(late,9))
locked(late,9)
const invalid={...late,coins:late.coins-70,used:late.used+70,owned:[8,9]}
assert.equal(H.valid(invalid),false)
assert.equal(H.valid({...invalid,guard:true}),false)

// A purchase at the break before the final shift still protects exactly
// one miss. A purchase after that break would have no effect.
const shift=H.start()
until(shift,27)
play(shift)
assert.equal(shift.phase,'break')
move(shift,'buy',8)
const last=structuredClone(shift)
move(last,'next',1)
locked(last,9)
assert.ok(H.canBuy(shift,9))
move(shift,'buy',9)
assert.equal(shift.guard,false)
move(shift,'next',1)
assert.equal(shift.guard,true)
play(shift,false)
assert.equal(shift.history.at(-1).trust,-10)
assert.equal(H.valid({...shift,guard:true}),false)
play(shift,false)
assert.equal(shift.history.at(-1).trust,-17)
play(shift)
assert.equal(shift.pos,31)
locked(shift,3) // No integrity cases left.
locked(shift,10) // No time to reach a qualifying streak.
assert.ok(H.canBuy(shift,0)) // The last file is a payment.

// Reject fabricated streaks, scan allowances, shields and document states.
const first=H.start()
play(first)
for(const change of [{streak:39,best:39,guard:true},{streak:39},{best:39},
  {guard:true},{focus:3},{plan:1},{pins:[0]}]){
  assert.equal(H.valid({...first,...change}),false)
}
until(first,3)
play(first)
move(first,'pin',0)
move(first,'pin',1)
move(first,'submit')
assert.equal(H.valid({...first,pins:[1,3]}),false)
move(first,'next',2)
move(first,'scan')

// The introduction gates an early scan and shopping. Early reveal is optional,
// and switching it off must preserve a purchase already made.
const tools=H.start()
for(let at=0;at<13;at++){
  const n=at<3?0:at<4?4:at<8?6:at<12?10:12
  assert.equal(H.upgrades.filter((_,i)=>H.unlocked(tools,i)).length,n)
  if(at===2)locked(tools,0)
  if(at<2)assert.equal(H.act(tools,'scan'),false)
  if(at===2)move(tools,'scan')
  if(at===3)assert.equal(H.act(tools,'scan'),false)
  play(tools)
  if(tools.phase==='break')move(tools,'next',2)
}
const early=H.start()
early.early=true
move(early,'scan')
play(early);play(early)
move(early,'buy',0)
early.early=false
assert.ok(H.valid(early))
assert.ok(H.unlocked(early,0))
assert.ok(!H.canBuy(early,0))
assert.deepEqual(H.upgrades.map(x=>x.cost),[30,35,35,40,55,55,60,55,45,70,50,75])
assert.deepEqual(H.upgrades.map(x=>x.need),[-1,-1,-1,-1,0,1,2,3,-1,8,-1,10])

// After a scan on the last payment, the calculator is still a valid
// prerequisite only if the specialist can be purchased and used now.
const lastPay=H.start()
until(lastPay,31)
move(lastPay,'scan')
locked(lastPay,3)
locked(lastPay,7)
locked(lastPay,8)
move(lastPay,'buy',0)
move(lastPay,'buy',4)
move(lastPay,'buy',10)
move(lastPay,'buy',11)
play(lastPay)
assert.equal(lastPay.history.at(-1).points,280)
for(let i=0;i<12;i++)locked(lastPay,i)
// Search legal purchases at earlier points to exercise the low-budget route.
const low=H.start()
for(let i=0;i<7;i++){
  if(i)move(low,'next',2)
  for(let j=0;j<4;j++)play(low)
  for(const id of [2,6,3,7,1,5,8,9])if(H.canBuy(low,id))move(low,'buy',id)
}
move(low,'next',2)
play(low);play(low);play(low)
move(low,'scan')
assert.ok(low.coins>=30&&low.coins<85,low.coins)
locked(low,0)

// The only mistake guard stacks with the Evidence reduction on the first
// mistake. It expires for this shift after one use, then renews.
const stacking=H.start()
until(stacking,15)
play(stacking)
for(const id of [2,8,9])move(stacking,'buy',id)
move(stacking,'next',1)
play(stacking);play(stacking);play(stacking,false);play(stacking,false)
assert.deepEqual(stacking.history.slice(-2).map(x=>x.trust),[-2,-17])
move(stacking,'next',1)
play(stacking,false)
assert.equal(stacking.history.at(-1).trust,-10)

// A surviving single point allows a new choice. At zero the reviewer has
// already settled the case, and finishing the shift never heals a loss.
const thin=H.start()
for(let f=1;f<=17;f++){
  if(thin.phase==='break')move(thin,'next',1)
  play(thin,f>=5&&f<=13)
}
assert.equal(thin.trust,1)
assert.equal(thin.phase,'play')
const survives=structuredClone(thin)
play(survives)
assert.equal(survives.trust,4)
move(thin,'answer',H.order(thin).indexOf(2))
assert.equal(thin.trust,0)
assert.equal(thin.phase,'result')
assert.equal(H.finale(thin),null)
move(thin,'next')
assert.equal(H.finale(thin),8)
const fatal=H.start()
for(let f=1;f<=12;f++){
  if(f>1&&f%4===1)move(fatal,'next',1)
  play(fatal,![1,5,9].includes(f))
}
assert.equal(fatal.trust,56)
move(fatal,'buy',2);move(fatal,'buy',6)
move(fatal,'next',1)
for(let i=0;i<4;i++)play(fatal,false)
assert.equal(fatal.phase,'lost')
assert.equal(fatal.healed,0)
assert.equal(fatal.bonus,0)
assert.equal(fatal.trust,0)

// An earned badge survives a later dip in trust. Daily has its own thresholds.
for(const daily of [false,true]){
  const x=H.start(20270101,daily)
  assert.deepEqual(H.badges(x),Array(7).fill(false))
  play(x)
  assert.deepEqual(H.badges(x),[true,false,false,false,false,false,false])
  until(x,4)
  const defer=H.current(x).cat==='review'?1:2
  for(const i of [0,1,2])if(i!==defer)move(x,'buy',i)
  if(daily)play(x)
  else until(x,8)
  move(x,'buy',defer)
  if(!daily)move(x,'buy',3)
  while(x.phase!=='won'){
    if(x.phase==='break')move(x,'next',1)
    else play(x)
  }
  assert.deepEqual(H.badges(x),Array(7).fill(true))
}
const assisted=H.start(20270101,true)
move(assisted,'hint');play(assisted)
until(assisted,7);play(assisted)
assert.equal(H.badges(assisted)[2],false)
const peak=H.start()
until(peak,10)
play(peak,false)
assert.equal(peak.trust,83)
assert.equal(H.badges(peak)[5],true)

// Every mutable game field is checked by replay, even if superficially plausible.
for(const field of ['trust','score','best','right','paid','earned','coins','used','focus','peak','healed','bonus']){
  assert.equal(H.valid({...peak,[field]:peak[field]+1}),false)
}
for(const log of [null,[],[null],[['answer',3]],[['next']],[['pin',0]],peak.log.slice(1),peak.log.concat([['hint']])])
  assert.equal(H.valid({...peak,log}),false)
assert.equal(H.valid({...peak,route:peak.route.map(()=>0)}),false)
assert.equal(H.valid({...peak,owned:[0],used:30,coins:peak.coins-30}),false)
assert.equal(H.valid({...peak,early:1}),false)
console.log('Passed 16 openings, daily badge reachability over 3,653 dates, unlocks, trust boundaries, guards, badges, late purchases, replay validation.')

// Maximum even before scan and cost constraints is 32*4 + 28 + 7*2 + 12
// committed actions. Pending paper changes are saved outside the journal.
const heavy=H.start(20270113)
heavy.early=true
while(heavy.phase!=='won'){
  if(heavy.phase==='result'){move(heavy,'next');continue}
  if(heavy.phase==='break'){
    move(heavy,'pin',1);move(heavy,'pin',0);move(heavy,'submit')
  }
  for(const i of [3,10,8,9,0,1,5,7,2,4,6,11])if(H.canBuy(heavy,i))move(heavy,'buy',i)
  if(heavy.phase==='break'){move(heavy,'next',1);continue}
  move(heavy,'hint')
  if(H.freeScan(heavy)||heavy.focus)move(heavy,'scan')
  if(heavy.pos>=4){
    const len=heavy.log.length
    for(let i=0;i<10;i++)move(heavy,'mark',1)
    assert.equal(heavy.log.length,len)
    move(heavy,'mark',1);move(heavy,'mark',0);move(heavy,'verify')
  }
  move(heavy,'answer',H.order(heavy).indexOf(0))
}
heavy.early=false
assert.ok(H.valid(heavy))
assert.equal(heavy.owned.length,12)
assert.equal(heavy.used,605)
assert.equal(heavy.log.length,177)
assert.equal(heavy.paid,3221)
console.log('Full 12-upgrade run with 177 committed entries recovered after 280 additional paper toggles.')
