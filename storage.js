'use strict'
// A checkpoint consists of two runs, their settings, and proven final runs.
// Keep the original active record unchanged until its replacement validates.
const Vault=(()=>{
 const key='the-second-copy.v1', backup=key+'.previous', lock=key+'.writer'
 const tab=Date.now().toString(36)+Math.random().toString(36).slice(2)
 const fresh=()=>({rev:0,view:'title',story:null,daily:null,cards:{},bests:{},prefs:{lang:/^zh/i.test(navigator.language)?1:0,quick:false,early:false,sound:false,still:matchMedia('(prefers-reduced-motion:reduce)').matches}})
 let available=true,stale=false,recovered=false,seen=null,good=null
 const record=x=>x&&typeof x==='object'&&!Array.isArray(x)
 const validPrefs=p=>record(p)&&[0,1].includes(p.lang)&&['quick','early','sound','still'].every(k=>typeof p[k]==='boolean')
 const validMode=(r,mode)=>H.valid(r)&&r.daily===(mode==='daily')&&(r.compared===undefined||typeof r.compared==='boolean')
 const validCard=([n,r])=>/^[1-8]$/.test(n)&&H.valid(r)&&H.finale(r)===+n
 const validBest=([n,v])=>/^\d{8}$/.test(n)&&Number.isSafeInteger(v)&&v>=0&&v<=3000
 const modes=['story','daily']
 function decode(raw){
  try{
   const d=JSON.parse(raw)
   if(!record(d)||!record(d.cards)||!record(d.bests)||!validPrefs(d.prefs))return
   if(!Number.isSafeInteger(d.rev)||d.rev<0||!['title',...modes].includes(d.view)||
      d.view!=='title'&&!d[d.view])return
   for(const mode of modes)if(d[mode]!==null&&!validMode(d[mode],mode))return
   if(!Object.entries(d.cards).every(validCard)||!Object.entries(d.bests).every(validBest))return
   // An otherwise valid save can still be missing its newly earned replay.
   const ending=d.story&&H.finale(d.story)
   if(ending&&!d.cards[ending])return
   return d
  }catch{return null}
 }
 // Corruption in one run, score or ending must not roll back the other
 // run's last stamp. Salvage only independently verifiable whole records.
 // Never mix ledger fields, reconstruct missing choices or award a bonus.
 function recover(raw,base){
  let d
  try{d=JSON.parse(raw)}catch{return base}
  if(!record(d))return base
  const out=base||fresh()
  for(const mode of modes){
   if(!validMode(d[mode],mode))continue
   out[mode]=d[mode]
   // The verified terminal Story proves the ending even when the gallery
   // copy failed validation. Keep it separate from later preference edits.
   // An intact saved card from this checkpoint takes precedence below.
   const ending=mode==='story'&&H.finale(d.story)
   if(ending)out.cards[ending]=JSON.parse(JSON.stringify(d.story))
   if(d.view===mode){
    out.view=mode
    if(validPrefs(d.prefs))out.prefs=d.prefs
   }
  }
  if(d.view==='title'){
   out.view='title'
   if(validPrefs(d.prefs))out.prefs=d.prefs
  }
  for(const mode of modes)if(out[mode])out[mode].early=out.prefs.early
  if(record(d.cards))for(const e of Object.entries(d.cards))if(validCard(e))out.cards[e[0]]=e[1]
  if(record(d.bests))for(const e of Object.entries(d.bests))if(validBest(e))out.bests[e[0]]=Math.max(out.bests[e[0]]||0,e[1])
  if(out.daily?.score&&/^\d{8}$/.test(out.daily.seed)){
   const day=out.daily.seed
   out.bests[day]=Math.max(out.bests[day]||0,out.daily.score)
  }
  return out
 }
 // Older saves can contain a clean restart immediately after a gallery
 // failure. The preceding Story is then the only remaining proof. Import
 // just its missing replay, never the old run, balances or preferences.
 function recoverPreviousEnding(d){
  if(Object.keys(d.cards).length===8)return false
  let r
  try{r=JSON.parse(localStorage.getItem(backup))?.story}catch{return false}
  if(!['won','lost'].includes(r?.phase)||!validMode(r,'story'))return false
  const ending=H.finale(r)
  if(d.cards[ending])return false
  d.cards[ending]=r
  return true
 }
 function read(){
  try{
   seen=localStorage.getItem(key)
   const d=decode(seen)
   if(d){
    if(recoverPreviousEnding(d)){
     recovered=true
     good=JSON.stringify(d)
    }else good=seen
    return d
   }
   const prev=localStorage.getItem(backup)
   if(seen!==null||prev!==null)recovered=true
   const b=recover(seen,decode(prev)||recover(prev))
   if(b){
    const snapshot=JSON.stringify(b)
    if(decode(snapshot)){good=snapshot;return b}
   }
   good=null
  }catch{available=false}
  return fresh()
 }
 function save(d){
  if(stale)return false
  d.rev++
  if(!available)return true
  try{
   if(localStorage.getItem(key)!==seen){stale=true;return false}
   let active;try{active=JSON.parse(localStorage.getItem(lock))}catch{} 
   if(active&&typeof active.tab==='string'&&Number.isFinite(active.until)&&active.until<=Date.now()+1800&&active.tab!==tab&&Date.now()<active.until){stale=true;return false}
   const lease=JSON.stringify({tab,until:Date.now()+1800})
   localStorage.setItem(lock,lease)
   try{
    if(localStorage.getItem(lock)!==lease||localStorage.getItem(key)!==seen){stale=true;return false}
    const next=JSON.stringify(d)
    if(!decode(next))throw new Error('checkpoint')
    if(good)localStorage.setItem(backup,good)
    localStorage.setItem(key,next)
    good=seen=next
   }finally{if(localStorage.getItem(lock)===lease)localStorage.removeItem(lock)}
  }catch{available=false}
  return true
 }
 function changed(e){
  if(!available||e.key!==key&&e.key!==null)return false
  try{if(localStorage.getItem(key)!==seen)stale=true}catch{available=false}
  return stale
 }
 return {read,save,changed,get available(){return available},get stale(){return stale},get recovered(){return recovered},ack(){recovered=false}}
})()
