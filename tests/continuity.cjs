'use strict'
// Independent chronology checks and returned records. CSV fields are one physical line
// each, quoted with doubled quotes under RFC 4180.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const H=require('../engine.js')
const {run}=require('./routes.cjs')
const {PEOPLE,SCENES,BRIDGES,ENDS}=require('../story.js')
const {cases}=H
const numbered=[1,2,3,4,3,5,6,7,1,8,9,7,10,11,12,2,5,4,10,9,12,1,11,8,6,4,9,8,5,10,12,1]
const code={pay:'P',terms:'C',review:'E',integrity:'I'}
assert.equal(cases.map(c=>code[c.cat]).join(''),'PCEIPCEICEPIECIPPCEIICPEEIPCCEIP')
assert.deepEqual(cases.map(c=>c.avatar+1),numbered)
assert.equal(PEOPLE.length,12)
assert.equal(SCENES.length,32)
assert.equal(BRIDGES.length,7)
assert.equal(ENDS.length,8)
const dates=[11,12,13,14,15,18,19,20]
const hours=ms=>ms/3600000
const day=(a,b)=>hours(Date.parse(a)-Date.parse(b))/24
const money=x=>[...new Set(x.match(/\$\d+(?:\.\d+)?/g)||[])].sort()
function bilingual(pair){
  assert.ok(Array.isArray(pair)&&pair.length===2&&pair.every(x=>typeof x==='string'&&x.trim().length>0))
  assert.match(pair[1],/\p{Script=Han}/u)
  assert.deepEqual(money(pair[0]),money(pair[1]),pair.join(' | '))
}
function csv(line){
  const result=[]
  let field='',inQuotes=false
  for(let i=0;i<line.length;i++){
    const c=line[i]
    if(c==='"'){
      if(inQuotes&&line[i+1]==='"'){field+='"';i++}
      else inQuotes=!inQuotes
    }else if(!inQuotes&&c===','){result.push(field);field=''}
    else field+=c
  }
  result.push(field)
  return result
}
const rows=fs.readFileSync(require('node:path').join(__dirname,'../docs/continuity.csv'),'utf8')
  .trim().split(/\r?\n/).slice(1).map(csv)
assert.equal(rows.length,32)
for(const pair of PEOPLE)bilingual(pair)
for(const [p,c] of cases.entries()){
  assert.equal(c.paid?'paid':c.disposition,p===8?'declined':[3,4,7,8,13,21,24,30].includes(p+1)?'pending':'paid')
  const linked=cases.slice(0,p).map((a,i)=>a.avatar===c.avatar?i+1:0).filter(Boolean)
  assert.deepEqual(c.links,linked)
  const [visit,received,indexed]=c.dates
  const review='2027-01-'+dates[p>>2]
  assert.ok(![0,6].includes(new Date(review).getUTCDay()))
  assert.ok(day(received,visit)>=0&&day(review,received)>=0)
  if(indexed)assert.ok(day(indexed,received)>=0&&day(review,indexed)>=0)
  else assert.equal(p,6)
  const r=rows[p]
  assert.equal(r.length,16)
  assert.equal(Number(r[0]),p+1)
  assert.deepEqual(r.slice(1,5),[review,visit,received,indexed||''])
  assert.equal(r[5],PEOPLE[c.avatar].join(' '))
  assert.equal(r[7],linked.join(',')||'-')
  const scene=SCENES[p]
  assert.equal(scene.beats.length,3)
  assert.equal(scene.out.length,3)
  assert.equal(c.errors.length,2)
  for(const pair of [c.title,c.facts,c.rule,c.hint,c.why,...c.choices,...c.errors,...scene.beats,...scene.out])bilingual(pair)
  if(scene.after?.some(Boolean))bilingual(scene.after)
  for(const l of [0,1]){
    assert.notEqual(c.errors[0][l],c.errors[1][l])
    assert.ok(scene.out.slice(1).every(o=>o[l]!==scene.out[0][l]))
  }
}
// Dates of care, physical receipt and indexing have different purposes.
assert.deepEqual(cases[0].dates,['2027-01-02','2027-01-04','2027-01-07'])
assert.deepEqual(cases[8].dates.map(d=>day(d,'2026-12-01')+1),[30,30,35])
assert.equal(day('2026-12-31','2026-12-01')+1,31)
assert.deepEqual(cases[6].dates,['2026-12-17','2027-01-04',null])
assert.deepEqual(cases[24].dates,['2026-12-17','2027-01-04','2027-01-18'])
assert.equal(day(cases[24].dates[0],'2026-12-15'),2)
assert.equal(day('2027-01-06',cases[24].dates[1]),2)
assert.equal(day(cases[21].dates[0],'2027-01-05'),6)
assert.equal(day(cases[27].dates[0],cases[23].dates[0]),1)
for(const [a,b] of [[3,5],[7,25],[8,12],[2,16],[11,27],[13,19],[21,31]])
  assert.equal(cases[a-1].dates[0],cases[b-1].dates[0])

const links=[3,7,12,13,19,21,25]
const callbackLines=[new Set(),new Set()]
for(const [idx,b] of BRIDGES.entries()){
  assert.equal(b.file,links[idx])
  assert.ok(b.file>idx*4&&b.file<=idx*4+4)
  assert.equal(b.recap.length,2);assert.equal(b.callbacks.length,3)
  for(const pair of [...b.recap,b.close,...b.callbacks])bilingual(pair)
  for(const l of [0,1]){
    assert.notEqual(b.recap[0][l],b.recap[1][l])
    for(const cb of b.callbacks)callbackLines[l].add(cb[l])
  }
  for(const fixed of [false,true])for(const plan of [0,1,2]){
    const s=run({plans:Array(7).fill(plan),misses:fixed?[b.file]:[]})
    assert.equal(s.phase,'won')
    const j=idx*4+4
    const previous=s.history[b.file-1]
    assert.equal(previous.correct,!fixed)
    assert.equal(s.history[j].id,j)
    for(const lang of [0,1]){
      assert.equal(b.recap[+!previous.correct][lang],b.recap[+fixed][lang])
      assert.equal(b.callbacks[s.route[j/4-1]][lang],b.callbacks[plan][lang])
    }
  }
}
assert.deepEqual(callbackLines.map(x=>x.size),[21,21])
for(const ending of ENDS)for(const field of ['title','clue','text'])bilingual(ending[field])
for(const lang of [0,1]){
  const content=(a,b)=>SCENES.slice(a-1,b).flatMap(s=>[...s.beats,...s.out,s.after]).map(t=>t[lang]).join(' ')
  assert.doesNotMatch(content(1,12),/\bC17\b|228|211/)
  assert.doesNotMatch(content(1,15),/C17/)
  assert.match(content(7,7),lang?/已结/:/closed cases/)
  const scope=content(13,16)
  assert.match(scope,/211/);assert.match(scope,/17/)
  assert.equal(228-211,17)
  assert.match(content(17,20),/C17/)
  assert.match(content(21,21),/16:10/)
  assert.match(content(22,22),/16:32.*16:47/)
  assert.match(content(23,23),/17:08/)
  assert.match(content(24,24),/09:00/)
  assert.match(content(25,25),lang?/请假|排班/:/rota|leave/i)
  assert.match(content(32,32),lang?/50|五十/:/50|fift/i)
}
console.log('Passed 32 continuity rows, dates, source links, bilingual financial and response pairs, 42 callback histories and story disclosure checks.')

// Render the actual bilingual template functions in a DOM-free VM. The
// browser tests handle focus, layout, real controls and storage events.
const deskSource=fs.readFileSync(require('node:path').join(__dirname,'../desk.js'),'utf8')
const scope={H,PEOPLE,BRIDGES,SCENES,ENDS,CASES:cases,...require('../papers.js'),
  Vault:{read:()=>({view:'story',cards:{},bests:{},prefs:{lang:0}})},
  document:{querySelector:()=>({})},artURL:i=>'frame-'+i}
const view=require('node:vm').runInNewContext(deskSource.slice(0,deskSource.indexOf('function pop('))+
  '\n;(function(mode,state,lang,p=0,value=""){run=state;pref.lang=lang;detail=p;subtraction=value;return mode==="display"?display():mode==="file"?file():dialogs[mode]()})',scope)
const {act,roundTrip:clone}=require('./routes.cjs')
function has(str,expected){
  assert.ok(str.includes(expected),'Expected rendered text '+expected)
}
for(const lang of [0,1]){
  const s=H.start(71)
  for(const mode of ['gallery','help','journal'])assert.doesNotMatch(view(mode,s,lang),/228|211|C17|W-184|R-6|B8/)
  for(const [p,c] of cases.entries()){
    if(s.phase==='break')act(s,'next',1)
    if(p===12){
      const compare=view('display',s,lang)
      has(compare,'100%')
      has(compare,'228')
      has(compare,'211 / 211')
      assert.ok(!compare.includes('= 17'))
      has(view('display',s,lang,0,'17'),'228 − 211 = 17')
    }
    const file=view('file',s,lang)
    for(const a of [c.rule,c.facts,...c.choices])has(file,a[lang])
    for(const index of [0,1,2]){
      const r=clone(s)
      const id=H.order(r)[index]
      act(r,'answer',index)
      const screen=view('display',r,lang)
      const restored=view('history',clone(r),lang,p)
      for(const page of [screen,restored]){
        has(page,c.choices[id][lang])
        has(page,SCENES[p].out[id][lang])
        has(page,c.why[lang])
        if(id)has(page,c.errors[id-1][lang])
      }
      if(p<12)assert.doesNotMatch(view('journal',r,lang),/\b228\b|\b211\b|C17/)
    }
    act(s,'answer',H.order(s).indexOf(0));act(s,'next')
  }
}
for(const plan of [0,1,2])for(const miss of [false,true]){
  const s=H.start(7)
  let index=0
  while(s.phase!=='won'){
    if(s.phase==='break'){
      const b=BRIDGES[index++]
      for(const lang of [0,1])has(view('display',s,lang),b.recap[Number(miss)][lang])
      if(index===3&&plan!==1){
        act(s,'pin',0);act(s,'pin',plan===0?1:2);act(s,'submit')
      }
      act(s,'next',plan)
      for(const lang of [0,1]){
        const prior=view('journal',s,lang)
        for(const line of b.callbacks)assert.ok(!prior.includes(line[lang]))
        if(index===3&&plan===0)has(view('display',s,lang),'228 − 211 = 17')
        if(index===3&&plan===2)assert.ok(!view('display',s,lang).includes('= 17'))
      }
    }
    act(s,'answer',H.order(s).indexOf(miss&&links.includes(s.pos+1)?1:0))
    if(s.pos&&s.pos%4===0){
      const b=BRIDGES[index-1]
      for(const lang of [0,1])for(const mode of ['history','display','journal']){
        const page=view(mode,clone(s),lang,s.pos)
        for(const [i,line] of b.callbacks.entries())assert.equal(page.includes(line[lang]),i===plan)
      }
    }
    act(s,'next')
  }
}
for(const [index,checkpoint] of require('./fixtures.cjs').entries()){
  const s=clone(checkpoint)
  act(s,'next')
  for(const lang of [0,1]){
    const screen=view('display',s,lang)
    has(screen,ENDS[index].text[lang])
    if(index===6)assert.doesNotMatch(screen,/228|211|C17|B8/)
  }
}
console.log('Template checks passed for 192 localized decisions, Casebook replay, cake comparison, callback timing and all eight endings.')
