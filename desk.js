'use strict'
const doc=document, $=s=>doc.querySelector(s), main=$('#main'), panel=$('#panel'), head=$('#head')
const d=Vault.read(), pref=d.prefs
// File text retained for already-stamped reviews from the first publication.
// Only new decisions use revised options and response wording.
const [firstClaims,firstScenes,firstBridges]=[{"5":{"facts":["A routine visit at an outside clinic cost $150. Both clinics contracted under this district benefit were accessible at the time.","本次在网外诊所常规就诊，费用 $150。就诊时，本区这项保障下的两家签约诊所都能接诊。"]},"6":{"choices":[["Trace the packet, seek a verified copy and keep appeal open","追查原件并向授权方核验副本，保留申诉"],["Pay $140","赔付 $140"],["Ask Yan to start a new claim","要求罗燕重新申请"]],"facts":["Open appeal. Planned specialist visit $140. The note mentions a referral. Counter receipt W-184 lists referral R-6, accepted 4 Jan before the 6 Jan deadline. The copy cannot be found. Closure notice 7 Jan, challenged 8 Jan.","申诉在审。预约专科就诊 $140，病历提及转诊。指定柜台回执 W-184 列明转诊单 R-6，1 月 4 日已收，早于 6 日截止日。原件暂未找到。7 日发出程序结案通知，8 日收到申诉。"],"rule":["Keep the appeal open. A counter stamp proves delivery of listed items. Verify a dated referral issued before the visit through an authorised source. Trace any prior submission.","申诉期间保留案件。指定柜台印章证明所列材料已交。须向获授权的来源核验就诊前签发的转诊单，查找已交材料。"]},"8":{"choices":[["Correct receipt, decline with reasons and appeal rights","更正收件日，说明拒赔原因及申诉途径"],["Use day 35 to pay","按第 35 天赔付"],["Ask for a fresh filing dated after the wait","要求用等待期满后的日期重新交件"]],"facts":["This separate routine visit and hand-in both fell on 30 Dec, policy day 30. Routine cover began on 31 Dec, day 31. Both the received and index fields show 4 Jan (day 35).","另一次常规就诊，12 月 30 日就诊并交件，均为保单第 30 天。常规保障从 12 月 31 日即第 31 天起生效。系统收件栏和索引栏都显示 1 月 4 日（第 35 天）。"],"rule":["Correct receipt to the counter stamp. Use service date for the waiting period. Give reasons and appeal rights for any exclusion.","按柜台收件章更正收件日。等待期以就诊日为准。如不在保障期内，应说明理由并告知申诉途径。"]},"20":{"choices":[["Refer the pattern, keep all files open","转专项核查，八份申请均保留"],["Reject all eight claims","拒赔全部八份申请"],["Merge into one claim","合并为一份申请"]],"why":["The pattern needs investigation. It cannot establish fraud or erase eight separate members’ rights.","异常模式需要调查。仅凭这一点无法认定欺诈，也不能取消八名会员各自的权益。"],"rule":["Send unresolved cross-member patterns to the integrity team. Keep individual claims open during review.","跨会员异常经初核仍无法解释时，交专项调查组复核。期间保留每份申请。"]},"24":{"choices":[["Reopen and pay $140","重审并赔付 $140"],["Uphold the closure","维持结案"],["Require a new referral","要求重新开转诊单"]],"errors":[["The 7 Jan notice missed a timely delivery on 4 Jan.","1 月 7 日的通知漏看了 4 日按时提交的材料。"],["A new referral could not establish a prior issue date. R-6 already does.","新开的单据无法证明当时已转诊，R-6 已能证明。"]]},"29":{"choices":[["Await the necessity review","等待必要性复核结果"],["Pay $300 now","立即赔付 $300"],["Decline for no approval","因未预授权拒赔"]],"rule":["Emergency status waives advance approval only. Every admission needs a necessity finding before payment.","急诊只免除预先授权。每次住院均须在赔付前完成必要性复核。"]},"31":{"choices":[["Pay $320","赔付 $320"],["Pay $340","赔付 $340"],["Pay $310","赔付 $310"]],"errors":[["The guest fee must come off even with a separate deductible. The cap is only a limit.","另扣免赔额也要先剔除陪护费。额度只是上限。"],["That takes the policy’s $50 off after applying 80%. It belongs before the percentage.","把本保单的 $50 免赔额放在乘 80% 后扣了，应该先扣再乘。"]],"why":["Bill $600 − guest fee $50 − other plan $100 − policy deductible $50 = $400. At 80%, that is $320, within $340. Balance left $20.","账单 $600 − 陪护费 $50 − 他保已赔 $100 − 本保单免赔额 $50 = $400。按 80% 赔付 $320，未超过 $340，剩余额度 $20。"]}},{"5":{"beats":[["Ren calls from inside a lift. Every few seconds he asks if you’re still there.","徐任从电梯里打来电话。每隔几秒就问一句：“还在吗？”"],["His maintenance round passed a clinic just as it opened. He chose it for convenience.","那天他巡检经过一家刚开门的诊所，图近，就在那儿看了。"],["The network desk sends the opening records for both clinics on his plan.","定点服务台调来他那份计划里两家诊所的营业记录。"]],"out":[["“Right. I saved twenty minutes.” A ding. “You still there?”","“行，省了二十分钟。”叮的一声。“还在吗？”"],["Ada checks both opening logs. The lift makes another trip while Ren waits.","纪安重核两份营业记录。徐任等的工夫，电梯又跑了一个来回。"],["Ada reads him the outside rate. “I’ll write that inside the cover,” he says.","纪安念出非定点比例。“我把它记封皮里面。”"]]},"6":{"beats":[["At four in the afternoon Yan opens her breakfast. Three missed calls, all while she slept after cleaning the store overnight.","下午四点，罗燕打开早饭。三个未接来电，全在她做完夜班保洁补觉的时候。"],["“Try me after four. Please don’t ask me to bring the same thing twice.”","“过了四点再打。别又叫我把交过的东西交一遍。”"],["Her appeal includes yellow receipt W-184. It lists referral R-6. The image slot where the referral should be is empty.","申诉里附着黄联 W-184，上面列有转诊单 R-6。该放转诊单影像的地方却是空的。"]]},"12":{"beats":[["Your invitation to celebrate a successful migration doubles as a cake voucher. On the other side of the frosted glass, someone is counting forks.","庆祝系统迁移成功的请柬还兼作蛋糕券。磨砂玻璃另一边，有人在数叉子。"],["Jun calls from the stockroom. An extra night on the ward left his family with two bags packed for the same journey home.","苏俊从库房打来电话。多住了一晚，家里人为了接他出院，前后收拾了两回行李。"],["His receipt tells you the price of that night. “Do you need me to tell you what happened?”","收据上印着那晚的价钱。“要我把那晚的事讲一遍吗？”"]],"out":[["“We’ll ask the ward for the note. You can get back to work.” Jun puts the phone back on the loading desk.","“我们找病区调记录。您先忙吧。”苏俊把电话放回收货台。"],["Ada catches the missing review. Jun has to take a second call over the noise of a pallet truck.","纪安发现还缺一次评估。苏俊只好在搬运车的噪声里再接一次电话。"],["Ada requests the note. “So I can put these bags away?” Jun asks again. You confirm the hospital will handle it.","纪安调取记录。“那我能把包收起来了？”苏俊又问了一次。你确认由医院接手。"]]},"16":{"after":["Shu comes up with the authorised duplicate contents manifest. “The other signature you were all waiting for.” The depot signed for sealed C17. The manifest lists 17 numbered packets routed to an exception tray. Their scans sat in an unassigned queue. Her team stops packing.","温舒按授权带来留存的内容清单副本。“喏，你们嫌耽误事的那个签名。”接收站签收了封箱的 C17。清单列出 17 份有编号的材料，另转异常件托盘。扫描件全留在未分配队列里。她那组人放下了打包的纸箱。"]},"18":{"beats":[["Jun’s name comes back in the tray from the independent necessity reviewer.","独立必要性评估员送回的文件盘里，又见到苏俊的名字。"],["The missing ward note is attached. Beneath it the hospital has separated a charge for a guest.","缺的病区记录附在上面。下方，医院把陪护费用单列了出来。"],["“My wife sat in that chair all night. She says they should pay her.”","“我爱人在那把椅子上坐了一夜。她说，该给她发钱才是。”"]]},"24":{"beats":[["After four, as promised. Yan picks up on the third ring. In the background someone is fitting a bin liner with a snap.","按约定，过了四点才打。响到第三声，罗燕接了。那头有人啪地一下抖开垃圾袋。"],["Records matched R-6 inside C17 to W-184. The issuing clinic authenticated the original referral dated 15 December.","档案组将 C17 里的 R-6 与 W-184 核上。开具诊所核实了日期为 12 月 15 日的转诊单原件。"],["The visit was on the 17th. “Just a minute,” Yan says. “Let me get my pen.”","就诊是 17 日。“等我一下，”罗燕说，“我拿支笔。”"]],"out":[["You wait for a thank-you. “So I can stay on the rota tomorrow?” You say yes. One stroke of her pen crosses out a leave request.","你以为会听到一声谢谢。“那我明早不用请假了？”你说，不用。她提笔，在请假单上划了一道。"],["Ada checks the timely delivery against the appeal clause. You call back before Yan hands in her leave request. “So I can work tomorrow?” Yes. She strikes it out.","纪安对照申诉条款核准按时交件。你赶在罗燕交请假单前回了电话。“那我明早不用请假了？”不用。她一笔划掉了它。"],["Ada cancels the request for a fresh referral. “We have the original.” Yan asks, “So I can stay on the rota tomorrow?” You say yes. She crosses out the leave form.","纪安取消重开转诊单的要求。“原件就在这儿。”罗燕问：“那我明早不用请假了？”你说，不用。她划掉了请假单。"]]}},{"3":{"recap":[["Jun’s ward received your precise request in time for the evening records round.","苏俊所在病区收到你写明的调阅要求，正赶上晚间取档。"],["Ada’s amended request missed the first collection. The ward adds it to the evening records round.","纪安改好的申请错过了头一趟取档。病区把它补进晚间那一趟。"]],"callbacks":[["With Jun’s permission, his family gets a clear update. The ward will send the note directly.","经苏俊同意，家属收到确切消息。病区会直接发送记录。"],["Your revised form names the missing stay note. The ward no longer has to guess which page to copy.","修改后的表格点明缺的是哪份住院记录。病区不用再猜该复印哪页。"],["Your partner gets Jun’s request to ward records just before the collection cart leaves.","同事把苏俊的调阅单送到病区档案室，刚好赶上取件车。"]]}}]
for(const r of [d.story,d.daily,...Object.values(d.cards)])if(r&&!Number.isInteger(r.priorReviews))r.priorReviews=r.history.length
// Preserve what was read on completed files across the editorial revision.
// This boundary affects captions only. No financial values are loaded from it.
const [v3Scenes,v3Bridges,v3Endings,v3Claims]=[{"0":{"beats":[["Winter sun reaches halfway across the counter. Mei takes a pin from her cuff, fixes the sag in the curtain and sits down.","冬日的阳光刚好铺到柜台正中。乔梅从袖口摘下一枚珠针，把垂下来的帘角别好，坐了下来。"],["“You should put a chair on this side too. Some of us have been standing since seven.”","“这边也该添把椅子。我们有的人从七点就站着了。”"],["Pei Qin, our rollout manager, borrows a chair. An Mo, the new contractor’s supervisor, levels it with a folded sale tag. Mei offers a signed receipt. “Whenever you’re ready.”","负责系统切换的秦佩借来一把椅子。新承包商的主管莫安拿特卖吊牌折了两折，垫平椅脚。乔梅递过签了字的收据。“您请。”"]],"after":["From her pattern book, a yellow second copy folded once, date out. W-092, 4 January. Our confirmation says 7 January. “You gave me this on Monday. Why does your screen say Thursday?” Both dates follow the visit. The amount never changed.","旧纸样簿里夹着黄色第二联，只折了一道，日期朝外。W-092，1 月 4 日。旁边的确认单写着 1 月 7 日。“这张回执是你们星期一给我的，怎么系统里写的是星期四？”两个日期都在就诊之后，金额没变。"]},"1":{"beats":[["Price tags clack downstairs. At watch repairs Bo slips a loupe over one eye.","楼下，打价机咔嗒响个不停。修表柜的何博夹起目镜。"],["The date on his discharge slip is smaller than the date on a watch.","出院单上的日期比表盘上的日历还小。"],["He underlines “per night”. His pen zips back to his apron.","他在“每晚”下面划了一道，笔嗖地弹回围裙口袋。"]],"out":[["“More than this bill? I owe the man at shoes an egg tart.”","“比这张账单还多？那我得给鞋柜那小子买个蛋挞了。”"],["Ada circles the word “cash”. Bo lets the pen out again to copy the word.","纪安圈出“津贴”。何博又把笔拉出来，抄下这两个字。"],["Ada checks the second night. “Good,” says Bo. “I remember both ceilings.”","纪安重核第二晚。“对了，”何博说，“两晚的天花板我都记得。”"]],"after":["",""]},"2":{"beats":[["Lin flicks past forty photos of the sale windows. One red glove is an inch out of place in every one.","陶琳翻过四十张特卖橱窗的照片。每张里都有只红手套摆偏了一寸。"],["At last, a card slip. She zooms in.","终于翻到一张刷卡小票。她把图放大。"],["“I can make it bigger. I can’t make it say more.”","“放大行。多变出几个字来，我可没招。”"]]},"3":{"beats":[["Dong draws two coffees on the back of a till roll. He crosses one out.","余冬在收银纸背面画了两杯咖啡，又划掉一杯。"],["“Imagine you tap twice because the first cup never came.”","“第一杯一直没出，你就又按了一下。懂吧？”"],["He forwards the timeout screen from the staff café.","他从员工咖啡吧转来一张页面超时的截图。"]],"after":["The freight lift buzzes. Shu Wen, custodian for the outgoing firm, sends a fresh delivery back one floor for a second signature. Even the lift attendant sighs.","货梯嗡地响了。原承包商的档案员温舒让新来的一箱材料退回楼下，补一个签名。连开电梯的都叹了口气。"]},"4":{"beats":[["Overnight someone has moved the red glove. Lin has a better picture for you.","过了一夜，红手套挪正了。陶琳有张更值得看的照片。"],["The clinic cashier has sent a list of services and its matching receipt.","诊所收费处发来了项目清单和对应的收据。"],["“Same charge as yesterday. Quite a lot more nouns.”","“钱还是昨天那些钱。名堂倒多了不少。”"]],"out":[["“So that’s what the twenty was for.” Lin files the breakdown in a new album called Useful.","“原来那二十是这么扣的。”陶琳新建了个相册，叫“有用的”，把明细存了进去。"],["Ada puts the remaining deductible back in. Lin waits for the revised slip before saving it.","纪安补上剩余免赔额。陶琳等更正单到了才保存。"],["Ada numbers the two steps in the margin. Lin photographs the order as well as the total.","纪安在页边给两个步骤标上序号。陶琳拍下合计，也把顺序拍了进去。"]],"after":["You check the intake agreement. At designated counters, the white copy travels with the papers. The member keeps yellow. The stamp on either copy fixes the submission date for the items listed.","你核了收件协议。指定柜台的白联随件走，黄联交给会员。所列材料的提交日期，以两联上的收件章为准。"]},"6":{"beats":[["At four in the afternoon Yan opens her breakfast. Three missed calls, all while she slept after cleaning the store overnight.","下午四点，罗燕打开早饭。三个未接来电，全在她做完夜班保洁补觉的时候。"],["“Call after four. I took a morning off to bring that in. Please don’t make me do it twice.”","“过了四点再打吧。上回交这张纸就请了半天假。别又让我跑一趟。”"],["Her appeal includes yellow receipt W-184. It lists referral R-6. The image slot where the referral should be is empty.","申诉里附着黄联 W-184，上面列有转诊单 R-6。该放转诊单影像的地方却是空的。"]],"after":["You report the deadline risk. Ada flags the handover dates. Sun, the independent incident lead, immediately pauses automatic deadline closures and preserves both systems. The 7 January notice already went out. Sun includes closed cases in the lookback. Appeals stay open.","你上报误判逾期的风险，纪安标出交接日期。独立事件负责人孙主任立即暂停自动逾期结案，保全新旧系统。1 月 7 日的通知早已发出，回查因此也包括已结案件。申诉渠道照常开放。"]},"7":{"beats":[["Gu counts her till twice before ringing. “Either my glasses have gone or somebody’s changed a three.”","李谷把钱匣点了两遍才打电话。“要么我眼镜不行了，要么有人把三改了。”"],["The clinic sent one figure to billing and another to the signing desk.","诊所给收费处和签字台送去了两个不同的数字。"],["You set both records under the same lamp.","你把两张单据摆到同一盏灯下。"]]},"8":{"beats":[["Mei finds an older slip under a pattern for a school blazer. “One I made before Christmas. The blazer, I mean.”","乔梅从校服外套的纸样底下翻出一张更早的单子。“圣诞前做的。我说的是外套。”"],["A different visit. She handed it in the day she went.","这是另一次就诊，当天就交了材料。"],["You correct the received field to 30 December. She watches you turn to the cover schedule.","你把收件日期改回 12 月 30 日。她看着你翻到保障生效表。"]],"after":["Ada tries an empty receipt field on a test copy. The new software inserts the indexing date. “That could explain both of Mei’s slips.”","纪安在测试副本里留空收件栏，新系统自动填上了录入日。“乔梅那两张单子，这就说得通了。”"]},"9":{"beats":[["Han illustrates the floor guide. On today’s proof, alterations has six chairs. We have two and a little plant. Accurate.","齐涵画楼层导览。今天的校样上，改衣处六把椅子。我们两把，外加一盆绿植。很写实。"],["She asks whether her manager can see the name in her medical history.","她问，经理会不会看到病史里那个名字。"],["Qin kept individual names off the store report. Management receives service totals only. The clinical opinion comes to us through the insurer’s secure channel.","秦佩没让个人姓名进商场报表，管理层只收到汇总服务数据。临床意见由保险公司通过专用渠道送达。"]]},"10":{"beats":[["Ian, retired from accounts, still brings his own ruler. He lends it to you without comment.","陈岩从财务科退休后，出门还带着尺子。他一言不发地把尺子借给你。"],["A December charge is sitting on a statement printed in January.","十二月的费用列在一月打印的对账单上。"],["His ruler stops under a $90 reserve on the old ledger. “I can’t place that one.”","尺子停在旧账里一笔 $90 的预留款下。“这笔我没印象。”"]]},"11":{"after":["Mo supplies the routing logs. Ada maps the missing scans to one contractor change. “The intake desk changed hands. Nobody changed the contracts.” She requests the full Monday register.","莫安交来分拣日志。纪安发现，缺失的扫描件集中在同一次交接。“换的是收件人。保单谁也没改。”她调取了星期一的完整登记簿。"]},"12":{"beats":[["Your invitation to celebrate a successful migration doubles as a cake voucher. On the other side of the frosted glass, someone is counting forks.","庆祝系统迁移成功的请柬还兼作蛋糕券。磨砂玻璃另一边，有人在数叉子。"],["Jun calls from the stockroom. “That extra night in December? Ask my wife. She still talks about the chair.”","苏俊从库房打来电话。“十二月多住的那晚？问我爱人吧。那把椅子她到现在还念叨。”"],["His receipt tells you the price of that night. “Do you need me to tell you what happened?”","收据上印着那晚的价钱。“要我把那晚的事讲一遍吗？”"]],"after":["Ada taps Thursday’s “211 of 211 complete”. The report starts from linked files. Of Monday’s 228 packets, any without a link could never appear in its total.","纪安点了点星期四报表上的“211 份中完成 211 份”。报表从已关联的记录起算。星期一收到的 228 份里，没关联的根本进不了分母。"]},"13":{"beats":[["Kai brings two contract booklets from the tailoring room. He has stitched the covers together with red thread.","吴凯从裁缝间拿来两本合同，用红线把封皮缝在了一起。"],["“Take it out when you’re done. I need that colour for a pocket.”","“用完拆下来啊。有个口袋等着这颜色呢。”"],["His visit sits right on the join.","就诊那天，正好在接缝上。"]],"after":["Records matches Mei’s Monday slip to one of the 211. Its date was wrong, but the packet was there. The gap of 17 concerns other packets, some possibly add-ons to existing files.","档案组在 211 份里找到了乔梅星期一的那份。日期错了，材料在。差出的 17 份另有所指，其中可能有旧案补件。"]},"14":{"beats":[["At the flower counter Lu wraps a dozen tulips. She has an appointment for one question.","花柜的范露一边包郁金香，一边等叫号。她预约了时间，只问一件事。"],["“Did they check my visit or just the name over the door?”","“他们查的是我这次就诊，还是门口那块招牌？”"],["The second examiner has sent a signed result for her December visit.","第二位核查员已把她十二月那次就诊的核验结果签发过来。"]],"after":["A 5 January meeting extract arrives. “Reporting scope excludes unresolved intake.” No attendees on this page, no distribution list. A badly drawn report could still account for the cake.","1 月 5 日的会议摘录送到。“统计范围不含收件待处理项。”这一页没有出席人，也没有分送名单。也许只是报表设计不周，才有了那块蛋糕。"]},"15":{"beats":[["Bo’s pen cord has snagged on the borrowed chair. He frees it with a watchmaker’s screwdriver.","何博的笔绳勾住了借来的椅子。他用修表的小螺丝刀挑了出来。"],["“Same two nights. Different pocket.” He produces the separate room statement for that stay.","“还是那两晚。走另一个口袋。”他拿出同次住院单列的房费账单。"],["The two benefit headings differ by a few small words. Out comes the loupe.","两项保障的标题只差几个小字。目镜又派上了用场。"]],"out":[["“The first one counted nights. This one counts what each night cost.” Bo lets the cord wind in slowly.","“头一项数夜数。这一项看每晚花多少。”何博这回让笔绳慢慢收了回去。"],["Ada separates the two limits. Bo draws a tiny box around each night before putting his pen away.","纪安把两个限额拆开。何博给每晚各画了个小方框，才把笔收好。"],["Ada marks the first night’s excess. Bo has time to tighten a loose screw in the chair.","纪安标出头一晚超限的部分。何博趁这工夫拧紧了椅子上松动的螺丝。"]],"after":["Behind the partition, someone is cutting the last slice into two ever smaller halves. Records sends a dispatch reference, C17.","隔板那边，有人把最后一块蛋糕一分为二，又一分为二。档案组发来一个交运批号，C17。"]},"16":{"out":[["“I’ll put the smaller number on the outside. Less to hope for.” He grins.","“小数朝外吧。省得盼太多。”他咧嘴一笑。"],["Ada sets the first insurer’s transfer beside the bill. Ren turns the sleeve over a third time.","纪安把首家转账单摆到账单边上。徐任第三次翻过透明袋。"],["Ada finds the remaining expense. Ren borrows a marker to write the difference on the sleeve.","纪安核出余下的费用。徐任借了支笔，把差额写在透明袋上。"]],"after":["Shu brings the authorised duplicate manifest for 4 January. “They sighed last Monday too.” Two signatures. The depot took C17, seal 405 intact. All 17 packets on the list went to the exception tray. The routing log puts their scans in the unassigned queue. Her team stops packing.","温舒按授权带来 1 月 4 日留存的内容清单副本。“上个星期一，他们也叹气。”两个签名都在。接收站签收 C17，封签 405 完好。清单上 17 份材料全进了异常件托盘。分拣日志显示，扫描件留在未分配队列。她那组人放下了打包的纸箱。"]},"17":{"after":["A partial index on Shu’s copy reads “W-184 · R-6”. Yan’s referral has a place to look. Only the authorised records team can open, match and verify what is inside.","温舒那份清单的局部索引里写着“W-184 · R-6”。罗燕的转诊单有去处可查了。只有获授权的档案组能开封、匹配并核验内容。"]},"18":{"beats":[["Jun’s name comes back in the tray from the independent necessity reviewer.","独立必要性评估员送回的文件盘里，又见到苏俊的名字。"],["The missing ward note is attached. Beneath it the hospital has separated a charge for a guest.","缺的病区记录附在上面。下方，医院把陪护费用单列了出来。"],["“Remember that chair? My wife sat in it all night. She says they should pay her.”","“还记得那把椅子吗？我爱人坐了一夜。她说，该给她发钱才是。”"]]},"19":{"beats":[["Ian has sent a photocopy with a perfectly straight pencil line. He must own a second ruler.","陈岩寄来的复印件上有一道笔直的铅笔线。看来他还有第二把尺。"],["It runs between a settled fee and the same line on a January invoice.","线的两头，是一笔已结费用和一月账单上的同一项。"],["Beside the new examination someone has written “E9”. You have seen the amount before.","新检查旁边有人写了“E9”。那笔金额你见过。"]],"after":["Sun authorises weekend reconciliation under dual custody. Shu takes two names off the packing rota and puts them back on records duty.","孙主任批准周末在双人保管下清点核对。温舒从打包名单上划掉两个人，又把他们填回档案值班表。"]},"20":{"beats":[["Monday. Steam clouds the canteen glass above the stack of boxes. Lu has left fresh tulips in a jug by the counter.","星期一，纸箱上方的食堂窗户蒙了一层热气。范露在柜台边的水壶里插了几枝新鲜的郁金香。"],["A separate January bill of hers appears in a group alert. Eight people, one clinic, one invoice ID, one timestamp.","她一月份另一张票据出现在一组预警里。八个人，同一家诊所，同一票号，同一时间戳。"],["B8, eight times down the page. Ada stops you at the word “same”. “Same what, exactly?”","B8 在纸上排了八行。你刚说出“一样”，纪安就打断了你。“到底是什么一样？”"]],"after":["Separately, Sun’s incident review opens the weekend file. A signed exception list dated 6 January, 16:10, identifies all 17 C17 packets as unresolved. It establishes what was outstanding that afternoon.","另一边，孙主任的调查组翻开周末核对卷。1 月 6 日 16:10 的签字异常清单列明，C17 的 17 份材料当时仍待处理。这确定了当天下午的积压情况。"]},"21":{"beats":[["Mei has pinned a calendar page to a pattern. “The girls downstairs are running a book on how many times you’ll take fifty off.”","乔梅把一页日历别在纸样上。“楼下那帮姑娘正打赌呢，赌你们要扣几回五十。”"],["This is the follow-up rider. She turns straight to 5 January, the first visit in episode E6.","这回看的是复诊附约。她直接翻到 1 月 5 日，E6 这次诊疗的首诊日。"],["Her next mark is six squares away.","下一个记号离它六格。"]],"out":[["“I’ll have to tell them nobody won. They all went too high.”","“回去得告诉她们，谁也没赢。全猜多了。”"],["Ada finds the first deduction on E6. Mei rubs out a second pencil mark until the paper shines.","纪安在 E6 里找到了头一笔扣款。乔梅把第二道铅笔印擦得纸都发亮了。"],["Ada writes the percentage beside the date. Mei puts a circle round it for the girls downstairs.","纪安在日期旁补上比例。乔梅给它画了个圈，回去好讲给姑娘们听。"]],"after":["Sun matches the signed list to two recorded acknowledgements on 6 January. Mo at 16:32. Qin at 16:47. Both had received that exact list. Neither acknowledgement says what to do with it.","孙主任核对签字清单和 1 月 6 日的两条签收记录。莫安 16:32，秦佩 16:47。两人收到的确是这一版清单。两条签收都没说接下来怎么处理。"]},"22":{"after":["6 January, 17:08. The preserved release log contains Qin’s instruction to Mo. “Exclude unresolved packets from the completion count. Issue the linked total only.” The instruction establishes the choice. The acknowledgements put it after receipt of the list.","1 月 6 日 17:08，保全的上线日志中留有秦佩给莫安的指令。“未解决件不计入完成统计。只报已关联总数。”指令证明有人作了取舍，签收记录则证明取舍发生在两人收到清单之后。"]},"23":{"beats":[["Han sends the floor guide back. The little plant has acquired a red sale ribbon.","齐涵又发来楼层导览。小绿植上多了条红色特卖缎带。"],["A different visit is under review. The history field is familiar. The reason for this visit is missing.","这回核的是另一次就诊。病史栏眼熟，本次就诊原因却没写。"],["“Can you check that date too?” She has asked the clinic for the signed original.","“日期也能核一下吗？”她已向诊所要了签字原件。"]],"after":["7 January, 09:00. Mo and Qin both signed “All Monday intake complete”, without a qualification. Ada takes off her glasses. “The default explains the dates. It can’t sign this.” Sun documents the concealment. Mo’s firm risked a service credit for unresolved work. Qin had promised to release the old team. Independent review will determine responsibility.","1 月 7 日 09:00，莫安和秦佩共同签下“星期一全部收件已处理完毕”，没附任何例外。纪安摘下眼镜。“默认值能解释日期。它签不了这个字。”孙主任记录了隐瞒未结件的事实。莫安的公司可能因积压被扣服务费，秦佩已承诺撤下旧团队。责任由独立调查认定。"]},"24":{"beats":[["After four, as promised. Yan picks up on the third ring. In the background someone is fitting a bin liner with a snap.","按约定，过了四点才打。响到第三声，罗燕接了。那头有人啪地一下抖开垃圾袋。"],["Records matched R-6 inside C17 to W-184. The issuing clinic authenticated the original referral dated 15 December.","档案组将 C17 里的 R-6 与 W-184 核上。开具诊所核实了日期为 12 月 15 日的转诊单原件。"],["The visit was on the 17th. “Hang on. I’ve got my leave form here somewhere.”","就诊是 17 日。“等我一下。请假单就搁这儿了。”"]],"out":[["You almost say “You’re welcome.” Yan asks, “So I can stay on the rota tomorrow?” “Yes,” Ada says. One stroke through the leave request.","你差点把“不客气”说出了口。罗燕问：“那我明早不用请假了？”“不用。”纪安说。罗燕在请假单上划了一道。"],["Ada checks the timely delivery against the appeal clause. You call back before Yan hands in her leave request. “So I can work tomorrow?” Yes. She strikes it out.","纪安对照申诉条款核准按时交件。你赶在罗燕交请假单前回了电话。“那我明早不用请假了？”不用。她一笔划掉了它。"],["Ada cancels the request for a fresh referral. “We have the original.” Yan asks, “So I can stay on the rota tomorrow?” You say yes. She crosses out the leave form.","纪安取消重开转诊单的要求。“原件就在这儿。”罗燕问：“那我明早不用请假了？”你说，不用。她划掉了请假单。"]],"after":["You file a scan of the yellow copy beside the referral. At the other end of the line, the pen clicks shut.","你把黄联扫描件和转诊单并排归入申诉卷。电话那头，笔尖咔哒一声收了回去。"]},"25":{"after":["Sun’s team separates the 17 packets from the count of people affected. Several belong to files already open. No one can turn that inventory into a payment total.","孙主任的团队把 17 份材料与涉及人数分开统计。好几份是旧案补件。只凭这张清单，算不出该赔多少钱。"]},"26":{"beats":[["Ian comes to collect his ruler. “Just in case you’d finished with it.”","陈岩来取尺子。“想着你们兴许用完了。”"],["The audit traces E9, the January examination, to a reserve entered against December in error. The old balance has been restored.","复查循着一月检查 E9 查到一笔误记在十二月的预留款。旧年度余额已经调回。"],["He covers the paid column with his thumb. “Tell me what’s new money.”","他用拇指遮住已赔栏。“告诉我这回能新拿到多少。”"]]},"27":{"beats":[["Han’s appeal arrives with the signed treatment log. “I drew the New Year window the evening before. I remember the date.”","齐涵的申诉附上了签字诊疗日志。“前一晚我在画新年橱窗。日子我记得。”"],["The clinic copied a booking date into the service box. The original moves the visit forward by a day.","诊所把预约日期抄进了就诊栏。按原件，就诊日要往后挪一天。"],["The independent opinion has arrived too. You lay the two findings side by side.","独立评估意见也到了。你把两项结果并排放好。"]],"after":["The public lifts stop. Tomorrow Sun must decide whether the old queue can safely close. The hold and the right to appeal continue either way.","客梯停了。明天，孙主任要决定旧队列能否安全停用。无论结果如何，暂停自动结案的措施和申诉权都继续保留。"]},"28":{"after":["Access at three o’clock is settled. Sun checks the open-item list against the central team’s signed acceptance.","下午三点能否使用定点服务，已有定论。孙主任正逐项核对未结清单和中央组的签收表。"]},"29":{"beats":[["A call from Jun at the hospital. “Different admission. I’ve put Sunday at the top so our letters don’t cross.”","苏俊从医院打来电话。“这是另一次住院。星期日我写在最上面，省得两边说岔。”"],["The emergency desk has signed its part. A second box is empty.","急诊台签完了该签的那格。另一格空着。"],["The old stay note is still in his history. Its dates belong to December.","档案里还留着上次的住院记录。日期在十二月。"]],"out":[["Jun gets one named contact for the outstanding assessment. “Good. I can take the other number off the fridge.”","苏俊拿到待评事项的联系人姓名。“好，冰箱上另一个号码可以揭掉了。”"],["Ada retrieves the unsigned part of the record. Jun waits for a revised status and the reviewer’s contact.","纪安取回还没签字的那部分记录。苏俊等着更正后的进度和评估联系人。"],["Ada removes the advance-approval request. Jun writes down the one check that remains.","纪安撤去事先审批要求。苏俊记下唯一还在等的那项评估。"]],"after":["Emergency status confirmed. Necessity remains with the independent clinical reviewer. The transfer list carries both entries.","已核实急诊。必要性仍由独立临床评估员审查。移交单上两项都写明了。"]},"30":{"beats":[["Lu changes the water in the jug. “You can tell if you turn them round,” she says of the tulips.","范露给水壶换了水。“转过来就分得清了。”她说的是花。"],["The clinic reproduced B8 by exporting eight distinct encounter rows. One field pair was copied across the entire output.","诊所用八条不同的就诊记录重新导出，重现了 B8。一对字段被复制到了每一行。"],["The team has matched just one bill to its own signed visit and charge.","核查组只把其中一张账单与对应的签字就诊记录和费用核实了。"]],"after":["One matched. Seven open. A clinic export fault explains the repeated fields. It has no connection to the decision to omit C17.","一份核实，七份待查。字段重复源自诊所导出故障，和有意漏报 C17 无关。"]},"31":{"after":["The reviewer signs for $320. Sun has the reconciled list. Only the handover remains. Mei folds her copy once, date facing out.","复核员签准 $320。核对好的清单到了孙主任手里。只剩交接了。乔梅把自己的那联折了一道，日期朝外。"]}},{"0":{"close":["Back at your desk, Mei’s Monday copy lies beside the Thursday printout. Records finds the same gap on a second packet. A fresh roll of yellow paper waits by the printer. How many others?","回到柜台，乔梅那张星期一的黄联还挨着星期四的打印单。档案组又找到一份，同样差了三天。打印机旁放着一卷新黄纸。这样的还有多少？"],"callbacks":[["You catch Lin in the ten minutes between window changes. She reaches the cashier before her break ends.","你趁两次换橱窗之间的十分钟打给陶琳。休息结束前，她赶到了收费处。"],["The cashier ticks off both items on your clearer checklist. No second trip for Lin.","收费员照着改清楚的清单逐项打钩。陶琳不用再跑一趟。"],["A second examiner finds Lin’s itemised invoice in the clinic’s separate document channel and links it to the slip.","第二位核赔员在诊所专用通道找到陶琳的明细票，关联到小票。"]]},"1":{"close":["The cleaning trolley passes the training room. Yan taps her watch through the glass. You leave a note on tomorrow’s phone.","清洁车经过培训室。罗燕隔着玻璃点点手表。你在明天要用的电话上贴了张纸条。"]},"2":{"close":["A white envelope appears under the door. Inside, two lists for the same Monday and a cream-coloured invitation for tomorrow.","一只白信封从门缝里塞了进来。里面有同一个星期一的两张表，还有一张明天用的米色请柬。"]},"3":{"close":["The last slice of cake sits on a paper plate. Shu phones from the room below. “Do you still need that second signature?”","最后一块蛋糕搁在纸碟里。温舒从楼下打来电话。“那个签名，你们还要不要？”"]},"4":{"close":["Friday evening. Shu signs out two keys to two different people. She leaves a stack of unmade boxes by the canteen window.","星期五傍晚。温舒把两把钥匙分别登记给两个人。她把一摞没撑开的纸箱留在食堂窗边。"]},"5":{"close":["Sun returns the reconciled attachment index through the secure tray. Beside W-184, a call time in pencil.","孙主任通过专用文件盘送回核对后的附件索引。W-184 旁边，铅笔写着回电时间。"]},"6":{"close":["A second chair has appeared beside yours. On its seat, the open-item list for tomorrow’s handover.","你旁边多了一把椅子。椅面放着明天交接要用的未结清单。"]}},{"0":{"text":["Once every open item has a signed owner, Sun retires the old queue and extends the fix to every branch. The temporary desk closes. You spend spring teaching clerks to match the member’s yellow copy to the desk’s white one. Months later Mei asks for her acceptance record. Before she can unfold the page in her pattern book, a junior clerk reads out the date and every item. “You can put yours away,” he says. “I know,” she says, and checks his copy against hers.","每笔未结项都有人签收后，孙主任停用旧队列，把修正推广到每家分店。临时柜台撤了，你用一个春天教柜员把会员的黄联和柜台的白联一一核对。几个月后，乔梅来查收件记录。纸样簿里的纸还没展开，年轻柜员已经念出了日期和每一项材料。“您那张可以收起来了。”他说。“我知道。”她说着，还是把两联对了一遍。"]},"1":{"text":["The completion certificate is withdrawn. Sun keeps the old workflow available for an independent lookback. The temporary desk closes. You take a short assignment tracing earlier batches. At another branch a records worker sets down a carton with the same exception label. “Can you find a second copy?” you ask. “Which month?” She brings up an index of scans members supplied on appeal. You can account for 4 January. Nobody has counted the months yet.","完成证明被撤回。孙主任保留旧流程，供独立回查使用。临时柜台撤了，你暂时调去追溯更早的批次。另一家分店的档案员放下一箱材料，贴着同样的异常标签。“能找到第二联吗？”你问。“要几月份的？”她调出一份索引，列的全是会员申诉时提交的黄联扫描件。1 月 4 日这一天的数对清了。还得往前查几个月，谁也说不准。"]},"2":{"text":["Sun keeps the old queue open for the external review at the central office. You stay upstairs running a permanent evening desk. At 6:10 Yan walks in without taking leave. The yellow slip in her hand is a queue ticket for the woman she brought along. “Ask for the second copy,” Yan says. You pass it through the slot and show the woman where to find her number. Outside, someone has put the lights back on over alterations.","外部调查转到总部，孙主任保留旧队列供核查。你留在楼上，负责常设晚间柜台。六点十分，罗燕没请假就来了。手里的黄纸是替身后那位女士拿的排队号。“记得要第二联。”罗燕提醒她。你从窗口递出去，指给她看编号在哪儿。外面，改衣处的灯又亮了。"]},"3":{"text":["The desk closes. Sun preserves the old queue for independent review. You bring anonymised files to the insurer’s training room. A trainee asks for the second copy. You hand it over. “This box says ‘date’,” she says. “Date of what?” You’ve used that label for years. You push the exercise across to her. “Would you rewrite it?” Her first edit takes up three lines.","柜台撤了。孙主任保留旧队列供独立调查。你带着匿名处理过的案卷回保险公司做培训。学员要看第二联。你递过去。“这格就写了个‘日期’，”她说，“什么日期？”这个栏名你用了好多年。你把练习推给她。“你来改改？”她第一笔就写了三行。"]},"5":{"text":["Wenlu Central Exceptions signs for the protected files still open. Sun keeps the old queue there for review. You return to ordinary claims work. On the last afternoon someone comes up the stairs for a second copy. “Will you be here tomorrow?” You shake your head. Where the yellow slip once said “pending”, you write the name and number of Qiu at the central desk. The borrowed chair goes downstairs.","文路中央特案组签收了仍受保护的未结档案。孙主任把旧队列留在那里继续调查。你回去做常规核赔。最后一个下午，有人上楼来要第二联。“明天您还在吗？”你摇了摇头。黄联上原先写着“待处理”的地方，你填上中央组小邱的名字和电话。借来的椅子搬下楼去了。"]}},{"6":{"facts":["Open appeal. A note for the planned $140 specialist visit mentions a referral. Counter receipt W-184 lists R-6, accepted 4 Jan, due 6 Jan. No image found. Closure notice 7 Jan, challenged 8 Jan.","申诉在审。$140 的预约专科就诊记录提及转诊。指定柜台回执 W-184 列明 1 月 4 日收转诊单 R-6，截止日为 6 日。影像未查到。7 日发出结案通知，8 日收到申诉。"]},"9":{"facts":["This $95 visit falls in year one. Kora, a fictional condition, predated enrolment. An independent clinical reviewer has ruled out a link for this visit.","本笔 $95 就诊发生在保单首年。会员投保前已有虚构的柯拉症。独立临床复核员已排除本次就诊与它的关联。"]},"16":{"facts":["An older bill under a separate secondary rider totals $600 in eligible charges. The first insurer paid $450. Our normal benefit would be $300.","更早一笔申请走另一项补充医疗保障，符合条件的费用为 $600。首家已赔 $450，本保单正常可赔 $300。"]},"27":{"facts":["Independent review links this $210 visit to Kora. Verified appeal records replace 31 Dec with 1 Jan, the first day of policy year two. The receipt date never changed.","独立复核确认该笔 $210 就诊与柯拉症有关。经核实，申诉材料将就诊日从 12 月 31 日更正为保单第二年首日 1 月 1 日。收件日未变。"]},"28":{"facts":["The district’s only two contracted clinics share a building. A verified electrical fault closed it from noon. The network desk confirms no alternative at 15:00, when the $200 outside visit took place.","本区仅有的两家签约诊所同在一栋楼。经核实，大楼中午起因电路故障关闭。15 时网外就诊，费用 $200，网络服务台确认当时没有其他网内选择。"]}}]
for(const r of [d.story,d.daily,...Object.values(d.cards)])if(r){
 if(!Number.isInteger(r.originalCount)||r.originalCount<0||r.originalCount>r.history.length)r.originalCount=r.history.length
 if(typeof r.pastEnding!=='boolean')r.pastEnding=['lost','won'].includes(r.phase)
}
// Older saves keep the wording that the player actually reviewed. The
// boundary affects text only. The engine verifies the financial history.
const [v4Scenes,v4Bridges,v4Claims,v4Endings]=[{"0":{"beats":[["Winter sunlight cuts across your counter upstairs at Wenlu. Mei from Alterations pins up a drooping curtain before she sits down.","文路百货楼上，冬日的阳光照亮了半张柜台。改衣部的乔梅先把垂下来的帘角别好，才坐下来。"],["“A chair on this side would be nice too,” Mei says. “Some of us have been standing since seven.”","乔梅朝柜台这边指了指。“这边也添把椅子吧。我们有的人从七点就站着了。”"],["Pei Qin, our manager at the insurance company, finds a chair. An Mo, who runs the new paperwork team, slips a sale tag under the short leg. Mei hands you her receipt.","保险公司的秦佩搬来一把椅子。新接手收件的莫安拿张价签垫稳了椅脚。乔梅递过来一张收据。"]],"out":[["The stamp falls. “Eighty. Good. Now I can put it back in the envelope.” A pause. “Can I ask you about this date?”","印章落下。“八十。好，这就能装回信封里了。”她顿了顿。“有个日期，我想问问。”"],["Ada Ji turns the receipt around. “One hundred is the ceiling. There’s only eighty on the bill.” Mei waits for the correction, then points to the date.","复核员纪安把收据转过来。“一百是上限。人家只花了八十。”乔梅等你改完，指了指日期。"],["Mei keeps one finger on the paper. “If I let go, will it still be there?” Ada Ji verifies the receipt and clears $80.","乔梅一根手指还按着纸。“我一松手，这张还在吗？”纪安核实收据，确认赔付 $80。"]],"after":["Mei unfolds her yellow copy. The counter stamped it on 4 January. On screen, the box marked “Received” says 7 January. Her $80 is safe either way. “You gave me this on Monday. Why does your screen say Thursday?”","乔梅从纸样簿里取出黄联，展开那一道折痕。柜台盖的章是 1 月 4 日，电脑上「收件日」却写着 1 月 7 日。这回不影响那 $80。“这张回执是你们星期一给我的，怎么系统里写的是星期四？”"]},"1":{"beats":[["Price tags clack downstairs. At watch repairs Bo slips a loupe over one eye.","楼下，打价机咔嗒响个不停。修表柜的何博夹起目镜。"],["“The date on my watch is bigger than the one on this discharge slip.”","何博眯起了眼。“这出院单上的日子，写得比我手表上的日期还小。”"],["He underlines “per night”. His pen zips back to his apron.","他在“每晚”下面划了一道，笔嗖地弹回围裙口袋。"]],"out":[["“More than the bill? I owe the man in Shoes an egg tart. He said it went by the night.”","“比账单还多？那我欠鞋柜老周一个蛋挞。他说按晚算，我还不信。”"],["Ada circles the word “cash”. Bo lets the pen out again to copy the word.","纪安圈出“津贴”。何博又把笔拉出来，抄下这两个字。"],["Ada checks the second night. “Good,” says Bo. “I remember both ceilings.”","纪安重核第二晚。“对了，”何博说，“两晚的天花板我都记得。”"]],"after":["Ada Ji checks the figures at the next desk. “The company that collects our forms has changed. We still decide what the policy pays.”","隔壁的复核员纪安核完账，跟你说：“换的是帮咱们收材料的公司。赔多少，还是咱们保险公司照保单来算。”"]},"2":{"out":[["Lin saves the exact request. “That, I can show the cashier.”","陶琳存下补件要求。“这下我能跟收费员说清了。”"],["Ada stops the payment draft. Lin is already downstairs when the corrected request reaches her phone.","纪安拦下付款草稿。更正后的补件消息到达时，陶琳已经下楼了。"],["Ada keeps the file open. Lin waits for the second message before she puts on her coat.","纪安让案子继续受理。陶琳等到第二条消息才穿上外套。"]]},"3":{"out":[["One reference goes back to the café. Dong writes it on the surviving cup.","咖啡吧收到一个案号。余冬把它写在剩下的那杯旁边。"],["Ada catches the second draft. Dong gets one reference after the two records are joined.","纪安截住第二张付款草稿。记录合并后，余冬收到一个案号。"],["Ada removes the proposed alert. The retry log gives her everything she needs to join the files.","纪安撤下预警建议。重试日志足以让她合并两份记录。"]],"after":["Downstairs, Shu Wen keeps the old company’s records. Her team is packing up. She sends a fresh delivery back for a second signature. “I need to know who took the box.” Even the lift attendant sighs.","楼下的温舒替原来的公司管档案。她那组人正收拾东西准备撤走。新来的一箱材料少个签名，她又让人送回去。“总得知道是谁接的箱子吧。”连开货梯的师傅都叹了口气。"]},"4":{"out":[["“So I pay the first twenty.” Lin saves the bill in a new album called Useful.","“明白了，头二十块我自己出。”陶琳新建了个相册，叫「有用的」，把账单存了进去。"],["Ada puts the remaining deductible back in. Lin waits for the revised slip before saving it.","纪安补上剩余免赔额。陶琳等更正单到了才保存。"],["Ada numbers the two steps in the margin. Lin photographs the order as well as the total.","纪安在页边给两个步骤标上序号。陶琳拍下合计，也把顺序拍了进去。"]]},"5":{"beats":[["Ren calls from inside a lift. Every few seconds he asks if you’re still there.","徐任从电梯里打来电话。每隔几秒就问一句：“还在吗？”"],["“There’s a clinic on my maintenance round. Going there saved me twenty minutes.”","“巡检路上就有家诊所。就近看了，省了二十分钟。”"],["The network desk sends the opening records for both clinics on his plan.","定点服务台调来他那份计划里两家诊所的营业记录。"]]},"6":{"out":[["“So you’ll ask your own people first?” You tell her who will check and take down her number again, this time with an hour beside it.","“那你们先找自己人问？”你告诉她由谁核查，再记了一遍号码，这次旁边多了个时间。"],["Ada stops the draft and asks records to trace the attachment. Yan puts her chopsticks down until she hears the appeal is still open.","纪安拦下草稿，请档案组追查附件。听到申诉还在办，罗燕才重新拿起筷子。"],["Ada cancels the repeat request. “Use the appeal we have.” Yan waits on the line until the search has a reference.","纪安取消重复补件。“沿用现有申诉。”罗燕一直等到拿到查询编号才挂电话。"]],"after":["You show Ada the receipt and the closure letter. Sun, who leads the independent investigation, acts at once. “Stop the system closing claims for missed deadlines. Keep both sets of records. Check closed cases too.” Yan can still appeal. Her letter went out on 7 January, before the pause.","你把回执和结案信摊给纪安看。负责独立调查的孙主任马上交代：“先停掉逾期自动结案。新旧系统的记录都留好。已结案的也查。”罗燕那封信 1 月 7 日就寄出了，早于这次叫停。她的申诉继续办。"]},"7":{"beats":[["Gu counts her till twice before ringing. “Either my glasses have gone or somebody’s changed a three.”","李谷把钱匣点了两遍才打电话。“要么我眼镜不行了，要么有人把三改了。”"],["Her bill says P8. The clinic’s signed copy says P3. Even the prices are different.","她手里的账单写着 P8，诊所签过字的那张却是 P3。连价钱都不一样。"],["You set both records under the same lamp.","你把两张单据摆到同一盏灯下。"]]},"8":{"beats":[["Mei finds an older slip under a pattern for a school blazer. “One I made before Christmas. The blazer, I mean.”","乔梅从校服外套的纸样底下翻出一张更早的单子。“圣诞前做的。我说的是外套。”"],["This one is for 30 December, three days before the visit you saw on Monday. Mei handed in the papers that day.","这次看病是 12 月 30 日，比周一你审的那次还早三天。乔梅看完病当天就交了材料。"],["“I wrote the date on the pattern too,” she says. You check when her cover began.","“纸样上我也记了日子。”她说。你翻到保单上写着保障生效日期的那一页。"]],"after":["Ada tests the new software. She leaves “Received” blank. The computer fills it with the day the scan became searchable. “That’s what ‘Indexed’ means. It explains both of Mei’s dates. It doesn’t tell us where Yan’s referral went.”","纪安在新系统里试了一次。她把「收件日」留空，电脑自动填上了「录入日」。“这是电脑里能查到材料的那天。乔梅两次日期都错在这儿。可罗燕的转诊单去哪儿了？”"]},"9":{"beats":[["Han illustrates the floor guide. On today’s proof, alterations has six chairs. We have two and a little plant. Accurate.","齐涵画楼层导览。今天的校样上，改衣处六把椅子。我们两把，外加一盆绿植。很写实。"],["She asks whether her manager can see the name in her medical history.","她问，经理会不会看到病史里那个名字。"],["Pei Qin, who manages the switch for our insurer, made sure the store gets only totals. Only authorised reviewers can see Han’s medical notes.","秦佩负责保险公司这次交接。她早就跟商场说好，只给汇总数字。齐涵的病历只有获准复核的人能看。"]]},"12":{"after":["Ada shows you how they got to 100%. “The counters took 228 packets on 4 January. By the 7th they’d matched 211 to claims. The report only counted those 211. The other 17 never made it onto the page.”","纪安指给你看这百分之百是怎么算的。“1 月 4 日收了 228 份，到 7 日只找到 211 份对应的理赔案。报表就拿这 211 份当了总数。剩下那 17 份，连算都没算。”"]},"13":{"after":["You find Mei’s receipt W-092 among the 211. Her papers were there all along, with the wrong date. The missing 17 belong to other submissions. Some could be extra pages for a claim already on your desk.","你在那 211 份里找到了乔梅的 W-092。她的材料一直都在，收件日写错了。没算进去的是另外 17 份，有些可能只是已有理赔案的补件。"]},"15":{"beats":[["Bo’s pen cord has snagged on the borrowed chair. He frees it with a watchmaker’s screwdriver.","何博的笔绳勾住了借来的椅子。他用修表的小螺丝刀挑了出来。"],["“Same two nights. Last time I claimed the cash allowance. This time it’s the room bill.”","“还是那两晚。上回领的是住院津贴，这回我来报房费。”"],["The two benefit headings differ by a few small words. Out comes the loupe.","两项保障的标题只差几个小字。目镜又派上了用场。"]]},"16":{"beats":[["Ren arrives with two statements in a clear sleeve. “Tell me which side ought to face out.”","徐任用透明袋装着两张结算单。“你说哪面该朝外？”"],["An older bill has come round for its second assessment. The first insurer has settled.","较早的一笔费用轮到第二家保险公司核算。第一家已经赔了。"],["Against the winter sun the two totals lie on top of each other. You take both pages out.","迎着冬日的阳光，两笔合计叠到了一起。你把两页都取了出来。"]]},"17":{"beats":[["Dong sends a voice note. A milk steamer shrieks through the first attempt.","余冬发来一段语音，头一遍全是蒸汽打奶的尖啸。"],["On the second, he explains that his earlier hospital stay is separate from the portal retry.","第二遍才听清。这次说的是更早的一次住院，跟网站重试无关。"],["“I’ve already had the whole bill back. Is there anything to check?”","“账单都报完了，还有什么要核的吗？”"]]},"20":{"beats":[["Monday morning. The canteen windows are steamed up. Packing boxes sit under the sill. Lu has put fresh tulips on your counter.","周一早晨，食堂的窗户蒙着热气，窗台下堆着纸箱。范露给柜台送来一把新鲜的郁金香。"],["A separate January bill of hers appears in a group alert. Eight people, one clinic, one invoice ID, one timestamp.","她一月份另一张票据出现在一组预警里。八个人，同一家诊所，同一票号，同一时间戳。"],["You see B8 eight times. “Did the clinic print one bill eight times,” Ada asks, “or did it give eight bills the same number?”","一连八行，都是 B8。纪安问：“是一张账单打了八遍，还是八张账单用了同一个号码？”"]],"out":[["Eight individual files stay open. The integrity team asks the clinic for original encounter records.","八份个案各自保留。核查组向诊所调取原始就诊记录。"],["Ada sets aside the blanket refusal. It takes another examiner to prepare eight neutral notices.","纪安搁置整批拒付建议。另一位核赔员接手，分别拟了八份措辞中立的通知。"],["Ada keeps all eight files separate and asks for the source records. Your list needs seven more lines.","纪安保留八份独立记录，调取原件。你的表里还得再添七行。"]]},"23":{"beats":[["Han sends the floor guide back. The little plant has acquired a red sale ribbon.","齐涵又发来楼层导览。小绿植上多了条红色特卖缎带。"],["It’s a different visit from the $95 one you reviewed. The clinic has listed an old condition again without saying why she came in.","这次跟你审过的那笔 $95 不是同一次就诊。诊所又写了她的旧病史，没说这回是去看什么的。"],["“And could you check the date?” Han asks. “They put down the day I booked.” She has challenged the date and asked the clinic for its signed record.","“能不能再查查日子？他们写的好像是我预约那天。”齐涵对日期提出了异议，请诊所调出签字记录。"]],"out":[["Two requests go out separately. A qualified reviewer gets the clinical question. Records gets the date.","两项查询分头送出。临床问题交给有资质的评估员，日期交给档案组。"],["Ada withdraws the proposed refusal and routes the clinical question for review. The date query stays open too.","纪安撤回拟拒付意见，把临床问题送审。日期也继续核查。"],["Ada holds the draft for an independent opinion. Han forwards her date query again so both checks travel together.","纪安暂缓草稿，等独立意见。齐涵又转了一次日期查询，好让两项核查一起走。"]],"after":["7 January, 09:00. Pei Qin and An Mo both signed “All Monday intake complete.” No mention of the 17. “The default explains the dates,” Ada says. “It can’t sign this.” Mo’s company could owe money for delays. Qin had promised to let Shu’s team go. Sun sends the evidence for independent review.","1 月 7 日 09:00，秦佩和莫安一起签了字。“周一收到的材料已全部处理完毕。”那 17 份只字未提。纪安说：“默认值能解释日期。它签不了这个字。”耽误了进度，莫安的公司可能要赔钱。秦佩早已答应让温舒那组人撤场。孙主任把证据交给独立调查组。"]},"24":{"out":[["“We can pay the $140.” You wait. “So I can stay on the rota tomorrow?” Yan asks. “Yes. You don’t have to come in.” By her locker, she crosses out the leave request with one stroke.","“这 $140 可以赔了。”电话那头静了一下。“那我明早不用请假了？”罗燕问。“不用，您不用再跑一趟了。”更衣柜旁，她拿起笔，在请假单上划了一道。"],["Ada spots the 4 January stamp before the call ends. “It was here on time.” Yan asks, “So I can work tomorrow?” You tell her she can. At her locker she strikes out the leave request.","电话还没挂，纪安就指给你看 1 月 4 日的收件章。“她按时交了。”罗燕问：“那我明早不用请假了？”你说不用。更衣柜旁，她一笔划掉了请假单。"],["Ada cancels the request for a fresh referral. “We have the original.” Yan asks, “So I can stay on the rota tomorrow?” You say yes. She crosses out the leave form.","纪安取消重开转诊单的要求。“原件就在这儿。”罗燕问：“那我明早不用请假了？”你说，不用。她划掉了请假单。"]]},"30":{"out":[["You send Lu her own decision. She empties the old water over the plant Han drew.","你只把范露本人的结果发给她。她用换下来的水浇了齐涵画过的那盆绿植。"],["Ada removes seven proposed releases. Lu gets her own letter while the other checks continue.","纪安撤下七项拟付款。其他核查继续，范露收到自己的通知。"],["Ada separates Lu’s verified charge. You send her letter before the flower counter closes.","纪安把范露已核实的费用分出来。你赶在花柜收档前发出她的通知。"]]}},{"0":{"callbacks":[["Your call caught Lin on her break this morning. She had ten minutes to get to the cashier. She made it with one to spare.","早上回电时，陶琳正好有十分钟休息。等她从收费处办完出来，还剩一分钟。"],["This morning the cashier ticked both items off your new checklist. One trip was enough for Lin.","早上，收费员照着你改过的清单把两项都勾了。陶琳只跑了一趟。"],["Your partner found the clinic’s itemised bill in a separate inbox this morning and matched it to Lin’s receipt.","今早，同事从另一个收件箱里找到了诊所发来的明细，跟陶琳的小票核对上了。"]]},"1":{"recap":[["Yan’s appeal still has its original number. Your search request follows the packet, sparing her another queue.","罗燕的申诉沿用原号。你的查询跟着材料走，她不用再排一回队。"],["Ada checks the appeal number again before the corrected search goes out. Yan keeps the same place in line.","更正后的查询发出前，纪安又核了一遍申诉号。罗燕原来的顺序保住了。"]],"callbacks":[["Yan’s preference now travels with the contact record. Calls after four, when she’s awake.","罗燕的联系记录添上了偏好。四点以后打，那时她醒了。"],["A deadline note on the appeal now gives the received and indexed dates separate boxes.","申诉的时限备注里，收件日和录入日终于各有一格。"],["Your partner finds R-6 in the intake log. It’s a reference, with the attachment still to be found.","同事在收件日志查到 R-6。这是编号，附件还得找。"]]}},{"0":{"facts":["Signed clinic receipt, $80. This outpatient visit falls after the waiting period. No deductions.","门诊收据已签字，费用 $80。就诊时等待期已满，无须扣减。"],"rule":["Reimburse the amount spent, up to $100.","按实际费用报销，最高 $100。"],"why":["The receipt supports $80. The $100 ceiling only limits how much can be reimbursed.","收据金额为 $80，按实报销。$100 是报销上限。"],"errors":[["A ceiling cannot turn an $80 expense into $100.","上限不能把 $80 的费用变成 $100。"],["The signed receipt is already in the file.","签字收据就在卷内。"]]},"1":{"facts":["The ward confirms two covered nights starting 21 Dec. A hospital bill shows $90.","病房确认从 12 月 21 日起住院两晚，均在保障内。有一张 $90 的医院账单。"],"rule":["Hospital cash pays a fixed $60 for each covered night, regardless of the bill.","住院津贴每晚定额给付 $60，与账单金额无关。"]},"2":{"rule":["Reimbursement requires an itemised bill. Ask for missing records before deciding.","报销须有费用明细。缺少材料应先要求补交，再做决定。"]},"3":{"facts":["The portal timed out on the first attempt. The retry left two unpaid entries with the same visit, receipt and invoice number.","首次上传超时。重试后出现两份未赔付的申请，就诊记录、收据和发票号都相同。"],"rule":["Merge repeated uploads before assessment. Retrying alone is no evidence of misconduct.","重复上传须合并后审核。单凭重试不能认定违规。"]},"4":{"facts":["The missing itemisation for the 6 Jan card slip arrived this morning. All $320 qualifies. The deductible ledger shows $20 still to subtract. No prior payment.","1 月 6 日刷卡凭条对应的费用明细今早已补齐，$320 全部符合条件。台账显示还需扣 $20 免赔额。此前尚未赔付。"],"rule":["Subtract the remaining deductible first. The plan pays 80% of what is left.","先扣除剩余免赔额，再按余额的 80% 赔付。"]},"5":{"facts":["Ren chose Elm Clinic outside his plan at 10:00. The $150 visit was routine. Both contracted clinics in his district were taking patients then.","徐任上午 10 时在网外的榆树诊所常规就诊，收费 $150。当时区内两家签约诊所都能接诊。"],"rule":["Outside care pays 60%. With confirmed lack of network access, pay 100% up to $175.","网外就诊按 60% 报销。经核实当时无法在网内就诊，按 100% 报销，最高 $175。"],"choices":[["Pay $90","赔付 $90"],["Pay $150","赔付 $150"],["Decline as out of network","因网络外就诊拒赔"]],"hint":["Check access at the time of the visit before picking the rate.","确定比例前，先核实就诊时能否使用网内服务。"],"why":["Routine out-of-network care qualifies at 60%. The plan pays $150 × 60% = $90.","网络外常规就诊按 60% 赔付，$150 × 60% = $90。"],"errors":[["Being closer does not make an outside clinic eligible for the access exception.","网外诊所更近，不代表网内无法接诊。"],["The outside rate still provides cover.","网外就诊仍有相应的报销比例。"]]},"6":{"title":["The attachment on appeal","申诉中的附件"],"facts":["Open appeal. A note for the planned $140 specialist visit mentions a referral. Counter receipt W-184 lists R-6, accepted 4 Jan, due 6 Jan. No image found. Closure notice 7 Jan, challenged 8 Jan.","申诉在审。$140 的预约专科就诊记录提及转诊。指定柜台回执 W-184 列明 1 月 4 日收转诊单 R-6，截止日为 6 日。电脑里找不到转诊单的扫描件。7 日发出结案通知，8 日收到申诉。"],"rule":["A counter stamp proves delivery. Trace the submission and verify a pre-visit referral with an authorised source. Keep the appeal open.","收件章证明交件。申诉时须追查已交材料，向获授权的来源核实转诊单在就诊前签发。核验期间保留申诉。"],"hint":["The stamp dates delivery. Who can confirm the issue date?","柜台能证明收过什么。谁能证实单据何时签发？"],"why":["The receipt settles timely delivery. Records must trace R-6 and obtain the dated copy for verification. The appeal stays open without a new application.","回执已证明按时递交。档案组须追查 R-6，取得有日期的副本核验。申诉继续，无须重新申请。"]},"7":{"rule":["P8 pays $220 and P3 pays $120. Ask the clinic to reconcile any code conflict before paying.","P8 赔付 $220，P3 赔付 $120。代码不符时须先请诊所核对。"]},"8":{"title":["An earlier envelope","更早的信封"],"facts":["Routine visit and hand-in on 30 Dec, day 30. Both system fields show the index date, 4 Jan (day 35). The counter stamp says 30 Dec.","常规就诊和交件均在 12 月 30 日，即保单第 30 天。系统收件栏和索引栏都显示 1 月 4 日（第 35 天）。柜台章为 12 月 30 日。"],"rule":["Correct receipt to the counter stamp. Routine cover starts with care on 31 Dec (day 31). Give reasons and appeal rights for any exclusion.","按柜台章更正收件日。常规保障从 12 月 31 日（第 31 天）起按就诊日计算。拒赔须说明理由并告知申诉途径。"],"choices":[["Correct receipt. Explain refusal and appeal rights.","更正收件日，说明拒赔原因及申诉途径"],["Correct receipt. Pay using day 35 as the coverage date.","更正收件日，按第 35 天判定在保障期内并赔付"],["Correct receipt. Wait for a new filing after day 31.","更正收件日，等待会员在第 31 天后重新提交"]],"why":["Correct receipt to 30 Dec. Day 30 was one day too early for routine cover. Explain the exclusion in writing and preserve the right to appeal.","收件日更正为 12 月 30 日。就诊在第 30 天，距常规保障生效还差一天。书面说明拒赔原因，保留申诉权。"]},"9":{"facts":["The $95 visit was in year one. Han had Kora before enrolment. An independent clinician confirmed this visit was unrelated. Kora is a condition invented for this game.","齐涵投保前就有柯拉症。本次就诊花了 $95，发生在保单第一年。独立临床复核员确认，这次看病与柯拉症无关。（柯拉症是游戏虚构的病名。）"],"rule":["In year one only, exclude visits related to pre-existing Kora. Pay unrelated visits in full.","仅在保单首年，对与既往柯拉症有关的就诊不予赔付。无关就诊全额报销。"]},"10":{"facts":["A $180 visit on 29 Dec was filed in January. At review the old year’s ledger shows $65 available. The new year opened with $500.","12 月 29 日就诊花费 $180，次年 1 月申请。审核时上年台账显示可用余额 $65，新年度初始额度为 $500。"],"rule":["Reimburse up to the annual balance for the year of service. Balances reset on Jan 1.","按就诊年度的剩余额度报销。每年 1 月 1 日额度重置。"],"why":["Use the December ledger as posted. It supports $65 today. Leave the new year untouched.","按目前入账的 12 月余额，本次可赔 $65。新年度额度不变。"]},"11":{"facts":["The clinic voided the original $220 P8 invoice. Its verified $120 P3 replacement now matches the signed note for the same visit. Nothing paid.","诊所已作废原 $220 的 P8 发票。经核验，重开 $120 的 P3 发票与同次就诊的签字记录相符。尚未赔付。"]},"12":{"facts":["The hospital added a $250 night. The member has a receipt but the reason for the extra stay is missing.","医院加收一晚 $250。会员有收据，但材料中未说明延长住院的原因。"],"rule":["A qualified independent reviewer must confirm the need for extra nights. Obtain the extension note first.","额外住院须由具备资质的独立复核员确认必要性。先调取延住记录。"],"choices":[["Request the stay note for review","调取延住记录送审"],["Pay $250 on the receipt","凭收据赔付 $250"],["Decline the extra night","拒赔额外一晚"]],"why":["The stay note gives the reviewer evidence to assess necessity. Missing evidence alone cannot settle it.","延住记录可供复核人员判断必要性。仅凭材料暂缺不能下结论。"]},"13":{"facts":["The old plan covered through 31 Dec. A signed renewal took effect 1 Jan. The 1 Jan visit cost $160.","旧保单保障至 12 月 31 日。签署的续保合同 1 月 1 日起生效，当日就诊花费 $160。"]},"14":{"facts":["A provider alert called for extra verification. A signed independent check confirms this $70 visit, code and receipt all match.","机构预警要求额外核验。独立核验记录已签字，确认本次 $70 的就诊、代码与收据相符。"],"choices":[["Pay $70","赔付 $70"],["Decline due to the alert","因预警拒赔"],["Hold until delisting","等到机构移出关注名单"]]},"15":{"rule":["This separate benefit reimburses actual room charges up to $100 each night. No pooling. Fixed cash has no effect.","本项独立保障按实际房费报销，每晚上限 $100，额度不互转。定额津贴互不影响。"]},"16":{"facts":["The first insurer paid $450 of this earlier $600 bill. We pay second under a separate benefit. All charges qualify. Our usual benefit would be $300.","这张早些时候的账单共 $600，费用都符合保障范围。第一家保险公司已赔 $450。这次申请的是另一项补充医疗保障，由我们接着赔，按通常算法可赔 $300。"],"rule":["As second payer, pay the smaller of our usual benefit and the unpaid part of the bill.","作为第二赔付方，按本保单正常赔付额与账单未获赔部分两者中的较低者支付。"]},"20":{"facts":["A different visit. Eight members’ bills from one clinic show the same invoice ID B8 and timestamp. An initial check cannot explain why.","另一次就诊。同一诊所为八名会员开出的账单都显示发票编号 B8，时间戳也相同。初核无法解释。"],"rule":["The integrity team investigates unresolved patterns across members. Each decision requires evidence specific to that member.","会员之间出现无法解释的共同异常，由专项核查组调查。个人结论须有该会员本人的证据。"],"choices":[["Refer pattern. Keep all eight files open.","转交专项核查，八份申请分别待审"],["Decline all eight bills as duplicate charges.","按重复收费处理，拒赔这八份申请"],["Merge matching bills into one open file.","将同票号账单合为一份待审申请"]],"why":["Send the pattern to integrity. One repeated field pair proves neither duplicate visits nor misconduct. Keep each file open.","将共同异常转交专项核查。两个字段相同，无法认定重复就诊或违规。各份申请分别待审。"]},"21":{"title":["The follow-up rider","复诊附加险"],"facts":["Separate episode E6. The 5 Jan first-visit ledger shows the full $50 episode deductible used. A linked follow-up on 11 Jan cost $180, six days later.","独立的诊疗周期 E6。1 月 5 日初诊台账显示，本周期 $50 免赔额已扣足。六天后即 1 月 11 日同一周期复诊，费用 $180。"],"rule":["Follow-ups within seven days share the first visit’s deductible. Reimburse 75% after any remaining deduction.","七天内复诊与初诊共用一次免赔额。扣除尚余的免赔额后，按 75% 报销。"],"why":["The 5 Jan entry already used the E6 deductible. Six days is within seven, so $180 × 75% = $135.","1 月 5 日已扣足 E6 的免赔额。复诊只隔六天，仍在七天内，因此 $180 × 75% = $135。"]},"22":{"facts":["A separate procedure bill lists $500. A signed waiver reduces it by $100 to $400. This rider has $40 of deductible left.","另一笔诊疗项目账单标价 $500，签字减免 $100，实收 $400。本附加险尚余 $40 免赔额。"],"rule":["Use the final amount owed. Deduct the remaining deductible, then pay 80%, capped at $320.","以最终应付费用为准，先扣除剩余免赔额，再赔付 80%，上限 $320。"]},"23":{"facts":["Different $210 visit. The current service entry is 31 Dec, year one. The clinic mentions a history of Kora without explaining this visit. The prior $95 review covered a different encounter.","另一次就诊，费用 $210。目前登记的就诊日是 12 月 31 日，属保单首年。诊所提及柯拉症病史，未说明本次就诊原因。先前的 $95 复核仅适用于另一次就诊。"],"rule":["In year one exclude only related visits. Obtain an independent clinical opinion if the link is unclear.","首年仅对相关就诊不予赔付。如关联不明，须取得独立临床复核意见。"],"choices":[["Request Kora link review","申请复核与柯拉症的关联"],["Decline for prior Kora","因既往柯拉症拒赔"],["Pay $210 now","立即赔付 $210"]]},"24":{"facts":["Open appeal after a 7 Jan closure. Counter receipt W-184 lists R-6 received 4 Jan, due 6 Jan. The clinic authenticated R-6 found in C17. It was issued 15 Dec for the $140 specialist visit on 17 Dec.","1 月 7 日程序结案后，申诉在审。柜台回执 W-184 列明 4 日收到 R-6，截止日为 6 日。诊所已核实 C17 内的 R-6，签发于 12 月 15 日，对应 17 日的 $140 专科就诊。"],"rule":["On appeal, reopen and pay in full if the counter accepted the item on time and the verified referral predates the visit.","申诉时，若指定柜台按时收到材料，且核实转诊单在就诊前签发，重开案件并全额赔付。"],"choices":[["Reopen on both records. Pay $140.","凭两份材料重开并赔付 $140"],["Use the index date. Uphold closure.","按录入日期维持逾期结案"],["Keep the appeal open for a new referral.","保留申诉，等新开转诊单"]],"why":["W-184 proves delivery by the deadline. R-6 proves the referral existed two days before care. Only together do they settle both questions. Reopen and pay $140.","W-184 证明按时交件。R-6 证明就诊前两天已开具转诊单。两份合看，两项要求才都得到证明。重开并赔付 $140。"]},"25":{"facts":["A duplicate alert held a $75 afternoon visit. The $60 morning visit that same day is already paid. Each visit has its own signed record.","重复预警暂缓了下午 $75 的申请。当天上午另一次就诊已赔 $60。两次就诊各有独立签字记录。"],"choices":[["Release $75","支付 $75"],["Release $135","支付 $135"],["Uphold duplicate flag","维持重复判定"]]},"26":{"facts":["Of the $180 visit on 29 Dec, $65 was already paid. An audit restored $90 to December by releasing a mistaken reserve for January exam E9. E9 itself is settled.","12 月 29 日的 $180 就诊已赔 $65。审计发现 1 月的 E9 检查误占了上年额度，现已释放，上年恢复 $90 额度。E9 本身已结算。"],"rule":["Top up only the unpaid cost, up to the restored balance. Keep previous payments in place.","只补赔尚未报销的费用，不超过恢复的可用额度。保留之前的赔付。"]},"27":{"rule":["Kora is excluded in year one only. From the start of year two, pay 80% for related visits.","仅在保单首年除外柯拉症。自第二年首日起，相关就诊按 80% 赔付。"]},"28":{"facts":["The district’s only two contracted clinics share a building. A verified electrical fault closed it from noon. The network desk confirms no alternative at 15:00, when the $200 outside visit took place.","本区仅有的两家签约诊所同在一栋楼。经核实，大楼中午起因电路故障关闭。15 时网外就诊，费用 $200，定点诊所服务台确认当时没有其他网内选择。"],"rule":["Outside care pays 60%. With confirmed lack of network access, pay 100% up to $175.","网外就诊按 60% 报销。经核实当时无法在网内就诊，按 100% 报销，最高 $175。"],"hint":["Match the time of care to the closure. Check the exception’s own limit.","对照就诊和关闭时间，再看例外条款本身的上限。"],"why":["Unlike the earlier routine visit with access, both clinics were unavailable at 15:00. The full rate applies, capped at $175.","此前常规就诊时可以使用网内服务，这次 15 时两家都无法接诊。适用全额报销比例，上限 $175。"],"errors":[["Using 60% overlooks the confirmed loss of access.","按 60% 算忽略了已核实的网内服务中断。"],["Full reimbursement still stops at this exception’s ceiling.","全额报销仍受本例外条款上限约束。"]]},"29":{"facts":["A separate $300 admission without prior approval is verified as an emergency. The independent clinical assessment of necessity is outstanding.","另一次住院花费 $300，未事先获批，已核实为急诊。独立临床复核员尚未出具住院必要性意见。"],"rule":["A certified emergency substitutes for advance approval. A qualified reviewer must establish the need for every admission before payment.","急诊证明可替代预先授权。每次住院在赔付前均须由有资质的复核员确认必要性。"],"choices":[["Waive approval. Await the necessity review.","免预先授权，等候必要性复核"],["Waive both checks. Pay $300 for emergency care.","急诊免两项审核，赔付 $300"],["Apply the approval rule. Decline this stay.","仍须预先授权，拒赔本次住院"]],"why":["The emergency waives only advance approval. Keep the claim open for the independent review outcome.","急诊仅免除预先授权。申请保持待审，等待独立复核结果。"],"errors":[["Emergency verification does not replace the outstanding clinical finding.","急诊核实无法代替尚未出具的临床意见。"],["This emergency is exempt from advance approval.","本次急诊可免预先授权。"]]},"30":{"facts":["A clinic export fault repeated invoice ID B8 and the timestamp on eight bills. Only this $110 charge has been independently matched to a unique visit. Seven await checks.","诊所导出错误导致八张账单的发票编号 B8 和时间戳重复。仅这笔 $110 费用已独立核实，对应唯一就诊记录。其余七份仍待核验。"]},"31":{"facts":["Separate inpatient benefit. Itemised bill $600 including a $50 guest fee. Another plan paid $100 towards eligible care. Our policy ledger shows a $50 deductible still due and $340 available.","独立的住院费用保障。明细账单 $600，内含 $50 陪护费。另一份保单已赔付保障内医疗费用 $100。本保单台账显示尚须扣 $50 免赔额，可用额度 $340。"],"rule":["Remove guest charges and other reimbursements. Subtract this policy’s deductible, then pay 80% up to the available balance.","先剔除陪护费和他保已赔金额，再扣本保单免赔额，按余额的 80% 报销，不超过可用额度。"]}},{"2":{"text":["The insurer’s central office takes the unfinished cases. Sun keeps the old system open for independent review. You stay upstairs to run a permanent evening desk. At 6:10 pm Yan walks in, still in uniform. This time the yellow slip in her hand is a queue ticket for the woman she’s brought along. “Ask for the second copy,” Yan tells her. You pass it across and show her the number. Down the hall, someone switches the lights back on over Alterations.","没办完的案子由保险公司总部接手。孙主任保留旧系统，供独立调查组查阅。楼上的晚间柜台正式保留下来，由你负责。傍晚六点十分，罗燕穿着工装进来了。这回她手里那张黄纸是排队号，替一起来的同事拿的。“记得要第二联。”罗燕嘱咐她。你把黄联递过去，指给她看编号。走廊那头，有人把改衣部的灯又打开了。"]}}]
for(const r of [d.story,d.daily,...Object.values(d.cards)])if(r){
 if(typeof r.oldFinal!=='boolean')r.oldFinal=['lost','won'].includes(r.phase)
 if(!Number.isInteger(r.earlierText)||r.earlierText<0||r.earlierText>r.history.length)r.earlierText=r.history.length
}
function archived(r,p,source,revisions,id){
 const fourth=source===SCENES?v4Scenes:source===CASES?v4Claims:v4Bridges
 const saved=p<r.earlierText&&fourth[id]?{...source[id],...fourth[id]}:source[id]
 const prior=source===SCENES?v3Scenes:source===CASES?v3Claims:v3Bridges
 const base=p<r.originalCount&&prior[id]?{...saved,...prior[id]}:saved
 return p<r.priorReviews&&revisions[id]?{...base,...revisions[id]}:base
}
// Only a first-release introduction can be missing the setup for a later
// scene. Keep the old reviews, including any played in the second release.
for(const r of [d.story,...Object.values(d.cards)]){
 if(!r||r.priorReviews<6||r.priorReviews>=29)continue
 if(!Number.isInteger(r.previousScenes)||r.previousScenes<r.priorReviews||r.previousScenes>r.history.length)r.previousScenes=r.history.length
}
function sceneAt(r,p){
 const sc=archived(r,p,SCENES,firstScenes,r.deck[p])
 if(r.daily||p<r.previousScenes||p<r.priorReviews)return sc
 if(p===18&&r.priorReviews>=13){
  const beats=sc.beats.slice()
  beats[2]=['“That guest charge? My wife spent the whole night in a folding chair. She says they should pay her.”','“那笔陪护费？我爱人在折椅上坐了一夜。她说，该给她发钱才是。”']
  return {...sc,beats}
 }
 if(p===28&&r.priorReviews>=6&&!r.history[5]?.correct){
  const beats=sc.beats.slice()
  beats[0]=['The sale is on. Ren marks two clinic doors on one building plan. “Last time I went across the street to save twenty minutes.”','特卖开始了。徐任在同一张平面图上标出两家诊所的门。“上回去街对面图个近，省了二十分钟。”']
  return {...sc,beats}
 }
 return sc
}
const caseAt=(r,p)=>archived(r,p,CASES,firstClaims,r.deck[p])
let run=d[d.view]||null, modal='', detail=0, lastTap=null, subtraction='', returnFocus=null, trail=[]
const t=(en,zh)=>pref.lang?zh:en, tr=x=>x[pref.lang], two=n=>String(n).padStart(2,'0')
const now=()=>Number(new Date().toISOString().slice(0,10).replaceAll('-',''))
const dailyDate=n=>String(n).replace(/(\d{4})(\d{2})(\d{2})/,'$1.$2.$3')
const month=['','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
const dates=[11,12,13,14,15,18,19,20], actAt=[0,1,1,2,3,4,4,5]
const acts=[['The staff entrance','员工通道'],['Three dates','三个日期'],['One hundred per cent','百分之百'],['The awkward colleague','那个难相处的人'],['A convincing mistake','看似铁证'],['Before the shutters close','落闸之前']]
const cat={pay:['Payment','金额核算'],terms:['Coverage','保障条款'],review:['Evidence','证据核验'],integrity:['Integrity','异常核查']}
const words={people:['Desk team','柜台同事'],menu:['Menu','菜单'],settings:['Settings','设置'],help:['Help','帮助'],journal:['My story','我的故事'],book:['Casebook','案件簿'],tools:['Team tools','团队升级'],badges:['Badges','徽章'],gallery:['Endings','结局册'],restart:['Restart','重新开始'],history:['Reviewed file','已复核档案'],inspect:['Original papers','原始材料'],photo:['Scene','现场'],card:['Closing scene','结局回放'],daily:['Daily','每日挑战'],story:['Story','故事模式'],home:['Return to title','返回标题'],continue:['Continue','继续'],scene:['Show scenes','显示剧情']}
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
const quiet=()=>run.daily||pref.quick
const mode=()=>tr(words[d.view])
const sign=n=>n>0?'+'+n:String(n)
const list=arr=>arr.join('')
const h=(title,c='')=>'<div class="tag '+c+'">'+title+'</div>'
const role=id=>tr([['Alterations','改衣部'],['Watch repair','修表部'],['Window displays','橱窗陈列'],['Coffee counter','咖啡吧'],['Maintenance','维修组'],['Night cleaning','夜班保洁'],['Checkout','收银台'],['Illustration','插画'],['Retired staff','退休员工'],['Stockroom','库房'],['Tailoring','裁缝组'],['Florist','花艺部']][CASES[id].avatar])
const pretty=x=>{if(!x)return t('Not found','没查到');const [y,m,b]=x.split('-').map(Number);return t(b+' '+month[m]+' '+y,String(y).slice(2)+'年'+m+'月'+b+'日')}
const clock=(p)=>p>=24&&p<28?['16:10','16:45','17:20','18:05'][p%4]:p>=28?['09:12','12:40','15:35','17:52'][p%4]:['09:05','11:20','16:00','17:35'][p%4]
function reviewDate(p){
 const i=Math.floor(p/4)
 return t(['Mon','Tue','Wed','Thu','Fri','Mon','Tue','Wed'][i]+' '+dates[i]+' Jan 2027','2027年1月'+dates[i]+'日 周'+'一二三四五一二三'[i])
}
const label=(p)=>tr(acts[actAt[Math.floor(p/4)]])
const shiftLabel=(k)=>t('Shift '+(k+1),'第 '+(k+1)+' 班')
const status=c=>c.paid?t('Paid','已赔')+' $'+c.paid:c.disposition==='pending'?t('Pending','待核实'):t('Declined · Mei can appeal','拒赔 · 乔梅可以申诉')
const stamp=x=>'<strong class="stamp '+(x.correct?'ok':'fix')+'">'+(x.correct?t('Verified','建议正确'):t('Corrected','建议已改'))+'</strong>'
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
 head.innerHTML='<div class="bar">'+btn('menu',icon('menu')+'<span>'+tr(words.menu)+'</span>','nav','',false,'aria-label="'+tr(words.menu)+'"')+
 (s?'<div class="stats"><b>'+icon('heart')+' '+t('Trust','信任')+' '+s.trust+'</b>'+(more?btn('tools',t('Credits ','点数 ')+s.coins,'credit')+'<span>'+t('Streak ','连对 ')+s.streak+'</span><span>'+t('Score ','得分 ')+s.score+'</span>':'')+'</div>':'<span class="brand">'+icon('mark')+' '+t('Wenlu Department Store','文路百货')+'</span>')+
 '<div class="options">'+(s?.history.length?ib('book','book',tr(words.book)):'')+ib('sound',pref.sound?'sound':'muted',pref.sound?t('Mute','静音'):t('Sound on','开启声音'))+ib('still',pref.still?'slow':'motion',pref.still?t('Enable motion','开启动效'):t('Reduce motion','减少动效'))+btn('lang',t('中文','EN'),'lang')+'</div></div>'
}
function title(){
 const s=d.story,r=d.daily,di=now(),cont=!!s,repeat=r&&r.seed===di
 return '<article class="cover"><div class="coverpic">'+img('title','',t('Mei offers a yellow receipt across the counter.','乔梅隔着柜台递来黄色回执。'))+'</div><div class="intro">'+h(t('WENLU   /   JANUARY 2027','文路市  /  2027年1月'))+
 '<div class="mast"><h1>'+t('The Second <br>Copy','第二联')+'</h1><span class="seal">'+t('第二联','The Second Copy')+'</span></div>'+
 '<p class="subtitle">'+t('You work for the insurance company upstairs at Wenlu Department Store. A seamstress brings you her yellow receipt. The date on it doesn’t match your screen.','你是保险公司的理赔员，在文路百货楼上帮员工办报销。改衣师傅拿出一张黄色回执，上面的日期跟电脑里对不上。')+'</p>'+
 btn('story','<span>'+(cont?(done(s)?t('View outcome','查看结局'):tr(words.continue)):t('Start story','开始故事'))+(cont?' · '+shiftLabel(shift(s)):'')+'</span>'+icon('arrow'),'primary big')+
 btn('daily',icon('clock')+(repeat&&!done(r)?t('Continue Daily','继续每日挑战'):tr(words.daily))+'<small>'+dailyDate(di)+'</small>','border big')+
 (d.bests[di]!==undefined?'<small>'+t('Today’s best ','今日最高分 ')+d.bests[di]+'</small>':'')+
 '<div class="links">'+btn('help',tr(words.help))+btn('gallery',tr(words.gallery)+' '+Object.keys(d.cards).length+'/8')+btn('settings',tr(words.settings))+'</div></div></article>'
}
function duty(s){
 if(s.phase!=='play'||s.plan===-1||s.pos%4!==0)return ''
 const effect=s.plan===0?t('Trust now ','目前信任 ')+s.trust+'/100':s.plan===1?t('Get 3 or 4 right to earn 15 credits','本班答对至少 3 份可得 15 点'):t('+1 scan this shift','本班可多排除 1 次')
 return '<div class="duty">'+tr(plans[s.plan])+' · '+effect+'</div>'
}
function deskTop(){
 const s=run,k=shift(s)
 return '<div class="folio"><div>'+h((s.daily?tr(words.daily):t('Act ','第')+['I','II','III','IV','V','VI'][actAt[k]]+t('','幕'))+'　/　'+shiftLabel(k)+' · '+(s.pos%4+1)+'/4')+'<h2>'+(s.daily?dailyDate(s.seed):label(s.pos))+'</h2></div><div class="time">'+(s.daily?t('Eight files','八份档案'):reviewDate(s.pos)+'　'+clock(s.pos))+'<div class="ticks">'+list([0,1,2,3].map(j=>'<i class="'+(j<=s.pos%4?'lit':'')+'"></i>'))+'</div></div></div>'+duty(s)
}
function pagePics(id,history=false){
 const sc=sceneAt(run,id)
 return '<div class="film">'+list(sc.beats.map((b,i)=>'<figure>'+btn('photo',img(id*4+i),'frame',id*4+i,false,'aria-label="'+t('Enlarge panel ','放大插图 ')+(i+1)+'"')+'<figcaption>'+tr(b)+'</figcaption></figure>'))+(!history?btn('take',t('Take the file','接过档案')+icon('down'),'take'):'')+'</div>'
}
function person(id){
 const c=CASES[id],daily=run?.daily
 return '<div class="identity">'+img('p'+c.avatar,'portrait')+'<div>'+h((daily?'<span class="dailyRef">'+t('Daily ','挑战 ')+(run.deck.indexOf(id)+1)+'/8</span>':t('File ','档案 ')+bookNum(id))+'　/　'+tr(cat[c.cat]))+'<h2>'+profile(id)+'</h2></div><small>'+role(id)+'</small></div>'
}
function facts(id,c=CASES[id]){
 const source=id===0||id===8?t('Counter stamp','柜台盖章'):id===6||id===24?t('Handed in','交转诊单'):id===4||id===11||id===18?t('New papers in','收到补件'):t('Handed in','交材料')
 const labels=[id===23?t('Visit on file','登记就诊日'):id===27?t('Actual visit','实际就诊日'):t('Visit','就诊'),source,t('Searchable','电脑可查')]
 const discrepancy=id===8?t('The screen says “Received 4 Jan”. The paper stamp says 30 Dec.','电脑记的是「1 月 4 日收到」，回执上的章却是 12 月 30 日。'):id===27?t('Clinic log · 31 Dec was the booking date.','诊所记录显示，12 月 31 日是预约日。'):''
 return '<div class="dates">'+list(c.dates.map((x,i)=>'<div><small>'+labels[i]+'</small><strong>'+pretty(x)+'</strong></div>'))+'</div>'+
 ([0,6,8,24].includes(id)?'<details class="dateGuide"><summary>'+t('What do these dates mean?','这三个日期怎么看？')+'</summary><p>'+t('The visit date tells you which policy rules apply. The stamp shows when the counter took the papers. “Searchable” means staff could find a copy on the computer.','按就诊日查当时的保单。柜台章证明材料哪天交的。「电脑可查」指工作人员第一次能在电脑里查到这份材料。')+'</p></details>':'')+
 (discrepancy?'<div class="discrepancy">'+discrepancy+'</div>':'')+
 '<div class="facts"><h3>'+tr(c.title)+'</h3><p>'+tr(c.facts)+'</p></div><div class="rule">'+h(t('What the policy says','保单怎么规定'))+'<p>'+tr(c.rule)+'</p></div>'
}
// Only explicit relationships imply that a later review settled an earlier item.
const follow={3:5,7:25,8:12,11:27,13:19,21:31,24:28}
function links(id){
 if(!onStory())return ''
 return list(CASES[id].links.filter(n=>run.history[n-1]).map(n=>btn('history',icon('book')+two(n)+' · '+tr(caseAt(run,n-1).title),'link',n-1)))
}
function prior(id){
 if(!onStory())return ''
 return list(CASES[id].links.filter(n=>run.history[n-1]).map(n=>{
  const c=caseAt(run,n-1)
  const title=t('File ','档案 ')+two(n)+' · '+tr(c.title)
  const date=(n===24?t('As entered','原录就诊日'):t('Service','就诊'))+' · '+pretty(c.dates[0])
  return btn('history',icon('book')+'<span>'+title+'<small>'+date+'</small></span>'+icon('arrow'),'prior',n-1)
 }))
}
function papersLabel(done){
 return done?t('Papers ✓','已查验 ✓'):t('Papers','查验原件')
}
function papersName(done){
 return done?t('Review checked papers','查看已查验原件'):t('Inspect papers','查验原件')
}
function riskWarning(s,c){
 const cost=!s.daily&&s.pos<4?7:17-(c.cat==='review'&&H.owns(s,2)?8:0)-(s.guard?7:0)
 return s.trust<=cost?t('Trust ','信任 ')+s.trust+t(' · An error here would mean handing over.',' · 此时判错将交班。'):''
}
function file(){
 const s=run,id=s.deck[s.pos],c=CASES[id],a=s.removed>=0,canInspect=!s.daily&&id>=4,openHint=H.freeHint(s),scan=H.freeScan(s),check=s.checks?.[id]
 const inspectLabel=papersLabel(check)
 const tips=id===2&&!s.daily?t('Scan removes one wrong answer. You can use it once this shift.','点「排除一项」可以划去一个错误答案。本班能用一次。'):id===4&&!s.daily?t('Before you choose an answer, you can match two papers to earn up to 2 trust.','选答案之前，可以点「查验原件」配对两份材料，最多加 2 点信任。'):''
 const risk=riskWarning(s,c)
 return '<section class="paper" id="file" tabindex="-1">'+person(id)+facts(id)+prior(id)+
 (id===0&&!s.daily?'<div class="brief">'+t('Read the bill and the rule. Tap one answer to stamp it. Ada checks your choice before anyone is paid. Keep trust above zero to stay in charge.','先看账单和条款。点一个答案就会盖章，付款前由纪安复核。信任归零时，你得把柜台交给同事。')+'</div>':'')+
 (tips?'<small class="brief">'+tips+'</small>':'')+
 '<div class="aids">'+(canInspect?btn('inspect',icon('mark')+inspectLabel,'link papers','',false,'aria-label="'+papersName(check)+'"'):'')+
 btn('hint',icon('hint')+t('Hint','提示')+(s.hinted?' ✓':openHint?t(' · free',' · 免费'):t(' · 30 fewer points if correct',' · 答对少得 30 分')),'link','',s.hinted)+
 (assist()||id>=2?btn('scan',icon('scan')+t('Scan','排除一项')+(a?' ✓':scan?t(' · free',' · 免费'):' · '+s.focus),'link','',a||!scan&&!s.focus):'')+'</div>'+
 (s.hinted?'<p class="note hint">'+tr(c.hint)+'</p>':'')+
 (risk?'<p class="risk">'+risk+'</p>':'')+
 '<div class="actions">'+list(H.order(s).map((opt,i)=>btn('answer','<b>'+'ABC'[i]+'</b><span>'+(i===s.removed?t('Ruled out','已排除'):tr(c.choices[opt]))+'</span>'+icon('stamp'),'choice',i,i===s.removed)))+'</div></section>'
}
function callback(r,p){
 if(r.daily||!p||p%4||p>=r.history.length)return ''
 const k=p/4-1,b=archived(r,p,BRIDGES,firstBridges,k)
 // The original Thursday recap already put the request on the ward.
 const followUp=p===16&&r.priorReviews===16&&p>=r.previousScenes&&r.route[k]===2
 const line=followUp?t('Your partner calls the ward. Last night’s request is there. The clerk walks it over to the records desk before the morning round.','同事打给病区。昨晚那份调阅申请还在，值班员赶在早查房前把它送到档案室。'):tr(b.callbacks[r.route[k]])
 return '<aside class="note">'+h(t('Team update','同事回音')+' · '+profile(b.file-1))+'<p>'+line+'</p></aside>'
}
function evidenceCard(id){
 const samples={
  0:[['Handed in · W-092','黄联 · 交材料','Mon 4 Jan','1 月 4 日 周一'],['Screen says received','电脑记的收件日','Thu 7 Jan','1 月 7 日 周四']],
  6:[['W-184 · Counter','W-184 · 柜台','4 Jan · R-6','1 月 4 日 · R-6'],['Referral scan','转诊单扫描件','Not found','没找到']],
  8:[['Visit · day 30','就诊 · 第 30 天','30 Dec','12 月 30 日'],['Cover · day 31','起保 · 第 31 天','31 Dec','12 月 31 日']],
  15:[['21 Dec · $160','12 月 21 日 · $160','$100','$100'],['22 Dec · $60','12 月 22 日 · $60','$60','$60']],
  17:[['W-184 · R-6','W-184 · R-6','4 Jan','1 月 4 日'],['C17 · Box list','C17 · 装箱单','W-184 · R-6','W-184 · R-6']],
  24:[['W-184 · Received','W-184 · 签收','4 Jan / 6 Jan due','1 月 4 日 / 6 日截止'],['R-6 · Issued','R-6 · 签发','15 Dec / 17 Dec visit','12 月 15 日 / 17 日就诊']],
  30:[['B8 · Verified','B8 · 已核实','1 × $110','1 笔 × $110'],['Individual checks','逐笔核查','7 open','7 笔待核']]
 }[id]
 return samples?'<div class="exhibit">'+list(samples.map(([a,b,c,d])=>'<div><small>'+t(a,b)+'</small><b>'+t(c,d)+'</b></div>'))+'</div>':''
}
function consequence(r,p){
 const x=r.history[p],id=x.id,sc=sceneAt(r,p)
 const shot=id===6?t('Ada calls the records team','纪安联系档案组'):id===13?t('Next door at the celebration','隔壁的庆祝会'):''
 const track=({1:['At the insurer','保险公司'],3:['Downstairs · Records','楼下 · 档案组'],4:['The yellow copy','黄联'],6:['Yan’s appeal','罗燕的申诉'],8:['The wrong date','收件日之谜'],11:['Missing paperwork','没找到的材料'],12:['The 4 January count','1 月 4 日的收件数'],13:['Mei’s receipt','乔梅的回执'],14:['Meeting notes','会议记录'],15:['Dispatch desk','发件组'],16:['Shu’s copy','温舒留的那一联'],17:['Yan’s referral','罗燕的转诊单'],19:['Friday · Records','周五 · 档案组'],20:['Separate inquiry · 17 packets','另一条线索 · 17 份材料'],21:['Who saw the list?','谁收到过清单？'],22:['The instruction','发给莫安的指令'],23:['The signed report','签过字的报告'],25:['Counting people','涉及多少人？'],27:['Tomorrow’s handover','明天的交接'],28:['The handover','交接进度'],29:['Still to check','还要查什么？'],30:['The eight bills','八张账单']})[id]
 return '<div class="sceneEnd">'+btn('photo',img(id*4+3),'frame',id*4+3,false,'aria-label="'+t('Enlarge closing panel','放大本案结尾插图')+'"')+(shot?h(shot):'')+'<p>'+tr(sc.out[x.choice])+'</p>'+evidenceCard(id)+(tr(sc.after)?(track?h(tr(track),'strand'):'')+'<p>'+tr(sc.after)+'</p>':'')+callback(r,p)+'</div>'
}
function ledger(){
 const lines=[['Hospital statement','医院账单','$600'],['Guest fee · hospital bill','陪护费 · 医院账单','−$50'],['Other plan · settlement','其他保障 · 结算单','−$100'],['Deductible · policy','免赔额 · 保单','−$50'],['Amount left','扣减后剩余','$400'],['80% · limit $340','80% · 上限 $340','$320']]
 return '<div class="ledger">'+h(t('Mei’s copy · Hospital bill','给乔梅的住院报销明细'))+list(lines.map(([en,zh,n])=>'<div><span>'+t(en,zh)+'</span><b>'+n+'</b></div>'))+'</div>'
}
const waitingFor={
 2:['Lin will ask the clinic for a bill listing each service.','等陶琳向诊所要一张费用明细。'],
 3:['One claim remains open for review. Dong only needs one claim number.','两次提交已合并。余冬只需等这一份申请的审核结果。'],
 6:['The records team will look for Yan’s referral. Her appeal stays open.','档案组去找罗燕交过的转诊单。申诉继续受理。'],
 7:['The clinic needs to confirm which code is right.','等诊所确认哪个收费编号才对。'],
 12:['The reviewer needs the hospital’s reason for the extra night.','等医院说明为什么需要多住一晚，交给医生复核。'],
 20:['The investigation team will check all eight bills separately.','专项核查组会逐张核对这八张账单。'],
 23:['An independent doctor will check whether Han’s visit was related to Kora.','等独立复核的医生确认齐涵这次看病跟柯拉症有没有关系。'],
 29:['An independent doctor still needs to check whether Jun needed to stay in hospital.','还要请独立复核的医生确认苏俊当时是否需要住院。']
}
function verdict(r,p){
 const x=r.history[p],c=CASES[x.id],reason=waitingFor[x.id]
 return '<div class="reviewed"><div class="decisionCheck">'+h(t('Your recommendation','你的处理建议'))+stamp(x)+'</div>'+
 '<div class="ruling">'+h(t('Claim outcome','本次理赔结果'))+'<h2>'+status(c)+'</h2>'+(reason?'<p>'+tr(reason)+'</p>':'')+'</div></div>'
}
function review(r,p,summary=true){
 const x=r.history[p],id=x.id,c=caseAt(r,p),show=r.daily||id>=3||pref.early
 return (summary?verdict(r,p):'')+
 '<p class="proposal">'+t('You chose ','你的建议为「')+tr(c.choices[x.choice])+t('','」')+'</p>'+
 (!x.correct?'<p class="explain">'+tr(c.errors[x.choice-1])+'</p>':'')+
 (id===31?ledger()+'<details class="math"><summary>'+t('Check the calculation','核对计算式')+'</summary><p>'+tr(c.why)+'</p></details>':'<p>'+tr(c.why)+'</p>')+
 '<div class="rewards"><strong>'+(x.trust===0&&x.correct?t('Trust full · 100/100','信任已满 · 100/100'):t('Trust ','信任 ')+sign(x.trust))+'</strong>'+(show?'<span>'+t('Credits ','点数 ')+sign(x.coins)+'</span><span>'+t('Score ','得分 ')+sign(x.points)+'</span>':'')+'</div>'
}
function result(){
 const s=run,p=s.pos,x=s.history[p]
 return '<div class="spread result '+(quiet()?'single':'')+'"><section class="paper resultTop">'+person(x.id)+verdict(s,p)+'</section>'+
 (quiet()?'':consequence(s,p))+'<section class="paper resultBottom">'+review(s,p,false)+
 (s.trust===0?'<p class="explain">'+t('Trust has run out. This decision stands. The next examiner will take over.','信任已归零。复核结果不变，下一位核赔员将接手。')+'</p>':'')+
 btn('next',t('Continue','继续')+icon('arrow'),'primary big')+btn('history',tr(words.history),'link',p)+'</section></div>'
}
function pair(inspect=false){
 const r=run,k=shift(r),set=inspect?PAPERS[r.pos]:PUZZLES[k],result=inspect?r.checks?.[r.pos]:r.packets[k]
 const selected=result?.ids||(inspect?r.marks||[]:r.pins),order=inspect?H.slips(r):H.papers(r)
 const title=inspect?t('Optional · earn up to 2 trust','选做 · 答对最多加 2 点信任'):t('Optional · earn 8 credits for a match','选做 · 配对正确可得 8 点')
 return '<section class="pair">'+h(title)+'<h3>'+tr(set.q)+'</h3>'+
 (result?'':'<small>'+t('Pick two records. Tap again to undo. You can check your pair once.','选两份，再点一次就能取消。选好后只能提交一次。')+'</small>')+
 '<div class="documents">'+list(order.map(i=>{
 const picked=selected.includes(i),right=i<2
 const note=result&&(picked||right)?'<small class="paperMark">'+(picked?(right?t('Your match','已选 · 正确'):t('Your pick · unsupported','已选 · 依据不足')):t('Needed','漏选'))+'</small>':''
 return btn(inspect?'mark':'pin','<b aria-hidden="true">'+(result?(right?'✓':picked?'×':'–'):picked?'✓':'○')+'</b><span>'+tr(set.docs[i])+note+'</span>',(picked?'picked ':'')+(result&&right?'right':''),i,!!result||selected.length===2&&!selected.includes(i),'aria-pressed="'+picked+'"')
 }))+'</div>'+
 (result?'<div class="debrief" role="status"><strong>'+(result.correct?(inspect?(result.gain?t('Matched · trust +','答对 · 信任 +')+result.gain:t('Matched · trust full','答对 · 信任已满')):t('Matched · credits +8','吻合 · 点数 +8')):t('Pair missed · no penalty','配对有误 · 不扣分'))+'</strong>'+
 (inspect&&result.correct&&result.gain<2?t(' · capped at 100',' · 信任上限 100'):'')+'<p>'+tr(set.why)+'</p></div>':
 btn(inspect?'verify':'submit',t('Check pair','核对两份材料')+'　'+selected.length+'/2','primary big','',selected.length!==2))+
 (inspect?btn('close',t('Back to file','回到档案'),'border big'):'')+'</section>'
}
const plans=[['Call people back','给申请人回电话'],['Check the team’s work','检查工作质量'],['Review cases in pairs','两人一起审核']]
function resting(){
 const s=run, k=shift(s),b=archived(s,s.pos,BRIDGES,firstBridges,k),x=!s.daily&&s.history[b.file-1]
 const recap=quiet()?'':'<div class="sceneEnd">'+img(b.file===7?24:(b.file-1)*4+3,'wide')+h(t('Looking back · ','回看 · ')+profile(b.file-1))+'<p>'+tr(b.recap[x.correct?0:1])+'</p><p>'+tr(b.close)+'</p></div>'
 return '<div class="spread breakpage"><section>'+recap+'<div class="panelDark">'+h(shiftLabel(k)+t(' complete','完成'))+'<h2>'+H.correctToday(s)+t(' of 4 correct',' / 4 判对')+'</h2><p>'+t('Bonus credits +','奖励点数 +')+s.bonus+(s.healed?'　'+t('Trust restored +','恢复信任 +')+s.healed:'')+'</p>'+(!s.daily?'<small>'+t('Break puzzles solved ','班后选做题答对 ')+H.storyStats(s).packets+'/7</small>':'')+'</div></section>'+
 '<div class="paper">'+(s.daily?'':'<p class="breakGuide">'+t('Choose a team task below to start the next shift. Solving these optional puzzles can unlock two endings. You’ll see the whole investigation either way.','往下选一项团队工作，就能开始下一班。答对班后选做题有助于解锁两种结局。跳过也能看完整个调查过程。')+'</p>'+pair()+'<hr>')+
 (k===0?'<p class="brief">'+t('Spend credits on team tools. Your score tracks how well you play. Neither changes what people are paid.','点数可以换团队工具。得分记录你的表现。两者都不影响赔款。')+'</p>':'')+btn('tools',icon('mark')+tr(words.tools)+' · '+s.coins+t(' credits',' 点数')+icon('arrow'),'take wallet')+h(s.daily?t('Next shift','下一班'):t('All three choices can shape the ending','三种选择都能影响结局'))+'<h3>'+t('Choose one task to continue','选一项，开始下一班')+'</h3>'+
 (!s.daily&&!s.packets[k]?'<small>'+t('Choosing now skips the puzzle. There’s no penalty.','直接选就跳过上面的题，不扣分。')+'</small>':'')+
 list(plans.map((plan,i)=>btn('plan','<span><strong>'+tr(plan)+'</strong><small>'+tr([[s.trust===100?'Trust is already full.':'Regain '+Math.min(6,100-s.trust)+' trust now.',s.trust===100?'信任已满。':'现在恢复 '+Math.min(6,100-s.trust)+' 点信任。'],s.daily||k===6?['+15 credits for 3 or 4 right. Paid at close, too late to spend.','下一班判对至少 3 份就加 15 点。届时本局结束，点数无法再用。']:['+15 credits with 3 or 4 right next shift','下班次判对至少 3 份，另获 15 点数'],['One extra scan next shift','下一班多一次排除错误答案的机会']][i])+'</small></span>'+icon('arrow'),'plan big',i)))+'</div></div>'
}
function comparison(){
 const solved=run.packets[2]?.correct,guess=subtraction||run.comparisonValue
 return '<div class="spread"><div class="sceneEnd">'+img(48,'wide')+'<p>'+t('Someone has iced “100%” on a cake. On this side of the partition, two pages land on the counter.','蛋糕上用奶油写着“100%”。隔板这边，两页纸落在柜台上。')+'</p></div><div class="paper">'+h(t('All counters · Monday 4 January','所有柜台 · 1 月 4 日周一'))+'<div class="totals"><div>'+t('Handed in','柜台收到')+'<h2>228</h2></div><div>'+t('Matched by 7 Jan','截至 7 日已对上')+'<h2>211 / 211</h2></div></div>'+
 (solved||guess?'<p>'+(solved?t('You recognise the lists you paired yesterday. Before Ada takes a pencil, you circle the gap.','正是你昨天比对的两张表。没等纪安拿笔，你就圈出了差额。'):Number(guess)===17?t('You spot the missing seventeen before Ada reaches for her pencil.','纪安还没拿笔，你已经看出了少算的十七份。'):t('Ada turns the two pages so both headings are visible.','纪安把两页摊平，让表头都露出来。'))+'</p><h2>228 − 211 = 17</h2><p>'+t('The counters gave out 228 receipts. The report counted only the 211 packets that staff had matched to claims. We still need to find the other 17. One person can hand in several packets. The numbers alone don’t tell us why anyone left them out.','柜台开了 228 张回执，报表只算了能找到对应案件的 211 份。还有 17 份得去找。同一个人可以交好几次。单看数字，还不知道是怎么漏掉的。')+'</p>'+btn('compared',tr(words.continue)+icon('arrow'),'primary big'):
 '<h3>'+t('The report counts only packets matched to claims. How many of the 228 did it leave out?','报表只算了能找到对应案号的材料。柜台收的 228 份里，有多少份没算进去？')+'</h3><input type="number" inputmode="numeric" id="answerCount" required step="1" min="0" max="228" aria-label="'+t('Number of packets','份数')+'">'+btn('compare',t('Check my answer','核对答案'),'primary big')+btn('showCount',t('Let Ada show me','请纪安算给我看'),'link'))+'</div></div>'
}
function endingText(r){
 const n=H.finale(r),end={...ENDS[n-1],...r.oldFinal&&v4Endings[n-1],...r.pastEnding&&v3Endings[n-1]},stats=H.storyStats(r),p=r.history.length, last=r.history.at(-1), sample=r.history.find(x=>!x.correct)||r.history[26]
 let extra=''
 if(n===4){
  const c=caseAt(r,sample.id),member=PEOPLE[c.avatar]
  // Use the proposal as originally worded, including in archived games.
  // Substitute neutral labels in every excerpt, not only the explanation.
  const labels={'W-184':t('the receipt','回执'),'R-6':t('the referral','转诊单'),F4:'A',E9:'B',P8:t('original','原票'),P3:t('the replacement','替换票'),E6:t('episode','本次诊疗')}
  const anonymise=pair=>tr(pair)
   .replaceAll(member[0].split(' ')[0],'the member').replaceAll(member[1],'会员')
   .replace(/W-184|R-6|F4|E9|P8|P3|E6/g,key=>labels[key])
   .replace(/([\u3400-\u9fff]) +(?=[\u3400-\u9fff])/g,'$1')
   .replace(/(^|[.?!] )the /g,'$1The ')
  extra='<div class="note">'+h(t('Training copy · names removed','教学副本 · 已隐去姓名'))+
   (sample.correct?'<p>'+t('You got every case right. The mistake in this exercise is on the form itself.','这一轮你全判对了。要找的错，在表格上。')+'</p>':'')+'<p>'+anonymise(c.title)+' · '+(sample.correct?t('Verified on first review','一次通过'):t('Corrected on review','复核纠正'))+'</p>'+
   h(t('First recommendation','初审建议'))+'<p>'+anonymise(c.choices[sample.choice])+'</p>'+
   (sample.correct?'':h(t('Why it changed','更正原因'))+'<p>'+anonymise(c.errors[sample.choice-1])+'</p>')+
   h(t('Independent review','独立复核'))+'<p>'+anonymise(c.why)+'</p></div>'
 }
 if(n>6){
  const reached=[[32,'Mei’s $320 is already authorised. Only the handover remains.','乔梅的 $320 已核准，余下的只有交接。'],[31,'One visit matched. Seven are still open.','一份已核实，七份仍在查。'],[30,'The emergency is verified. Necessity review is outstanding.','已核实急诊，尚待必要性评估。'],[29,'Both clinics were closed. The central team has signed for the open files.','两家定点诊所都停诊了。总部已经签收未结案件。'],[28,'The visit fell in year two. The protected queue still needs a successor.','就诊日期落在第二年。受保护队列还需移交。'],[27,'The old balance was restored. No duplicate examination payment.','旧年度额度已恢复，检查费没有重复给付。'],[25,'The appeal succeeded. Yan kept her shift.','申诉已获支持，罗燕照常上班。'],[24,'The signed certificate and earlier instruction are with the independent incident lead. Responsibility is under review.','签字的证明和先前指令已交给独立事件负责人，责任仍在调查。'],[23,'There is an instruction to exclude unresolved packets.','记录中有排除未解决收件的指令。'],[22,'Both acknowledgements are on the record.','两人均已确认收到清单。'],[21,'Eight matching headers are an alert, with individual checks still due.','八份票头一致，尚待逐份核查。'],[18,'The attachment reference is on the manifest. The packet still needs checking.','清单上有附件编号，原件仍须核验。'],[17,'Shu’s duplicate confirms the batch contents.','温舒的副本证实了批次内容。'],[16,'The dispatch reference is C17. Its contents have yet to be matched.','发件批次为 C17。内容仍待核对。'],[15,'A scope note excludes unresolved packets. No attendee list.','统计范围排除了未解决收件，没有参会名单。'],[13,'The lists differ by 17 packets. The reason remains open.','两表相差十七份，原因待查。'],[9,'Ada has reproduced the indexing default. Closures remain paused.','纪安重现了默认填写录入日的情况，自动结案仍暂停。'],[7,'Deadline closures are paused. The lookback includes closed files.','已暂停逾期自动结案，回查包括已结案件。'],[1,'Two dates on the same receipt still need an explanation.','同一份收件上的两个日期还需要解释。']].find(row=>row[0]<=p)
  extra='<div class="note">'+h(t('Last review','最后复核')+' · '+two(p))+'<p>'+profile(last.id)+' · '+status(CASES[last.id])+'</p><p>'+t(reached[1],reached[2])+'</p></div>'
 }
 const {packets,integrity,plans:v}=stats
 const why=[['Your accuracy, trust, evidence and use of every team approach supported a wider fix.','判断准确、信任充足、证据完整，三种排班都用过，支持全面改进。'],['Your evidence pairs and integrity calls gave the inquiry a starting point.','证据配对与异常核查为调查提供了线索。'],['You kept enough trust to turn repeated callbacks into a service.','多次回访积累的信任换来了长期服务。'],['You invested in quality and got at least 26 right.','你多次选择质检，至少判对了 26 份。'],['You paired examiners and bought at least four tools.','你多次选择双人复核，购置了至少四项升级。'],[packets<4&&Math.max(...v)<4?'You spread the team’s time across several tasks. Focusing on one task or solving more break puzzles can lead to a different ending.':'You finished all eight shifts. Your decisions, team tasks and break puzzles determine what happens to the desk.',packets<4&&Math.max(...v)<4?'你把人手分给了几项不同的工作。多选几次同一项工作，或多答对几道班后选做题，都有机会走向别的结局。':'你完成了八个班次。每次理赔判断、团队分工和班后选做题的结果，都会影响这个柜台的去留。'],['Trust ran out before review 16.','在第 16 份前信任已归零。'],['Trust ran out in the later reviews.','后半程复核时信任归零。']][n-1]
 return '<div class="ending">'+img(127+n,'wide')+h(t('Ending ','结局 ')+two(n)+' / 08')+'<h2>'+tr(end.title)+'</h2><p class="prose">'+tr(end.text)+'</p>'+extra+
 '<hr><p>'+tr(why)+'</p><small>'+t('Correct ','判对 ')+r.right+'/'+p+' · '+t('Trust ','信任 ')+r.trust+' · '+t('Break puzzles solved ','班后选做题答对 ')+packets+'/7 · '+t('Integrity ','异常 ')+integrity+'/8<br>'+list(plans.map((a,i)=>tr(a)+' '+v[i]+'　'))+t('Tools ','工具 ')+r.owned.length+'</small></div>'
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
 (onStory()?'<div class="foot">'+btn('quick',quiet()?tr(words.scene):t('Hide scenes','隐藏剧情'))+btn('journal',tr(words.journal))+(assist()||s.pos>=3?btn('tools',tr(words.tools)):'')+'</div>':'')
}
function team(){
 return '<div class="team">'+list([[13,'Ada Ji','纪安','Independent review','独立复核'],[14,'Pei Qin','秦佩','Insurer · Handover','保险方系统切换'],[15,'An Mo','莫安','New company · Intake','新承包商'],[12,'Shu Wen','温舒','Old company · Records','原承包商档案保管员']].map(x=>'<div>'+img('p'+x[0],'portrait')+'<span>'+t(x[1],x[2])+'<small>'+t(x[3],x[4])+'</small></span></div>'))+'</div>'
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
 return '<div class="tool '+(need>=0?'dep':'')+'"><div><strong>'+tr(u.name)+'</strong><p>'+tr(u.desc).replaceAll('扫描','排除一项')+'</p><small>'+(done(s)&&!owns?t('Run closed','本局已结束'):reasons.join(' · '))+'</small></div>'+btn('buy',owns?'✓':t('Buy ','购买 ')+u.cost,'border',i,!H.canBuy(s,i),'aria-label="'+tr(u.name)+' '+u.cost+'"')+'</div>'
 }))+(s.daily||s.early||s.pos>=12?'':'<p>'+t('More tools open on files 04, 05, 09 and 13. Reveal them early in Settings.','第 04、05、09、13 份逐步开放。可在设置中提前显示。')+'</p>')
}
function updateLabel(id){
 if(!onStory())return ''
 const n=follow[id+1]
 if(!n||!run.history[n-1])return ''
 const add=id===20?t(' · 7 open',' · 另七份待查'):id===10?t(' · additional',' · 补付'):''
 return '<small class="follow">'+t('Later ','后续 ')+two(n)+' · '+status(CASES[n-1])+add+'</small>'
}
function historyPage(){
 const p=detail,x=run.history[p],id=x.id
 const future=run.history.flatMap((y,j)=>j>p&&CASES[y.id].links.includes(id+1)?[btn('history',t('Later file ','后续档案 ')+bookNum(y.id)+' · '+tr(caseAt(run,j).title),'link',j)]:[])
 return person(id)+(run.daily?'':h(reviewDate(p)))+facts(id,caseAt(run,p))+review(run,p)+updateLabel(id)+
 (run.daily?'':'<div class="fileLinks">'+links(id)+list(future)+'</div>'+pagePics(id,true)+consequence(run,p))+
 btn('book',tr(words.book),'border big')
}
function book(){
 return h(t('Total paid so far','至今已赔付')+' $'+run.paid)+
 list(run.history.map((x,p)=>btn('history',img('p'+CASES[x.id].avatar,'portrait')+'<span>'+two(p+1)+'　'+profile(x.id)+'<small>'+tr(caseAt(run,p).title)+'</small>'+updateLabel(x.id)+'</span><strong>'+(x.correct?'✓ ':'↺ ')+status(CASES[x.id])+'</strong>','record big',p)))+
 '<p>'+t('✓ Your choice was right. ↺ The reviewer changed your choice. ','✓ 你的建议正确。↺ 复核员改了你的建议。')+
 (run.daily?t('Daily files are numbered in play order. Events can appear out of sequence. Judge each file on its own.','每日挑战按出题顺序编号，事件可能前后交错。请根据每份档案里的证据独立判断。'):
 t('Each entry keeps the decision at that time. Open it to see linked reviews.','保留当时的决定，点开查看关联复核。'))+'</p>'
}
function sceneStrip(k){
 const captions=[
 ['The old training room, just beyond alterations.','改衣处后面的旧培训室。'],
 ['Mo brings hot water before the queues form.','排队的人还没来，莫安先提来了开水。'],
 ['At lunch the queue for noodles reaches the lift.','午市面档的队伍排到了电梯。'],
 ['Qin brings back the borrowed chairs.','秦佩把借来的椅子搬回去。'],
 ['The packing tables fill again.','打包的长桌又坐满了人。'],
 ['Sun checks the signed record.','孙主任核对签收记录。'],
 ['By the public lifts.','客梯旁。'],
 ['One fold. Date facing out.','只折一道，日期朝外。']]
 return '<div class="strip">'+img([140,137,139,136,141,138,142,143][k])+'<span>'+tr(captions[k])+'</span></div>'
}
function inquiry(p){
 const row=[
 [32,'Sun holds the reconciled list.','孙主任拿到了核对完毕的清单。','Independent review of responsibility continues.','责任仍待独立调查。'],
 [31,'One B8 bill matched a visit. Seven remain open.','B8 中一笔已核实，另七笔待查。','Can each open item be traced after handover?','交接后，每笔未结件还能追查吗？'],
 [30,'The emergency admission is verified.','已核实急诊入院。','The transfer list still carries a pending clinical assessment.','移交清单上，独立临床评估仍列为待办。'],
 [29,'The central team signed for the open items.','中央组已签收未结清单。','Sun is checking the list before deciding whether to retire the old queue.','孙主任正在逐项核对，再决定旧队列能否停用。'],
 [28,'The corrected service date changed the benefit year.','就诊日期更正后，适用的保障年度也变了。','On 20 January Sun reviews whether the old queue can close.','1 月 20 日，孙主任评估旧队列能否停用。'],
 [25,'W-184 proves delivery. The clinic authenticated R-6.','W-184 证明按时交件，诊所核实了 R-6。','The other packets still need individual review.','其他材料仍需逐件复核。'],
 [24,'Both managers certified completion after seeing the exceptions.','两名负责人收到异常清单后仍签署了全部完成证明。','Responsibility is under independent review.','责任归属由独立调查确定。'],
 [23,'The instruction to omit unresolved packets came after both acknowledgements.','双方确认收到清单后，才有了排除未结件的指令。','What did the final certificate actually say?','最后的证明是怎么写的？'],
 [22,'Both managers acknowledged the same list on 6 Jan.','两位负责人 1 月 6 日确认收到同一清单。','What did they do next?','之后做了什么？'],
 [21,'The signed list dates the 17 unresolved packets to 6 Jan.','签字清单表明 1 月 6 日仍有 17 份待处理。','Who saw the list? In a separate check, why do eight bills have the same number, B8?','谁见过清单？另一条线索是八张票据为何同为 B8？'],
 [18,'Shu’s list for box C17 includes Yan’s receipt W-184.','温舒留的 C17 装箱清单上有罗燕的回执编号 W-184。','Can Records match and verify the referral itself?','档案组能找到并核验转诊单原件吗？'],
 [17,'Shu’s copy lists 17 numbered packets in C17.','温舒的副本列出了 C17 的 17 个编号。','Which attachments travelled with them?','里面有哪些附件？'],
 [16,'Dispatch records name C17.','发运记录里出现了 C17。','What was inside?','里面装了什么？'],
 [15,'The meeting extract excludes unresolved packets.','会议摘录说明统计排除了待处理件。','Who saw the note?','哪些人知情？'],
 [13,'228 received. 211 linked. The report omits 17 packets.','收件 228 份，关联 211 份，报表漏了 17 份。','Where did the other packets go?','其余材料去了哪里？'],
 [9,'If the arrival date is blank, the computer uses the date the scan became searchable.','收件日一空着，电脑就把能查到扫描件的那天当成收件日。','Where did Yan’s referral go?','罗燕交的转诊单去哪儿了？'],
 [7,'Sun paused deadline closures and included closed cases in the review.','孙主任已暂停逾期结案，并把已结案卷纳入回查。','Where is the referral on Yan’s receipt?','罗燕回执上的转诊单在哪里？'],
 [1,'Mei has a Monday stamp and a Thursday confirmation.','乔梅的回执盖着周一的章，确认单却写着周四。','Why are the dates different?','两个日期为什么不一样？']
 ].find(a=>a[0]<=p)
 return '<aside class="inquiry">'+h(t('Evidence so far','已有证据')+' · '+two(row[0]))+'<p>'+t(row[1],row[2])+'</p>'+h(t('Still open','未解事项'))+'<p>'+t(row[3],row[4])+'</p></aside>'
}
function people(){
 const n=run.history.length
 const staff=[
 [1,'p13','Ada Ji','纪安','Our senior reviewer. She checks your decisions before payment.','保险公司的资深复核员，付款前由她再核一次。'],
 [1,'p14','Pei Qin','秦佩','Works for the insurer. She manages the change of companies at the counter.','在保险公司负责新旧收件公司的交接。'],
 [1,'p15','An Mo','莫安','Runs the new team that receives and scans the paperwork.','带领刚接手的团队，负责接收和扫描材料。'],
 [4,'p12','Shu Wen','温舒','Keeps the outgoing company’s records. She asks both sides to sign for each delivery.','替原来的公司管档案。每次交接，她都要双方签字。'],
 [7,138,'Sun','孙主任','Leads the independent investigation. She can stop automatic closures and order a review of old cases.','独立调查负责人。她可以叫停自动结案，也可以安排回查旧案。']]
 return '<div class="directory">'+list(staff.filter(a=>n>=a[0]).map(a=>'<div>'+img(a[1],'portrait')+'<div><strong>'+t(a[2],a[3])+'</strong><p>'+t(a[4],a[5])+'</p></div></div>'))+'</div>'
}
function journal(){
 const r=run
 if(!r.history.length)return '<p>'+t('Your first entry will appear after you choose an answer.','选好第一份档案的处理办法后，这里就会有记录。')+'</p>'
 const last=(r.history.length-1)>>2
 return inquiry(r.history.length)+btn('people',tr(words.people)+icon('arrow'),'plan big roster',0)+list(Array.from({length:last+1},(_,i)=>{
  const k=last-i,at=k*4,b=archived(r,at+3,BRIDGES,firstBridges,k),isClose=b&&(r.route.length>k||r.phase==='break'&&shift(r)===k)
  return '<details class="day" '+(i===0?'open':'')+'><summary>'+shiftLabel(k)+' · '+label(at)+'<small>'+reviewDate(at)+'</small></summary>'+sceneStrip(k)+
   list(r.history.slice(at,at+4).map((x,j)=>{
    const p=at+j,s=sceneAt(r,p)
    return btn('history',bookNum(p)+'　'+profile(p)+'　'+status(CASES[p])+icon('arrow'),'link',p)+'<p>'+ (tr(s.after)||tr(s.out[x.choice]))+'</p>'+callback(r,p)
   }))+
   (isClose?'<div class="note"><p>'+tr(b.close)+'</p>'+(r.packets[k]?'<p>'+tr(PUZZLES[k].why)+'</p>':'')+(r.route.length>k?h(tr(plans[r.route[k]])):'')+'</div>':'')+'</details>'
 }))
}
function badges(){
 const marks=H.badges(run),daily=run.daily
 const names=[['First correct call','第一次判对'],['Six in a row','连续六份判对'],['Eight right without hints or scans','八份答对，没用提示或排除功能'],[H.crewTarget(run)+' team tools',H.crewTarget(run)+' 项升级'],[(daily?2:6)+' correct integrity calls','异常核查判对 '+(daily?2:6)+' 份'],[(daily?50:95)+' trust','信任达到 '+(daily?50:95)],['Finish the run','完成本局']]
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
 const section=(title,body)=>'<h3>'+title+'</h3><p>'+body+'</p>'
 return section(t('What do I do?','我该怎么做？'),t('Read what happened, then check the rule on the file. Tap A, B or C to stamp your choice. Ada checks it before money goes out. If you make a mistake, she fixes it. You can read the reason and continue.','先看发生了什么，再读这份档案里的保单条款。点 A、B 或 C 就会盖章。纪安会在付款前复核。要是选错了，她会更正，你可以看完原因再继续。'))+
 section(t('Why three dates?','为什么有三个日期？'),t('The visit tells you which rules apply. The counter stamp tells you when the person handed in the listed papers. “Searchable” is when staff could first find the scan on the computer. That can be days later.','就诊日决定用哪一年的保单。柜台章证明清单上的材料是哪天交的。电脑里能查到扫描件的日子，有时要晚好几天。'))+
 section(t('Who pays what?','哪些钱要自己出？'),t('A deductible is the amount the patient pays before the plan starts paying. A limit is the most the plan will pay. A fixed allowance pays a set amount, such as an amount per night, even if the bill is smaller.','免赔额是患者需要先自己出的钱。上限就是最多能赔多少。定额津贴按约定的金额给，比如每住一晚给一笔，即使账单更低也照给。'))+
 section(t('What if a paper is missing?','少了材料怎么办？'),t('You can ask for it. Pending means the claim is still open. Doctors review medical questions. Records staff look after the originals. The store sees totals only.','可以要求补材料。「待核实」表示还没结案。医学问题由医生判断，原件由档案组保管。百货公司只能看到汇总数字。'))+
 section(t('Trust and points','信任和得分'),t('A correct choice earns 3 trust and 100–150 points. A mistake costs 7 trust on the first four Story files and 17 after that. At zero a colleague takes over. Paying less earns nothing. Use credits for team tools.','答对加 3 点信任，得 100 到 150 分。故事模式前四份答错扣 7 点信任，之后扣 17 点。信任归零就由同事接手。少赔不会加分。团队点数能换工具。'))+
 section(t('Do I need the puzzles?','选做题一定要做吗？'),t('No. From file 05 you can match two papers before answering to earn up to 2 trust. At shift breaks a correct pair earns 8 credits. Only those seven break puzzles count as evidence for endings. Your decisions, team choices and trust also matter.','不用。从第 05 份起，答题前配对两份原件最多加 2 点信任。换班时的选做题答对可得 8 点。只有换班时的七道题算作结局证据。你的判断、排班和信任也会影响结局。'))+
 section(t('Hints, scans and keys','提示、排除和按键'),t('Hints are free in the first Story shift. A scan removes a wrong answer. On a keyboard use A, B or C to choose, Enter to continue after review and Escape to close a panel.','故事第一班的提示免费。「排除一项」会划去一个错误答案。键盘按 A、B 或 C 选择，复核后按回车继续，按 Esc 关闭弹窗。'))+
 section(t('Daily challenge','每日挑战'),t('Two shifts, eight files. A new set arrives at 08:00 Shanghai time (00:00 UTC). You can retry and keep your best score.','两班共八份。上海时间每天上午八点（UTC 零点）换题。可以重试，保留最高分。'))+
 team()+'<hr><small>'+t('All people, companies, benefits, rules and amounts are fictional and simplified for play. No professional advice. Saves stay in this browser.','人物、机构、保障、流程和金额均为游戏虚构并简化，不构成专业建议。进度保存在本浏览器中。')+'</small>'
}
function menu(){
 const r=run
 const items=r?['home',...r.history.length?['book']:[],...r.daily?[]:['journal'],...(assist()||r.pos>=3)?['tools']:[],'badges','gallery','help','settings','restart']:['story','daily','gallery','help','settings']
 return '<div class="menu">'+list(items.map(k=>btn(k,tr(words[k])+icon('arrow'),'plan big')))+(onStory()&&!done(r)?btn('quick',quiet()?tr(words.scene):t('Hide scenes','隐藏剧情'),'border big'):'')+'</div>'
}
function zoom(){
 const id=Math.floor(detail/4),i=detail%4,seen=run.history[id],sc=sceneAt(run,id)
 const max=seen?4:3
 const text=i<3?tr(sc.beats[i]):tr(sc.out[seen.choice])
 return '<div class="zoom">'+img(detail,'wide')+'<p>'+text+'</p><div>'+btn('slide','← '+t('Previous','上一幅'),'border',-1,i===0)+'<small>'+ (i+1)+' / '+max+'</small>'+btn('slide',t('Next','下一幅')+' →','border',1,i===max-1)+'</div></div>'
}
const dialogs={book,menu,gallery,journal,people,tools:toolsPanel,settings,help,badges,history:historyPage,inspect:()=>pair(true),card:()=>endingText(d.cards[detail])+btn('gallery',tr(words.gallery),'border big'),photo:zoom,
 restart:()=>'<p>'+t('Replace the current '+mode()+' run? The other mode, best scores and collected endings will stay.','确定重开当前的'+mode()+'？另一模式、最高分和已收集结局不受影响。')+'</p>'+btn('confirm',tr(words.restart),'primary big')+btn('close',t('Cancel','取消'),'border big')}
function pop(k,i=0,keep=false){
 if(!panel.open){returnFocus=doc.activeElement;trail=[]}
 else if(!keep&&modal!==k&&['history','photo','card','people'].includes(k)){
  trail.push({k:modal,i:detail,origin:k,index:i,y:panel.scrollTop,open:[...panel.querySelectorAll('details')].map(el=>el.open)})
 }else if(!keep&&modal!==k)trail=[]
 const previous=panel.open&&keep?doc.activeElement:null
 modal=k;detail=i
 const y=keep?panel.scrollTop:0
 const opened=keep?[...panel.querySelectorAll('details')].map(v=>v.open):[]
 panel.classList.toggle('cinema',k==='photo')
 panel.innerHTML='<div class="pophead">'+(trail.length?btn('backPanel','←','back','',false,'aria-label="'+t('Back','返回')+'"'):'')+'<h2 id="panelTitle">'+tr(words[k])+'</h2>'+btn('lang',t('中文','EN'),'lang')+ib('close','close',t('Close','关闭'))+'</div><div class="inside">'+dialogs[k]()+'</div>'
 if(keep)panel.querySelectorAll('details').forEach((v,j)=>v.open=!!opened[j])
 if(!panel.open)panel.showModal()
 const ref=previous?.dataset?.a
 const choice=ref&&panel.querySelector('[data-a="'+ref+'"][data-i="'+previous.dataset.i+'"]:enabled')
 ;(choice||panel.querySelector('[data-a=close]')).focus({preventScroll:true})
 panel.scrollTop=y
}
function closePanel(){
 modal='';trail=[]
 if(panel.open)panel.close()
 if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true})
 else if(returnFocus?.dataset?.a){
  const {a,i}=returnFocus.dataset
  doc.querySelector('[data-a="'+a+'"][data-i="'+i+'"]')?.focus({preventScroll:true})
 }
 returnFocus=null
}
function render(reset=true){
 live('')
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
 const r=H.start(daily?now():Math.floor(Math.random()*0x7fffffff),daily,d[k])
 r.early=pref.early;r.priorReviews=0;r.originalCount=0;r.earlierText=0;r.oldFinal=false;r.pastEnding=false
 d[k]=r
}
function openMode(k,restart=false){
 closePanel()
 if(k!=='title'&&(restart||!d[k]||k==='daily'&&d.daily.seed!==now()))newGame(k)
 d.view=k;run=d[k]||null;subtraction=''
 save();render()
}
function blockedByDate(){
 if(Vault.stale)return true
 if(run?.daily&&run.seed!==now()){
  openMode('title')
  if(!Vault.stale&&Vault.available&&!Vault.recovered)$('#warnings').textContent=t('A new Daily is ready. Yesterday’s score stays on record.','今日挑战已更新，昨日分数已保留。')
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
 if(a==='backPanel'){
  const prev=trail.pop()
  if(!prev)return
  modal=prev.k
  pop(prev.k,prev.i)
  panel.querySelectorAll('details').forEach((v,j)=>v.open=!!prev.open[j])
  panel.scrollTop=prev.y
  // Navigate back to the button that opened this sequence, even after
  // advancing slides. A language change can move the original trigger.
  const target=panel.querySelector('[data-a="'+prev.origin+'"][data-i="'+prev.index+'"]')
  if(target){
   target.focus({preventScroll:true})
   const box=target.getBoundingClientRect()
   const top=panel.querySelector('.pophead').getBoundingClientRect().bottom+5
   const bottom=panel.getBoundingClientRect().bottom-5
   if(box.top<top||box.bottom>bottom)panel.scrollTop+=box.top-top
  }
  return
 }
 if(a==='slide'){pop('photo',detail+i,true);panel.scrollTop=0;live(panel.querySelector('.zoom p').textContent);return}
 if(dialogs[a]){pop(a,i);return}
 if(a==='home'){openMode('title');return}
 if(a==='daily'||a==='story'){openMode(a);return}
 if(a==='confirm'){openMode(d.view,true);return}
 if(a==='take'){
  const f=$('#file');f.focus({preventScroll:true});f.scrollIntoView({block:'start',behavior:pref.still?'instant':'smooth'});return
 }
 if(['lang','early','sound','still','quickmode','quick'].includes(a)){
  const mathOpen=main.querySelector('.math')?.open
  const count=main.querySelector('#answerCount')?.value
  const previousY=scrollY
  if(a==='lang')pref.lang=1-pref.lang
  else if(a==='quick'){closePanel();pref.quick=!pref.quick}
  else if(a==='quickmode'){pref.quick=!pref.quick}
  else pref[a]=!pref[a]
  for(const r of [d.story,d.daily])if(r)r.early=pref.early
  save();render(a==='quick')
  const math=main.querySelector('.math')
  if(math&&mathOpen){math.open=true;if(a!=='quick')window.scrollTo(0,previousY)}
  const field=main.querySelector('#answerCount')
  if(field&&count!==undefined)field.value=count
  if(modal)pop(modal,detail,true)
  return
 }
 const r=run
 if(a==='compare'||a==='showCount'){
  const field=$('#answerCount')
  if(a==='compare'&&!field.reportValidity())return
  subtraction=a==='showCount'?'-':field.value
  r.comparisonValue=subtraction;save();render();return
 }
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
 if(Vault.stale)return
 if(a==='mark'||a==='verify'||a==='buy'){
  header();if(a==='buy')main.innerHTML=display()
  if(a==='verify'){
   // Preserve the active button and scroll position behind the dialog.
   const button=main.querySelector('[data-a=inspect]')
   button.innerHTML=icon('mark')+papersLabel(true)
   button.setAttribute('aria-label',papersName(true))
   const risk=main.querySelector('.risk'),warning=riskWarning(r,H.current(r))
   if(risk){if(warning)risk.textContent=warning;else risk.remove()}
  }
  pop(modal,detail,true)
  if(a==='verify')panel.querySelector('.debrief')?.scrollIntoView({block:'nearest'})
  return
 }
 const same=['scan','hint','pin','submit'].includes(a)
 render(!same)
 if(a==='pin')doc.querySelector('[data-a=pin][data-i="'+i+'"]')?.focus({preventScroll:true})
 if(a==='scan'||a==='hint'){live(a==='scan'?t('One option ruled out','已排除一项'):tr(H.current(r).hint));$('#file')?.focus({preventScroll:true})}
 if(a==='hint')$('.hint')?.scrollIntoView({block:'nearest'})
 if(a==='submit')$('.debrief')?.scrollIntoView({block:'nearest'})
 if(a==='answer'){
  const x=r.history.at(-1)
  live(profile(x.id)+t('. ','。')+(x.correct?t('Your choice was correct. ','你的建议正确。'):t('Your choice was corrected. ','复核员改了你的建议。'))+status(CASES[x.id])+(waitingFor[x.id]?t('. ','。')+tr(waitingFor[x.id]):''))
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
 if(e.repeat||e.isComposing)return
 if(!panel.open&&e.target.id==='answerCount'&&e.key==='Enter'){e.preventDefault();act('compare');return}
 if(panel.open&&modal==='photo'&&['ArrowLeft','ArrowRight'].includes(e.key)){
  const step=e.key==='ArrowLeft'?-1:1,el=panel.querySelector('[data-a=slide][data-i="'+step+'"]:enabled')
  if(el){e.preventDefault();el.click()}
  return
 }
 if(panel.open||!run||e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,textarea,select'))return
 const a='abc'.indexOf(e.key.toLowerCase())
 if(a>=0&&run.phase==='play'&&$('#file')){e.preventDefault();act('answer',a)}
 if(e.key==='Enter'&&run.phase==='result'&&!e.target.closest('button,summary')){e.preventDefault();act('next')}
})
panel.addEventListener('cancel',e=>{e.preventDefault();closePanel()})
doc.addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.hidden=true},true)
window.addEventListener('storage',e=>{if(Vault.changed(e)){closePanel();main.inert=true;head.inert=true;warning()}})
let currentDay=now()
function tick(){
 if(currentDay!==now()){currentDay=now();if(!blockedByDate()&&!run)render(false)}
}
setInterval(tick,10000);doc.addEventListener('visibilitychange',tick)
if(typeof artURL!=='function'||typeof H==='undefined'||typeof CASES==='undefined'||typeof SCENES==='undefined'||typeof PAPERS==='undefined')showRetry()
else if(!blockedByDate())render()


