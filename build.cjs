'use strict'
// Re-creates the single-file edition. No changes to the multi-file runtime.
const fs=require('node:fs'),read=f=>fs.readFileSync(f,'utf8')
const uri=(f,mime)=>'data:'+mime+';base64,'+fs.readFileSync(f).toString('base64')
const src=read('index.html')
const art=Object.fromEntries(fs.readdirSync('art').filter(x=>x.endsWith('.webp')).sort().map(x=>[x.slice(0,-5),uri('art/'+x,'image/webp')]))
const code=src.replace('<link rel="preload" href="art/title.webp" as="image">','').replace(/\?rev=\d+/g,'').replaceAll('<script defer src=','<script src=').replace('<link rel="stylesheet" href="desk.css">',()=>'<style>'+read('desk.css')+'</style>')
.replace('src="stamp.wav"',()=> 'src="'+uri('stamp.wav','audio/wav')+'"')
.replace(/<script src="(.*?\.js)"><\/script>/g,(x,path)=>{
 const js=path==='assets.js'?'const artURL=(()=>{const a='+JSON.stringify(art)+';return k=>a[k]})()':read(path)
 return '<script>\n'+js.replace(/<\/script/gi,'<\\/script')+'\n</script>'
})
fs.writeFileSync(process.argv[2]||'The-Second-Copy.html',code)
console.log('Offline HTML · '+Object.keys(art).length+' local illustrations · '+Buffer.byteLength(code)+' bytes')
