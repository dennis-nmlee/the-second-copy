const c=require(process.cwd()+'/cases'),p=require(process.cwd()+'/papers'),s=require(process.cwd()+'/story')
const units=x=>x.match(/[a-zA-Z0-9]+(?:[.’'-][a-zA-Z0-9]+)*/g)||[]
const words=x=>x.match(/[a-zA-Z]+(?:[’'-][a-zA-Z]+)*/g)||[]
const seg=new Intl.Segmenter("en",{granularity:"word"})
const zh=x=>x.match(/[\p{Script=Han}]|\$?\d+(?:\.\d+)?%?|[a-zA-Z]+/gu)||[]
const sources={files:c.flatMap(f=>[f.title,f.facts,f.rule,...f.choices,f.why]),papers:[...p.PAPERS.filter(Boolean),...p.PUZZLES].flatMap(x=>[x.q,...x.docs,x.why]),story:[...s.SCENES.flatMap(x=>[...x.beats,x.out[0],x.after]),...s.BRIDGES.flatMap((b,i)=>[b.recap[0],b.close,b.callbacks[i%3]]),s.ENDS[0].title,s.ENDS[0].text]}
for(const [name,text] of Object.entries({...sources,total:Object.values(sources).flat()})){
 const en=text.map(t=>t[0]).join(" "),cn=text.map(t=>t[1]).join("")
 console.log(name, units(en).length,'units', words(en).length, 'words', zh(cn).length,'zh units',cn.match(/[\p{Script=Han}]/gu).length, 'Han', Array.from(seg.segment(en),r=>Number(r.isWordLike)).reduce((a,b)=>a+b,0),'enIntl')
}
