'use strict'
const doc=document, $=s=>doc.querySelector(s), main=$('#main'), panel=$('#panel'), head=$('#head')
const d=Vault.read(), pref=d.prefs
let run=d[d.view]||null, modal='', detail=0, showScene=false, lastTap=null, subtraction='', returnFocus=null
const t=(en,zh)=>pref.lang?zh:en, tr=x=>x[pref.lang], two=n=>String(n).padStart(2,'0')
const now=()=>Number(new Date().toISOString().slice(0,10).replaceAll('-',''))
const dailyDate=n=>String(n).replace(/(\d{4})(\d{2})(\d{2})/,'$1.$2.$3')
const month=['','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
const dates=[11,12,13,14,15,18,19,20], actAt=[0,1,1,2,3,4,4,5]
const acts=[['The staff entrance','员工通道'],['Three dates','三个日期'],['One hundred per cent','百分之百'],['The awkward colleague','那个难相处的人'],['A convincing mistake','看似铁证'],['Before the shutters close','落闸之前']]
const cat={pay:['Payment','金额核算'],terms:['Coverage','保障条款'],review:['Evidence','证据核验'],integrity:['Integrity','异常核查']}
const words={menu:['Menu','菜单'],settings:['Settings','设置'],help:['Help','帮助'],journal:['My story','我的故事'],book:['Casebook','案件簿'],tools:['Team tools','团队升级'],badges:['Badges','徽章'],gallery:['Endings','结局册'],restart:['Restart','重新开始'],history:['Reviewed file','已复核档案'],inspect:['Original papers','原始材料'],photo:['Scene','现场'],card:['Closing scene','结局回放'],daily:['Daily','每日挑战'],story:['Story','故事模式'],home:['Return to title','返回标题'],continue:['Continue','继续'],scene:['Read scene','阅读剧情']}
const pathIcon={
 menu:'M3 6h18M3 12h18M3 18h18',sound:'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 4q7 8 0 16',muted:'M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6',
 slow:'M8 4v16M16 4v16',motion:'M2 6h5M1 12h6M3 18h4M11 4v16l11-8z',
 mark:'M3 2h13v17H3zM7 6h5M7 10h5M8 22h13V6',book:'M12 6Q8 3 2 5v15q6-2 10 0 5-2 10 0V5q-5-2-10 1v14',heart:'M12 21 3 12C-2 4 8 0 12 7 16 0 26 4 21 12Z',stamp:'M4 17h16v-3l-6-3 1-6a3 3 0 0 0-6 0l1 6-6 3zM4 21h16',arrow:'M3 12h17M14 5l7 7-7 7',close:'M5 5l14 14M5 19 19 5',down:'M12 3v17m-6-6 6 6 6-6',scan:'M3 8V3h5M16 3h5v5M3 16v5h5M21 16v5h-5M3 12h18',clock:'M21 12a9 9 0 1 0-18 0 9 9 0 1 0 18 0M12 6v6l4 2',hint:'M8 15a7 7 0 1 1 8 0v2H8zM10 21h4'}
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+pathIcon[k]+'"/></svg>'
const btn=(a,label,cls='',i='',dis=false,attrs='')=>'<button type="button" class="'+cls+'" data-a="'+a+'" data-i="'+i+'" '+(dis?'disabled ':'')+attrs+'>'+label+'</button>'
const ib=(a,k,label)=>btn(a,icon(k),'ib','',false,'aria-label="'+label+'" title="'+label+'"')
const img=(id,cls='',alt='')=>'<img src="'+artURL(id)+'" class="'+cls+'" alt="'+alt+'" decoding="async">'
const bookNum=id=>two(id+1)
const profile=id=>tr(PEOPLE[CASES[id].avatar])
const shift=r=>Math.floor(r.pos/4)
const done=r=>r&&['won','lost'].includes(r.phase)
const onStory=()=>run&&!run.daily
const assist=()=>run.daily||pref.early
const quiet=()=>run.daily||pref.quick&&!showScene
const mode=()=>tr(words[d.view])
const sign=n=>n>0?'+'+n:String(n)
const list=arr=>arr.join('')
const h=(title,c='')=>'<div class="tag '+c+'">'+title+'</div>'
const role=id=>tr([['Alterations','改衣部'],['Watch repair','修表部'],['Window displays','橱窗陈列'],['Coffee counter','咖啡吧'],['Maintenance','维修组'],['Night cleaning','夜班保洁'],['Checkout','收银台'],['Illustration','插画'],['Retired staff','退休员工'],['Stockroom','库房'],['Tailoring','裁缝组'],['Florist','花艺部']][CASES[id].avatar])
const pretty=x=>{if(!x)return t('Unlocated','未查到');const [y,m,b]=x.split('-').map(Number);return t(b+' '+month[m]+' ’'+String(y).slice(2),String(y).slice(2)+'年'+m+'月'+b+'日')}
const clock=(p)=>p>=24&&p<28?['16:10','16:45','17:20','18:05'][p%4]:p>=28?['09:12','12:40','15:35','17:52'][p%4]:['09:05','11:20','16:00','17:35'][p%4]
function reviewDate(p){
 const i=Math.floor(p/4)
 return t(['Mon','Tue','Wed','Thu','Fri','Mon','Tue','Wed'][i]+' '+dates[i]+' Jan 2027','2027年1月'+dates[i]+'日 周'+'一二三四五一二三'[i])
}
const label=(p)=>tr(acts[actAt[Math.floor(p/4)]])
const shiftLabel=(k)=>t('Shift '+(k+1),'第 '+(k+1)+' 班')
const status=c=>c.paid?t('Paid','已赔')+' $'+c.paid:c.disposition==='pending'?t('Pending','待核实'):t('Declined · appeal open to you','拒赔 · 可申诉')
const stamp=x=>'<strong class="stamp '+(x.correct?'ok':'fix')+'">'+(x.correct?t('Verified','核准'):t('Corrected','已纠正'))+'</strong>'
const live=m=>{$('#status').textContent=m}
function warning(){
 $('#warnings').innerHTML=Vault.stale?t('This desk changed in another tab. Reload the latest record.','另一页面已更新进度，请载入最新记录。')+btn('reload',t('Reload','重新载入')):!Vault.available?t('Storage unavailable. Progress lasts only in this tab until reload.','无法保存。刷新或关闭当前页面后进度将丢失。'):Vault.recovered?t('The last save failed validation. Loaded the last valid record or a fresh desk.','最近存档未通过校验，已恢复上一次有效记录或重新建档。')+btn('ack',t('OK','知道了')):''
}
function save(){
 if(!Vault.save(d)){if(panel.open)panel.close();main.inert=true;head.inert=true}
 warning()
}
function header(){
 const s=run, more=s&&(assist()||s.pos>=3)
 head.innerHTML='<div class="bar">'+btn('menu',icon('menu')+'<span>'+tr(words.menu)+'</span>','nav')+
 (s?'<div class="stats"><b>'+icon('heart')+' '+t('Trust','信任')+' '+s.trust+'</b>'+(more?btn('tools',t('Credits ','点数 ')+s.coins,'credit')+'<span>'+t('Streak ','连对 ')+s.streak+'</span><span>'+t('Score ','得分 ')+s.score+'</span>':'')+'</div>':'<span class="brand">'+icon('mark')+' '+t('Wenlu Department Store','文路百货')+'</span>')+
 '<div class="options">'+(s?.history.length?ib('book','book',tr(words.book)):'')+ib('sound',pref.sound?'sound':'muted',pref.sound?t('Mute','静音'):t('Sound on','开启声音'))+ib('still',pref.still?'slow':'motion',pref.still?t('Enable motion','开启动效'):t('Reduce motion','减少动效'))+btn('lang',t('中文','EN'),'lang')+'</div></div>'
}
function title(){
 const s=d.story,r=d.daily,di=now(),cont=!!s,repeat=r&&r.seed===di
 return '<article class="cover"><div class="coverpic">'+img('title','',t('Mei offers a yellow receipt across the counter.','乔梅隔着柜台递来黄色回执。'))+'</div><div class="intro">'+h(t('WENLU   /   JANUARY 2027','文路市  /  2027年1月'))+
 '<div class="mast"><h1>'+t('The Second <br>Copy','第二联')+'</h1><span class="seal">'+t('第二联','存根')+'</span></div>'+
 '<p class="subtitle">'+t('Eight shifts. Thirty-two files. A yellow slip that tells a different story.','八个班次，三十二份理赔档案。\n一张黄色回执，记着另一个版本。')+'</p>'+
 btn('story','<span>'+(cont?(done(s)?t('View outcome','查看结局'):tr(words.continue)):t('Start story','开始故事'))+(cont?' · '+shiftLabel(shift(s)):'')+'</span>'+icon('arrow'),'primary big')+
 btn('daily',icon('clock')+(repeat&&!done(r)?t('Continue Daily','继续每日挑战'):tr(words.daily))+'<small>'+dailyDate(di)+'</small>','border big')+
 (d.bests[di]!==undefined?'<small>'+t('Today’s best ','今日最高分 ')+d.bests[di]+'</small>':'')+
 '<div class="links">'+btn('help',tr(words.help))+btn('gallery',tr(words.gallery)+' '+Object.keys(d.cards).length+'/8')+btn('settings',tr(words.settings))+'</div></div></article>'
}
function deskTop(){
 const s=run,k=shift(s)
 return '<div class="folio"><div>'+h((s.daily?tr(words.daily):t('Act ','第')+['I','II','III','IV','V','VI'][actAt[k]]+t('','幕'))+'　/　'+shiftLabel(k)+' · '+(s.pos%4+1)+'/4')+'<h2>'+(s.daily?dailyDate(s.seed):label(s.pos))+'</h2></div><div class="time">'+(s.daily?t('Eight files','八份档案'):reviewDate(s.pos)+'　'+clock(s.pos))+'<div class="ticks">'+list([0,1,2,3].map(j=>'<i class="'+(j<=s.pos%4?'lit':'')+'"></i>'))+'</div></div></div>'
}
function pagePics(id,history=false){
 const sc=SCENES[id]
 return '<div class="film">'+list(sc.beats.map((b,i)=>'<figure>'+btn('photo',img(id*4+i),'frame',id*4+i,false,'aria-label="'+t('Enlarge panel ','放大插图 ')+(i+1)+'"')+'<figcaption>'+tr(b)+'</figcaption></figure>'))+(!history?btn('take',t('Take the file','接过档案')+icon('down'),'take'):'')+'</div>'
}
function person(id){
 const c=CASES[id]
 return '<div class="identity">'+img('p'+c.avatar,'portrait')+'<div>'+h(t('File ','档案 ')+bookNum(id)+'　/　'+tr(cat[c.cat]))+'<h2>'+profile(id)+'</h2></div><small>'+role(id)+'</small></div>'
}
function facts(id){
 const c=CASES[id]
 return '<div class="dates">'+list(c.dates.map((x,i)=>'<div><small>'+tr([['Service','就诊'],['Received','收件'],['Indexed','录入']][i])+'</small><strong>'+pretty(x)+'</strong></div>'))+'</div>'+
 '<div class="facts"><h3>'+tr(c.title)+'</h3><p>'+tr(c.facts)+'</p></div><div class="rule">'+h(t('Contract extract','合同摘录'))+'<p>'+tr(c.rule)+'</p></div>'
}
function links(id){
 const c=CASES[id]
 if(!onStory())return ''
 return list(c.links.filter(n=>run.history[n-1]).map(n=>btn('history',icon('book')+t('File ','档案 ')+two(n),'link',n-1)))
}
function file(){
 const s=run,id=s.deck[s.pos],c=CASES[id],a=s.removed>=0,canInspect=!s.daily&&id>=4,openHint=H.freeHint(s),scan=H.freeScan(s),check=s.checks?.[id]
 return '<section class="paper" id="file" tabindex="-1">'+person(id)+facts(id)+
 '<div class="actions">'+list(H.order(s).map((opt,i)=>btn('answer','<b>'+'ABC'[i]+'</b><span>'+(i===s.removed?t('Ruled out','已排除'):tr(c.choices[opt]))+'</span>'+icon('stamp'),'choice',i,i===s.removed)))+'</div>'+
 '<div class="aids">'+btn('hint',icon('hint')+t('Hint','提示')+(s.hinted?' ✓':openHint?t(' · free',' · 免费'):t(' · −30 pts if right',' · 答对扣30分')),'link','',s.hinted)+
 (assist()||id>=2?btn('scan',icon('scan')+t('Scan','扫描')+(a?' ✓':scan?t(' · free',' · 免费'):' · '+s.focus),'link','',a||!scan&&!s.focus):'')+
 (canInspect?btn('inspect',icon('mark')+(check?t('Papers ✓','已查验 ✓'):t('Inspect papers','查验原件')),'link'):'')+links(id)+'</div>'+
 (s.hinted?'<p class="note">'+tr(c.hint)+'</p>':'')+
 (id===0&&!s.daily?'<small>'+t('Choose one recommendation. Ada checks it before release.','选一项建议，纪安复核后才会给付。')+'</small>':'')+'</section>'
}
function callback(r,p){
 if(r.daily||!p||p%4||p>=r.history.length)return ''
 const k=p/4-1,b=BRIDGES[k]
 return '<aside class="note">'+h(t('Private callback','单独回访')+' · '+profile(b.file-1))+'<p>'+tr(b.callbacks[r.route[k]])+'</p></aside>'
}
function consequence(r,p){
 const x=r.history[p],id=x.id,sc=SCENES[id]
 return '<div class="sceneEnd">'+img(id*4+3,'wide')+'<p>'+tr(sc.out[x.choice])+'</p>'+(tr(sc.after)?'<p>'+tr(sc.after)+'</p>':'')+callback(r,p)+'</div>'
}
function review(r,p){
 const x=r.history[p],id=x.id,c=CASES[id],show=r.daily||id>=3||pref.early
 return '<div class="reviewed">'+stamp(x)+h(t('Independent review','独立复核'))+'<h2>'+status(c)+'</h2></div>'+
 '<p class="proposal">'+t('You chose ','你的建议为「')+tr(c.choices[x.choice])+t('','」')+'</p>'+
 (!x.correct?'<p class="explain">'+tr(c.errors[x.choice-1])+'</p>':'')+
 '<p>'+tr(c.why)+'</p>'+
 '<div class="rewards"><strong>'+t('Trust ','信任 ')+sign(x.trust)+'</strong>'+(show?'<span>'+t('Credits ','点数 ')+sign(x.coins)+'</span><span>'+t('Score ','得分 ')+sign(x.points)+'</span>':'')+'</div>'
}
function result(){
 const s=run,p=s.pos
 return '<div class="spread '+(quiet()?'single':'')+'">'+(quiet()?'':consequence(s,p))+'<section class="paper">'+person(s.deck[p])+review(s,p)+
 (s.trust===0?'<p class="explain">'+t('Trust has run out. This decision stands. The next examiner will take over.','信任已归零。复核结果不变，下一位核赔员将接手。')+'</p>':'')+
 btn('next',t('Continue','继续')+icon('arrow'),'primary big')+btn('history',tr(words.history),'link',p)+'</section></div>'
}
function pair(inspect=false){
 const r=run,k=shift(r),set=inspect?PAPERS[r.pos]:PUZZLES[k],result=inspect?r.checks?.[r.pos]:r.packets[k]
 const selected=result?.ids||(inspect?r.marks||[]:r.pins),order=inspect?H.slips(r):H.papers(r)
 const title=inspect?t('Before you stamp · up to +2 trust','盖章前 · 最多恢复 2 信任'):t('Optional evidence · +8 credits','选做证据题 · 8 点数')
 return '<section class="pair">'+h(title)+'<h3>'+tr(set.q)+'</h3>'+
 (result?'':'<small>'+t('Mark two. Tap again to unmark. One submission.','选两份，点已选项可撤销。仅可提交一次。')+'</small>')+
 '<div class="documents">'+list(order.map(i=>btn(inspect?'mark':'pin','<b>'+(selected.includes(i)?'✓':'○')+'</b><span>'+tr(set.docs[i])+'</span>',(selected.includes(i)?'picked ':'')+(result&&i<2?'right':''),i,!!result||selected.length===2&&!selected.includes(i),'aria-pressed="'+selected.includes(i)+'"')))+'</div>'+
 (result?'<div class="debrief"><strong>'+(result.correct?(inspect?t('Matched · trust +','吻合 · 信任 +')+result.gain:t('Matched · credits +8','吻合 · 点数 +8')):t('Review the supported pair','看一下有据可查的两份材料'))+'</strong>'+
 (inspect&&result.correct&&result.gain<2?t(' · capped at 100',' · 信任上限 100'):'')+'<ol><li>'+tr(set.docs[0])+'</li><li>'+tr(set.docs[1])+'</li></ol><p>'+tr(set.why)+'</p></div>':
 btn(inspect?'verify':'submit',t('Check pair','核对两份材料')+'　'+selected.length+'/2','primary big','',selected.length!==2))+
 (inspect?btn('close',t('Back to file','回到档案'),'border big'):'')+'</section>'
}
const plans=[['Member callbacks','回访会员'],['Quality check','质量检查'],['Paired review','双人复核']]
function resting(){
 const s=run, k=shift(s),b=BRIDGES[k],x=!s.daily&&s.history[b.file-1]
 const recap=quiet()?'':'<div class="sceneEnd">'+img((b.file-1)*4+3,'wide')+h(t('Looking back · ','回看 · ')+profile(b.file-1))+'<p>'+tr(b.recap[x.correct?0:1])+'</p><p>'+tr(b.close)+'</p></div>'
 return '<div class="spread breakpage"><section>'+recap+'<div class="panelDark">'+h(shiftLabel(k)+t(' complete','完成'))+'<h2>'+H.correctToday(s)+t(' of 4 correct',' / 4 判对')+'</h2><p>'+t('Bonus credits +','奖励点数 +')+s.bonus+'　'+t('Trust restored +','恢复信任 +')+s.healed+'</p>'+btn('tools',tr(words.tools)+' · '+s.coins+icon('arrow'),'take')+'</div></section>'+
 '<div class="paper">'+(s.daily?'':pair()+'<hr>')+h(t('Staff the next shift','安排下一班'))+'<h3>'+t('Choose who takes the second chair','选一位同事坐第二把椅子')+'</h3>'+
 (!s.daily&&!s.packets[k]?'<small>'+t('Choosing a team skips the unfinished puzzle.','直接选排班将跳过未提交的证据题。')+'</small>':'')+
 list(plans.map((plan,i)=>btn('plan','<span><strong>'+tr(plan)+'</strong><small>'+tr([['Up to +6 trust now, counts even at 100','立刻恢复最多 6 信任，满分也计入选择'],['+15 credits with 3 or 4 right next shift','下班次判对至少 3 份，另获 15 点数'],['One extra scan next shift','下一班多一次扫描']][i])+'</small></span>'+icon('arrow'),'plan big',i)))+'</div></div>'
}
function comparison(){
 const solved=run.packets[2]?.correct,guess=subtraction||run.comparisonValue
 return '<div class="spread"><div class="sceneEnd">'+img(48,'wide')+'<p>'+t('Someone has iced “100%” on a cake. On this side of the partition, two pages land on the counter.','蛋糕上用奶油写着“100%”。隔板这边，两页纸落在柜台上。')+'</p></div><div class="paper">'+h(t('All counters · Monday 4 January','所有柜台 · 1 月 4 日周一'))+'<div class="totals"><div>'+t('Accepted packets','已收件')+'<h2>228</h2></div><div>'+t('Linked by 7 Jan','截至 7 日已关联')+'<h2>211 / 211</h2></div></div>'+
 (solved||guess?'<p>'+(solved?t('You recognise the lists you paired yesterday. Before Ada takes a pencil, you circle the gap.','正是你昨天比对的两张表。没等纪安拿笔，你就圈出了差额。'):Number(guess)===17?t('You spot the missing seventeen before Ada reaches for her pencil.','纪安还没拿笔，你已经看出了少算的十七份。'):t('Ada turns the two pages so both headings are visible.','纪安把两页摊平，让表头都露出来。'))+'</p><h2>228 − 211 = 17</h2><p>'+t('Seventeen packets outside the count. One person can submit several. Even one packet can be an attachment. The figures say nothing about intent.','有 17 份收件没算在内。同一个人可以交几次，其中一份也可能只是补件。数字本身说明不了动机。')+'</p>'+btn('compared',tr(words.continue)+icon('arrow'),'primary big'):
 '<h3>'+t('How many accepted packets are outside the count?','多少份已收材料没算在内？')+'</h3><input type="number" inputmode="numeric" id="answerCount" min="0" max="228" aria-label="'+t('Number of packets','份数')+'">'+btn('compare',t('Compare the registers','对照登记簿'),'primary big')+btn('compare',t('Let Ada show me','请纪安演示'),'link'))+'</div></div>'
}
function endingText(r){
 const n=H.finale(r),end=ENDS[n-1],stats=H.storyStats(r),p=r.history.length, last=r.history.at(-1), sample=r.history.find(x=>!x.correct)||r.history[26]
 let extra=''
 if(n===4)extra='<div class="note">'+h(t('Training copy · names removed','教学副本 · 已隐去姓名'))+'<p>'+tr(CASES[sample.id].title)+' · '+(sample.correct?t('Verified on first review','一次通过'):t('Corrected on review','复核纠正'))+'</p><p>'+tr(CASES[sample.id].why).replace(/W-184|R-6/g,'•••')+'</p></div>'
 if(n>6){
  const reached=[[32,'Mei’s $320 is already authorised. Only the handover remains.','乔梅的 $320 已核准，余下的只有交接。'],[31,'One visit matched. Seven are still open.','一份已核实，七份仍在查。'],[30,'The emergency is verified. Necessity review is outstanding.','已核实急诊，尚待必要性评估。'],[29,'The network outage was verified. Open items have a signed recipient.','已核实网络机构停诊，未结事项已有人签收。'],[28,'The visit fell in year two. The protected queue still needs a successor.','就诊日期落在第二年。受保护队列还需移交。'],[27,'The old balance was restored. No duplicate examination payment.','旧年度额度已恢复，检查费没有重复给付。'],[25,'The appeal succeeded. Yan kept her shift.','申诉已获支持，罗燕照常上班。'],[24,'The signed certificate and earlier instruction are with the independent incident lead. Responsibility is under review.','签字的证明和先前指令已交给独立事件负责人，责任仍在调查。'],[23,'There is an instruction to exclude unresolved packets.','记录中有排除未解决收件的指令。'],[22,'Both acknowledgements are on the record.','两人均已确认收到清单。'],[21,'Eight matching headers are an alert, with individual checks still due.','八份票头一致，尚待逐份核查。'],[18,'The attachment reference is on the manifest. The packet still needs checking.','清单上有附件编号，原件仍须核验。'],[17,'Shu’s duplicate confirms the batch contents.','温舒的副本证实了批次内容。'],[16,'The dispatch reference is C17. Its contents have yet to be matched.','发件批次为 C17。内容仍待核对。'],[15,'A scope note excludes unresolved packets. No attendee list.','统计范围排除了未解决收件，没有参会名单。'],[13,'The lists differ by 17 packets. The reason remains open.','两表相差十七份，原因待查。'],[9,'Ada has reproduced the indexing default. Closures remain paused.','纪安重现了默认填写录入日的情况，自动结案仍暂停。'],[7,'Deadline closures are paused. The lookback includes closed files.','已暂停逾期自动结案，回查包括已结案件。'],[1,'Two dates on the same receipt still need an explanation.','同一份收件上的两个日期还需要解释。']].find(row=>row[0]<=p)
  extra='<div class="note">'+h(t('Last review','最后复核')+' · '+two(p))+'<p>'+profile(last.id)+' · '+status(CASES[last.id])+'</p><p>'+t(reached[1],reached[2])+'</p></div>'
 }
 const {packets,integrity,plans:v}=stats
 const why=[['Your accuracy, trust, evidence and use of every team approach supported a wider fix.','判断准确、信任充足、证据完整，三种排班都用过，支持全面改进。'],['Your evidence pairs and integrity calls gave the inquiry a starting point.','证据配对与异常核查为调查提供了线索。'],['You kept enough trust to turn repeated callbacks into a service.','多次回访积累的信任换来了长期服务。'],['You invested in quality and got at least 26 right.','你多次选择质检，至少判对了 26 份。'],['You paired examiners and bought at least four tools.','你多次选择双人复核，购置了至少四项升级。'],['You finished with trust remaining. The central team takes the protected files.','你带着剩余的信任完成了任务，受保护档案转到中心。'],['Trust ran out before review 16.','在第 16 份前信任已归零。'],['Trust ran out in the later reviews.','后半程复核时信任归零。']][n-1]
 return '<div class="ending">'+img(127+n,'wide')+h(t('Ending ','结局 ')+two(n)+' / 08')+'<h2>'+tr(end.title)+'</h2><p class="prose">'+tr(end.text)+'</p>'+extra+
 '<hr><p>'+tr(why)+'</p><small>'+t('Correct ','判对 ')+r.right+'/'+p+' · '+t('Trust ','信任 ')+r.trust+' · '+t('Evidence ','证据 ')+packets+'/7 · '+t('Integrity ','异常 ')+integrity+'/8<br>'+list(plans.map((a,i)=>tr(a)+' '+v[i]+'　'))+t('Tools ','工具 ')+r.owned.length+'</small></div>'
}
function finalPage(){
 const s=run
 return '<section class="paper narrow">'+(s.daily?h(tr(words.daily)+' · '+dailyDate(s.seed))+'<h2>'+(s.phase==='won'?t('Shift complete','挑战完成'):t('Duty handed over','已交班'))+'</h2><p>'+t('Correct ','判对 ')+s.right+'/'+s.history.length+' · '+t('Today’s best ','今日最高分 ')+d.bests[s.seed]+'</p>':endingText(s))+
 '<p>'+t('Reviewed payments ','复核赔付总额 ')+'$'+s.paid+' · '+t('Score ','得分 ')+s.score+'</p>'+
 btn('book',tr(words.book),'border big')+(s.daily?'':btn('gallery',tr(words.gallery),'border big'))+btn('restart',s.daily?t('Retry Daily','重试每日挑战'):tr(words.restart),'primary big')+btn('home',tr(words.home),'link')+'</section>'
}
function display(){
 const s=run
 if(!s)return title()
 if(done(s))return finalPage()
 const before=onStory()&&s.pos===12&&!s.compared&&s.phase==='play'&&!quiet()
 return deskTop()+(before?comparison():s.phase==='break'?resting():s.phase==='result'?result():
 '<div class="spread '+(quiet()?'single':'')+'">'+(quiet()?'':pagePics(s.deck[s.pos]))+file()+'</div>')+
 (onStory()?'<div class="foot">'+btn('quick',quiet()?tr(words.scene):t('Quick desk','快捷核赔'))+btn('journal',tr(words.journal))+(assist()||s.pos>=3?btn('tools',tr(words.tools)):'')+'</div>':'')
}
function team(){
 return '<div class="team">'+list([[13,'Ada Ji','纪安','Independent review','独立复核'],[14,'Pei Qin','秦佩','Insurer rollout','保险方系统切换'],[15,'An Mo','莫安','Incoming contractor','新承包商'],[12,'Shu Wen','温舒','Outgoing records custodian','原承包商档案保管员']].map(x=>'<div>'+img('p'+x[0],'portrait')+'<span>'+t(x[1],x[2])+'<small>'+t(x[3],x[4])+'</small></span></div>'))+'</div>'
}
function toolsPanel(){
 const s=run
 return '<p>'+t('Team credits ','团队点数 ')+s.coins+' · '+t('This run only','仅本局有效')+'</p>'+
 (s.phase==='result'?'<p class="note">'+t('Review in progress. Continue before purchasing.','正在复核，请继续后再购买。')+'</p>':'')+
 list([0,4,1,5,2,6,3,7,8,9,10,11].filter(i=>H.unlocked(s,i)).map(i=>{
 const u=H.upgrades[i],need=u.need,owns=H.owns(s,i)
 let reasons=[]
 if(!owns&&!done(s)){
 if(need>=0&&!H.owns(s,need))reasons.push(t('Requires ','需要 ')+tr(H.upgrades[need].name))
 if(s.phase!=='result'&&H.futureOnly(s,i))reasons.push(i===9&&s.daily?t('Story only','仅故事模式'):t('No remaining use','本局已无法使用'))
 if(s.coins<u.cost)reasons.push(t('Short by ','还差 ')+(u.cost-s.coins))
 }
 return '<div class="tool '+(need>=0?'dep':'')+'"><div><strong>'+tr(u.name)+'</strong><p>'+tr(u.desc)+'</p><small>'+(done(s)&&!owns?t('Run closed','本局已结束'):reasons.join(' · '))+'</small></div>'+btn('buy',owns?'✓':t('Buy ','购买 ')+u.cost,'border',i,!H.canBuy(s,i),'aria-label="'+tr(u.name)+' '+u.cost+'"')+'</div>'
 }))+(s.daily||s.early||s.pos>=12?'':'<p>'+t('More tools open on files 04, 05, 09 and 13. Reveal them early in Settings.','第 04、05、09、13 份逐步开放。可在设置中提前显示。')+'</p>')
}
function historyPage(){
 const p=detail,x=run.history[p],id=x.id,c=CASES[id]
 const future=run.history.flatMap((y,j)=>j>p&&CASES[y.id].links.includes(id+1)?[btn('history',t('Later file ','后续档案 ')+bookNum(y.id),'link',j)]:[])
 return person(id)+(run.daily?'':h(reviewDate(p))+pagePics(id,true))+facts(id)+review(run,p)+(run.daily?'':consequence(run,p)+links(id)+list(future))+
 btn('book',tr(words.book),'border big')
}
function book(){
 return h(t('At review · incremental payments','复核当时 · 本次赔付')+' $'+run.paid)+
 list(run.history.map((x,p)=>btn('history',img('p'+CASES[x.id].avatar,'portrait')+'<span>'+bookNum(x.id)+'　'+profile(x.id)+'<small>'+tr(CASES[x.id].title)+'</small></span><strong>'+(x.correct?'✓ ':'↺ ')+status(CASES[x.id])+'</strong>','record big',p)))+
 '<p>'+t('✓ Verified　↺ Corrected. Each entry keeps the decision at that time. Open it to see linked reviews.','✓ 核准　↺ 纠正。保留当时的决定，点开查看关联复核。')+'</p>'
}
function sceneStrip(k){
 const captions=[
 ['The old training room, just beyond alterations.','改衣处后面的旧培训室。'],
 ['Mo brings hot water before the queues form.','排队的人还没来，莫安先提来了开水。'],
 ['At lunch the queue for noodles reaches the lift.','午市面档的队伍排到了电梯。'],
 ['Qin brings back the borrowed chairs.','秦佩把借来的椅子搬回去。'],
 ['The packing tables fill again.','打包的长桌又坐满了人。'],
 ['Sun checks the signed record.','孙主任核对签收记录。'],
 ['After the last public lift.','最后一趟客梯停运后。'],
 ['One fold. Date facing out.','只折一道，日期朝外。']]
 return '<div class="strip">'+img([140,137,139,136,141,138,142,143][k])+'<span>'+tr(captions[k])+'</span></div>'
}
function journal(){
 const r=run
 return (r.history.length?'':'<p>'+t('The first entry follows your first stamp.','盖下第一枚印章后，就有记录了。')+'</p>')+
 list(r.history.map((x,p)=>{
  const k=Math.floor(p/4),b=BRIDGES[k],s=SCENES[p],isClose=p%4===3&&b&&(r.route.length>k||r.phase==='break'&&shift(r)===k)
  return (p%4?'':'<hr>'+h(shiftLabel(k)+'　'+reviewDate(p))+'<h3>'+label(p)+'</h3>'+sceneStrip(k))+
  btn('history',bookNum(p)+'　'+profile(p)+'　'+status(CASES[p]),'link',p)+'<p>'+tr(s.after||['',''])+'</p>'+callback(r,p)+
  (isClose?'<p>'+tr(b.close)+'</p>'+(r.packets[k]?'<p>'+tr(PUZZLES[k].why)+'</p>':'')+(r.route.length>k?h(tr(plans[r.route[k]])):''):'')
 }))
}
function badges(){
 const marks=H.badges(run),daily=run.daily
 const names=[['First correct call','第一次判对'],['Six in a row','连续六份判对'],['Eight right without hints or scans','八份判对，无提示或扫描'],[H.crewTarget(run)+' team tools',H.crewTarget(run)+' 项升级'],[(daily?2:6)+' correct integrity calls','异常核查判对 '+(daily?2:6)+' 份'],[(daily?50:95)+' trust','信任达到 '+(daily?50:95)],['Finish the run','完成本局']]
 return h(mode()+' · '+marks.filter(Boolean).length+'/7')+list(marks.map((yes,i)=>'<p class="badge">'+(yes?'✓　':'○　')+tr(names[i])+'</p>'))
}
function gallery(){
 return list(ENDS.map((e,i)=>btn('card','<b>'+two(i+1)+'</b><span>'+(d.cards[i+1]?tr(e.title):t('Undiscovered','尚未解锁'))+'<small>'+tr(e.clue)+'</small></span>'+(d.cards[i+1]?icon('arrow'):''),'record big',i+1,!d.cards[i+1])))
}
function settings(){
 const rows=[['sound',t('Sound','声音')],['still',t('Reduce motion','减少动效')],['quickmode',t('Quick desk · hide scenes','快捷核赔 · 隐藏剧情')],['early',t('Reveal tools early','提前显示全部工具')]]
 return btn('lang',t('语言　简体中文','Language　English'),'border big')+list(rows.map(([a,name])=>{
 const yes=pref[a==='quickmode'?'quick':a]
 return btn(a,'<span>'+name+'</span><strong>'+(yes?t('On','开'):t('Off','关'))+'</strong>','plan big','',false,'aria-pressed="'+yes+'"')
 }))+'<p>'+t('Quick desk keeps the same decisions. Read any scene in the Casebook. Early access keeps prices, requirements and timing.','快捷核赔保留所有决策。案件簿可回看剧情。提前显示不改变价格、前置条件或生效时间。')+'</p>'
}
function help(){
 return '<h3>'+t('Wenlu · the exceptions desk','文路百货 · 特别受理台')+'</h3>'+team()+'<p>'+t('You recommend a decision for four selected files a day. Compare the claim with its own contract. Each stamp is checked independently before payment. Qualified reviewers handle clinical questions. Records staff control originals. The store gets aggregate service figures only.','每天从队列选出四份档案。对照本案合同，提出处理建议。每次给付前均独立复核。医学问题交给合资格的评估人，原件由档案组管理，商场只能查看服务汇总。')+'</p><p>'+
 t('Service sets the benefit year. The authorised counter stamp dates delivery of listed items. Indexing makes an item searchable. A deductible is what the member bears before reimbursement. A cap limits payment. Fixed cash can exceed expenses.','就诊日期决定保障年度。指定柜台的收件章证明所列材料何日交到，录入后才可供检索。免赔额先由会员承担，报销受限额约束，定额津贴可高于实际费用。')+'</p><p>'+
 t('A correct call earns +3 trust and 100–150 points. Errors cost 7 trust on Story files 01–04, then 17. At zero you hand over. Saving money earns nothing. Team credits buy tools for this run. Scans remove one error. Hints in the first Story shift are free.','判对得 3 信任和 100 至 150 分。故事前四份判错扣 7 信任，之后扣 17，归零交班。少赔没有奖励。用团队点数升级本局工具。扫描可排除一个错误选项，故事首班提示免费。')+'</p><p>'+
 t('Starting with 05, inspect two papers before stamping for up to 2 trust. Only the seven optional break puzzles count as evidence for endings. Your decisions, staffing and trust shape the final scene.','从 05 起，盖章前可配对原件，最多恢复 2 信任。只有七道班间证据题计入结局。判断、排班与信任共同决定尾声。')+'</p><p>'+
 t('Daily is eight files in two shifts, refreshed at 00:00 UTC, 08:00 Shanghai. Retries keep your best. A / B / C stamp, Enter continues after review, Escape closes a panel.','每日挑战两班共八份，上海时间早八点（UTC 零点）更新。重试保留最佳成绩。A / B / C 盖章，复核后按回车继续，Esc 关闭面板。')+'</p><hr><small>'+
 t('All people, companies, benefits, rules and amounts are fictional and simplified for play. No professional advice. Saves stay in this browser.','人物、机构、保障、流程和金额均为游戏虚构并简化，不构成专业建议。进度保存在本浏览器中。')+'</small>'
}
function menu(){
 const r=run
 const items=r?['home',...r.history.length?['book']:[],...r.daily?[]:['journal'],...(assist()||r.pos>=3)?['tools']:[],'badges','gallery','help','settings','restart']:['story','daily','gallery','help','settings']
 return '<div class="menu">'+list(items.map(k=>btn(k,tr(words[k])+icon('arrow'),'plan big')))+(onStory()&&!done(r)?btn('quick',quiet()?tr(words.scene):t('Quick desk','快捷核赔'),'border big'):'')+'</div>'
}
const dialogs={book,menu,gallery,journal,tools:toolsPanel,settings,help,badges,history:historyPage,inspect:()=>pair(true),card:()=>endingText(d.cards[detail])+btn('gallery',tr(words.gallery),'border big'),photo:()=>img(detail,'wide')+'<p>'+tr(SCENES[Math.floor(detail/4)].beats[detail%4])+'</p>',
 restart:()=>'<p>'+t('Replace the current '+mode()+' run? The other mode, best scores and collected endings will stay.','确定重开当前的'+mode()+'？另一模式、最高分和已收集结局不受影响。')+'</p>'+btn('confirm',tr(words.restart),'primary big')+btn('close',t('Cancel','取消'),'border big')}
function pop(k,i=0,keep=false){
 if(!panel.open)returnFocus=doc.activeElement
 const previous=panel.open&&keep?doc.activeElement:null
 modal=k;detail=i
 const y=keep?panel.scrollTop:0
 panel.innerHTML='<div class="pophead"><h2 id="panelTitle">'+tr(words[k])+'</h2>'+btn('lang',t('中文','EN'),'lang')+ib('close','close',t('Close','关闭'))+'</div><div class="inside">'+dialogs[k]()+'</div>'
 if(!panel.open)panel.showModal()
 const ref=previous?.dataset?.a
 const choice=ref&&panel.querySelector('[data-a="'+ref+'"][data-i="'+previous.dataset.i+'"]:enabled')
 ;(choice||panel.querySelector('[data-a=close]')).focus({preventScroll:true})
 panel.scrollTop=y
}
function closePanel(){
 modal=''
 if(panel.open)panel.close()
 if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true})
 else if(returnFocus?.dataset?.a)doc.querySelector('[data-a="'+returnFocus.dataset.a+'"]')?.focus({preventScroll:true})
 returnFocus=null
}
function render(reset=true){
 const scroll=scrollY
 doc.documentElement.lang=t('en','zh-CN')
 doc.body.className=(run?'active':'front')+(pref.still?' still':'')
 header()
 main.innerHTML=display()
 warning()
 if(reset){main.focus({preventScroll:true});window.scrollTo(0,0)}else window.scrollTo(0,scroll)
}
function newGame(k){
 const daily=k==='daily'
 const r=H.start(daily?now():Math.floor(Math.random()*0x7fffffff),daily)
 r.early=pref.early
 d[k]=r
}
function openMode(k,restart=false){
 closePanel()
 if(k!=='title'&&(restart||!d[k]||k==='daily'&&d.daily.seed!==now()))newGame(k)
 d.view=k;run=d[k]||null;showScene=false;subtraction=''
 save();render()
}
function blockedByDate(){
 if(run?.daily&&run.seed!==now()){
  openMode('title')
  $('#warnings').textContent=t('A new Daily is ready. Yesterday’s score stays on record.','今日挑战已更新，昨日分数已保留。')
  return true
 }
 return false
}
function act(a,i){
 if(Vault.stale&&a!=='reload')return
 if(a==='reload'){location.reload();return}
 if(a==='ack'){Vault.ack();warning();return}
 if(blockedByDate())return
 if(a==='close'){closePanel();return}
 if(dialogs[a]){pop(a,i);return}
 if(a==='home'){openMode('title');return}
 if(a==='daily'||a==='story'){openMode(a);return}
 if(a==='confirm'){openMode(d.view,true);return}
 if(a==='take'){
  const f=$('#file');f.focus({preventScroll:true});f.scrollIntoView({block:'start',behavior:pref.still?'instant':'smooth'});return
 }
 if(['lang','early','sound','still','quickmode','quick'].includes(a)){
  if(a==='lang')pref.lang=1-pref.lang
  else if(a==='quick'){closePanel();if(quiet())showScene=true;else{pref.quick=true;showScene=false}}
  else if(a==='quickmode'){pref.quick=!pref.quick;showScene=false}
  else pref[a]=!pref[a]
  for(const r of [d.story,d.daily])if(r)r.early=pref.early
  save();render(a==='quick');if(modal)pop(modal,detail,true)
  return
 }
 const r=run
 if(a==='compare'){subtraction=$('#answerCount').value||'-';r.comparisonValue=subtraction;save();render();return}
 if(a==='compared'){r.compared=true;save();render();return}
 if(!r)return
 const e=a==='plan'?'next':a
 if(!H.act(r,e,i))return
 if(a==='answer'&&pref.sound){
  const sound=$('#stamp')
  sound.currentTime=0
  sound.play().catch(()=>{})
 }
 if(r.daily)d.bests[r.seed]=Math.max(d.bests[r.seed]||0,r.score)
 if(!r.daily&&done(r))d.cards[H.finale(r)]=JSON.parse(JSON.stringify(r))
 save()
 if(a==='mark'||a==='verify'||a==='buy'){
  header();pop(modal,detail,true)
  if(a==='verify')panel.querySelector('.debrief')?.scrollIntoView({block:'nearest'})
  return
 }
 const same=['scan','hint','pin','submit'].includes(a)
 if(a==='next'||a==='plan')showScene=false
 render(!same)
 if(a==='pin')doc.querySelector('[data-a=pin][data-i="'+i+'"]')?.focus({preventScroll:true})
 if(a==='scan'||a==='hint'){live(a==='scan'?t('One option ruled out','已排除一项'):tr(H.current(r).hint));$('#file')?.focus({preventScroll:true})}
 if(a==='hint')$('.note')?.scrollIntoView({block:'nearest'})
 if(a==='submit')$('.debrief')?.scrollIntoView({block:'nearest'})
 if(a==='answer'){
  const x=r.history.at(-1)
  live((x.correct?t('Verified','已核准'):t('Corrected','已纠正'))+' '+status(CASES[x.id]))
 }
}
doc.addEventListener('click',ev=>{
 const el=ev.target.closest('button[data-a]')
 if(!el||el.disabled)return
 if(ev.detail>0){
  const p=[ev.clientX,ev.clientY,performance.now()]
  if(lastTap&&p[2]-lastTap[2]<320&&Math.hypot(p[0]-lastTap[0],p[1]-lastTap[1])<=16)return
  lastTap=p
 }
 act(el.dataset.a,el.dataset.i===''?undefined:+el.dataset.i)
})
doc.addEventListener('keydown',e=>{
 if(panel.open||!run||e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,textarea,select'))return
 const a='abc'.indexOf(e.key.toLowerCase())
 if(a>=0&&run.phase==='play'&&$('#file')){e.preventDefault();act('answer',a)}
 if(e.key==='Enter'&&run.phase==='result'&&!e.target.closest('button')){e.preventDefault();act('next')}
})
panel.addEventListener('cancel',e=>{e.preventDefault();closePanel()})
doc.addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.hidden=true},true)
window.addEventListener('storage',e=>{if(Vault.changed(e)){closePanel();main.inert=true;head.inert=true;warning()}})
let currentDay=now()
function tick(){
 if(currentDay!==now()){currentDay=now();if(!blockedByDate()&&!run)render(false)}
}
setInterval(tick,10000);doc.addEventListener('visibilitychange',tick)
if(!blockedByDate())render()

