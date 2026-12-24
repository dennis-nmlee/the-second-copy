'use strict'
// Pure local rules. No network, player clock, or real claims inputs.
const H = ((cases) => {
  const upgrades = [
    [30,-1,'cash','Benefits calculator','赔付计算器','Free scan on payment cases.','金额核算案件可免费扫描。'],
    [35,-1,'report','Policy index','条款索引','Hints keep full points on coverage cases. +2 trust for each correct coverage call.','保障条款案件用提示不扣分，判对额外 +2 信任。'],
    [35,-1,'teams','Review team','复核团队','After the opening, Evidence mistakes cost 8 less trust.','首班保护期后，证据核查案件判错少扣 8 点信任。'],
    [40,-1,'shield','Anomaly alerts','异常预警','Free scan on integrity cases. Alerts only guide review.','异常案件可免费扫描，预警仅辅助复核。'],
    [55,0,'board','Code and cost match','编码与费用比对','Correct payment or integrity calls earn 45 extra points.','金额核算或异常案件判对多得 45 分。'],
    [55,1,'spark','Decision support','核赔辅助','Free scan on coverage cases and full hint points on every case.','保障条款案件免费扫描，所有案件用提示均不扣分。'],
    [60,2,'reach','Member liaison','会员联络员','Restore 7 trust after each complete shift, if trust remains.','每班结束若信任未归零，恢复 7 点。'],
    [55,3,'tech','Evidence network','证据关联图','Free scan on evidence cases. Correct integrity calls restore 5 extra trust.','证据核查案件免费扫描，异常案件判对额外 +5 信任。'],
    [45,-1,'events','Peer coaching','同伴辅导','Gain one extra scan now and per future shift.','立即及之后每班多一次扫描。'],
    [70,8,'score','Quality circle','质控小组','Story only. Starting next shift, the first mistake each shift costs 7 less trust.','仅限故事模式。从下一班起，每班首次判错少扣 7 点信任。'],
    [50,-1,'deals','Team rhythm','团队默契','Earn 3 extra credits per correct call on a streak of 3 or more.','从连续第 3 次判对开始，每次多得 3 团队点数。'],
    [75,10,'collection','Senior desk','资深专席','Every correct call on a streak of 4+ earns 85 bonus points.','从连续第 4 次判对开始，每次多得 85 分。']
  ].map(([cost,need,icon,en,zh,a,b])=>({cost,need,icon,name:[en,zh],desc:[a,b]}))
  function random(seed){
    let x = seed >>> 0
    return () => (x=(Math.imul(x,1664525)+1013904223)>>>0)/4294967296
  }
  function shuffle(a,rng){
    for(let i=a.length-1;i>0;i--){
      const j=Math.floor(rng()*(i+1))
      ;[a[j],a[i]]=[a[i],a[j]]
    }
    return a
  }
  // Keep the original draw for an in-progress challenge and its same-day
  // retries. A new UTC day gets the balanced schedule regardless of history.
  function start(seed=1,daily=false,previous=null){
    const legacy=previous?.daily&&previous.v===2&&previous.seed===seed
    return deal(seed,daily,daily&&!legacy?3:2)
  }
  function deal(seed,daily,v){
    const deck=cases.map((_,i)=>i)
    if(daily){
      // Adjacent YYYYMMDD numbers can give nearly identical first random
      // draws. Instead shuffle each family once per four-day UTC interval,
      // then deal two unused files per family each day. This also spans
      // month ends and leap days. Numeric non-calendar seeds support QA.
      const legacy=v===2
      const day=seed>=10000101&&seed<=99991231?
        Date.UTC(Math.floor(seed/10000),Math.floor(seed/100)%100-1,seed%100)/86400000:seed
      const block=Math.floor(day/4), offset=legacy?0:2*(day-4*block)
      const r=random(legacy?seed:Math.imul(block,2654435761))
      const pick=['pay','terms','integrity','review'].map(cat=>shuffle(deck.filter(i=>cases[i].cat===cat),r))
      const sort=legacy?r:random(Math.imul(day,2246822519))
      deck.splice(0,deck.length,...[0,1].flatMap(k=>shuffle(pick.map(group=>group[offset+k]),sort)))
    }
    const coins=daily?35:10
    return {v,seed,daily,early:false,log:[],peak:daily?32:70,deck,pos:0,phase:'play',trust:daily?32:70,coins,earned:coins,used:0,
      score:0,streak:0,best:0,right:0,paid:0,owned:[],hinted:false,removed:-1,focus:1,
      history:[],plan:-1,guard:false,bonus:0,healed:0,packets:Array(7).fill(null),pins:[],
      ...(daily?{}:{route:[]})}
  }
  const current=s=>cases[s.deck[s.pos]]
  const order=s=>shuffle([0,1,2],random((Math.imul(s.seed+13,2654435761)^Math.imul(s.pos+1,6971))>>>0))
  const owns=(s,i)=>s.owned.includes(i)
  const price=(s,i)=>upgrades[i].cost
  const crewTarget=s=>s.daily?3:4
  const scanUpgrade={pay:0,terms:5,integrity:3,review:7}
  const freeScan=s=>owns(s,scanUpgrade[current(s).cat])
  const freeHint=s=>(!s.daily&&s.pos<4)||owns(s,5)||(owns(s,1)&&current(s).cat==='terms')
  const correctToday=s=>s.history.slice(s.pos-s.pos%4).filter(x=>x.correct).length
  const packetIndex=s=>Math.floor(s.pos/4)
  const papers=s=>shuffle([0,1,2,3],random((Math.imul(s.seed+315,24751)^Math.imul(s.pos,45247))>>>0))
  const path=s=>s.daily?[]:s.route.slice()
  const unlockAt=[4,4,4,4,9,9,9,9,5,13,5,13]
  const unlocked=(s,i)=>Number.isInteger(i)&&!!upgrades[i]&&
    (s.daily||s.early||s.pos+1>=unlockAt[i]||owns(s,i))
  function badges(s){
    return [s.right>0,s.best>=6,s.history.filter(x=>x.correct&&!x.hint&&!x.scan).length>=8,
      s.owned.length>=crewTarget(s),storyStats(s).integrity>=(s.daily?2:6),
      s.peak>=(s.daily?50:95),s.phase==='won']
  }
  function storyStats(s){
    const plans=[0,0,0]
    for(const choice of path(s))if(choice>=0)plans[choice]++
    const packets=s.packets.filter(packet=>packet?.correct).length
    const integrity=s.history.filter(x=>x.correct&&cases[x.id].cat==='integrity').length
    return {packets,integrity,plans}
  }
  // Decide from the saved run alone. The first qualifying ending wins.
  function finale(s){
    if(s.daily)return null
    if(s.phase==='lost')return s.history.length<16?7:8
    if(s.phase!=='won')return null
    const {packets,integrity,plans}=storyStats(s)
    if(s.trust>=85&&s.right>=29&&packets>=5&&!plans.includes(0))return 1
    if(packets>=4&&integrity>=6)return 2
    if(plans[0]>=4&&s.trust>=65)return 3
    if(plans[1]>=4&&s.right>=26)return 4
    if(plans[2]>=4&&s.owned.length>=4)return 5
    return 6
  }
  // Evaluate usable timing at the actual purchase point. At a break, the
  // fourth case has already settled, so only the following files still count.
  function futureOnly(s,i){
    if(!['play','break'].includes(s.phase))return true
    if(i===9)return s.daily||s.pos>=s.deck.length-4
    const atDesk=s.phase==='play'
    const startPos=s.pos+Number(!atDesk)
    const remaining=s.deck.slice(startPos).map(id=>cases[id].cat)
    const scannable=j=>j>0||!atDesk||s.removed===-1
    const scan=cat=>remaining.some((c,j)=>cat===c&&scannable(j))
    const combo=next=>unlocked(s,next)&&s.coins>=price(s,i)+price(s,next)&&!futureOnly(s,next)
    switch(i){
      case 0:return !scan('pay')&&!combo(4)
      case 1:return !remaining.includes('terms')&&!combo(5)
      case 2:return !remaining.some((c,j)=>c==='review'&&(s.daily||startPos+j>=4))&&!combo(6)
      case 3:return !scan('integrity')&&!combo(7)
      case 4:return !remaining.some(c=>c==='pay'||c==='integrity')
      case 5:return !remaining.some(c=>c!=='terms')&&!scan('terms')
      case 7:return !scan('review')&&!remaining.some((c,j)=>c==='integrity'&&(j>0||s.trust<97))
      case 8:{
        const now=remaining.slice(0,4-startPos%4),later=remaining.slice(now.length)
        const cost=(a,active)=>a.filter((c,j)=>!owns(s,scanUpgrade[c])&&(!active||scannable(j))).length
        // An extra scan has value only if a shift can use it. Even if all
        // categories scan free, coaching can still lead to a usable guard.
        return cost(now,atDesk)<=(atDesk?s.focus:1)&&cost(later.slice(0,4),false)<=1&&!combo(9)
      }
      // A point of budget earned only on the last file cannot be spent.
      case 10:return s.streak+remaining.length<4||(remaining.length===1&&!combo(11))
      case 11:return s.streak+remaining.length<4
      default:return false
    }
  }
  function canBuy(s,i){
    if(!unlocked(s,i))return false
    const u=upgrades[i]
    return (s.phase==='play'||s.phase==='break')&&!owns(s,i)&&s.coins>=u.cost&&
      (u.need<0||owns(s,u.need))&&!futureOnly(s,i)
  }
  function award(s,n){s.coins+=n;s.earned+=n}
  // Cross-checks are optional. A submitted pair can never be paid twice.
  const slipCount=p=>p<4?0:p<12?4:p<24?5:6
  const slips=s=>shuffle(Array.from({length:slipCount(s.pos)},(_,i)=>i),random(Math.imul(s.seed+37,17623)^Math.imul(71+s.pos,53639)))
  function transition(s,action,i) {
    if(s.phase==='won'||s.phase==='lost')return false
    if(s.phase==='break'&&!s.daily&&!s.packets[packetIndex(s)]){
      if(action==='pin'&&[0,1,2,3].includes(i)){
        const k=s.pins.indexOf(i)
        if(k>=0)s.pins.splice(k,1)
        else if(s.pins.length===2)return false
        else s.pins.push(i)
        return true
      }
      if(action==='submit'&&s.pins.length===2){
        const correct=s.pins.every(id=>id<2)
        s.packets[packetIndex(s)]={ids:s.pins.slice(),correct}
        if(correct)award(s,8)
        return true
      }
    }
    if(action==='buy'){
      if(!canBuy(s,i))return false
      const u=upgrades[i]
      s.coins-=u.cost;s.used+=u.cost;s.owned.push(i)
      if(i===8&&s.phase==='play')s.focus++
      return true
    }
    if(action==='next'&&s.phase==='result'){
      if(s.trust<=0){s.phase='lost';return true}
      if(s.pos%4===3){
        const hit=correctToday(s)
        s.bonus=(hit===4?10:0)+(s.plan===1&&hit>=3?15:0)
        award(s,s.bonus)
        s.healed=owns(s,6)?Math.min(7,100-s.trust):0
        s.trust+=s.healed
        s.phase=s.pos===s.deck.length-1?'won':'break'
        return true
      }
      advance(s)
      return true
    }
    if(action==='next'&&s.phase==='break'){
      if(i!==undefined&&![0,1,2].includes(i))return false
      if(!s.daily)s.route=path(s).concat(i??0)
      s.plan=i??0
      if(s.plan===0)s.trust=Math.min(s.trust+6,100)
      s.focus=1+Number(owns(s,8))+Number(s.plan===2)
      s.guard=owns(s,9)
      advance(s)
      return true
    }
    if(s.phase!=='play')return false
    if(!s.daily&&s.pos>=4&&!s.checks?.[s.pos]){
      if(action==='mark'&&Number.isInteger(i)&&i>=0&&i<slipCount(s.pos)){
        const marks=s.marks||[],k=marks.indexOf(i)
        if(k!==-1)marks.splice(k,1)
        else if(marks.length<2)marks.push(i)
        else return false
        if(marks.length)s.marks=marks
        else delete s.marks
        return true
      }
      if(action==='verify'&&s.marks?.length===2){
        const correct=s.marks.every(x=>x<2)
        const gain=correct?Math.min(2,100-s.trust):0
        s.checks??=Array(32).fill(null)
        s.checks[s.pos]={ids:s.marks,correct,gain}
        delete s.marks
        s.trust+=gain
        return true
      }
    }
    if(action==='hint'&&!s.hinted){s.hinted=true;return true}
    if(action==='scan'&&(s.daily||s.early||s.pos>=2)&&s.removed<0&&(freeScan(s)||s.focus>0)){
      if(!freeScan(s))s.focus--
      s.removed=order(s).indexOf((s.pos+s.seed)%2+1)
      return true
    }
    if(action!=='answer'||![0,1,2].includes(i)||i===s.removed)return false
    const c=current(s),choice=order(s)[i],correct=choice===0,old=s.trust
    s.streak=correct?s.streak+1:0
    s.best=Math.max(s.best,s.streak)
    const points=correct?100+Math.min(s.streak-1,5)*10-(s.hinted&&!freeHint(s)?30:0)
      +(owns(s,4)&&['pay','integrity'].includes(c.cat)?45:0)+(owns(s,11)&&s.streak>=4?85:0):0
    const coins=correct?10+(s.streak>=3?(owns(s,10)?6:3):0):2
    if(correct){
      s.right++
      s.trust=Math.min(100,s.trust+3+(c.cat==='terms'&&owns(s,1)?2:0)+(c.cat==='integrity'&&owns(s,7)?5:0))
    }else{
      s.trust=Math.max(0,s.trust-(!s.daily&&s.pos<4?7:17-(c.cat==='review'&&owns(s,2)?8:0)-(s.guard?7:0)))
      s.guard=false
    }
    // Independent final review corrects mistakes before any disbursement.
    delete s.marks
    s.paid+=c.paid;s.score+=points;award(s,coins)
    s.history.push({id:s.deck[s.pos],choice,correct,points,coins,trust:s.trust-old,scan:s.removed>=0,hint:s.hinted})
    s.phase='result'
    return true
  }
  function advance(s){
    s.pos++;s.phase='play';s.hinted=false;s.removed=-1;s.bonus=0;s.healed=0;s.pins=[]
  }
  // Only committed actions are journalled. Flipping a paper never grows
  // the save. The ordered pair is committed together with its submission.
  function act(s,action,i){
    const wasBreak=s.phase==='break'
    if(!transition(s,action,i))return false
    s.peak=Math.max(s.peak,s.trust)
    if(action==='pin'||action==='mark')return true
    let args=[]
    if(action==='verify')args=s.checks[s.pos].ids.slice()
    else if(action==='submit')args=s.packets[packetIndex(s)].ids.slice()
    else if(action==='buy'||action==='answer')args=[i]
    else if(action==='next'&&wasBreak)args=[s.plan]
    s.log.push([action,...args])
    return true
  }
  // Rebuild the entire financial ledger and history. Matching the balances
  // alone would miss impossible purchase dates, scans or duplicate bonuses.
  // The reveal preference can be changed at any time, including after a
  // purchase. Extra interface properties are deliberately outside the ledger.
  function same(x,y){
    if(x===y)return true
    if(!x||!y||typeof x!=='object'||typeof y!=='object'||Array.isArray(x)!==Array.isArray(y))return false
    const keys=Object.keys(x)
    if(Array.isArray(x)&&x.length!==y.length)return false
    return keys.length===Object.keys(y).length&&keys.every(k=>Object.hasOwn(y,k)&&same(x[k],y[k]))
  }
  function valid(s){
    if(!s||!(s.v===2||s.daily&&s.v===3)||typeof s.daily!=='boolean'||typeof s.early!=='boolean'||
       !Number.isSafeInteger(s.seed)||s.seed<0||!Array.isArray(s.log)||s.log.length>190)return false
    const t=deal(s.seed,s.daily,s.v)
    t.early=true
    for(const item of s.log){
      if(!Array.isArray(item)||item.length>3)return false
      const [action,i,j]=item
      if(action==='mark'||action==='pin')return false
      if(action==='verify'||action==='submit'){
        const select=action==='verify'?'mark':'pin'
        if(!act(t,select,i)||!act(t,select,j))return false
      }
      if(!act(t,action,i))return false
    }
    // Restore unsubmitted selections only in their legal phase.
    if(s.marks!==undefined){
      if(!Array.isArray(s.marks)||s.marks.length>2)return false
      for(const i of s.marks)if(!act(t,'mark',i))return false
    }
    if(!Array.isArray(s.pins)||s.pins.length>2)return false
    if(!t.pins.length)for(const i of s.pins)if(!act(t,'pin',i))return false
    t.early=s.early
    for(const opt of ['marks','checks','route'])if(!same(t[opt],s[opt]))return false
    return Object.keys(t).every(k=>same(t[k],s[k]))
  }
  return {start,act,unlocked,badges,cases,upgrades,order,current,price,owns,canBuy,futureOnly,crewTarget,valid,freeScan,freeHint,correctToday,papers,packetIndex,path,storyStats,finale,slips,slipCount}
})(typeof module==='undefined'?(typeof CASES==='undefined'?[]:CASES):require('./cases.js'))
if(typeof module!=='undefined')module.exports=H

