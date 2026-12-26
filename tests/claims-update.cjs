'use strict'
// Content regression for the four claims-desk findings. Keep every
// proposal addressable by its original source index, including old saves.
const assert=require('node:assert/strict')
const H=require('../engine.js')
const c=H.cases
const {PAPERS,PUZZLES}=require('../papers.js')
const {act,roundTrip}=require('./routes.cjs')
const revised=[7,9,21,25,30,32]
const choose=(s,i)=>act(s,'answer',H.order(s).indexOf(i))

// A procedure cannot win solely by being a conspicuously longer answer.
// Keep the spread within 30% of the longest label in either language.
for(const n of revised)for(const l of [0,1]){
  const labels=c[n-1].choices.map(a=>a[l])
  const sizes=labels.map(a=>Array.from(a).length)
  assert.equal(new Set(labels).size,3)
  assert.ok(Math.min(...sizes)>=0.70*Math.max(...sizes),n+' '+sizes)
  if(!l)assert.ok(sizes[0]<=Math.max(...sizes.slice(1)),n+' length leak')
}
for(const l of [0,1]){
  assert.match(c[6].choices[0][l],l?/申诉.*R-6.*签发方/:/R-6.*issuer.*appeal/i)
  assert.ok(c[8].choices.every(t=>t[l].startsWith(l?'更正收件日':'Correct receipt')))
  assert.match(c[20].choices[0][l],l?/专项核查.*八份.*待审/:/Refer.*eight files open/i)
  assert.match(c[29].choices[0][l],l?/不用事先报批.*医生.*需要住院/:/No prior approval.*doctor.*needed to stay/i)
  assert.match(c[24].hint[l],l?/转诊.*就诊.*6 日.*录入/:/referral.*care.*6 Jan.*Indexing/i)
  assert.doesNotMatch(c[24].hint[l],/upload|上传/i)
  assert.match(c[24].errors[0][l],l?/18 日.*4 日.*6 日/:/18 Jan.*4 Jan.*6 Jan/)
  assert.match(c[31].choices[0][l],l?/320.*两笔.*80%/:/320.*both.*80%/)
  assert.match(c[31].choices[1][l],l?/340.*保留陪护费/:/340.*keep the guest fee/)
  assert.match(c[31].choices[2][l],l?/310.*80%.*免赔额/:/310.*80%.*deductible/)
}
const amounts=[
  Math.min(340,(600-50-100-50)*.8),
  Math.min(340,(600-100-50)*.8),
  Math.min(340,(600-50-100)*.8-50)
]
assert.deepEqual(amounts,[320,340,310])
for(const [k,amount] of amounts.entries())for(const option of c[31].choices[k])assert.ok(option.includes('$'+amount))

// Identify the records from their wording in either language. Deliberately
// use an excellent but wrong-scope document in each alternate submission.
const byFile={
  6:[[/directory.*outside/,/access log.*accepting/,/rota.*due/],[/名录.*不在/,/日志.*正常接诊/,/排班.*计划/]],
  7:[[/Stamped.*R-6 accepted/,/index.*image missing/,/note.*mentioned/],[/回执.*收 R-6/,/索引.*未匹配/,/专科记录.*提及/]],
  25:[[/Verified.*15 Dec/,/register.*17 Dec/,/booked 14 Dec/],[/核实.*15 日签发/,/登记.*17 日就诊/,/14 日办理预约/]]
}
const byBreak={
  3:[[/Complete.*all counters/,/Linked IDs by 7 Jan close/,/linked that day only/],[/4 日收件簿.*全部柜台/,/7 日收市.*全部柜台/,/仅当天/]],
  6:[[/register.*41–48.*unique/,/41–48.*v2.*v3/,/register.*31–38/],[/原始.*41 至 48.*各不相同/,/41 至 48.*v2.*v3/,/原始.*31 至 38/]],
  7:[[/Reconciled.*open IDs/,/Successor receipt.*owners/,/yesterday/],[/交接时全部未结/,/接手编号.*负责人/,/昨天/]]
}
let comparisons=0,proposals=0
function prove(s,isBreak,id,lang){
  const group=isBreak?PUZZLES:PAPERS,records=group[id-1].docs
  const rx=(isBreak?byBreak:byFile)[id][lang]
  const ids=rx.map(r=>{
    const m=records.map((line,j)=>r.test(line[lang])?j:-1).filter(x=>x>=0)
    assert.equal(m.length,1,id+' '+r)
    return m[0]
  })
  const [a,b,other]=ids
  for(const pair of [[b,a],[other,b],[a,other]]){
    const copy=roundTrip(s)
    const mark=isBreak?'pin':'mark'
    for(const record of pair)act(copy,mark,record)
    act(copy,isBreak?'submit':'verify')
    const solved=(isBreak?copy.packets:copy.checks)[id-1].correct
    assert.equal(solved,!pair.includes(other))
    assert.equal(copy.paid,s.paid)
    comparisons++
  }
}
for(const lang of [0,1]){
  const s=H.start(28101+lang)
  while(s.phase!=='won'){
    if(s.phase==='break'){
      const id=H.packetIndex(s)+1
      if(byBreak[id])prove(s,true,id,lang)
      act(s,'next',id%3)
      continue
    }
    const n=s.pos+1
    if(byFile[n])prove(s,false,n,lang)
    if(revised.includes(n)){
      for(const i of [0,1,2]){
        const fork=roundTrip(s)
        choose(fork,i)
        const last=roundTrip(fork).history.at(-1)
        assert.equal(last.choice,i)
        assert.equal(last.correct,i===0)
        assert.equal(fork.paid-s.paid,c[n-1].paid)
        assert.equal(fork.phase,'result')
        proposals++
      }
    }
    choose(s,0)
    act(s,'next')
  }
  assert.equal(s.paid,3221)
}
assert.equal(comparisons,36)
assert.equal(proposals,36)
console.log('Claims update passed. Bilingual option lengths and reasoning, 36 proposal forks, 36 document-pair checks, two full $3,221 routes.')
