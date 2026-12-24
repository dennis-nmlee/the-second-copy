'use strict'
// Verify the runtime itself at a static host. No authenticated request.
const fs=require('node:fs'),assert=require('node:assert/strict')
const base=new URL(process.argv[2])
if(!base.pathname.endsWith('/'))throw Error('Use a site folder ending in /')
const files=['index.html','assets.js','engine.js','desk.js','storage.js','cases.js','papers.js','story.js','desk.css','stamp.wav',...fs.readdirSync('art').filter(x=>x.endsWith('.webp')).map(x=>'art/'+x)]
let next=0,ok=0
async function check(){
 while(next<files.length){
  const f=files[next++]
  const response=await fetch(new URL(f,base),{signal:AbortSignal.timeout(30000),cache:'no-store'})
  assert.equal(response.status,200,f)
  const bytes=Buffer.from(await response.arrayBuffer())
  assert.ok(bytes.equals(fs.readFileSync(f)),f+' differs from release')
  ok++
 }
}
Promise.all(Array.from({length:4},check)).then(()=>console.log('Exact match',ok,'runtime files',base.href)).catch(e=>{console.error(e);process.exitCode=1})
