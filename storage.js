'use strict'
// A checkpoint consists of two runs, their settings, and proven final runs.
// Keep the original active record unchanged until its replacement validates.
const Vault=(()=>{
 const key='the-second-copy.v1', backup=key+'.previous', lock=key+'.writer'
 const tab=Date.now().toString(36)+Math.random().toString(36).slice(2)
 const fresh=()=>({rev:0,view:'title',story:null,daily:null,cards:{},bests:{},prefs:{lang:/^zh/i.test(navigator.language)?1:0,quick:false,early:false,sound:false,still:matchMedia('(prefers-reduced-motion:reduce)').matches}})
 let available=true,stale=false,recovered=false,seen=null,good=null
 function decode(raw){
  try{
   let d=JSON.parse(raw)
   if(![d.cards,d.bests].every(v=>v&&typeof v==="object"&&!Array.isArray(v)))return
   if(!Number.isSafeInteger(d.rev)||d.rev<0||!['title','story','daily'].includes(d.view)||
    d.view!=='title'&&!d[d.view]||![0,1].includes(d.prefs.lang)||!['quick','early','sound','still'].every(k=>typeof d.prefs[k]==='boolean'))return
   for(let mode of ['story','daily']){
    const r=d[mode]
    if(r!==null&&(!H.valid(r)||r.daily!==(mode==='daily')||r.compared!==undefined&&typeof r.compared!=='boolean'))return
   }
   if(!Object.entries(d.cards).every(([n,r])=>/^[1-8]$/.test(n)&&H.valid(r)&&H.finale(r)===+n))return
   if(!Object.entries(d.bests).every(([n,v])=>/^\d{8}$/.test(n)&&Number.isSafeInteger(v)&&v>=0&&v<=3000))return
   return d
  }catch{return null}
 }
 function read(){
  try{
   seen=localStorage.getItem(key)
   const d=decode(seen)
   if(d){good=seen;return d}
   good=localStorage.getItem(backup)
   if(seen!==null||good!==null)recovered=true
   const b=decode(good)
   if(b)return b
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
