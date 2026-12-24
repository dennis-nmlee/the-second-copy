'use strict'
// Narrative order follows the review queue. Each outcome uses the unshuffled
// choice index persisted with its review. Shared aftermath is always factual.
const PEOPLE = [
  ['Mei Qiao','乔梅'], ['Bo He','何博'], ['Lin Tao','陶琳'], ['Dong Yu','余冬'],
  ['Ren Xu','徐任'], ['Yan Luo','罗燕'], ['Gu Li','李谷'], ['Han Qi','齐涵'],
  ['Ian Chen','陈岩'], ['Jun Su','苏俊'], ['Kai Wu','吴凯'], ['Lu Fan','范露']
]
const SCENES = (() => {
  const scene = (a,b,c,ok,err1,err2,after=['','']) => ({beats:[a,b,c],out:[ok,err1,err2],after})
  return [
    // 01–04 · The staff entrance
    scene(
      ['Winter sun reaches halfway across the counter. Mei takes a pin from her cuff, fixes the sag in the curtain and sits down.','冬日的阳光刚好铺到柜台正中。乔梅从袖口摘下一枚珠针，把垂下来的帘角别好，坐了下来。'],
      ['“You should put a chair on this side too. Some of us have been standing since seven.”','“这边也该添把椅子。我们有的人从七点就站着了。”'],
      ['Pei Qin, our rollout manager, borrows a chair. An Mo, the new contractor’s supervisor, levels it with a folded sale tag. Mei offers a signed receipt. “Whenever you’re ready.”','负责系统切换的秦佩借来一把椅子。新承包商的主管莫安拿特卖吊牌折了两折，垫平椅脚。乔梅递过签了字的收据。“您请。”'],
      ['The stamp falls. “Eighty. Good. Now I can put it back in the envelope.” A pause. “Can I ask you about this date?”','印章落下。“八十。好，这就能装回信封里了。”她顿了顿。“有个日期，我想问问。”'],
      ['Ada Ji turns the receipt around. “One hundred is the ceiling. There’s only eighty on the bill.” Mei waits for the correction, then points to the date.','复核员纪安把收据转过来。“一百是上限。人家只花了八十。”乔梅等你改完，指了指日期。'],
      ['Mei keeps one finger on the paper. “If I let go, will it still be there?” Ada Ji verifies the receipt and clears $80.','乔梅一根手指还按着纸。“我一松手，这张还在吗？”纪安核实收据，确认赔付 $80。'],
      ['From her pattern book, a yellow second copy folded once, date out. W-092, 4 January. Our confirmation says 7 January. “You gave me this on Monday. Why does your screen say Thursday?” Both dates follow the visit. The amount never changed.','旧纸样簿里夹着黄色第二联，只折了一道，日期朝外。W-092，1 月 4 日。旁边的确认单写着 1 月 7 日。“这张回执是你们星期一给我的，怎么系统里写的是星期四？”两个日期都在就诊之后，金额没变。']
    ),
    scene(
      ['Price tags clack downstairs. At watch repairs Bo slips a loupe over one eye.','楼下，打价机咔嗒响个不停。修表柜的何博夹起目镜。'],
      ['The date on his discharge slip is smaller than the date on a watch.','出院单上的日期比表盘上的日历还小。'],
      ['He underlines “per night”. His pen zips back to his apron.','他在“每晚”下面划了一道，笔嗖地弹回围裙口袋。'],
      ['“More than this bill? I owe the man at shoes an egg tart.”','“比这张账单还多？那我得给鞋柜那小子买个蛋挞了。”'],
      ['Ada circles the word “cash”. Bo lets the pen out again to copy the word.','纪安圈出“津贴”。何博又把笔拉出来，抄下这两个字。'],
      ['Ada checks the second night. “Good,” says Bo. “I remember both ceilings.”','纪安重核第二晚。“对了，”何博说，“两晚的天花板我都记得。”']
    ),
    scene(
      ['Lin flicks past forty photos of the sale windows. One red glove is an inch out of place in every one.','陶琳翻过四十张特卖橱窗的照片。每张里都有只红手套摆偏了一寸。'],
      ['At last, a card slip. She zooms in.','终于翻到一张刷卡小票。她把图放大。'],
      ['“I can make it bigger. I can’t make it say more.”','“放大行。多变出几个字来，我可没招。”'],
      ['Lin saves the exact request. “That, I can show the cashier.”','陶琳存下补件要求。“这下我能跟收费员说清了。”'],
      ['Ada stops the payment draft. Lin is already downstairs when the corrected request reaches her phone.','纪安拦下付款草稿。更正后的补件消息到达时，陶琳已经下楼了。'],
      ['Ada keeps the file open. Lin waits for the second message before she puts on her coat.','纪安让案子继续受理。陶琳等到第二条消息才穿上外套。']
    ),
    scene(
      ['Dong draws two coffees on the back of a till roll. He crosses one out.','余冬在收银纸背面画了两杯咖啡，又划掉一杯。'],
      ['“Imagine you tap twice because the first cup never came.”','“第一杯一直没出，你就又按了一下。懂吧？”'],
      ['He forwards the timeout screen from the staff café.','他从员工咖啡吧转来一张页面超时的截图。'],
      ['One reference goes back to the café. Dong writes it on the surviving cup.','咖啡吧收到一个案号。余冬把它写在剩下的那杯旁边。'],
      ['Ada catches the second draft. Dong gets one reference after the two records are joined.','纪安截住第二张付款草稿。记录合并后，余冬收到一个案号。'],
      ['Ada removes the proposed alert. The retry log gives her everything she needs to join the files.','纪安撤下预警建议。重试日志足以让她合并两份记录。'],
      ['The freight lift buzzes. Shu Wen, custodian for the outgoing firm, sends a fresh delivery back one floor for a second signature. Even the lift attendant sighs.','货梯嗡地响了。原承包商的档案员温舒让新来的一箱材料退回楼下，补一个签名。连开电梯的都叹了口气。']
    ),
    // 05–12 · Three dates
    scene(
      ['Overnight someone has moved the red glove. Lin has a better picture for you.','过了一夜，红手套挪正了。陶琳有张更值得看的照片。'],
      ['The clinic cashier has sent a list of services and its matching receipt.','诊所收费处发来了项目清单和对应的收据。'],
      ['“Same charge as yesterday. Quite a lot more nouns.”','“钱还是昨天那些钱。名堂倒多了不少。”'],
      ['“So that’s what the twenty was for.” Lin files the breakdown in a new album called Useful.','“原来那二十是这么扣的。”陶琳新建了个相册，叫“有用的”，把明细存了进去。'],
      ['Ada puts the remaining deductible back in. Lin waits for the revised slip before saving it.','纪安补上剩余免赔额。陶琳等更正单到了才保存。'],
      ['Ada numbers the two steps in the margin. Lin photographs the order as well as the total.','纪安在页边给两个步骤标上序号。陶琳拍下合计，也把顺序拍了进去。'],
      ['You check the intake agreement. At designated counters, the white copy travels with the papers. The member keeps yellow. The stamp on either copy fixes the submission date for the items listed.','你核了收件协议。指定柜台的白联随件走，黄联交给会员。所列材料的提交日期，以两联上的收件章为准。']
    ),
    scene(
      ['Ren calls from inside a lift. Every few seconds he asks if you’re still there.','徐任从电梯里打来电话。每隔几秒就问一句：“还在吗？”'],
      ['“There’s a clinic on my maintenance round. Going there saved me twenty minutes.”','“巡检路上就有家诊所。就近看了，省了二十分钟。”'],
      ['The network desk sends the opening records for both clinics on his plan.','定点服务台调来他那份计划里两家诊所的营业记录。'],
      ['“Right. Worth it.” A ding. “You still there?”','“行。那也值。”叮的一声。“还在吗？”'],
      ['Ada checks both opening logs. The lift makes another trip while Ren waits.','纪安重核两份营业记录。徐任等的工夫，电梯又跑了一个来回。'],
      ['Ada reads him the outside rate. “I’ll write that inside the cover,” he says.','纪安念出非定点比例。“我把它记封皮里面。”']
    ),
    scene(
      ['At four in the afternoon Yan opens her breakfast. Three missed calls, all while she slept after cleaning the store overnight.','下午四点，罗燕打开早饭。三个未接来电，全在她做完夜班保洁补觉的时候。'],
      ['“Call after four. I took a morning off to bring that in. Please don’t make me do it twice.”','“过了四点再打吧。上回交这张纸就请了半天假。别又让我跑一趟。”'],
      ['Her appeal includes yellow receipt W-184. It lists referral R-6. The image slot where the referral should be is empty.','申诉里附着黄联 W-184，上面列有转诊单 R-6。该放转诊单影像的地方却是空的。'],
      ['“So you’ll ask your own people first?” You tell her who will check and take down her number again, this time with an hour beside it.','“那你们先找自己人问？”你告诉她由谁核查，再记了一遍号码，这次旁边多了个时间。'],
      ['Ada stops the draft and asks records to trace the attachment. Yan puts her chopsticks down until she hears the appeal is still open.','纪安拦下草稿，请档案组追查附件。听到申诉还在办，罗燕才重新拿起筷子。'],
      ['Ada cancels the repeat request. “Use the appeal we have.” Yan waits on the line until the search has a reference.','纪安取消重复补件。“沿用现有申诉。”罗燕一直等到拿到查询编号才挂电话。'],
      ['You report the deadline risk. Ada flags the handover dates. Sun, the independent incident lead, immediately pauses automatic deadline closures and preserves both systems. The 7 January notice already went out. Sun includes closed cases in the lookback. Appeals stay open.','你上报误判逾期的风险，纪安标出交接日期。独立事件负责人孙主任立即暂停自动逾期结案，保全新旧系统。1 月 7 日的通知早已发出，回查因此也包括已结案件。申诉渠道照常开放。']
    ),
    scene(
      ['Gu counts her till twice before ringing. “Either my glasses have gone or somebody’s changed a three.”','李谷把钱匣点了两遍才打电话。“要么我眼镜不行了，要么有人把三改了。”'],
      ['The clinic sent one figure to billing and another to the signing desk.','诊所给收费处和签字台送去了两个不同的数字。'],
      ['You set both records under the same lamp.','你把两张单据摆到同一盏灯下。'],
      ['“Ask them which one to cancel,” she says. “Otherwise it’ll still be wrong tomorrow.”','“问清楚作废哪张，”她说，“不然明天还得错。”'],
      ['Ada holds the smaller draft too. Gu copies both numbers onto a single request.','纪安把小额草稿也按下。李谷把两个编号抄在同一张核对单上。'],
      ['Ada returns the invoice for checking. Gu stays late to read the second code back.','纪安退票核查。李谷晚走了一会儿，把第二个代码又念了一遍。']
    ),
    scene(
      ['Mei finds an older slip under a pattern for a school blazer. “One I made before Christmas. The blazer, I mean.”','乔梅从校服外套的纸样底下翻出一张更早的单子。“圣诞前做的。我说的是外套。”'],
      ['A different visit. She handed it in the day she went.','这是另一次就诊，当天就交了材料。'],
      ['You correct the received field to 30 December. She watches you turn to the cover schedule.','你把收件日期改回 12 月 30 日。她看着你翻到保障生效表。'],
      ['“One day,” she says. “Write down which day. Spare me the sorry.” She folds the appeal instructions inside the reasons.','“差一天。”她说，“差哪天，写清楚。对不起就省了吧。”她把申诉说明折进理由书。'],
      ['Ada draws a line under the visit date. Mei takes the written reasons and appeal instructions. “So I was on time. My appointment was early.”','纪安在就诊日下划了条线。乔梅接过书面理由和申诉说明。“我交得准时。看早了。”'],
      ['Ada crosses out the reminder. More days cannot move a visit. Mei files the reasons and appeal instructions under December.','纪安划掉提醒。再等几天也改不了就诊日。乔梅把理由和申诉说明夹到十二月那一栏。'],
      ['Ada tries an empty receipt field on a test copy. The new software inserts the indexing date. “That could explain both of Mei’s slips.”','纪安在测试副本里留空收件栏，新系统自动填上了录入日。“乔梅那两张单子，这就说得通了。”']
    ),
    scene(
      ['Han illustrates the floor guide. On today’s proof, alterations has six chairs. We have two and a little plant. Accurate.','齐涵画楼层导览。今天的校样上，改衣处六把椅子。我们两把，外加一盆绿植。很写实。'],
      ['She asks whether her manager can see the name in her medical history.','她问，经理会不会看到病史里那个名字。'],
      ['Qin kept individual names off the store report. Management receives service totals only. The clinical opinion comes to us through the insurer’s secure channel.','秦佩没让个人姓名进商场报表，管理层只收到汇总服务数据。临床意见由保险公司通过专用渠道送达。'],
      ['“Then I’ll leave your chairs in.” She adds a leaf to the plant.','“那椅子就给你们留着。”她给绿植添了一片叶子。'],
      ['Ada lifts the history flag after reading the independent opinion. Han asks twice who will see the correction.','纪安读过独立意见，撤下病史提示。齐涵问了两遍，谁能看到这次更正。'],
      ['Ada cancels the duplicate referral. Han’s pencil has worn a neat hole in the floor guide.','纪安取消重复送审。齐涵手里的铅笔已经在导览图上磨出一个小洞。']
    ),
    scene(
      ['Ian, retired from accounts, still brings his own ruler. He lends it to you without comment.','陈岩从财务科退休后，出门还带着尺子。他一言不发地把尺子借给你。'],
      ['A December charge is sitting on a statement printed in January.','十二月的费用列在一月打印的对账单上。'],
      ['His ruler stops under a $90 reserve on the old ledger. “I can’t place that one.”','尺子停在旧账里一笔 $90 的预留款下。“这笔我没印象。”'],
      ['Ian accepts the available amount and asks for a balance audit. “Keep the ruler for now.”','陈岩接受现有余额的赔付，申请复查额度。“尺子先放你这儿。”'],
      ['Ada restores the January balance and opens an audit of the older year. Ian pushes the ruler closer.','纪安把一月额度复原，发起旧年度复查。陈岩把尺子又往你这边推了推。'],
      ['Ada puts the whole expense back in December and requests a check of that reserve. Ian takes a seat.','纪安把整笔费用放回十二月，要求核查预留款。陈岩找了把椅子坐下。']
    ),
    scene(
      ['The self-service printer spits out a blank first sheet. Gu tests it against the light.','自助打印机先吐出一张白纸。李谷举起来，冲着光看了看。'],
      ['“I get one free every time.” The next sheet is the clinic correction.','“每次都白送我一张。”下一张才是诊所的更正单。'],
      ['A clerk chose the neighbouring code in a menu. The original now bears a void mark.','经办员点中了菜单里相邻的代码。原票上已经盖了作废章。'],
      ['Gu saves the blank sheet for wrapping coins. “That’s tomorrow’s float sorted.”','李谷把白纸收起来包硬币。“明早的零钱有着落了。”'],
      ['Ada removes the cancelled amount. Gu turns the void mark towards the lamp a second time.','纪安删去已作废的金额。李谷又把作废章对着灯照了一回。'],
      ['Ada follows the replacement reference. Gu can finally close her till without a question mark in the margin.','纪安顺着编号核到替换票。李谷终于能把账边的问号擦掉了。'],
      ['Mo supplies the routing logs. Ada maps the missing scans to one contractor change. “The intake desk changed hands. Nobody changed the contracts.” She requests the full Monday register.','莫安交来分拣日志。纪安发现，缺失的扫描件集中在同一次交接。“换的是收件人。保单谁也没改。”她调取了星期一的完整登记簿。']
    ),
    // 13–16 · One hundred per cent
    scene(
      ['Your invitation to celebrate a successful migration doubles as a cake voucher. On the other side of the frosted glass, someone is counting forks.','庆祝系统迁移成功的请柬还兼作蛋糕券。磨砂玻璃另一边，有人在数叉子。'],
      ['Jun calls from the stockroom. “That extra night in December? Ask my wife. She still talks about the chair.”','苏俊从库房打来电话。“十二月多住的那晚？问我爱人吧。那把椅子她到现在还念叨。”'],
      ['His receipt tells you the price of that night. “Do you need me to tell you what happened?”','收据上印着那晚的价钱。“要我把那晚的事讲一遍吗？”'],
      ['“We’ll ask the ward for the note. You can get back to work.” Jun puts the phone back on the loading desk.','“我们找病区调记录。您先忙吧。”苏俊把电话放回收货台。'],
      ['Ada catches the missing review. Jun has to take a second call over the noise of a pallet truck.','纪安发现还缺一次评估。苏俊只好在搬运车的噪声里再接一次电话。'],
      ['Ada requests the note. Jun has dialled half his wife’s number when you tell him the hospital will handle it.','纪安调取记录。苏俊拨爱人的号码拨到一半，听你说医院会办，就把电话放下了。'],
      ['Ada taps Thursday’s “211 of 211 complete”. The report starts from linked files. Of Monday’s 228 packets, any without a link could never appear in its total.','纪安点了点星期四报表上的“211 份中完成 211 份”。报表从已关联的记录起算。星期一收到的 228 份里，没关联的根本进不了分母。']
    ),
    scene(
      ['Kai brings two contract booklets from the tailoring room. He has stitched the covers together with red thread.','吴凯从裁缝间拿来两本合同，用红线把封皮缝在了一起。'],
      ['“Take it out when you’re done. I need that colour for a pocket.”','“用完拆下来啊。有个口袋等着这颜色呢。”'],
      ['His visit sits right on the join.','就诊那天，正好在接缝上。'],
      ['Kai unpicks the seam in one pull. “Good. I only budgeted for one January.”','吴凯一拉就拆了线。“挺好。一个一月的账就够我算了。”'],
      ['Ada checks the renewal waiver. Kai sits with his seam ripper in his lap until both dates are entered.','纪安查到续保豁免条款。吴凯把拆线器搁在膝上，等两个日期都录好。'],
      ['Ada changes the contract number. Kai finds the new one printed on the inside back cover.','纪安更正合同号。吴凯在新册子封底内侧找到了它。'],
      ['Records matches Mei’s Monday slip to one of the 211. Its date was wrong, but the packet was there. The gap of 17 concerns other packets, some possibly add-ons to existing files.','档案组在 211 份里找到了乔梅星期一的那份。日期错了，材料在。差出的 17 份另有所指，其中可能有旧案补件。']
    ),
    scene(
      ['At the flower counter Lu wraps a dozen tulips. She has an appointment for one question.','花柜的范露一边包郁金香，一边等叫号。她预约了时间，只问一件事。'],
      ['“Did they check my visit or just the name over the door?”','“他们查的是我这次就诊，还是门口那块招牌？”'],
      ['The second examiner has sent a signed result for her December visit.','第二位核查员已把她十二月那次就诊的核验结果签发过来。'],
      ['You read back all three checks. “That was my one question,” says Lu, and stays to straighten the plant.','你逐项念完三项核查。“我就这一个问题。”范露说着，又留下来扶正了盆栽。'],
      ['Ada points to the cleared visit. Lu waits while the proposed refusal is taken off the screen.','纪安指向核验通过的就诊记录。范露等着屏幕上的拟拒付意见消失。'],
      ['Ada lifts the unnecessary hold. Lu has lost the few minutes she set aside for tea.','纪安解除了多余的暂缓处理。范露留给喝茶的几分钟用完了。'],
      ['A 5 January meeting extract arrives. “Reporting scope excludes unresolved intake.” No attendees on this page, no distribution list. A badly drawn report could still account for the cake.','1 月 5 日的会议摘录送到。“统计范围不含收件待处理项。”这一页没有出席人，也没有分送名单。也许只是报表设计不周，才有了那块蛋糕。']
    ),
    scene(
      ['Bo’s pen cord has snagged on the borrowed chair. He frees it with a watchmaker’s screwdriver.','何博的笔绳勾住了借来的椅子。他用修表的小螺丝刀挑了出来。'],
      ['“Same two nights. Different pocket.” He produces the separate room statement for that stay.','“还是那两晚。走另一个口袋。”他拿出同次住院单列的房费账单。'],
      ['The two benefit headings differ by a few small words. Out comes the loupe.','两项保障的标题只差几个小字。目镜又派上了用场。'],
      ['“The first one counted nights. This one counts what each night cost.” Bo lets the cord wind in slowly.','“头一项数夜数。这一项看每晚花多少。”何博这回让笔绳慢慢收了回去。'],
      ['Ada separates the two limits. Bo draws a tiny box around each night before putting his pen away.','纪安把两个限额拆开。何博给每晚各画了个小方框，才把笔收好。'],
      ['Ada marks the first night’s excess. Bo has time to tighten a loose screw in the chair.','纪安标出头一晚超限的部分。何博趁这工夫拧紧了椅子上松动的螺丝。'],
      ['Behind the partition, someone is cutting the last slice into two ever smaller halves. Records sends a dispatch reference, C17.','隔板那边，有人把最后一块蛋糕一分为二，又一分为二。档案组发来一个交运批号，C17。']
    ),
    // 17–20 · The awkward colleague
    scene(
      ['Ren arrives with two statements in a clear sleeve. “Tell me which side ought to face out.”','徐任用透明袋装着两张结算单。“你说哪面该朝外？”'],
      ['An older bill has come round for its second assessment. The first insurer has settled.','较早的一笔费用轮到第二家保险公司核算。第一家已经赔了。'],
      ['Against the winter sun the two totals lie on top of each other. You take both pages out.','迎着冬日的阳光，两笔合计叠到了一起。你把两页都取了出来。'],
      ['“I’ll put the smaller number on the outside. Less to hope for.” He grins.','“小数朝外吧。省得盼太多。”他咧嘴一笑。'],
      ['Ada sets the first insurer’s transfer beside the bill. Ren turns the sleeve over a third time.','纪安把首家转账单摆到账单边上。徐任第三次翻过透明袋。'],
      ['Ada finds the remaining expense. Ren borrows a marker to write the difference on the sleeve.','纪安核出余下的费用。徐任借了支笔，把差额写在透明袋上。'],
      ['Shu brings the authorised duplicate manifest for 4 January. “They sighed last Monday too.” Two signatures. The depot took C17, seal 405 intact. All 17 packets on the list went to the exception tray. The routing log puts their scans in the unassigned queue. Her team stops packing.','温舒按授权带来 1 月 4 日留存的内容清单副本。“上个星期一，他们也叹气。”两个签名都在。接收站签收 C17，封签 405 完好。清单上 17 份材料全进了异常件托盘。分拣日志显示，扫描件留在未分配队列。她那组人放下了打包的纸箱。']
    ),
    scene(
      ['Dong sends a voice note. A milk steamer shrieks through the first attempt.','余冬发来一段语音，头一遍全是蒸汽打奶的尖啸。'],
      ['On the second, he explains that his earlier hospital stay is separate from the portal retry.','第二遍才听清。这次说的是更早的一次住院，跟网站重试无关。'],
      ['“I’ve already had the whole bill back. Is there anything to check?”','“账单都报完了，还有什么要核的吗？”'],
      ['Dong records a reply in the quiet of the walk-in fridge. “Two nights. Got it.”','余冬躲进冷库，安安静静回了条语音。“算两晚。明白。”'],
      ['Ada checks the cash rider. Dong has to hear the corrected answer twice over the grinder.','纪安核了津贴附约。磨豆机太响，余冬听了两遍才听清更正结果。'],
      ['Ada reads out the two-night limit. Three little bursts of steam interrupt the call.','纪安念出两晚的上限。三阵短促的蒸汽声打断了通话。'],
      ['A partial index on Shu’s copy reads “W-184 · R-6”. Yan’s referral has a place to look. Only the authorised records team can open, match and verify what is inside.','温舒那份清单的局部索引里写着“W-184 · R-6”。罗燕的转诊单有去处可查了。只有获授权的档案组能开封、匹配并核验内容。']
    ),
    scene(
      ['Jun’s name comes back in the tray from the independent necessity reviewer.','独立必要性评估员送回的文件盘里，又见到苏俊的名字。'],
      ['The missing ward note is attached. Beneath it the hospital has separated a charge for a guest.','缺的病区记录附在上面。下方，医院把陪护费用单列了出来。'],
      ['“Remember that chair? My wife sat in it all night. She says they should pay her.”','“还记得那把椅子吗？我爱人坐了一夜。她说，该给她发钱才是。”'],
      ['Jun laughs at the sound of his own joke coming back through the speaker. You can close the request you opened yesterday.','听筒里传回自己那句玩笑，苏俊先笑出了声。昨天的补件单，今天可以销了。'],
      ['Ada separates the guest charge. Jun asks you to read the two lines again, slowly.','纪安分出陪护费。苏俊请你把两行再念一遍，慢一点。'],
      ['Ada cancels the second assessment request. Jun puts his coat back on and gets home in time for dinner.','纪安取消重复评估。苏俊穿回外套，赶得上回家吃饭。']
    ),
    scene(
      ['Ian has sent a photocopy with a perfectly straight pencil line. He must own a second ruler.','陈岩寄来的复印件上有一道笔直的铅笔线。看来他还有第二把尺。'],
      ['It runs between a settled fee and the same line on a January invoice.','线的两头，是一笔已结费用和一月账单上的同一项。'],
      ['Beside the new examination someone has written “E9”. You have seen the amount before.','新检查旁边有人写了“E9”。那笔金额你见过。'],
      ['You send E9 to the balance team. Ian’s pencilled line ends exactly where the new charge begins.','你把 E9 转给额度复查组。陈岩的铅笔线刚好停在新费用开始的地方。'],
      ['Ada removes the repeated line. The balance team still needs to trace E9.','纪安删去重复的一行。额度复查组还得追查 E9。'],
      ['Ada rescues the new examination from the duplicate check and sends E9 for a ledger trace.','纪安把新检查从重复项里分出来，送交复查 E9 的账目。'],
      ['Sun authorises weekend reconciliation under dual custody. Shu takes two names off the packing rota and puts them back on records duty.','孙主任批准周末在双人保管下清点核对。温舒从打包名单上划掉两个人，又把他们填回档案值班表。']
    ),
    // 21–28 · A convincing mistake
    scene(
      ['Monday. Steam clouds the canteen glass above the stack of boxes. Lu has left fresh tulips in a jug by the counter.','星期一，纸箱上方的食堂窗户蒙了一层热气。范露在柜台边的水壶里插了几枝新鲜的郁金香。'],
      ['A separate January bill of hers appears in a group alert. Eight people, one clinic, one invoice ID, one timestamp.','她一月份另一张票据出现在一组预警里。八个人，同一家诊所，同一票号，同一时间戳。'],
      ['B8, eight times down the page. Ada stops you at the word “same”. “Same what, exactly?”','B8 在纸上排了八行。你刚说出“一样”，纪安就打断了你。“到底是什么一样？”'],
      ['Eight individual files stay open. The integrity team asks the clinic for original encounter records.','八份个案各自保留。核查组向诊所调取原始就诊记录。'],
      ['Ada sets aside the blanket refusal. It takes another examiner to prepare eight neutral notices.','纪安搁置整批拒付建议。另一位核赔员接手，分别拟了八份措辞中立的通知。'],
      ['Ada keeps all eight files separate and asks for the source records. Your list needs seven more lines.','纪安保留八份独立记录，调取原件。你的表里还得再添七行。'],
      ['Separately, Sun’s incident review opens the weekend file. A signed exception list dated 6 January, 16:10, identifies all 17 C17 packets as unresolved. It establishes what was outstanding that afternoon.','另一边，孙主任的调查组翻开周末核对卷。1 月 6 日 16:10 的签字异常清单列明，C17 的 17 份材料当时仍待处理。这确定了当天下午的积压情况。']
    ),
    scene(
      ['Mei has pinned a calendar page to a pattern. “The girls downstairs are running a book on how many times you’ll take fifty off.”','乔梅把一页日历别在纸样上。“楼下那帮姑娘正打赌呢，赌你们要扣几回五十。”'],
      ['This is the follow-up rider. She turns straight to 5 January, the first visit in episode E6.','这回看的是复诊附约。她直接翻到 1 月 5 日，E6 这次诊疗的首诊日。'],
      ['Her next mark is six squares away.','下一个记号离它六格。'],
      ['“I’ll have to tell them nobody won. They all went too high.”','“回去得告诉她们，谁也没赢。全猜多了。”'],
      ['Ada finds the first deduction on E6. Mei rubs out a second pencil mark until the paper shines.','纪安在 E6 里找到了头一笔扣款。乔梅把第二道铅笔印擦得纸都发亮了。'],
      ['Ada writes the percentage beside the date. Mei puts a circle round it for the girls downstairs.','纪安在日期旁补上比例。乔梅给它画了个圈，回去好讲给姑娘们听。'],
      ['Sun matches the signed list to two recorded acknowledgements on 6 January. Mo at 16:32. Qin at 16:47. Both had received that exact list. Neither acknowledgement says what to do with it.','孙主任核对签字清单和 1 月 6 日的两条签收记录。莫安 16:32，秦佩 16:47。两人收到的确是这一版清单。两条签收都没说接下来怎么处理。']
    ),
    scene(
      ['Kai’s alteration tickets always show the old measurement in pencil. He asks why his clinic has left two prices in ink.','吴凯改衣服，旧尺寸一向用铅笔记。他想知道，诊所怎么把新旧两个价钱都用墨水写上了。'],
      ['A signed waiver has come back tucked under the top sheet.','签过字的减免单压在第一页下面，一起送了回来。'],
      ['The total on the payment record agrees with the smaller figure.','实收记录上的合计与较小的数字相符。'],
      ['“Leave the old one showing,” Kai decides. “I can see what came off.”','“旧的留着也好，”吴凯说，“一看就知道减了多少。”'],
      ['Ada works back from the cap. Kai turns the waiver face up and waits for the second calculation.','纪安从上限往回核。吴凯把减免单翻到正面，等你重算。'],
      ['Ada numbers the deduction and the percentage in order. Kai keeps the numbered sheet.','纪安给扣款和比例排了先后。吴凯留下了标着序号的那一页。'],
      ['6 January, 17:08. The preserved release log contains Qin’s instruction to Mo. “Exclude unresolved packets from the completion count. Issue the linked total only.” The instruction establishes the choice. The acknowledgements put it after receipt of the list.','1 月 6 日 17:08，保全的上线日志中留有秦佩给莫安的指令。“未解决件不计入完成统计。只报已关联总数。”指令证明有人作了取舍，签收记录则证明取舍发生在两人收到清单之后。']
    ),
    scene(
      ['Han sends the floor guide back. The little plant has acquired a red sale ribbon.','齐涵又发来楼层导览。小绿植上多了条红色特卖缎带。'],
      ['A different visit is under review. The history field is familiar. The reason for this visit is missing.','这回核的是另一次就诊。病史栏眼熟，本次就诊原因却没写。'],
      ['“Can you check that date too?” She has asked the clinic for the signed original.','“日期也能核一下吗？”她已向诊所要了签字原件。'],
      ['Two requests go out separately. A qualified reviewer gets the clinical question. Records gets the date.','两项查询分头送出。临床问题交给有资质的评估员，日期交给档案组。'],
      ['Ada withdraws the proposed refusal and routes the clinical question for review. The date query stays open too.','纪安撤回拟拒付意见，把临床问题送审。日期也继续核查。'],
      ['Ada holds the draft for an independent opinion. Han forwards her date query again so both checks travel together.','纪安暂缓草稿，等独立意见。齐涵又转了一次日期查询，好让两项核查一起走。'],
      ['7 January, 09:00. Mo and Qin both signed “All Monday intake complete”, without a qualification. Ada takes off her glasses. “The default explains the dates. It can’t sign this.” Sun documents the concealment. Mo’s firm risked a service credit for unresolved work. Qin had promised to release the old team. Independent review will determine responsibility.','1 月 7 日 09:00，莫安和秦佩共同签下“星期一全部收件已处理完毕”，没附任何例外。纪安摘下眼镜。“默认值能解释日期。它签不了这个字。”孙主任记录了隐瞒未结件的事实。莫安的公司可能因积压被扣服务费，秦佩已承诺撤下旧团队。责任由独立调查认定。']
    ),
    scene(
      ['After four, as promised. Yan picks up on the third ring. In the background someone is fitting a bin liner with a snap.','按约定，过了四点才打。响到第三声，罗燕接了。那头有人啪地一下抖开垃圾袋。'],
      ['Records matched R-6 inside C17 to W-184. The issuing clinic authenticated the original referral dated 15 December.','档案组将 C17 里的 R-6 与 W-184 核上。开具诊所核实了日期为 12 月 15 日的转诊单原件。'],
      ['The visit was on the 17th. “Hang on. I’ve got my leave form here somewhere.”','就诊是 17 日。“等我一下。请假单就搁这儿了。”'],
      ['You almost say “You’re welcome.” Yan asks, “So I can stay on the rota tomorrow?” “Yes,” Ada says. One stroke through the leave request.','你差点把“不客气”说出了口。罗燕问：“那我明早不用请假了？”“不用。”纪安说。罗燕在请假单上划了一道。'],
      ['Ada checks the timely delivery against the appeal clause. You call back before Yan hands in her leave request. “So I can work tomorrow?” Yes. She strikes it out.','纪安对照申诉条款核准按时交件。你赶在罗燕交请假单前回了电话。“那我明早不用请假了？”不用。她一笔划掉了它。'],
      ['Ada cancels the request for a fresh referral. “We have the original.” Yan asks, “So I can stay on the rota tomorrow?” You say yes. She crosses out the leave form.','纪安取消重开转诊单的要求。“原件就在这儿。”罗燕问：“那我明早不用请假了？”你说，不用。她划掉了请假单。'],
      ['You file a scan of the yellow copy beside the referral. At the other end of the line, the pen clicks shut.','你把黄联扫描件和转诊单并排归入申诉卷。电话那头，笔尖咔哒一声收了回去。']
    ),
    scene(
      ['Dong calls as you are wiping the ring left by a cup. “This time I really did go twice.”','你正擦杯子留下的水印，余冬来电话了。“这次我真去了两趟。”'],
      ['Two separate signed entries have the same calendar date. The morning charge has already cleared.','两份分别签署的记录落在同一天。早上的费用已经结了。'],
      ['His coffee machine hisses. “Sorry. That was the second one too.”','咖啡机嘶了一声。“抱歉。这个也是第二杯。”'],
      ['The second reference stays separate. “Much easier when you can see both cups,” says Dong.','第二个案号单独保留。“两杯都看得见就好办多了。”余冬说。'],
      ['Ada takes the settled amount back out. Dong waits through the afternoon till count for his revised slip.','纪安剔除已结金额。余冬等到午班点完钱才拿到更正单。'],
      ['Ada finds the second signature. Dong asks her to read both visit times into the record.','纪安找到了第二个签名。余冬请她把两次就诊时间都念出来记下。'],
      ['Sun’s team separates the 17 packets from the count of people affected. Several belong to files already open. No one can turn that inventory into a payment total.','孙主任的团队把 17 份材料与涉及人数分开统计。好几份是旧案补件。只凭这张清单，算不出该赔多少钱。']
    ),
    scene(
      ['Ian comes to collect his ruler. “Just in case you’d finished with it.”','陈岩来取尺子。“想着你们兴许用完了。”'],
      ['The audit traces E9, the January examination, to a reserve entered against December in error. The old balance has been restored.','复查循着一月检查 E9 查到一笔误记在十二月的预留款。旧年度余额已经调回。'],
      ['He covers the paid column with his thumb. “Tell me what’s new money.”','他用拇指遮住已赔栏。“告诉我这回能新拿到多少。”'],
      ['Ian takes back the ruler. He leaves a short pencil where it was, sharpened at both ends.','陈岩收回尺子，原处留下一支两头都削尖了的短铅笔。'],
      ['Ada checks what the audit actually restored. Ian moves his thumb one column to the right.','纪安核对复查实际恢复的额度。陈岩把拇指往右挪了一栏。'],
      ['Ada uncovers the paid column. “We’ve accounted for that once.” Ian nods and puts away his ruler.','纪安露出已赔栏。“这笔已经算过一次了。”陈岩点点头，把尺子收起来。']
    ),
    scene(
      ['Han’s appeal arrives with the signed treatment log. “I drew the New Year window the evening before. I remember the date.”','齐涵的申诉附上了签字诊疗日志。“前一晚我在画新年橱窗。日子我记得。”'],
      ['The clinic copied a booking date into the service box. The original moves the visit forward by a day.','诊所把预约日期抄进了就诊栏。按原件，就诊日要往后挪一天。'],
      ['The independent opinion has arrived too. You lay the two findings side by side.','独立评估意见也到了。你把两项结果并排放好。'],
      ['Han writes the two dates on opposite sides of a paper ribbon. “One day is quite a distance.”','齐涵把两个日期分别写在纸带两面。“差一天，还真差得远。”'],
      ['Ada turns to the second-year clause. Han listens while you read it out, right through to the last word.','纪安翻到第二年条款。齐涵听你念完，连最后一个字也没落下。'],
      ['Ada puts the reimbursement rate back on the calculation. Han folds the corrected sheet into her sketchbook.','纪安把赔付比例补回算式。齐涵把更正单折好，夹进速写本。'],
      ['The public lifts stop. Tomorrow Sun must decide whether the old queue can safely close. The hold and the right to appeal continue either way.','客梯停了。明天，孙主任要决定旧队列能否安全停用。无论结果如何，暂停自动结案的措施和申诉权都继续保留。']
    ),
    // 29–32 · Before the shutters close
    scene(
      ['The sale is on. Ren has marked two clinic doors on a single building plan. “Remember the twenty minutes I saved?”','特卖开始了。徐任在同一张大楼平面图上标出两家诊所的门。“记得我上回省了二十分钟吗？”'],
      ['On Monday an electrical fault shut the entire building. His outside visit was three hours later.','星期一整栋楼因电气故障关闭。三小时后，他去了非定点诊所。'],
      ['You pull up his January terms again. The wording hasn’t moved.','你重新调出他一月份的条款。一个字也没改。'],
      ['“Same plan. Different day.” Ren folds the building plan until the two doors touch.','“同一份保障，换了一天。”徐任把平面图折到两扇门碰在一起。'],
      ['Ada sets the access confirmation over your earlier worksheet. Ren waits for the outside rate to be revised.','纪安用无法就诊的证明盖住你上次的计算单。徐任等你改好非定点比例。'],
      ['Ada finds the exception’s own ceiling. Ren writes the figure on the edge of his plan.','纪安找出例外条款自己的上限。徐任把数字写在图纸边上。'],
      ['Access at three o’clock is settled. Sun checks the open-item list against the central team’s signed acceptance.','下午三点能否使用定点服务，已有定论。孙主任正逐项核对未结清单和中央组的签收表。']
    ),
    scene(
      ['A call from Jun at the hospital. “Different admission. I’ve put Sunday at the top so our letters don’t cross.”','苏俊从医院打来电话。“这是另一次住院。星期日我写在最上面，省得两边说岔。”'],
      ['The emergency desk has signed its part. A second box is empty.','急诊台签完了该签的那格。另一格空着。'],
      ['The old stay note is still in his history. Its dates belong to December.','档案里还留着上次的住院记录。日期在十二月。'],
      ['Jun gets one named contact for the outstanding assessment. “Good. I can take the other number off the fridge.”','苏俊拿到待评事项的联系人姓名。“好，冰箱上另一个号码可以揭掉了。”'],
      ['Ada retrieves the unsigned part of the record. Jun waits for a revised status and the reviewer’s contact.','纪安取回还没签字的那部分记录。苏俊等着更正后的进度和评估联系人。'],
      ['Ada removes the advance-approval request. Jun writes down the one check that remains.','纪安撤去事先审批要求。苏俊记下唯一还在等的那项评估。'],
      ['Emergency status confirmed. Necessity remains with the independent clinical reviewer. The transfer list carries both entries.','已核实急诊。必要性仍由独立临床评估员审查。移交单上两项都写明了。']
    ),
    scene(
      ['Lu changes the water in the jug. “You can tell if you turn them round,” she says of the tulips.','范露给水壶换了水。“转过来就分得清了。”她说的是花。'],
      ['The clinic reproduced B8 by exporting eight distinct encounter rows. One field pair was copied across the entire output.','诊所用八条不同的就诊记录重新导出，重现了 B8。一对字段被复制到了每一行。'],
      ['The team has matched just one bill to its own signed visit and charge.','核查组只把其中一张账单与对应的签字就诊记录和费用核实了。'],
      ['You send Lu her own decision. She empties the old water over the plant Han drew.','你只把范露本人的结果发给她。她用换下来的水浇了齐涵画过的那盆绿植。'],
      ['Ada removes seven proposed releases. Lu gets her own letter while the other checks continue.','纪安撤下七项拟付款。其他核查继续，范露收到自己的通知。'],
      ['Ada separates Lu’s verified charge. You send her letter before the flower counter closes.','纪安把范露已核实的费用分出来。你赶在花柜收档前发出她的通知。'],
      ['One matched. Seven open. A clinic export fault explains the repeated fields. It has no connection to the decision to omit C17.','一份核实，七份待查。字段重复源自诊所导出故障，和有意漏报 C17 无关。']
    ),
    scene(
      ['The folding shutters slap shut below. Mei is back for the inpatient benefit. Her pattern book is tied with the last inch of red thread.','楼下的折叠闸门哐当落下。乔梅回来办住院费用报销。纸样簿用最后一小截红线捆着。'],
      ['Two entries for fifty. She lays a fingernail between them.','两个五十。她把指甲搁在中间。'],
      ['“Write it out for me, will you? I’ve got a roomful of women downstairs who’ll ask.”','“劳驾，给我一行行写下来。楼下一屋子人等着问呢。”'],
      ['Mei follows the guest fee on the hospital bill, then the deductible in the policy ledger. “Right. I know how to explain it now.”','乔梅用指甲顺着医院账单上的陪护费，再指向保单明细里的免赔额。“行了。这下我知道怎么讲了。”'],
      ['Ada puts the hospital’s $50 guest fee on its own line above the policy deductible. Mei reads the correction twice. “Two fifties. Two places to look.”','纪安把医院收的 $50 陪护费单列在保单免赔额上方。乔梅读了两遍。“两个五十，得找两个地方。”'],
      ['Ada moves the $50 policy deductible above the percentage line. Mei checks the guest fee too. “Now I can do it on the back of the envelope.”','纪安把 $50 保单免赔额移到乘比例那一步之前。乔梅又核了陪护费。“这下我拿信封背面就能算。”'],
      ['The reviewer signs for $320. Sun has the reconciled list. Only the handover remains. Mei folds her copy once, date facing out.','复核员签准 $320。核对好的清单到了孙主任手里。只剩交接了。乔梅把自己的那联折了一道，日期朝外。']
    )
  ]
})()

// Recap keys are 0 for a verified call, 1 for a corrected call. Callbacks
// belong to the first result of the FOLLOWING shift, never its opening.
const BRIDGES = [
  {
    file:3,
    recap:[
      ['Lin pins your request to the top of her messages. “Tomorrow, before I do the windows.”','陶琳把你的要求置顶。“明早弄橱窗之前，先办这件事。”'],
      ['Lin deletes the first draft when Ada’s revision arrives. “This is the one to show them tomorrow, yes?”','纪安的更正单到了，陶琳删掉了第一份草稿。“明天拿这张给他们看，对吧？”']
    ],
    close:['Back at your desk, Mei’s Monday copy lies beside the Thursday printout. Records finds the same gap on a second packet. A fresh roll of yellow paper waits by the printer. How many others?','回到柜台，乔梅那张星期一的黄联还挨着星期四的打印单。档案组又找到一份，同样差了三天。打印机旁放着一卷新黄纸。这样的还有多少？'],
    callbacks:[
      ['You catch Lin in the ten minutes between window changes. She reaches the cashier before her break ends.','你趁两次换橱窗之间的十分钟打给陶琳。休息结束前，她赶到了收费处。'],
      ['The cashier ticks off both items on your clearer checklist. No second trip for Lin.','收费员照着改清楚的清单逐项打钩。陶琳不用再跑一趟。'],
      ['A second examiner finds Lin’s itemised invoice in the clinic’s separate document channel and links it to the slip.','第二位核赔员在诊所专用通道找到陶琳的明细票，关联到小票。']
    ]
  },
  {
    file:7,
    recap:[
      ['Yan’s appeal still has its original number. Your search request follows the packet, sparing her another queue.','罗燕的申诉沿用原号。你的查询跟着材料走，她不用再排一回队。'],
      ['Ada checks the appeal number again before the corrected search goes out. Yan keeps the same place in line.','更正后的查询发出前，纪安又核了一遍申诉号。罗燕原来的顺序保住了。']
    ],
    close:['The cleaning trolley passes the training room. Yan taps her watch through the glass. You leave a note on tomorrow’s phone.','清洁车经过培训室。罗燕隔着玻璃点点手表。你在明天要用的电话上贴了张纸条。'],
    callbacks:[
      ['Yan’s preference now travels with the contact record. Calls after four, when she’s awake.','罗燕的联系记录添上了偏好。四点以后打，那时她醒了。'],
      ['A deadline note on the appeal now gives the received and indexed dates separate boxes.','申诉的时限备注里，收件日和录入日终于各有一格。'],
      ['Your partner finds R-6 in the intake log. It’s a reference, with the attachment still to be found.','同事在收件日志查到 R-6。这是编号，附件还得找。']
    ]
  },
  {
    file:12,
    recap:[
      ['Gu’s replacement went through on the first pass. Her till balances to the cent.','李谷的替换票一次通过。钱匣对上了，分毫不差。'],
      ['Gu’s replacement took a second pass. The revised entry reaches her just before cash-up.','李谷的替换票重核了一次。结账前一刻，她收到了更正记录。']
    ],
    close:['A white envelope appears under the door. Inside, two lists for the same Monday and a cream-coloured invitation for tomorrow.','一只白信封从门缝里塞了进来。里面有同一个星期一的两张表，还有一张明天用的米色请柬。'],
    callbacks:[
      ['Gu hears why there is only one payment. The replacement takes the place of the cancelled bill.','你向李谷说明为什么只付一笔。新票替代了作废的原票。'],
      ['The void entry now points straight to Gu’s replacement. The next examiner can check it in one step.','作废记录直接指向李谷的替换票。下一位核赔员一步就能核实。'],
      ['A colleague catches a second copy of Gu’s replacement before it can join the queue.','李谷的替换票又来了一份。同事在入队前就认了出来。']
    ]
  },
  {
    file:13,
    recap:[
      ['Your request for Jun’s stay note is first in the envelope for tonight’s hospital courier.','今晚发往医院的专递信封里，头一份就是你调阅苏俊延住记录的申请。'],
      ['The hospital courier holds the lift while Ada seals Jun’s corrected request in a fresh envelope.','去医院的专递员按住电梯开门键，等纪安把苏俊更正后的调阅申请装进新信封。']
    ],
    close:['The last slice of cake sits on a paper plate. Shu phones from the room below. “Do you still need that second signature?”','最后一块蛋糕搁在纸碟里。温舒从楼下打来电话。“那个签名，你们还要不要？”'],
    callbacks:[
      ['With Jun’s permission, his family gets a clear update. The ward will send the note directly.','经苏俊同意，家属收到确切消息。病区会直接发送记录。'],
      ['The ward clerk reads your revised form and turns straight to the extension note. “Usually I have to ring back.”','病区档案员看了改过的表格，一下就翻到延住记录。“平常都得再打个电话问。”'],
      ['Your partner tracks Jun’s envelope to the hospital mailroom and gets it to ward records on the first morning round.','同事追到医院收发室，让苏俊的调阅单赶上了早班第一趟，送到病区档案室。']
    ]
  },
  {
    file:19,
    recap:[
      ['Jun’s two bill lines fit on one page. Your review left him time to collect his wife from work.','苏俊分列好的账单刚好一页。你核得快，他还来得及接爱人下班。'],
      ['Jun’s statement takes a second printing after review. He folds both versions together to compare at home.','复核后，苏俊的结算单重打了一遍。他把两版折在一起，带回家对照。']
    ],
    close:['Friday evening. Shu signs out two keys to two different people. She leaves a stack of unmade boxes by the canteen window.','星期五傍晚。温舒把两把钥匙分别登记给两个人。她把一摞没撑开的纸箱留在食堂窗边。'],
    callbacks:[
      ['Jun can explain the difference at home. The hospital charged for a guest as well as the bed.','苏俊回家能说清了。医院除了床位，还收了一笔陪护费。'],
      ['The audit copy now preserves both of Jun’s bill lines, each with its own reason.','苏俊的存查联保留了两行费用，每行都有单独的理由。'],
      ['A colleague finishes Jun’s call before the weekend handover and initials the log.','同事赶在周末交接前给苏俊回完电话，在日志上签了名。']
    ]
  },
  {
    file:21,
    recap:[
      ['Your group referral lets eight individual checks continue under their own numbers.','你转交了整组异常，八份个案仍按各自编号继续核查。'],
      ['Ada separates the group alert from the individual decisions. The second pass fills the last page of the log.','纪安把整组预警与个案决定分开。重核记录填满了日志的最后一页。']
    ],
    close:['Sun returns the reconciled attachment index through the secure tray. Beside W-184, a call time in pencil.','孙主任通过专用文件盘送回核对后的附件索引。W-184 旁边，铅笔写着回电时间。'],
    callbacks:[
      ['Each member receives a private update. “We are checking the clinic record. You don’t need to do anything today.”','每人都收到单独的进度通知。“我们正在核对诊所记录。今天无需您办理任何手续。”'],
      ['A reviewer preserves the original invoice sequence before the clinic reruns its export.','诊所重新导出前，复核员留存了原始票号顺序。'],
      ['Your partner gives the group alert its own reference. Each member’s file stays in a separate review tray.','同事为整组预警单设编号。每份个案仍在各自的核查盘里。']
    ]
  },
  {
    file:25,
    recap:[
      ['Yan’s leave request never reached the rota clerk. One line of ink saved her a morning.','罗燕的请假单没送到排班员手里。一道墨线，给她省下了一个早晨。'],
      ['The corrected appeal decision reached Yan before the rota closed. She kept her shift.','更正后的申诉决定赶在排班截止前送到罗燕手上。她保住了那一班。']
    ],
    close:['A second chair has appeared beside yours. On its seat, the open-item list for tomorrow’s handover.','你旁边多了一把椅子。椅面放着明天交接要用的未结清单。'],
    callbacks:[
      ['A staffed evening phone period opens for night workers. Yan’s preferred hour is on the rota.','为夜班员工安排的晚间专人回电时段开始了。罗燕方便接听的时间也排了进去。'],
      ['A reviewer tests a blank intake field. The corrected screen asks for the receipt instead of inserting the index date.','复核员试着留空收件栏。修正后的系统提示核对回执，不再自动填入录入日。'],
      ['Two colleagues take the final reconciliation together. One reads the open references, the other checks them off.','两名同事一起做最后的核对。一个念未结编号，一个逐笔勾销核对项。']
    ]
  }
]

const ENDS = [
  {
    title:['Both Copies','一式两联'],
    clue:['Stay precise, connect the records and try all three staffing approaches.','守住准确率与信任，核对档案，三种排班都试一试。'],
    text:['Once every open item has a signed owner, Sun retires the old queue and extends the fix to every branch. The temporary desk closes. You spend spring teaching clerks to match the member’s yellow copy to the desk’s white one. Months later Mei asks for her acceptance record. Before she can unfold the page in her pattern book, a junior clerk reads out the date and every item. “You can put yours away,” he says. “I know,” she says, and checks his copy against hers.','每笔未结项都有人签收后，孙主任停用旧队列，把修正推广到每家分店。临时柜台撤了，你用一个春天教柜员把会员的黄联和柜台的白联一一核对。几个月后，乔梅来查收件记录。纸样簿里的纸还没展开，年轻柜员已经念出了日期和每一项材料。“您那张可以收起来了。”他说。“我知道。”她说着，还是把两联对了一遍。']
  },
  {
    title:['Seventeen','第十七份'],
    clue:['Build a paper trail and make careful integrity calls.','理清凭证来路，审慎处理异常。'],
    text:['The completion certificate is withdrawn. Sun keeps the old workflow available for an independent lookback. The temporary desk closes. You take a short assignment tracing earlier batches. At another branch a records worker sets down a carton with the same exception label. “Can you find a second copy?” you ask. “Which month?” She brings up an index of scans members supplied on appeal. You can account for 4 January. Nobody has counted the months yet.','完成证明被撤回。孙主任保留旧流程，供独立回查使用。临时柜台撤了，你暂时调去追溯更早的批次。另一家分店的档案员放下一箱材料，贴着同样的异常标签。“能找到第二联吗？”你问。“要几月份的？”她调出一份索引，列的全是会员申诉时提交的黄联扫描件。1 月 4 日这一天的数对清了。还得往前查几个月，谁也说不准。']
  },
  {
    title:['After Six','六点以后'],
    clue:['Make time for calls and keep members’ trust.','多留时间回电，别丢了会员的信任。'],
    text:['Sun keeps the old queue open for the external review at the central office. You stay upstairs running a permanent evening desk. At 6:10 Yan walks in without taking leave. The yellow slip in her hand is a queue ticket for the woman she brought along. “Ask for the second copy,” Yan says. You pass it through the slot and show the woman where to find her number. Outside, someone has put the lights back on over alterations.','外部调查转到总部，孙主任保留旧队列供核查。你留在楼上，负责常设晚间柜台。六点十分，罗燕没请假就来了。手里的黄纸是替身后那位女士拿的排队号。“记得要第二联。”罗燕提醒她。你从窗口递出去，指给她看编号在哪儿。外面，改衣处的灯又亮了。']
  },
  {
    title:['The Wrong Answer','错题簿'],
    clue:['Choose quality checks often and get the decisions right.','多安排质检，多做对初审。'],
    text:['The desk closes. Sun preserves the old queue for independent review. You bring anonymised files to the insurer’s training room. A trainee asks for the second copy. You hand it over. “This box says ‘date’,” she says. “Date of what?” You’ve used that label for years. You push the exercise across to her. “Would you rewrite it?” Her first edit takes up three lines.','柜台撤了。孙主任保留旧队列供独立调查。你带着匿名处理过的案卷回保险公司做培训。学员要看第二联。你递过去。“这格就写了个‘日期’，”她说，“什么日期？”这个栏名你用了好多年。你把练习推给她。“你来改改？”她第一笔就写了三行。']
  },
  {
    title:['A Second Chair','第二把椅子'],
    clue:['Invest in the team and work in pairs.','多给团队添工具，常安排双人复核。'],
    text:['Sun retires the old queue once both teams sign for every open item. Your temporary desk closes. You lead a claims desk at the central unit, this time with a permanent seat for an independent second examiner. Shu teaches both shifts her countersignature procedure. On your first day off, a member asks when a packet arrived. “Can you match her second copy to our white one?” your colleague asks records. A drawer opens, two dates agree and your phone stays on the kitchen table, quiet all afternoon.','两组逐项签妥未结清单后，孙主任停用旧队列。临时柜台撤了。你调到中央组带班，身边固定多了一个独立复核席。温舒把双签交接教给两个班。你休假的第一天，有会员来问一份材料哪天交的。“能用她的第二联跟我们的白联对一下吗？”同事问档案组。抽屉拉开，两个日期一致。你的手机放在厨房桌上，安静了整个下午。']
  },
  {
    title:['Forwarding Address','转交地址'],
    clue:['Finish the assignment with trust still on the board.','保留信任，完成全部班次。'],
    text:['Wenlu Central Exceptions signs for the protected files still open. Sun keeps the old queue there for review. You return to ordinary claims work. On the last afternoon someone comes up the stairs for a second copy. “Will you be here tomorrow?” You shake your head. Where the yellow slip once said “pending”, you write the name and number of Qiu at the central desk. The borrowed chair goes downstairs.','文路中央特案组签收了仍受保护的未结档案。孙主任把旧队列留在那里继续调查。你回去做常规核赔。最后一个下午，有人上楼来要第二联。“明天您还在吗？”你摇了摇头。黄联上原先写着“待处理”的地方，你填上中央组小邱的名字和电话。借来的椅子搬下楼去了。']
  },
  {
    title:['Under Supervision','跟岗'],
    clue:['An early handover can change who sits in the lead chair.','前半程若提早交班，主位会换人。'],
    text:['An experienced examiner takes the lead chair. You move one seat along for supervised work. “Can I have the second copy?” comes a voice through the curtain. You find the right number. Your supervisor checks it and lets you hand it over. The desk stays open. The decision you just saw stands, with independent review and appeal rights intact.','资深核赔员接过主位。你往旁边挪了一个座位，开始跟岗。“能给我第二联吗？”帘外有人问。你找对编号，带教员核过，示意你亲手递出去。柜台照常开着。刚才的复核结果仍然有效，独立复核和申诉权都保留。']
  },
  {
    title:['Somebody Else Signs','别人的签名'],
    clue:['A later handover leaves a different name on the paperwork.','后半程若中途交班，交接单上会留下另一个名字。'],
    text:['A relief lead signs for the remaining assignment. The incident team continues. You return to a supporting role, preparing the handover copies. “Which one do I keep?” you ask. Your colleague slides the yellow one back to you. Your name is there under “transferred by”. Someone else has signed for receipt. Members keep their reviewed decisions and their right to challenge them.','接班负责人签收了余下的工作，事件组继续跟进。你回到协助岗位，整理交接凭证。“我留哪张？”你问。同事把黄联推回给你。“移交人”一栏是你的名字。签收的是另一个人。会员的复核决定和申诉权照旧保留。']
  }
]
if (typeof module !== 'undefined') module.exports={PEOPLE,SCENES,BRIDGES,ENDS}
