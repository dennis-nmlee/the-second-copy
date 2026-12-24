'use strict'
// Replay first recommendations, including both types of correction. Narrative
// callbacks can only rely on information each of those routes has received.
const assert=require('node:assert/strict')
const H=require('../engine.js')
const {SCENES,BRIDGES,ENDS}=require('../story.js')
const {PUZZLES}=require('../papers.js')
const {act,roundTrip,run,routes}=require('./routes.cjs')
function route(choice,staff){
  let s=H.start(973+choice)
  while(s.phase!=='won'){
    assert.notEqual(s.phase,'lost')
    if(s.phase==='break')act(s,'next',staff) // skip every optional puzzle
    else{
      const answer=[6,7,13,25,29].includes(s.pos+1)?choice:0
      act(s,'answer',H.order(s).indexOf(answer))
      s=roundTrip(s)
      act(s,'next')
    }
  }
  assert.equal(s.paid,3221)
  return s
}
for(const choice of [0,1,2])for(const staff of [0,1,2]){
  const save=route(choice,staff)
  const rec=save.history
  for(const f of [6,7,13,25,29])assert.equal(rec[f-1].choice,choice)
  for(const zh of [0,1]){
    const intro=f=>SCENES[f-1].beats.map(a=>a[zh]).join(' ')
    const result=f=>SCENES[f-1].out[rec[f-1].choice][zh]
    const after=f=>SCENES[f-1].after[zh]
    const recap=k=>BRIDGES[k-1].recap[+!rec[BRIDGES[k-1].file-1].correct][zh]
    const callback=k=>BRIDGES[k-1].callbacks[save.route[k-1]][zh]
    // Ren must mention the saving before any choice, even on a correction.
    for(const f of [6,29])assert.match(intro(f),zh?/二十分钟/:/twenty minutes/)
    // Yan's time off is at stake before the appeal is decided. Her pen
    // crosses the form out in every outcome independently of staffing.
    assert.match(intro(7),zh?/四点.*请.*假/:/after four.*morning off/i)
    assert.match(intro(25),zh?/四点.*第三声.*请假单/:/after four.*third ring.*leave form/i)
    assert.match(result(25),zh?/明早不用请假了.*划/:/tomorrow.*(?:stroke|strikes|crosses)/i)
    // A present delivery and last week's signed carton are different.
    assert.match(after(4),zh?/新来.*签名.*叹/:/fresh delivery.*signature.*sigh/)
    assert.match(after(17),zh?/1 月 4 日.*叹气.*两个签名.*C17.*405.*17 份.*分拣日志/:/4 January.*sighed.*Two signatures.*C17.*405.*17 packets.*routing log/)
    for(const doc of PUZZLES[3].docs.slice(0,2))assert.match(doc[zh],/C17.*405/)
    assert.doesNotMatch(after(17),/W-184|R-6/)
    assert.match(after(18),/W-184.*R-6/)
    // Jun's request leaves Thursday, reaches ward records Friday, and
    // his wife's recollection is grounded in a prior conversation.
    assert.match(intro(13),zh?/爱人.*椅子/:/wife.*chair/)
    assert.match(recap(4),zh?/医院.*信封/:/envelope/)
    assert.doesNotMatch(recap(4),zh?/病区收到/:/ward received/i)
    assert.match(callback(4),(zh?[/家属.*病区/,/病区.*延住记录/,/收发室.*早班.*档案室/]:[/family.*ward/,/ward.*extension note/,/mailroom.*ward records.*morning/])[staff])
    assert.match(intro(19),zh?/病区记录.*记得那把椅子/:/ward note.*Remember that chair/)
  }
}
// Only legal routes establish the two epilogues used here.
for(const id of [2,5]){
  const saved=roundTrip(run(routes[id-1]))
  assert.equal(H.finale(saved),id)
  const [en,zh]=ENDS[id-1].text
  assert.match(en,/temporary desk closes/i)
  assert.match(zh,/临时柜台撤了/)
  if(id===2){
    assert.match(en,/earlier batches.*4 January/)
    assert.match(zh,/更早的批次.*1 月 4 日/)
    assert.doesNotMatch(en,/January count is settled/)
  }else{
    assert.match(en,/You lead.*central unit.*independent second examiner/)
    assert.match(zh,/你调到中央组带班.*独立复核席/)
  }
}
console.log('Story updates passed. Nine complete routes in both languages, five continuity checks and two legal epilogues.')
