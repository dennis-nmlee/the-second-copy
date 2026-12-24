'use strict'
// Scripted play, using exactly the same transitions as the UI. File numbers
// in the scripts start at 1. A miss selects the first unsupported proposal.
const H=require('../engine.js')
const assert=require('node:assert/strict')
const mixed=[0,1,2,0,1,2,0]
const routes=[
  {solved:5,misses:[1,2,3]},
  {solved:4,misses:[4,8]},
  {plans:[0,0,0,0,1,1,1]},
  {plans:[1,1,1,1,0,2,2],misses:[1,5,9,13,17,21]},
  {plans:[2,2,2,2,1,1,1],buy:4},
  {},
  {failAfter:0},
  {plans:Array(7).fill(2),failAfter:10}
]
const roundTrip=s=>JSON.parse(JSON.stringify(s))
function act(s,action,i){
  assert.ok(H.act(s,action,i),action+' failed at file '+(s.pos+1))
  assert.ok(H.valid(roundTrip(s)),'Save rejected at file '+(s.pos+1))
}
function run({seed=1,daily=false,plans=mixed,solved=0,buy=0,misses=[],failAfter=Infinity}={},beforeNext=false){
  let s=H.start(seed,daily)
  while(s.phase!=='won'&&s.phase!=='lost'){
    assert.equal(H.finale(s),null)
    if(s.phase==='break'){
      const at=H.packetIndex(s)
      if(at<solved){
        act(s,'pin',0)
        act(s,'pin',1)
        act(s,'submit')
      }
      while(s.owned.length<buy&&H.canBuy(s,s.owned.length))act(s,'buy',s.owned.length)
      act(s,'next',plans[at])
      if(!daily){
        assert.equal(H.path(s).length,at+1)
        assert.equal(H.path(s).at(-1),plans[at])
      }
    }else{
      const wrong=s.pos>=failAfter||misses.includes(s.pos+1)
      act(s,'answer',H.order(s).indexOf(wrong?1:0))
      assert.equal(H.finale(s),null)
      if(beforeNext&&(s.trust===0||s.pos===s.deck.length-1))return roundTrip(s)
      act(s,'next')
    }
    s=roundTrip(s)
  }
  return s
}
module.exports={run,routes,mixed,roundTrip,act}
