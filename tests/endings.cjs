'use strict'
// Run with node tests/endings.cjs. All endings use ordinary, legal play.
const assert=require('node:assert/strict')
const H=require('../engine.js')
const {run,routes,mixed,roundTrip,act}=require('./routes.cjs')
const fixtures=require('./fixtures.cjs')
for (const [id,result] of fixtures.entries()){
  const copy=roundTrip(result)
  assert.equal(copy.phase,'result')
  assert.equal(H.finale(copy),null)
  act(copy,'next')
  assert.equal(H.finale(copy),id+1)
}
for(const seed of [1,2,37,20261224]){
  for(const [k,args] of routes.entries()){
    const ending=k+1
    const state=run({seed,...args})
    const saved=roundTrip(state)
    assert.equal(H.finale(state),ending)
    assert.equal(H.finale(saved),ending)
    assert.deepEqual(saved,state)
    assert.equal(H.act(state,'next'),false)
    if(state.phase==='won')assert.equal(state.paid,3221)
    if(seed===1)console.log(ending,state.history.length+' files',state.right+' correct',state.trust+' trust')
  }
}

// Near misses, priority, and the exact early/late loss boundary.
for(const [args,want] of [
  [{...routes[7],failAfter:9},7],
  [{solved:5,misses:[32]},2],
  [{solved:5,misses:[31]},1],
  [{solved:5,misses:[1,2,3,4]},2],
  [{solved:5,plans:Array(7).fill(0)},2],
  [{solved:4,misses:[4,8,12]},6],
  [{solved:3},6],
  [{...routes[2],misses:[30,31,32]},6],
  [{...routes[3],misses:[1,5,9,13,17,21,25]},6],
  [{...routes[4],buy:3},6],
  [{...routes[4],plans:mixed},6]
])assert.equal(H.finale(run(args)),want)
assert.equal(run(routes[7]).history.length,16)
assert.equal(run(routes[6]).history.length,7)
const loss32=run({plans:Array(7).fill(2),failAfter:26,solved:7})
assert.equal(loss32.history.length,32)
assert.equal(loss32.paid,3221)
assert.equal(loss32.history.at(-1).correct,false)
assert.equal(H.finale(loss32),8)
assert.equal(loss32.bonus,0)
assert.equal(loss32.healed,0)
assert.equal(H.finale(run({plans:Array(7).fill(0),solved:7})),2)
assert.equal(H.finale(run({plans:[2,2,2,2,0,1,2],buy:4,solved:5})),1)
assert.equal(H.finale(run({plans:Array(7).fill(1),solved:4})),2)

// Share prefixes, then resume each of the three choices from an independent
// serialized checkpoint. Each leaf is a complete 32-file perfect campaign.
function sweep(solve,invest){
  const start=H.start(107)
  const seen=new Set(),outcomes={}
  function visit(s,plans){
    assert.equal(s.phase,'play')
    assert.equal(s.pos,4*plans.length)
    for(let i=0;i<4;i++){
      assert.ok(H.act(s,'answer',H.order(s).indexOf(0)))
      assert.ok(H.act(s,'next'))
    }
    assert.ok(H.valid(s))
    assert.deepEqual(H.path(s),plans)
    if(plans.length<7){
      assert.equal(s.phase,'break')
      if(solve){
        act(s,'pin',0)
        act(s,'pin',1)
        act(s,'submit')
      }
      if(invest&&plans.length===2){
        for(const id of [0,1,2,3])act(s,'buy',id)
      }
      for(const id of [0,1,2]){
        const next=roundTrip(s)
        act(next,'next',id)
        visit(next,plans.concat(id))
      }
      return
    }
    const code=plans.join('')
    assert.ok(!seen.has(code))
    seen.add(code)
    assert.equal(s.phase,'won')
    assert.equal(s.history.length,32)
    assert.equal(s.trust,100)
    assert.equal(s.paid,3221)
    assert.equal(s.score,4650)
    const counts=[0,1,2].map(id=>plans.filter(choice=>choice===id).length)
    assert.deepEqual(H.storyStats(s),{plans:counts,packets:solve?7:0,integrity:8})
    assert.equal(s.earned,500+15*counts[1]+(solve?56:0))
    assert.equal(s.used,invest?140:0)
    assert.equal(s.coins,s.earned-s.used)
    const expected=solve?(new Set(plans).size===3?1:2):
      counts[0]>=4?3:counts[1]>=4?4:counts[2]>=4&&invest?5:6
    const actual=H.finale(roundTrip(s))
    assert.equal(actual,expected,code)
    outcomes[actual]=(outcomes[actual]||0)+1
  }
  visit(start,[])
  assert.equal(seen.size,3**7)
  // Each majority appears in 35×8 + 21×4 + 7×2 + 1 orders. Inclusion-
  // exclusion gives 3^7 − 3×2^7 + 3 orders using every priority.
  assert.deepEqual(outcomes,solve?{1:1806,2:381}:
    invest?{3:379,4:379,5:379,6:1050}:
    {3:379,4:379,6:1429})
  console.log(seen.size+' priority orders',{solve,invest,outcomes})
}
sweep(false,false)
sweep(false,true)
sweep(true,true)

const finished=run()
const copy=H.path(finished)
copy[0]=2
assert.deepEqual(finished.route,mixed)
for(const route of [null,{},[],mixed.slice(1),[...mixed,0],[0,-1,0,0,1,1,0],[0,1,2,3,0,1,0],[0,1,2,0,1,2,1]]){
  assert.equal(H.valid({...finished,route}),false)
}

for(const failAfter of [0,Infinity]){
  const daily=run({daily:true,failAfter})
  assert.equal(H.finale(daily),null)
  assert.equal('route' in daily,false)
  assert.deepEqual(H.path(daily),[])
  assert.equal(H.valid({...daily,route:[]}),false)
}
console.log('Passed eight endings, priorities, save and reload, loss boundaries and Daily isolation.')

