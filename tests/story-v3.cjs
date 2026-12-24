'use strict'
// Runs standalone. Optionally pass paths to the two previous releases to
// generate and replay checkpoints with the actual engines that wrote them.
const assert=require('node:assert/strict')
const path=require('node:path'),fs=require('node:fs'),vm=require('node:vm')
const H=require('../engine.js'),story=require('../story.js')
const first=process.argv[2]?require(path.resolve(process.argv[2],'engine.js')):H
const second=process.argv[3]?require(path.resolve(process.argv[3],'engine.js')):H
const clone=v=>JSON.parse(JSON.stringify(v))
const src=fs.readFileSync(path.join(__dirname,'../desk.js'),'utf8')
const render=new vm.Script(src.slice(0,src.indexOf('function pop('))+
  '\n;({pagePics,sceneAt,callback,journal,history(p){detail=p;return historyPage()},zoom(p){detail=p;return zoom()},ending:()=>endingText(run),lang(z){pref.lang=z},caseAt})')
function open(s){
  assert(H.valid(s))
  return render.runInNewContext({H,...story,...require('../papers.js'),CASES:H.cases,
    Vault:{read:()=>({view:'story',story:s,cards:{},prefs:{lang:0}})},
    document:{querySelector:()=>({})},artURL:n=>'art-'+n})
}
// Stop at the next active file, after staffing if it is a shift boundary.
function advance(engine,s,count,miss=0,choice=0,staff=2){
  while(s.history.length<count){
    assert.equal(s.phase,'play')
    const answer=s.pos+1===miss?choice:0
    assert(engine.act(s,'answer',engine.order(s).indexOf(answer)))
    assert(engine.act(s,'next'))
    if(s.phase==='break')assert(engine.act(s,'next',staff))
  }
  assert(engine.valid(s))
  return s
}
const has=(html,str)=>assert(html.includes(str),'Missing '+str)
const each=(ui,f)=>{for(const z of [0,1]){ui.lang(z);f(z)}}
// The journal is a current status, even while the previous day remains
// available as a historical entry. No Wednesday facts on Tuesday evening.
const j=advance(H,H.start(23),28)
j.priorReviews=0
for(let n=28;n<=30;n++){
  advance(H,j,n)
  const ui=open(clone(j))
  each(ui,z=>{
    const summary=ui.journal().split('</aside>')[0]
    has(summary,'· '+n)
    assert.doesNotMatch(summary,/Tomorrow|明天|B8/)
    if(n===28)has(summary,z?'1 月 20 日':'20 January')
    if(n===29)has(summary,z?'已签收':'signed')
    if(n===30)has(summary,z?'临床评估':'clinical assessment')
  })
}
// V1 had no review boundary. Both Jun and Ren can now pick up their
// story without asking the player to remember dialogue absent in v1.
for(const choice of [0,1,2]){
  for(const boundary of [6,13,16,18,19,28,29]){
    let s=advance(first,first.start(31),boundary,6,choice)
    const old=open(s)
    assert.equal(s.priorReviews,boundary)
    each(old,z=>{
      const ren=old.history(5)
      assert.equal(ren.includes(z?'二十分钟':'twenty minutes'),choice===0)
      if(boundary>=13)has(old.history(12),z?'两回行李':'two bags')
    })
    for(const [p,panel] of [[18,2],[28,0]]){
      if(p<boundary)continue
      advance(H,s,p)
      const play=open(s),shown=[]
      each(play,z=>{
        const caption=play.sceneAt(s,p).beats[panel][z]
        shown.push(caption)
        has(play.pagePics(p),caption)
        has(play.zoom(4*p+panel),caption)
        if(p===18&&boundary>=13)assert.doesNotMatch(caption,/Remember|还记得/)
        if(p===28&&choice)assert.doesNotMatch(caption,/Remember|记得/)
        if(p===18&&boundary===16)has(play.callback(s,16),z?'昨晚':'Last night')
      })
      advance(H,s,p+1)
      s=clone(s)
      const replay=open(s)
      each(replay,z=>{
        has(replay.history(p),shown[z])
        has(replay.zoom(4*p+panel),shown[z])
        if(boundary===16)has(replay.callback(s,16),z?'昨晚':'Last night')
      })
    }
  }
}
// A baseline player who already passed 19 on the next release must keep
// that exact version, including the paired callback. Native v2 is unchanged.
for(const legacyCount of [0,16]){
  let s=advance(first,first.start(411),legacyCount,6,1)
  s.priorReviews=legacyCount
  advance(second,s,19,6,1)
  const ui=open(s)
  each(ui,z=>{
    has(ui.history(18),story.SCENES[18].beats[2][z])
    has(ui.callback(s,16),story.BRIDGES[3].callbacks[2][z])
  })
  advance(H,s,28)
  const next=open(clone(s))
  each(next,z=>assert.equal(next.pagePics(28).includes(z?'记得':'Remember'),!legacyCount))
}
for(const invalid of [-1,4,17,4.7,null,'old']){
  const s=advance(first,first.start(12),16)
  s.previousScenes=invalid
  open(s)
  assert.equal(s.previousScenes,16)
}
// Different mistakes on a file must produce different training copies.
// Use legal actions all the way to 04, including the perfect-run fallback.
const identities=story.PEOPLE.flatMap(([en,zh])=>['\\b'+en.split(' ')[0]+'\\b',zh])
const privateText=new RegExp([...identities,'W-184','R-6','E9','F4','E6'].join('|'))
const excerpt=(s,z)=>{
  const ui=open(clone(s))
  ui.lang(z)
  const copy=ui.ending().split('<div class="note">')[1].split('</div><hr>')[0]
  assert.doesNotMatch(copy,privateText)
  has(copy,z?'初审建议':'First recommendation')
  has(copy,z?'独立复核':'Independent review')
  return copy
}
for(const [engine,legacy] of [[H,false],[first,true],[second,false]]){
  for(let n=1;n<=32;n++){
    const copies=[new Set(),new Set()]
    for(const choice of [1,2]){
      const s=advance(engine,engine.start(1000+n),32,n,choice,1)
      if(!legacy)s.priorReviews=0
      assert.equal(H.finale(s),4)
      const ui=open(s)
      const c=ui.caseAt(s,n-1)
      for(const z of [0,1]){
        const text=excerpt(s,z)
        has(text,z?'更正原因':'Why it changed')
        if(!privateText.test(c.choices[choice][z]))has(text,c.choices[choice][z])
        if(!privateText.test(c.errors[choice-1][z])&&!/P[38]/.test(c.errors[choice-1][z]))has(text,c.errors[choice-1][z])
        assert.equal(text,excerpt(clone(s),z))
        copies[z].add(text)
      }
    }
    assert.deepEqual(copies.map(set=>set.size),[2,2])
  }
}
const perfect=advance(H,H.start(900),32,0,0,1)
for(const z of [0,1]){
  const copy=excerpt(perfect,z)
  has(copy,H.cases[26].choices[0][z])
  assert.doesNotMatch(copy,/Why it changed|更正原因/)
}
console.log('Passed dated journal, old and mixed-version callbacks, reload and enlarged panels, all 64 corrections and perfect training fallback in EN and ZH.')
