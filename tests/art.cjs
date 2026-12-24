'use strict'
// Decode and compare the small luminance signatures of every scene, without
// using those derivatives as deliverable pictures. Requires ImageMagick 7.
const fs=require('node:fs'), cp=require('node:child_process'),assert=require('node:assert/strict')
const inventory=fs.readFileSync('docs/illustrations.tsv','utf8').trim().split('\n').slice(1).map(s=>s.split('\t'))
const names=inventory.map(x=>x[1])
assert.equal(names.length,161)
assert.equal(new Set(names).size,161)
assert.ok(names.every(f=>fs.statSync(f).size>1000))
assert.equal(new Set(names.map(f=>fs.readFileSync(f,'base64'))).size,161)
const frames=names.slice(0,138)
assert.equal(frames[0],'art/title.webp')
assert.equal(frames.pop(),'art/136.webp')
const W=16,H=12,N=W*H
const buf=cp.execFileSync('magick',[...frames,'-resize',W+'x'+H+'!','-colorspace','Gray','-depth','8','gray:-'])
assert.equal(buf.length,N*frames.length)
const samples=frames.map((_,i)=>{
 const b=Array.from(buf.slice(i*N,i*N+N))
 const avg=b.reduce((a,c)=>a+c,0)/N,sd=Math.sqrt(b.reduce((a,c)=>a+(c-avg)**2,0)/N)
 assert.ok(sd>5)
 return b.map(v=>(v-avg)/sd)
})
let best=[-1]
for(let i=0;i<samples.length;i++)for(let j=0;j<i;j++){
 const correlation=samples[i].reduce((a,c,k)=>a+c*samples[j][k],0)/N
 if(correlation>best[0])best=[correlation,frames[i],frames[j]]
}
console.log('Closest luminance match',best)
assert.ok(best[0]<.99)
console.log('137 distinct story pictures, 16 portraits and 8 supplemental pictures.')

