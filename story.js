'use strict'
// Files 01–32 in review order. Each pair is English and Simplified Chinese.
const PEOPLE = [
  // 01
  [
    "Mei Qiao",
    "乔梅"
  ],
  // 02
  [
    "Bo He",
    "何博"
  ],
  // 03
  [
    "Lin Tao",
    "陶琳"
  ],
  // 04
  [
    "Dong Yu",
    "余冬"
  ],
  // 05
  [
    "Ren Xu",
    "徐任"
  ],
  // 06
  [
    "Yan Luo",
    "罗燕"
  ],
  // 07
  [
    "Gu Li",
    "李谷"
  ],
  // 08
  [
    "Han Qi",
    "齐涵"
  ],
  // 09
  [
    "Ian Chen",
    "陈岩"
  ],
  // 10
  [
    "Jun Su",
    "苏俊"
  ],
  // 11
  [
    "Kai Wu",
    "吴凯"
  ],
  // 12
  [
    "Lu Fan",
    "范露"
  ]
]
const SCENES = [
  // 01
  {
    "beats": [
      [
        "Winter sunlight cuts across your counter upstairs at Wenlu. Mei from Alterations pins up a drooping curtain before she sits down.",
        "文路百货楼上，冬日的阳光照亮了半张柜台。改衣部的乔梅先把垂下来的帘角别好，才坐下来。"
      ],
      [
        "“A chair on this side would be nice too,” Mei says. “Some of us have been standing since seven.”",
        "乔梅朝柜台这边指了指。“这边也添把椅子吧。我们有的人从七点就站着了。”"
      ],
      [
        "Pei Qin, our manager at the insurance company, finds a chair. An Mo, who runs the new paperwork team, slips a sale tag under the short leg. Mei hands you her receipt.",
        "保险公司的秦佩搬来一把椅子。新接手收件的莫安拿张价签垫稳了椅脚。乔梅递过来一张收据。"
      ]
    ],
    "out": [
      [
        "The stamp falls. “Eighty. Good. Now I can put it back in the envelope.” A pause. “Can I ask you about this date?”",
        "印章落下。“八十。好，这就能装回信封里了。”她顿了顿。“有个日期，我想问问。”"
      ],
      [
        "Ada Ji turns the receipt around. “One hundred is the ceiling. There’s only eighty on the bill.” Mei waits for the correction, then points to the date.",
        "复核员纪安把收据转过来。“一百是上限。人家只花了八十。”乔梅等你改完，指了指日期。"
      ],
      [
        "Mei keeps one finger on the paper. “If I let go, will it still be there?” Ada Ji verifies the receipt and clears $80.",
        "乔梅一根手指还按着纸。“我一松手，这张还在吗？”纪安核实收据，确认赔付 $80。"
      ]
    ],
    "after": [
      "Mei unfolds her yellow copy. The counter stamped it on 4 January. On screen, the box marked “Received” says 7 January. Her $80 is safe either way. “You gave me this on Monday. Why does your screen say Thursday?”",
      "乔梅从纸样簿里取出黄联，展开那一道折痕。柜台盖的章是 1 月 4 日，电脑上「收件日」却写着 1 月 7 日。这回不影响那 $80。“这张回执是你们星期一给我的，怎么系统里写的是星期四？”"
    ]
  },
  // 02
  {
    "beats": [
      [
        "Price tags clack downstairs. At watch repairs Bo slips a loupe over one eye.",
        "楼下，打价机咔嗒响个不停。修表柜的何博夹起目镜。"
      ],
      [
        "“The date on my watch is bigger than the one on this discharge slip.”",
        "何博眯起了眼。“这出院单上的日子，写得比我手表上的日期还小。”"
      ],
      [
        "He underlines “per night”. His pen zips back to his apron.",
        "他在“每晚”下面划了一道，笔嗖地弹回围裙口袋。"
      ]
    ],
    "out": [
      [
        "“More than the bill? I owe the man in Shoes an egg tart. He said it went by the night.”",
        "“比账单还多？那我欠鞋柜老周一个蛋挞。他说按晚算，我还不信。”"
      ],
      [
        "Ada circles the word “cash”. Bo lets the pen out again to copy the word.",
        "纪安圈出“津贴”。何博又把笔拉出来，抄下这两个字。"
      ],
      [
        "Ada checks the second night. “Good,” says Bo. “I remember both ceilings.”",
        "纪安重核第二晚。“对了，”何博说，“两晚的天花板我都记得。”"
      ]
    ],
    "after": [
      "Ada Ji checks the figures at the next desk. “The company that collects our forms has changed. We still decide what the policy pays.”",
      "隔壁的复核员纪安核完账，跟你说：“换的是帮咱们收材料的公司。赔多少，还是咱们保险公司照保单来算。”"
    ]
  },
  // 03
  {
    "beats": [
      [
        "Lin flicks past forty photos of the sale windows. One red glove is an inch out of place in every one.",
        "陶琳翻过四十张特卖橱窗的照片。每张里都有只红手套摆偏了一寸。"
      ],
      [
        "At last, a card slip. She zooms in.",
        "终于翻到一张刷卡小票。她把图放大。"
      ],
      [
        "“I can make it bigger,” Lin says. “I can’t make it say more.”",
        "陶琳把手机递过来。“我倒是能再放大点，可上面就这么几个字。”"
      ]
    ],
    "out": [
      [
        "Lin saves the exact request. “That, I can show the cashier.”",
        "陶琳存下补件要求。“这下我能跟收费员说清了。”"
      ],
      [
        "Ada stops the payment draft. Lin is already downstairs when the corrected request reaches her phone.",
        "纪安拦下付款草稿。更正后的补件消息到达时，陶琳已经下楼了。"
      ],
      [
        "Ada keeps the file open. Lin waits for the second message before she puts on her coat.",
        "纪安让案子继续受理。陶琳等到第二条消息才穿上外套。"
      ]
    ],
    "after": [
      "",
      ""
    ]
  },
  // 04
  {
    "beats": [
      [
        "Dong at the coffee counter draws two cups on a till roll and crosses one out.",
        "咖啡吧的余冬在小票背面画了两杯咖啡，又划掉一杯。"
      ],
      [
        "“You tap to order, the screen freezes, so you tap again. How many coffees did you want?”",
        "“点了杯咖啡，屏幕卡住了，你又点一次。你到底想喝几杯？”"
      ],
      [
        "His claim took two attempts to upload. He sends you both confirmations.",
        "他上传理赔材料时也试了两次。现在手里有两张确认单。"
      ]
    ],
    "out": [
      [
        "One reference goes back to the café. Dong writes it on the surviving cup.",
        "咖啡吧收到一个案号。余冬把它写在剩下的那杯旁边。"
      ],
      [
        "Ada catches the second draft. Dong gets one reference after the two records are joined.",
        "纪安截住第二张付款草稿。记录合并后，余冬收到一个案号。"
      ],
      [
        "Ada removes the proposed alert. The retry log gives her everything she needs to join the files.",
        "纪安撤下预警建议。重试日志足以让她合并两份记录。"
      ]
    ],
    "after": [
      "Downstairs, Shu Wen keeps the old company’s records. Her team is packing up. She sends a fresh delivery back for a second signature. “I need to know who took the box.” Even the lift attendant sighs.",
      "楼下的温舒替原来的公司管档案。她那组人正收拾东西准备撤走。新来的一箱材料少个签名，她又让人送回去。“总得知道是谁接的箱子吧。”连开货梯的师傅都叹了口气。"
    ]
  },
  // 05
  {
    "beats": [
      [
        "Lin is back before the shop opens. The red glove in the window is finally in the right place.",
        "商场还没开门，陶琳就回来了。橱窗里那只红手套总算摆正了。"
      ],
      [
        "The clinic cashier has sent a list of services and its matching receipt.",
        "诊所收费处发来了项目清单和对应的收据。"
      ],
      [
        "“Same $320. This time you can see what I spent it on.”",
        "“还是那 $320。这回花在哪儿，总算写清楚了。”"
      ]
    ],
    "out": [
      [
        "“So I pay the first twenty.” Lin saves the bill in a new album called Useful.",
        "“明白了，头二十块我自己出。”陶琳新建了个相册，叫「有用的」，把账单存了进去。"
      ],
      [
        "Ada puts the remaining deductible back in. Lin waits for the revised slip before saving it.",
        "纪安补上剩余免赔额。陶琳等更正单到了才保存。"
      ],
      [
        "Ada numbers the two steps in the margin. Lin photographs the order as well as the total.",
        "纪安在页边给两个步骤标上序号。陶琳拍下合计，也把顺序拍了进去。"
      ]
    ],
    "after": [
      "You find the counter agreement. The white receipt travels with the papers. The customer keeps the yellow copy. For every item on it, the stamp tells us when it arrived, even if the scan shows up days later.",
      "你翻到柜台收件约定。白联跟材料一起走，黄联交给本人。回执上列的东西，哪天盖章就算哪天收到，哪怕过几天才在电脑里查得到。"
    ]
  },
  // 06
  {
    "beats": [
      [
        "Ren calls from inside a lift. Every few seconds he asks if you’re still there.",
        "徐任从电梯里打来电话。每隔几秒就问一句：“还在吗？”"
      ],
      [
        "“There’s a clinic on my maintenance round. Going there saved me twenty minutes.”",
        "“巡检路上就有家诊所。就近看了，省了二十分钟。”"
      ],
      [
        "The network desk sends the opening records for both clinics on his plan.",
        "定点服务台调来他那份计划里两家诊所的营业记录。"
      ]
    ],
    "out": [
      [
        "“Right. Worth it.” A ding. “You still there?”",
        "“行。那也值。”叮的一声。“还在吗？”"
      ],
      [
        "Ada checks both opening logs. The lift makes another trip while Ren waits.",
        "纪安重核两份营业记录。徐任等的工夫，电梯又跑了一个来回。"
      ],
      [
        "Ada reads him the outside rate. “I’ll write that inside the cover,” he says.",
        "纪安念出非定点比例。“我把它记封皮里面。”"
      ]
    ],
    "after": [
      "",
      ""
    ]
  },
  // 07
  {
    "beats": [
      [
        "At four in the afternoon Yan opens her breakfast. Three missed calls, all while she slept after cleaning the store overnight.",
        "下午四点，罗燕打开早饭。三个未接来电，全在她做完夜班保洁补觉的时候。"
      ],
      [
        "“Call after four. I took a morning off to bring that in. Please don’t make me do it twice.”",
        "“过了四点再打吧。上回交这张纸就请了半天假。别又让我跑一趟。”"
      ],
      [
        "Yan’s yellow receipt, W-184, lists the referral her doctor wrote, R-6. You search for the scan. Nothing.",
        "罗燕的黄联编号 W-184。上面清清楚楚列着医生开的转诊单 R-6。你在电脑里查了两遍，没找到。"
      ]
    ],
    "out": [
      [
        "“So you’ll ask your own people first?” You tell her who will check and take down her number again, this time with an hour beside it.",
        "“那你们先找自己人问？”你告诉她由谁核查，再记了一遍号码，这次旁边多了个时间。"
      ],
      [
        "Ada stops the draft and asks records to trace the attachment. Yan puts her chopsticks down until she hears the appeal is still open.",
        "纪安拦下草稿，请档案组追查附件。听到申诉还在办，罗燕才重新拿起筷子。"
      ],
      [
        "Ada cancels the repeat request. “Use the appeal we have.” Yan waits on the line until the search has a reference.",
        "纪安取消重复补件。“沿用现有申诉。”罗燕一直等到拿到查询编号才挂电话。"
      ]
    ],
    "after": [
      "You show Ada the receipt and the closure letter. Sun, who leads the independent investigation, acts at once. “Stop the system closing claims for missed deadlines. Keep both sets of records. Check closed cases too.” Yan can still appeal. Her letter went out on 7 January, before the pause.",
      "你把回执和结案信摊给纪安看。负责独立调查的孙主任马上交代：“先停掉逾期自动结案。新旧系统的记录都留好。已结案的也查。”罗燕那封信 1 月 7 日就寄出了，早于这次叫停。她的申诉继续办。"
    ]
  },
  // 08
  {
    "beats": [
      [
        "Gu counts her till twice before ringing. “Either my glasses have gone or somebody’s changed a three.”",
        "李谷把钱匣点了两遍才打电话。“要么我眼镜不行了，要么有人把三改了。”"
      ],
      [
        "Her bill says P8. The clinic’s signed copy says P3. Even the prices are different.",
        "她手里的账单写着 P8，诊所签过字的那张却是 P3。连价钱都不一样。"
      ],
      [
        "You set both records under the same lamp.",
        "你把两张单据摆到同一盏灯下。"
      ]
    ],
    "out": [
      [
        "“Ask them which one to cancel,” she says. “Otherwise it’ll still be wrong tomorrow.”",
        "“问清楚作废哪张，”她说，“不然明天还得错。”"
      ],
      [
        "Ada holds the smaller draft too. Gu copies both numbers onto a single request.",
        "纪安把小额草稿也按下。李谷把两个编号抄在同一张核对单上。"
      ],
      [
        "Ada returns the invoice for checking. Gu stays late to read the second code back.",
        "纪安退票核查。李谷晚走了一会儿，把第二个代码又念了一遍。"
      ]
    ],
    "after": [
      "",
      ""
    ]
  },
  // 09
  {
    "beats": [
      [
        "Mei finds an older slip under a pattern for a school blazer. “One I made before Christmas. The blazer, I mean.”",
        "乔梅从校服外套的纸样底下翻出一张更早的单子。“圣诞前做的。我说的是外套。”"
      ],
      [
        "This one is for 30 December, three days before the visit you saw on Monday. Mei handed in the papers that day.",
        "这次看病是 12 月 30 日，比周一你审的那次还早三天。乔梅看完病当天就交了材料。"
      ],
      [
        "“I wrote the date on the pattern too,” she says. You check when her cover began.",
        "“纸样上我也记了日子。”她说。你翻到保单上写着保障生效日期的那一页。"
      ]
    ],
    "out": [
      [
        "“One day,” she says. “Write down which day. Spare me the sorry.” She folds the appeal instructions inside the reasons.",
        "“差一天。”她说，“差哪天，写清楚。对不起就省了吧。”她把申诉说明折进理由书。"
      ],
      [
        "Ada draws a line under the visit date. Mei takes the written reasons and appeal instructions. “So I was on time. My appointment was early.”",
        "纪安在就诊日下划了条线。乔梅接过书面理由和申诉说明。“我交得准时。看早了。”"
      ],
      [
        "Ada crosses out the reminder. More days cannot move a visit. Mei files the reasons and appeal instructions under December.",
        "纪安划掉提醒。再等几天也改不了就诊日。乔梅把理由和申诉说明夹到十二月那一栏。"
      ]
    ],
    "after": [
      "Ada tests the new software. She leaves “Received” blank. The computer fills it with the day the scan became searchable. “That’s what ‘Indexed’ means. It explains both of Mei’s dates. It doesn’t tell us where Yan’s referral went.”",
      "纪安在新系统里试了一次。她把「收件日」留空，电脑自动填上了「录入日」。“这是电脑里能查到材料的那天。乔梅两次日期都错在这儿。可罗燕的转诊单去哪儿了？”"
    ]
  },
  // 10
  {
    "beats": [
      [
        "Han illustrates the floor guide. On today’s proof, alterations has six chairs. We have two and a little plant. Accurate.",
        "齐涵画楼层导览。今天的校样上，改衣处六把椅子。我们两把，外加一盆绿植。很写实。"
      ],
      [
        "She asks whether her manager can see the name in her medical history.",
        "她问，经理会不会看到病史里那个名字。"
      ],
      [
        "Pei Qin, who manages the switch for our insurer, made sure the store gets only totals. Only authorised reviewers can see Han’s medical notes.",
        "秦佩负责保险公司这次交接。她早就跟商场说好，只给汇总数字。齐涵的病历只有获准复核的人能看。"
      ]
    ],
    "out": [
      [
        "“Then I’ll leave your chairs in.” She adds a leaf to the plant.",
        "“那椅子就给你们留着。”她给绿植添了一片叶子。"
      ],
      [
        "Ada lifts the history flag after reading the independent opinion. Han asks twice who will see the correction.",
        "纪安读过独立意见，撤下病史提示。齐涵问了两遍，谁能看到这次更正。"
      ],
      [
        "Ada cancels the duplicate referral. Han’s pencil has worn a neat hole in the floor guide.",
        "纪安取消重复送审。齐涵手里的铅笔已经在导览图上磨出一个小洞。"
      ]
    ],
    "after": [
      "",
      ""
    ]
  },
  // 11
  {
    "beats": [
      [
        "Ian, retired from accounts, still brings his own ruler. He lends it to you without comment.",
        "陈岩从财务科退休后，出门还带着尺子。他一言不发地把尺子借给你。"
      ],
      [
        "A December charge is sitting on a statement printed in January.",
        "十二月的费用列在一月打印的对账单上。"
      ],
      [
        "His ruler stops under a $90 entry. “You’ve set this much aside for another bill. Which one?”",
        "尺子停在一笔 $90 上。“这笔钱说是给另一张账单留的。哪张啊？”"
      ]
    ],
    "out": [
      [
        "Ian accepts the available amount and asks for a balance audit. “Keep the ruler for now.”",
        "陈岩接受现有余额的赔付，申请复查额度。“尺子先放你这儿。”"
      ],
      [
        "Ada restores the January balance and opens an audit of the older year. Ian pushes the ruler closer.",
        "纪安把一月额度复原，发起旧年度复查。陈岩把尺子又往你这边推了推。"
      ],
      [
        "Ada puts the whole expense back in December and requests a check of that reserve. Ian takes a seat.",
        "纪安把整笔费用放回十二月，要求核查预留款。陈岩找了把椅子坐下。"
      ]
    ],
    "after": [
      "",
      ""
    ]
  },
  // 12
  {
    "beats": [
      [
        "The self-service printer spits out a blank first sheet. Gu tests it against the light.",
        "自助打印机先吐出一张白纸。李谷举起来，冲着光看了看。"
      ],
      [
        "“I get one free every time.” The next sheet is the clinic correction.",
        "“每次都白送我一张。”下一张才是诊所的更正单。"
      ],
      [
        "A clerk chose the neighbouring code in a menu. The original now bears a void mark.",
        "经办员点中了菜单里相邻的代码。原票上已经盖了作废章。"
      ]
    ],
    "out": [
      [
        "Gu saves the blank sheet for wrapping coins. “That’s tomorrow’s float sorted.”",
        "李谷把白纸收起来包硬币。“明早的零钱有着落了。”"
      ],
      [
        "Ada removes the cancelled amount. Gu turns the void mark towards the lamp a second time.",
        "纪安删去已作废的金额。李谷又把作废章对着灯照了一回。"
      ],
      [
        "Ada follows the replacement reference. Gu can finally close her till without a question mark in the margin.",
        "纪安顺着编号核到替换票。李谷终于能把账边的问号擦掉了。"
      ]
    ],
    "after": [
      "An Mo sends the delivery records from the new company. The missing scans all date from the changeover. Ada calls downstairs. “Can I have every receipt from Monday 4 January? Even the ones you couldn’t match to a claim.”",
      "新公司的莫安送来交接记录。查不到的几份扫描件都赶上了换公司的那几天。纪安打电话到楼下。“把 1 月 4 日周一的回执都找出来行吗？没找到对应理赔案的也要。”"
    ]
  },
  // 13
  {
    "beats": [
      [
        "Next door they’re handing out cake to celebrate moving every file to the new system. Ada is still comparing the two lists when the phone rings.",
        "隔壁正切蛋糕，庆祝所有档案都转进了新系统。纪安还在核对那两张表，电话响了。"
      ],
      [
        "Jun calls from the stockroom. “That extra night in December? Ask my wife. She still talks about the chair.”",
        "苏俊从库房打来电话。“十二月多住的那晚？问我爱人吧。那把椅子她到现在还念叨。”"
      ],
      [
        "His receipt tells you the price of that night. “Do you need me to tell you what happened?”",
        "收据上印着那晚的价钱。“要我把那晚的事讲一遍吗？”"
      ]
    ],
    "out": [
      [
        "“We’ll ask the ward for the note. You can get back to work.” Jun puts the phone back on the loading desk.",
        "“我们找病区调记录。您先忙吧。”苏俊把电话放回收货台。"
      ],
      [
        "Ada catches the missing review. Jun has to take a second call over the noise of a pallet truck.",
        "纪安发现还缺一次评估。苏俊只好在搬运车的噪声里再接一次电话。"
      ],
      [
        "Ada requests the note. Jun has dialled half his wife’s number when you tell him the hospital will handle it.",
        "纪安调取记录。苏俊拨爱人的号码拨到一半，听你说医院会办，就把电话放下了。"
      ]
    ],
    "after": [
      "Ada shows you how they got to 100%. “The counters took 228 packets on 4 January. By the 7th they’d matched 211 to claims. The report only counted those 211. The other 17 never made it onto the page.”",
      "纪安指给你看这百分之百是怎么算的。“1 月 4 日收了 228 份，到 7 日只找到 211 份对应的理赔案。报表就拿这 211 份当了总数。剩下那 17 份，连算都没算。”"
    ]
  },
  // 14
  {
    "beats": [
      [
        "Kai brings two contract booklets from the tailoring room. He has stitched the covers together with red thread.",
        "吴凯从裁缝间拿来两本合同，用红线把封皮缝在了一起。"
      ],
      [
        "“Take it out when you’re done. I need that colour for a pocket.”",
        "“用完拆下来啊。有个口袋等着这颜色呢。”"
      ],
      [
        "His old plan ended on 31 December. The new one started the very next day.",
        "旧保单到 12 月 31 日为止。第二天，新保单就接上了。"
      ]
    ],
    "out": [
      [
        "Kai unpicks the seam in one pull. “Good. I only budgeted for one January.”",
        "吴凯一拉就拆了线。“挺好。一个一月的账就够我算了。”"
      ],
      [
        "Ada checks the renewal waiver. Kai sits with his seam ripper in his lap until both dates are entered.",
        "纪安查到续保豁免条款。吴凯把拆线器搁在膝上，等两个日期都录好。"
      ],
      [
        "Ada changes the contract number. Kai finds the new one printed on the inside back cover.",
        "纪安更正合同号。吴凯在新册子封底内侧找到了它。"
      ]
    ],
    "after": [
      "You find Mei’s receipt W-092 among the 211. Her papers were there all along, with the wrong date. The missing 17 belong to other submissions. Some could be extra pages for a claim already on your desk.",
      "你在那 211 份里找到了乔梅的 W-092。她的材料一直都在，收件日写错了。没算进去的是另外 17 份，有些可能只是已有理赔案的补件。"
    ]
  },
  // 15
  {
    "beats": [
      [
        "At the flower counter Lu wraps a dozen tulips. She has an appointment for one question.",
        "花柜的范露一边包郁金香，一边等叫号。她预约了时间，只问一件事。"
      ],
      [
        "“It’s my clinic you’re checking, right? Did anyone check my actual visit?”",
        "“你们要查的是那家诊所吧？那我去看病那次，有人核实过吗？”"
      ],
      [
        "The second examiner has sent a signed result for her December visit.",
        "第二位核查员已把她十二月那次就诊的核验结果签发过来。"
      ]
    ],
    "out": [
      [
        "You read back all three checks. “That was my one question,” says Lu, and stays to straighten the plant.",
        "你逐项念完三项核查。“我就这一个问题。”范露说着，又留下来扶正了盆栽。"
      ],
      [
        "Ada points to the cleared visit. Lu waits while the proposed refusal is taken off the screen.",
        "纪安指向核验通过的就诊记录。范露等着屏幕上的拟拒付意见消失。"
      ],
      [
        "Ada lifts the unnecessary hold. Lu has lost the few minutes she set aside for tea.",
        "纪安解除了多余的暂缓处理。范露留给喝茶的几分钟用完了。"
      ]
    ],
    "after": [
      "You find a page of meeting notes from 5 January. “The report leaves out packets that have no matching claim.” No names. Who saw this before the celebration?",
      "你翻到 1 月 5 日的一页会议记录。“报表里看不到没找到对应案件的材料。”这页没写谁在场。切蛋糕之前，到底有谁知道少算了？"
    ]
  },
  // 16
  {
    "beats": [
      [
        "Bo’s pen cord has snagged on the borrowed chair. He frees it with a watchmaker’s screwdriver.",
        "何博的笔绳勾住了借来的椅子。他用修表的小螺丝刀挑了出来。"
      ],
      [
        "“Same two nights. Last time I claimed the cash allowance. This time it’s the room bill.”",
        "“还是那两晚。上回领的是住院津贴，这回我来报房费。”"
      ],
      [
        "The two benefit headings differ by a few small words. Out comes the loupe.",
        "两项保障的标题只差几个小字。目镜又派上了用场。"
      ]
    ],
    "out": [
      [
        "“Last time you counted the nights. This time you checked what each one cost.” Bo lets the cord wind in slowly.",
        "“上回算住了几晚，这回看每晚花多少。”何博让笔绳慢慢收了回去。"
      ],
      [
        "Ada separates the two limits. Bo draws a tiny box around each night before putting his pen away.",
        "纪安把两个限额拆开。何博给每晚各画了个小方框，才把笔收好。"
      ],
      [
        "Ada marks the first night’s excess. Bo has time to tighten a loose screw in the chair.",
        "纪安标出头一晚超限的部分。何博趁这工夫拧紧了椅子上松动的螺丝。"
      ]
    ],
    "after": [
      "While they divide the last slice of cake next door, a message comes up from dispatch. “Try box C17.”",
      "隔壁还在分最后一块蛋糕。楼下发件组捎了个口信上来。“查查 C17 那箱。”"
    ]
  },
  // 17
  {
    "beats": [
      [
        "Ren arrives with two statements in a clear sleeve. “Tell me which side ought to face out.”",
        "徐任用透明袋装着两张结算单。“你说哪面该朝外？”"
      ],
      [
        "An older bill has come round for its second assessment. The first insurer has settled.",
        "较早的一笔费用轮到第二家保险公司核算。第一家已经赔了。"
      ],
      [
        "Against the winter sun the two totals lie on top of each other. You take both pages out.",
        "迎着冬日的阳光，两笔合计叠到了一起。你把两页都取了出来。"
      ]
    ],
    "out": [
      [
        "Ren slides the two statements back into the sleeve. “I’ll keep the one with the smaller amount on top. Saves getting my hopes up.”",
        "徐任把两张单子塞回透明袋。“还是把钱少的那张放上面吧，省得空欢喜。”"
      ],
      [
        "Ada sets the first insurer’s transfer beside the bill. Ren turns the sleeve over a third time.",
        "纪安把首家转账单摆到账单边上。徐任第三次翻过透明袋。"
      ],
      [
        "Ada finds the remaining expense. Ren borrows a marker to write the difference on the sleeve.",
        "纪安核出余下的费用。徐任借了支笔，把差额写在透明袋上。"
      ]
    ],
    "after": [
      "Shu unfolds her copy of the list for 4 January. “Remember how everyone sighed?” Two signatures show the depot took box C17 with seal 405 intact. You trace all 17 packets through the routing log. Downstairs, staff scanned them separately, sealed the originals in that box and sent it to the depot. Nobody matched the scans to claims.",
      "温舒展开 1 月 4 日留底的清单。“还记得你们嫌我麻烦，直叹气吗？”两个签名证明接收站收下了 C17 箱，封条 405 完好。17 份材料的去向，分拣日志上都记着。楼下收件员先把它们单独扫了一遍，再把原件封进箱里送往接收站。扫描件一直没挂到对应的理赔案里。"
    ]
  },
  // 18
  {
    "beats": [
      [
        "Dong sends a voice note. A milk steamer shrieks through the first attempt.",
        "余冬发来一段语音，头一遍全是蒸汽打奶的尖啸。"
      ],
      [
        "On the second, he explains that his earlier hospital stay is separate from the portal retry.",
        "第二遍才听清。这次说的是更早的一次住院，跟网站重试无关。"
      ],
      [
        "“I’ve already had the whole bill back. Is there anything to check?”",
        "“账单都报完了，还有什么要核的吗？”"
      ]
    ],
    "out": [
      [
        "Dong records a reply in the quiet of the walk-in fridge. “Two nights. Got it.”",
        "余冬躲进冷库，安安静静回了条语音。“算两晚。明白。”"
      ],
      [
        "Ada checks the cash rider. Dong has to hear the corrected answer twice over the grinder.",
        "纪安核了津贴附约。磨豆机太响，余冬听了两遍才听清更正结果。"
      ],
      [
        "Ada reads out the two-night limit. Three little bursts of steam interrupt the call.",
        "纪安念出两晚的上限。三阵短促的蒸汽声打断了通话。"
      ]
    ],
    "after": [
      "Shu runs her finger down the list. “W-184. Attachment R-6.” The same two numbers as Yan’s yellow receipt. Now the records team knows which box to open. They still need the original referral and the clinic’s confirmation.",
      "温舒的手指顺着清单往下移。“W-184，附件 R-6。”两个编号都和罗燕的黄联对上了。档案组终于知道该开哪一箱了。还得找出转诊单原件，请诊所核实。"
    ]
  },
  // 19
  {
    "beats": [
      [
        "Jun calls from the stockroom. “Has the hospital written back about that extra night?”",
        "库房的苏俊打电话来。“多住那一晚的事，医院回信了吗？”"
      ],
      [
        "The independent reviewer has read the ward note and confirmed he needed to stay. The hospital lists a separate charge for a guest.",
        "独立复核员看过病区记录，确认他那晚确实需要住院。账单上还单列了一笔陪护费。"
      ],
      [
        "“Remember that chair? My wife sat in it all night. She says they should pay her.”",
        "“还记得那把椅子吗？我爱人坐了一夜。她说，该给她发钱才是。”"
      ]
    ],
    "out": [
      [
        "Jun laughs at the sound of his own joke coming back through the speaker. You can close the request you opened yesterday.",
        "听筒里传回自己那句玩笑，苏俊先笑出了声。昨天的补件单，今天可以销了。"
      ],
      [
        "Ada separates the guest charge. Jun asks you to read the two lines again, slowly.",
        "纪安分出陪护费。苏俊请你把两行再念一遍，慢一点。"
      ],
      [
        "Ada cancels the second assessment request. Jun puts his coat back on and gets home in time for dinner.",
        "纪安取消重复评估。苏俊穿回外套，赶得上回家吃饭。"
      ]
    ],
    "after": [
      "",
      ""
    ]
  },
  // 20
  {
    "beats": [
      [
        "Ian has sent a photocopy with a perfectly straight pencil line. He must own a second ruler.",
        "陈岩寄来的复印件上有一道笔直的铅笔线。看来他还有第二把尺。"
      ],
      [
        "It runs between a settled fee and the same line on a January invoice.",
        "线的两头，是一笔已结费用和一月账单上的同一项。"
      ],
      [
        "The new examination has a code, E9. It cost $90. You remember the $90 Ian couldn’t account for on his December statement.",
        "这次新做的检查编号 E9，收费 $90。你想起陈岩那张十二月的明细，也有一笔说不清的 $90。"
      ]
    ],
    "out": [
      [
        "You send E9 to the balance team. Ian’s pencilled line ends exactly where the new charge begins.",
        "你把 E9 转给额度复查组。陈岩的铅笔线刚好停在新费用开始的地方。"
      ],
      [
        "Ada removes the repeated line. The balance team still needs to trace E9.",
        "纪安删去重复的一行。额度复查组还得追查 E9。"
      ],
      [
        "Ada rescues the new examination from the duplicate check and sends E9 for a ledger trace.",
        "纪安把新检查从重复项里分出来，送交复查 E9 的账目。"
      ]
    ],
    "after": [
      "Sun authorises the records team to open C17 over the weekend. Two people must check each original against its scan. Shu takes the tape off two moving boxes. “Looks like we’re staying a little longer.”",
      "孙主任批准档案组周末开箱。每份原件都要两个人一起核对扫描件。温舒拆开两个搬家纸箱，拿出办公用品。“看来还得多待几天。”"
    ]
  },
  // 21
  {
    "beats": [
      [
        "Monday morning. The canteen windows are steamed up. Packing boxes sit under the sill. Lu has put fresh tulips on your counter.",
        "周一早晨，食堂的窗户蒙着热气，窗台下堆着纸箱。范露给柜台送来一把新鲜的郁金香。"
      ],
      [
        "A separate January bill of hers appears in a group alert. Eight people, one clinic, one invoice ID, one timestamp.",
        "她一月份另一张票据出现在一组预警里。八个人，同一家诊所，同一票号，同一时间戳。"
      ],
      [
        "You see B8 eight times. “Did the clinic print one bill eight times,” Ada asks, “or did it give eight bills the same number?”",
        "一连八行，都是 B8。纪安问：“是一张账单打了八遍，还是八张账单用了同一个号码？”"
      ]
    ],
    "out": [
      [
        "Eight individual files stay open. The integrity team asks the clinic for original encounter records.",
        "八份个案各自保留。核查组向诊所调取原始就诊记录。"
      ],
      [
        "Ada sets aside the blanket refusal. It takes another examiner to prepare eight neutral notices.",
        "纪安搁置整批拒付建议。另一位核赔员接手，分别拟了八份措辞中立的通知。"
      ],
      [
        "Ada keeps all eight files separate and asks for the source records. Your list needs seven more lines.",
        "纪安保留八份独立记录，调取原件。你的表里还得再添七行。"
      ]
    ],
    "after": [
      "Meanwhile, Sun is following the 17 packets. The records team found a signed list from 6 January, 16:10. All 17 still needed matching that afternoon. Who had seen the list before the company announced the work was done?",
      "孙主任在查的是那 17 份材料。档案组找到一张签过字的清单，时间是 1 月 6 日 16:10。当时 17 份都还没找到对应的案子。宣布交接完成之前，谁看过这张清单？"
    ]
  },
  // 22
  {
    "beats": [
      [
        "“The girls downstairs want to know if I have to pay the first fifty all over again.” Mei has pinned a calendar to a paper pattern.",
        "“楼下几个姑娘都想知道，这回我还得先掏五十吗？”乔梅把一张月历别在纸样上。"
      ],
      [
        "A different benefit covers follow-up visits. Mei points to 5 January, the first visit for this course of care.",
        "复诊用的是另一项保障。乔梅指着 1 月 5 日，那是这一轮治疗的头一次。"
      ],
      [
        "Her next mark is six squares away.",
        "下一个记号离它六格。"
      ]
    ],
    "out": [
      [
        "“I’ll tell them. Once was quite enough.” She slips the pin back into her cuff.",
        "“我回去就告诉她们。掏一回就够了。”乔梅把珠针别回袖口。"
      ],
      [
        "Ada finds the first deduction on E6. Mei rubs out a second pencil mark until the paper shines.",
        "纪安在 E6 里找到了头一笔扣款。乔梅把第二道铅笔印擦得纸都发亮了。"
      ],
      [
        "Ada writes the percentage beside the date. Mei puts a circle round it for the girls downstairs.",
        "纪安在日期旁补上比例。乔梅给它画了个圈，回去好讲给姑娘们听。"
      ]
    ],
    "after": [
      "Sun finds two acknowledgements for that same list on 6 January. An Mo, who runs the new company’s team, received it at 16:32. Pei Qin, managing the handover for our insurer, received it at 16:47.",
      "孙主任找到两条签收记录，签收的都是那张列着 17 份材料的清单。1 月 6 日 16:32，新收件公司的主管莫安签收。16:47，保险公司负责交接的秦佩也签收了。"
    ]
  },
  // 23
  {
    "beats": [
      [
        "Kai’s alteration tickets always show the old measurement in pencil. He asks why his clinic has left two prices in ink.",
        "吴凯改衣服，旧尺寸一向用铅笔记。他想知道，诊所怎么把新旧两个价钱都用墨水写上了。"
      ],
      [
        "A signed waiver has come back tucked under the top sheet.",
        "签过字的减免单压在第一页下面，一起送了回来。"
      ],
      [
        "The total on the payment record agrees with the smaller figure.",
        "实收记录上的合计与较小的数字相符。"
      ]
    ],
    "out": [
      [
        "“Leave the old one showing,” Kai decides. “I can see what came off.”",
        "“旧的留着也好，”吴凯说，“一看就知道减了多少。”"
      ],
      [
        "Ada works back from the cap. Kai turns the waiver face up and waits for the second calculation.",
        "纪安从上限往回核。吴凯把减免单翻到正面，等你重算。"
      ],
      [
        "Ada numbers the deduction and the percentage in order. Kai keeps the numbered sheet.",
        "纪安给扣款和比例排了先后。吴凯留下了标着序号的那一页。"
      ]
    ],
    "after": [
      "At 17:08 on 6 January, Pei Qin wrote to An Mo. “Leave the unmatched packets out of the count. Report only the ones we matched.” Ada circles all three times. “By then, they’d both seen the list.”",
      "1 月 6 日 17:08，秦佩给莫安发了一条指令。“没对上案子的先别算，只报已对上的数。”纪安圈出三个时间。“发这条消息时，他们俩都已经拿到清单了。”"
    ]
  },
  // 24
  {
    "beats": [
      [
        "Han sends the floor guide back. The little plant has acquired a red sale ribbon.",
        "齐涵又发来楼层导览。小绿植上多了条红色特卖缎带。"
      ],
      [
        "It’s a different visit from the $95 one you reviewed. The clinic has listed an old condition again without saying why she came in.",
        "这次跟你审过的那笔 $95 不是同一次就诊。诊所又写了她的旧病史，没说这回是去看什么的。"
      ],
      [
        "“And could you check the date?” Han asks. “They put down the day I booked.” She has challenged the date and asked the clinic for its signed record.",
        "“能不能再查查日子？他们写的好像是我预约那天。”齐涵对日期提出了异议，请诊所调出签字记录。"
      ]
    ],
    "out": [
      [
        "Two requests go out separately. A qualified reviewer gets the clinical question. Records gets the date.",
        "两项查询分头送出。临床问题交给有资质的评估员，日期交给档案组。"
      ],
      [
        "Ada withdraws the proposed refusal and routes the clinical question for review. The date query stays open too.",
        "纪安撤回拟拒付意见，把临床问题送审。日期也继续核查。"
      ],
      [
        "Ada holds the draft for an independent opinion. Han forwards her date query again so both checks travel together.",
        "纪安暂缓草稿，等独立意见。齐涵又转了一次日期查询，好让两项核查一起走。"
      ]
    ],
    "after": [
      "7 January, 09:00. Pei Qin and An Mo both signed “All Monday intake complete.” No mention of the 17. “The default explains the dates,” Ada says. “It can’t sign this.” Mo’s company could owe money for delays. Qin had promised to let Shu’s team go. Sun sends the evidence for independent review.",
      "1 月 7 日 09:00，秦佩和莫安一起签了字。“周一收到的材料已全部处理完毕。”那 17 份只字未提。纪安说：“默认值能解释日期。它签不了这个字。”耽误了进度，莫安的公司可能要赔钱。秦佩早已答应让温舒那组人撤场。孙主任把证据交给独立调查组。"
    ]
  },
  // 25
  {
    "beats": [
      [
        "Just after four, you call Yan with Ada beside you. She answers on the third ring. A bin liner snaps open in the background.",
        "下午四点刚过，你和纪安一起给罗燕打电话。响到第三声她接了，电话那头传来抖开垃圾袋的声音。"
      ],
      [
        "“We found your referral in box C17.” The clinic confirmed it was written on 15 December, two days before her visit.",
        "“您的转诊单找到了，就在 C17 那箱。”诊所核实了，单子是 12 月 15 日开的，比她去看专科早两天。"
      ],
      [
        "“Hang on,” Yan says. “I’ve got my leave form here somewhere.” You check her yellow receipt against the deadline.",
        "“等一下，我那张请假单就搁这儿了。”趁罗燕找纸的工夫，你又对了一遍黄联上的收件日和截止日期。"
      ]
    ],
    "out": [
      [
        "“We can pay the $140.” You wait. “So I can stay on the rota tomorrow?” Yan asks. “Yes. You don’t have to come in.” By her locker, she crosses out the leave request with one stroke.",
        "“这 $140 可以赔了。”电话那头静了一下。“那我明早不用请假了？”罗燕问。“不用，您不用再跑一趟了。”更衣柜旁，她拿起笔，在请假单上划了一道。"
      ],
      [
        "Ada spots the 4 January stamp before the call ends. “It was here on time.” Yan asks, “So I can work tomorrow?” You tell her she can. At her locker she strikes out the leave request.",
        "电话还没挂，纪安就指给你看 1 月 4 日的收件章。“她按时交了。”罗燕问：“那我明早不用请假了？”你说不用。更衣柜旁，她一笔划掉了请假单。"
      ],
      [
        "Ada cancels the request for a fresh referral. “We have the original.” Yan asks, “So I can stay on the rota tomorrow?” You say yes. She crosses out the leave form.",
        "纪安取消重开转诊单的要求。“原件就在这儿。”罗燕问：“那我明早不用请假了？”你说，不用。她划掉了请假单。"
      ]
    ],
    "after": [
      "You hear the pen click shut.",
      "听筒里传来咔哒一声。她按回了笔尖。"
    ]
  },
  // 26
  {
    "beats": [
      [
        "Dong calls as you are wiping the ring left by a cup. “This time I really did go twice.”",
        "你正擦杯子留下的水印，余冬来电话了。“这次我真去了两趟。”"
      ],
      [
        "Two separate signed entries have the same calendar date. The morning charge has already cleared.",
        "两份分别签署的记录落在同一天。早上的费用已经结了。"
      ],
      [
        "His coffee machine hisses. “Sorry. That was the second one too.”",
        "咖啡机嘶了一声。“抱歉。这个也是第二杯。”"
      ]
    ],
    "out": [
      [
        "The second reference stays separate. “Much easier when you can see both cups,” says Dong.",
        "第二个案号单独保留。“两杯都看得见就好办多了。”余冬说。"
      ],
      [
        "Ada takes the settled amount back out. Dong waits through the afternoon till count for his revised slip.",
        "纪安剔除已结金额。余冬等到午班点完钱才拿到更正单。"
      ],
      [
        "Ada finds the second signature. Dong asks her to read both visit times into the record.",
        "纪安找到了第二个签名。余冬请她把两次就诊时间都念出来记下。"
      ]
    ],
    "after": [
      "Sun’s team checks the names. Some of the 17 packets are extra pages for claims already open. The number of packets alone can’t tell you how many people were affected or who should be paid.",
      "孙主任那边还在逐份核对。17 份里，有些是原先案子的补件。光数材料，算不出有多少人受影响，更看不出该赔给谁。"
    ]
  },
  // 27
  {
    "beats": [
      [
        "Ian comes to collect his ruler. “Just in case you’d finished with it.”",
        "陈岩来取尺子。“想着你们兴许用完了。”"
      ],
      [
        "You found the missing $90. Someone set it aside in December for E9, an examination Ian only had in January. The balance team has put it back.",
        "那笔 $90 有着落了。E9 检查明明是一月才做的，却提前占了十二月的额度。对账组已经把这笔额度补回去了。"
      ],
      [
        "He covers the paid column with his thumb. “Tell me what’s new money.”",
        "他用拇指遮住已赔栏。“告诉我这回能新拿到多少。”"
      ]
    ],
    "out": [
      [
        "Ian takes back the ruler. He leaves a short pencil where it was, sharpened at both ends.",
        "陈岩收回尺子，原处留下一支两头都削尖了的短铅笔。"
      ],
      [
        "Ada checks what the audit actually restored. Ian moves his thumb one column to the right.",
        "纪安核对复查实际恢复的额度。陈岩把拇指往右挪了一栏。"
      ],
      [
        "Ada uncovers the paid column. “We’ve accounted for that once.” Ian nods and puts away his ruler.",
        "纪安露出已赔栏。“这笔已经算过一次了。”陈岩点点头，把尺子收起来。"
      ]
    ],
    "after": [
      "",
      ""
    ]
  },
  // 28
  {
    "beats": [
      [
        "The clinic replies to Han’s request to correct the date. “I drew the New Year window the evening before the visit,” she says. “I remember.”",
        "诊所回复了齐涵更正日期的申请。“看病前一晚，我刚画好元旦的橱窗。记得可清楚了。”"
      ],
      [
        "The clinic copied a booking date into the service box. The original moves the visit forward by a day.",
        "诊所把预约日期抄进了就诊栏。按原件，就诊日要往后挪一天。"
      ],
      [
        "The independent opinion has arrived too. You lay the two findings side by side.",
        "独立评估意见也到了。你把两项结果并排放好。"
      ]
    ],
    "out": [
      [
        "Han writes the two dates on opposite sides of a paper ribbon. “One day is quite a distance.”",
        "齐涵把两个日期分别写在纸带两面。“差一天，还真差得远。”"
      ],
      [
        "Ada turns to the second-year clause. Han listens while you read it out, right through to the last word.",
        "纪安翻到第二年条款。齐涵听你念完，连最后一个字也没落下。"
      ],
      [
        "Ada puts the reimbursement rate back on the calculation. Han folds the corrected sheet into her sketchbook.",
        "纪安把赔付比例补回算式。齐涵把更正单折好，夹进速写本。"
      ]
    ],
    "after": [
      "The public lifts have stopped. Tomorrow Sun decides whether to retire the old system. First the insurer’s central office must sign for every case still open. People can still appeal. The pause on automatic closures stays in place.",
      "客梯停了。明天孙主任要决定旧系统能不能停用。还没办完的案子，保险公司总部得先逐一签收。大家照样可以申诉，逾期自动结案也继续暂停。"
    ]
  },
  // 29
  {
    "beats": [
      [
        "The sale is on. Ren has marked two clinic doors on a single building plan. “Remember the twenty minutes I saved?”",
        "特卖开始了。徐任在同一张大楼平面图上标出两家诊所的门。“记得我上回省了二十分钟吗？”"
      ],
      [
        "On Monday an electrical fault shut the entire building. His outside visit was three hours later.",
        "星期一整栋楼因电气故障关闭。三小时后，他去了非定点诊所。"
      ],
      [
        "You pull up his January terms again. The wording hasn’t moved.",
        "你重新调出他一月份的条款。一个字也没改。"
      ]
    ],
    "out": [
      [
        "“Same plan. Different day.” Ren folds the building plan until the two doors touch.",
        "“同一份保障，换了一天。”徐任把平面图折到两扇门碰在一起。"
      ],
      [
        "Ada sets the access confirmation over your earlier worksheet. Ren waits for the outside rate to be revised.",
        "纪安用无法就诊的证明盖住你上次的计算单。徐任等你改好非定点比例。"
      ],
      [
        "Ada finds the exception’s own ceiling. Ren writes the figure on the edge of his plan.",
        "纪安找出例外条款自己的上限。徐任把数字写在图纸边上。"
      ]
    ],
    "after": [
      "The insurer’s central office has signed for the open claims. Sun is checking every name against the list from the old system.",
      "保险公司总部已经签收了没办完的案子。孙主任正对着旧系统的清单，逐个核对接手人的名字。"
    ]
  },
  // 30
  {
    "beats": [
      [
        "A call from Jun at the hospital. “Different admission. I’ve put Sunday at the top so our letters don’t cross.”",
        "苏俊从医院打来电话。“这是另一次住院。星期日我写在最上面，省得两边说岔。”"
      ],
      [
        "The hospital confirms it was an emergency. The space for the independent reviewer’s opinion is blank.",
        "医院确认是急诊入院。独立复核员写意见的地方还空着。"
      ],
      [
        "The old stay note is still in his history. Its dates belong to December.",
        "档案里还留着上次的住院记录。日期在十二月。"
      ]
    ],
    "out": [
      [
        "Jun writes down who to call about his hospital bill. “Good. I can take that other number off the fridge.”",
        "苏俊记下了接下来找谁问住院费的事。“好，冰箱上另一个号码可以揭掉了。”"
      ],
      [
        "Ada retrieves the unsigned part of the record. Jun waits for a revised status and the reviewer’s contact.",
        "纪安取回还没签字的那部分记录。苏俊等着更正后的进度和评估联系人。"
      ],
      [
        "Ada removes the advance-approval request. Jun writes down the one check that remains.",
        "纪安撤去事先审批要求。苏俊记下唯一还在等的那项评估。"
      ]
    ],
    "after": [
      "The handover list now says exactly what the next examiner needs to do. The emergency is confirmed. A clinical reviewer still has to check whether admission was necessary.",
      "交接清单上写明了下一步。急诊已经核实，还要请临床复核员确认当时是否需要住院。"
    ]
  },
  // 31
  {
    "beats": [
      [
        "Lu is unpacking white lilies when you call. “Is this about that bill with the funny number?”",
        "你打去电话，范露正把白百合从箱里拿出来。“是说那张号码有问题的账单吗？”"
      ],
      [
        "The clinic tries exporting the eight bills again. The examiner sees eight different visits appear on screen. When the clerk saves the file, the first bill’s number and time appear on every row.",
        "诊所当着核查员的面又导出了一次账单。屏幕上明明是八次不同的就诊，一存成文件，八行全变成了第一张账单的号码和时间。"
      ],
      [
        "The team has matched just one bill to its own signed visit and charge.",
        "核查组只把其中一张账单与对应的签字就诊记录和费用核实了。"
      ]
    ],
    "out": [
      [
        "You send Lu her own decision. She empties the old water over the plant Han drew.",
        "你只把范露本人的结果发给她。她用换下来的水浇了齐涵画过的那盆绿植。"
      ],
      [
        "Ada removes seven proposed releases. Lu gets her own letter while the other checks continue.",
        "纪安撤下七项拟付款。其他核查继续，范露收到自己的通知。"
      ],
      [
        "Ada separates Lu’s verified charge. You send her letter before the flower counter closes.",
        "纪安把范露已核实的费用分出来。你赶在花柜收档前发出她的通知。"
      ]
    ],
    "after": [
      "The clinic’s software copied two fields by mistake. That explains B8. It has nothing to do with leaving C17 off the report. Lu’s bill is verified. The other seven checks are still open.",
      "八张票都写着 B8，是诊所的软件把号码和时间复制错了。跟交接报表故意漏掉 C17 是两回事。范露这一张核实了，另外七张还得逐一查。"
    ]
  },
  // 32
  {
    "beats": [
      [
        "The folding shutters slap shut below. Mei is back for the inpatient benefit. Her pattern book is tied with the last inch of red thread.",
        "楼下的折叠闸门哐当落下。乔梅回来办住院费用报销。纸样簿用最后一小截红线捆着。"
      ],
      [
        "Two entries for fifty. She lays a fingernail between them.",
        "两个五十。她把指甲搁在中间。"
      ],
      [
        "“Write it out for me, will you? I’ve got a roomful of women downstairs who’ll ask.”",
        "“劳驾，给我一行行写下来。楼下一屋子人等着问呢。”"
      ]
    ],
    "out": [
      [
        "Mei follows the guest fee on the hospital bill, then the deductible in the policy ledger. “Right. I know how to explain it now.”",
        "乔梅用指甲顺着医院账单上的陪护费，再指向保单明细里的免赔额。“行了。这下我知道怎么讲了。”"
      ],
      [
        "Ada puts the hospital’s $50 guest fee on its own line above the policy deductible. Mei reads the correction twice. “Two fifties. Two places to look.”",
        "纪安把医院收的 $50 陪护费单列在保单免赔额上方。乔梅读了两遍。“两个五十，得找两个地方。”"
      ],
      [
        "Ada moves the $50 policy deductible above the percentage line. Mei checks the guest fee too. “Now I can do it on the back of the envelope.”",
        "纪安把 $50 保单免赔额移到乘比例那一步之前。乔梅又核了陪护费。“这下我拿信封背面就能算。”"
      ]
    ],
    "after": [
      "Ada signs for $320. You hand Sun the list. All 17 packets are accounted for. Every unfinished case has someone to follow it up. Mei folds her copy once, date facing out.",
      "纪安签字核准了 $320。你把清单交给孙主任。17 份材料都找到了，还没办完的案子也都有了接手的人。乔梅把自己的那一联折了一道，日期朝外。"
    ]
  }
]
const BRIDGES = [
  // 01
  {
    "file": 3,
    "recap": [
      [
        "Lin pins your request to the top of her messages. “Tomorrow, before I do the windows.”",
        "陶琳把你的要求置顶。“明早弄橱窗之前，先办这件事。”"
      ],
      [
        "Lin deletes the first draft when Ada’s revision arrives. “This is the one to show them tomorrow, yes?”",
        "纪安的更正单到了，陶琳删掉了第一份草稿。“明天拿这张给他们看，对吧？”"
      ]
    ],
    "close": [
      "The records team brings you another yellow slip stamped Monday 4 January. Again, the system says it arrived on Thursday. Mei had time to spare. What if somebody’s deadline fell on Tuesday?",
      "档案组又拿来一张黄联。还是 1 月 4 日周一盖的章，电脑里却写着周四才收到。乔梅那份来得及。要是有人周二就到期呢？"
    ],
    "callbacks": [
      [
        "Your call caught Lin on her break this morning. She had ten minutes to get to the cashier. She made it with one to spare.",
        "早上回电时，陶琳正好有十分钟休息。等她从收费处办完出来，还剩一分钟。"
      ],
      [
        "This morning the cashier ticked both items off your new checklist. One trip was enough for Lin.",
        "早上，收费员照着你改过的清单把两项都勾了。陶琳只跑了一趟。"
      ],
      [
        "Your partner found the clinic’s itemised bill in a separate inbox this morning and matched it to Lin’s receipt.",
        "今早，同事从另一个收件箱里找到了诊所发来的明细，跟陶琳的小票核对上了。"
      ]
    ]
  },
  // 02
  {
    "file": 7,
    "recap": [
      [
        "Yan’s appeal still has its original number. Your search request follows the packet, sparing her another queue.",
        "罗燕的申诉沿用原号。你的查询跟着材料走，她不用再排一回队。"
      ],
      [
        "Ada checks the appeal number again before the corrected search goes out. Yan keeps the same place in line.",
        "更正后的查询发出前，纪安又核了一遍申诉号。罗燕原来的顺序保住了。"
      ]
    ],
    "close": [
      "Yan pushes her trolley past the glass and points to her watch. You stick a note on your screen. “Yan Luo. Call after four. She sleeps in the morning.”",
      "罗燕推着清洁车经过，隔着玻璃点点手表。你往屏幕边上贴了张便条。“罗燕，下午四点以后打。上午补觉。”"
    ],
    "callbacks": [
      [
        "Yan’s preference now travels with the contact record. Calls after four, when she’s awake.",
        "罗燕的联系记录添上了偏好。四点以后打，那时她醒了。"
      ],
      [
        "A deadline note on the appeal now gives the received and indexed dates separate boxes.",
        "申诉的时限备注里，收件日和录入日终于各有一格。"
      ],
      [
        "Your partner finds R-6 in the intake log. It’s a reference, with the attachment still to be found.",
        "同事在收件日志查到 R-6。这是编号，附件还得找。"
      ]
    ]
  },
  // 03
  {
    "file": 12,
    "recap": [
      [
        "Gu’s replacement went through on the first pass. Her till balances to the cent.",
        "李谷的替换票一次通过。钱匣对上了，分毫不差。"
      ],
      [
        "Gu’s replacement took a second pass. The revised entry reaches her just before cash-up.",
        "李谷的替换票重核了一次。结账前一刻，她收到了更正记录。"
      ]
    ],
    "close": [
      "Two lists slide under the door. One is from the counters, the other from the computer. Both cover 4 January. On top is an invitation to celebrate the handover.",
      "门缝里塞进来两张表。一张是柜台登记的，一张是系统打出来的，都是 1 月 4 日的。上面还夹着一张请柬，请大家庆祝交接完成。"
    ],
    "callbacks": [
      [
        "Gu hears why there is only one payment. The replacement takes the place of the cancelled bill.",
        "你向李谷说明为什么只付一笔。新票替代了作废的原票。"
      ],
      [
        "The void entry now points straight to Gu’s replacement. The next examiner can check it in one step.",
        "作废记录直接指向李谷的替换票。下一位核赔员一步就能核实。"
      ],
      [
        "A colleague catches a second copy of Gu’s replacement before it can join the queue.",
        "李谷的替换票又来了一份。同事在入队前就认了出来。"
      ]
    ]
  },
  // 04
  {
    "file": 13,
    "recap": [
      [
        "Your request for Jun’s stay note is first in the envelope for tonight’s hospital courier.",
        "今晚发往医院的专递信封里，头一份就是你调阅苏俊延住记录的申请。"
      ],
      [
        "The hospital courier holds the lift while Ada seals Jun’s corrected request in a fresh envelope.",
        "去医院的专递员按住电梯开门键，等纪安把苏俊更正后的调阅申请装进新信封。"
      ]
    ],
    "close": [
      "Shu calls from downstairs. “Remember that second signature I always ask for? I’ve got the copy the depot signed on 4 January. I’ll bring it up tomorrow.”",
      "温舒从楼下打来电话。“还记得我每次都要人家多签的那个字吗？1 月 4 日那箱，接收站签过字的那联在我这儿。明早给你送上去。”"
    ],
    "callbacks": [
      [
        "With Jun’s permission, his family gets a clear update. The ward will send the note directly.",
        "经苏俊同意，家属收到确切消息。病区会直接发送记录。"
      ],
      [
        "The ward clerk reads your revised form and turns straight to the extension note. “Usually I have to ring back.”",
        "病区档案员看了改过的表格，一下就翻到延住记录。“平常都得再打个电话问。”"
      ],
      [
        "Your partner tracks Jun’s envelope to the hospital mailroom and gets it to ward records on the first morning round.",
        "同事追到医院收发室，让苏俊的调阅单赶上了早班第一趟，送到病区档案室。"
      ]
    ]
  },
  // 05
  {
    "file": 19,
    "recap": [
      [
        "Jun’s two bill lines fit on one page. Your review left him time to collect his wife from work.",
        "苏俊分列好的账单刚好一页。你核得快，他还来得及接爱人下班。"
      ],
      [
        "Jun’s statement takes a second printing after review. He folds both versions together to compare at home.",
        "复核后，苏俊的结算单重打了一遍。他把两版折在一起，带回家对照。"
      ]
    ],
    "close": [
      "Shu signs out two keys, one to each examiner. You leave Yan’s number on the callback list. You’ve found a line on a page. She needs the paper itself.",
      "温舒登记好两把钥匙，一人领一把。你把罗燕的号码留在回电名单上。清单上那一行找到了，她要等的那张纸还没找到。"
    ],
    "callbacks": [
      [
        "Jun can explain the difference at home. The hospital charged for a guest as well as the bed.",
        "苏俊回家能说清了。医院除了床位，还收了一笔陪护费。"
      ],
      [
        "The audit copy now preserves both of Jun’s bill lines, each with its own reason.",
        "苏俊的存查联保留了两行费用，每行都有单独的理由。"
      ],
      [
        "A colleague finishes Jun’s call before the weekend handover and initials the log.",
        "同事赶在周末交接前给苏俊回完电话，在日志上签了名。"
      ]
    ]
  },
  // 06
  {
    "file": 21,
    "recap": [
      [
        "Your group referral lets eight individual checks continue under their own numbers.",
        "你转交了整组异常，八份个案仍按各自编号继续核查。"
      ],
      [
        "Ada separates the group alert from the individual decisions. The second pass fills the last page of the log.",
        "纪安把整组预警与个案决定分开。重核记录填满了日志的最后一页。"
      ]
    ],
    "close": [
      "A message comes through from the records team. They’ve finished checking box C17. You pull up Yan’s number. It’s after six and she’s already on her round. Tomorrow, just after four.",
      "档案组发来消息，C17 这箱核对完了。你翻出罗燕的电话。已经六点多了，她该去巡楼了。明天下午四点一过就打。"
    ],
    "callbacks": [
      [
        "Each member receives a private update. “We are checking the clinic record. You don’t need to do anything today.”",
        "每人都收到单独的进度通知。“我们正在核对诊所记录。今天无需您办理任何手续。”"
      ],
      [
        "A reviewer preserves the original invoice sequence before the clinic reruns its export.",
        "诊所重新导出前，复核员留存了原始票号顺序。"
      ],
      [
        "Your partner gives the group alert its own reference. Each member’s file stays in a separate review tray.",
        "同事为整组预警单设编号。每份个案仍在各自的核查盘里。"
      ]
    ]
  },
  // 07
  {
    "file": 25,
    "recap": [
      [
        "Yan’s leave request never reached the rota clerk. One line of ink saved her a morning.",
        "罗燕的请假单没送到排班员手里。一道墨线，给她省下了一个早晨。"
      ],
      [
        "The corrected appeal decision reached Yan before the rota closed. She kept her shift.",
        "更正后的申诉决定赶在排班截止前送到罗燕手上。她保住了那一班。"
      ]
    ],
    "close": [
      "Someone has pulled the spare chair up to your side of the counter. On the seat is tomorrow’s handover list. Beside each unfinished case there’s a space for a name.",
      "有人把备用椅拉到你这边。椅面上是明天的交接清单。每个没办完的案子旁边，都空着一格，等人签名。"
    ],
    "callbacks": [
      [
        "A staffed evening phone period opens for night workers. Yan’s preferred hour is on the rota.",
        "为夜班员工安排的晚间专人回电时段开始了。罗燕方便接听的时间也排了进去。"
      ],
      [
        "A reviewer tests a blank intake field. The corrected screen asks for the receipt instead of inserting the index date.",
        "复核员试着留空收件栏。修正后的系统提示核对回执，不再自动填入录入日。"
      ],
      [
        "Two colleagues take the final reconciliation together. One reads the open references, the other checks them off.",
        "两名同事一起做最后的核对。一个念未结编号，一个逐笔勾销核对项。"
      ]
    ]
  }
]
const ENDS = [
  // 01
  {
    "title": [
      "Both Copies",
      "一式两联"
    ],
    "clue": [
      "Stay precise, connect the records and try all three staffing approaches.",
      "守住准确率与信任，核对档案，三种排班都试一试。"
    ],
    "text": [
      "Every open claim now has a named examiner. Sun closes the old system and brings the same receipt check to every branch. The temporary desk closes. Shu’s team can finally finish packing. You spend spring training the new clerks. Months later, Mei asks one of them when her papers came in. Before she can unfold her yellow copy, he reads out the date and every item. “You can put yours away,” he says. “I know.” She checks his copy against hers.",
      "每件没办完的理赔都有人签了字。孙主任停用旧系统，让各分店都照这个办法核对回执。临时柜台撤了，温舒那组人终于收好了东西。整个春天，你都在教新柜员。几个月后，乔梅来问上回哪天交的材料。黄联还没展开，年轻柜员已经把日期和每一样东西都念了出来。“您这张可以收起来了。”“我知道。”她还是把两联对了一遍。"
    ]
  },
  // 02
  {
    "title": [
      "Seventeen",
      "第十七份"
    ],
    "clue": [
      "Build a paper trail and make careful integrity calls.",
      "理清凭证来路，审慎处理异常。"
    ],
    "text": [
      "The company withdraws its completion certificate. Sun keeps the old system open so independent reviewers can check past claims. The temporary desk closes. You spend the next few weeks tracing earlier batches. At another branch a records clerk sets down a carton with the same yellow tag. “Can you find the second copy?” you ask. “Which month?” She opens a drawer full of them. You know where every packet from 4 January went. You pull up a chair.",
      "那张写着全部完成的证明撤回了。孙主任保留旧系统，供独立调查组查阅以前的案子。临时柜台撤了。接下来几周，你负责追查更早的批次。在另一家分店，档案员搬出一箱材料，贴着同样的黄签。“第二联还找得到吗？”“要几月份的？”她拉开满满一抽屉。1 月 4 日的材料已经全对上了。你拉过一把椅子。"
    ]
  },
  // 03
  {
    "title": [
      "After Six",
      "六点以后"
    ],
    "clue": [
      "Make time for calls and keep members’ trust.",
      "多留时间回电，别丢了会员的信任。"
    ],
    "text": [
      "The insurer’s central office takes the unfinished cases. Sun keeps the old system open for independent review. You stay upstairs to run a permanent evening desk. At 6:10 pm Yan walks in, still in uniform. This time the yellow slip in her hand is a queue ticket for the woman she’s brought along. “Ask for the second copy,” Yan tells her. You pass it across and show her the number. Down the hall, someone switches the lights back on over Alterations.",
      "没办完的案子由保险公司总部接手。孙主任保留旧系统，供独立调查组查阅。楼上的晚间柜台正式保留下来，由你负责。傍晚六点十分，罗燕穿着工装进来了。这回她手里那张黄纸是排队号，替一起来的同事拿的。“记得要第二联。”罗燕嘱咐她。你把黄联递过去，指给她看编号。走廊那头，有人把改衣部的灯又打开了。"
    ]
  },
  // 04
  {
    "title": [
      "The Wrong Answer",
      "错题簿"
    ],
    "clue": [
      "Choose quality checks often and get the decisions right.",
      "多安排质检，多做对初审。"
    ],
    "text": [
      "The desk closes. The insurer’s central office takes the open claims. Sun keeps the old system open for the inquiry. You now train examiners using copies with the names removed. A trainee raises a hand. “This box just says ‘date’. Which date?” You’ve filled it in for years without a second thought. You hand her the yellow copy and a pen. “How would you fix it?” She makes room for three lines.",
      "临时柜台撤了。没办完的案子由保险公司总部接手，孙主任把旧系统留给调查组查阅。你现在带新人，拿隐去姓名的案子做练习。一个学员举手。“老师，这里就写了个‘日期’。什么日期？”这个栏你填了这么多年，从没多想。你把黄联和笔递给她。“换你来，怎么改？”她腾出地方，画了三行。"
    ]
  },
  // 05
  {
    "title": [
      "A Second Chair",
      "第二把椅子"
    ],
    "clue": [
      "Invest in the team and work in pairs.",
      "多给团队添工具，常安排双人复核。"
    ],
    "text": [
      "Sun retires the old queue once both teams sign for every open item. Your temporary desk closes. You lead a claims desk at the central unit, this time with a permanent seat for an independent second examiner. Shu teaches both shifts her countersignature procedure. On your first day off, a member asks when a packet arrived. “Can you match her second copy to our white one?” your colleague asks records. A drawer opens, two dates agree and your phone stays on the kitchen table, quiet all afternoon.",
      "两组逐项签妥未结清单后，孙主任停用旧队列。临时柜台撤了。你调到中央组带班，身边固定多了一个独立复核席。温舒把双签交接教给两个班。你休假的第一天，有会员来问一份材料哪天交的。“能用她的第二联跟我们的白联对一下吗？”同事问档案组。抽屉拉开，两个日期一致。你的手机放在厨房桌上，安静了整个下午。"
    ]
  },
  // 06
  {
    "title": [
      "Forwarding Address",
      "转交地址"
    ],
    "clue": [
      "Finish the assignment with trust still on the board.",
      "保留信任，完成全部班次。"
    ],
    "text": [
      "The insurer’s central team signs for the remaining cases. Sun keeps the old records available for review. You go back to ordinary claims. On the desk’s last afternoon a woman comes upstairs for her second copy. “Will you be here tomorrow?” You shake your head. Beside the word “pending” you write the name and number of Qiu at the central office. She puts the slip in her purse. You carry the borrowed chair downstairs.",
      "保险公司总部的特案组签收了余下的案子。孙主任留好旧档案，供调查组查阅。你回去做日常理赔。柜台最后一个下午，有位女士上楼来取第二联。“明天您还在吗？”你摇摇头，在「待处理」旁边写下总部小邱的姓名和电话。她把黄联收进钱包。你把借来的椅子搬回楼下。"
    ]
  },
  // 07
  {
    "title": [
      "Under Supervision",
      "跟岗"
    ],
    "clue": [
      "An early handover can change who sits in the lead chair.",
      "前半程若提早交班，主位会换人。"
    ],
    "text": [
      "An experienced examiner takes the lead chair. You move one seat along for supervised work. “Can I have the second copy?” comes a voice through the curtain. You find the right number. Your supervisor checks it and lets you hand it over. The desk stays open. The decision you just saw stands, with independent review and appeal rights intact.",
      "资深核赔员接过主位。你往旁边挪了一个座位，开始跟岗。“能给我第二联吗？”帘外有人问。你找对编号，带教员核过，示意你亲手递出去。柜台照常开着。刚才的复核结果仍然有效，独立复核和申诉权都保留。"
    ]
  },
  // 08
  {
    "title": [
      "Somebody Else Signs",
      "别人的签名"
    ],
    "clue": [
      "A later handover leaves a different name on the paperwork.",
      "后半程若中途交班，交接单上会留下另一个名字。"
    ],
    "text": [
      "A relief lead signs for the remaining assignment. The incident team continues. You return to a supporting role, preparing the handover copies. “Which one do I keep?” you ask. Your colleague slides the yellow one back to you. Your name is there under “transferred by”. Someone else has signed for receipt. Members keep their reviewed decisions and their right to challenge them.",
      "接班负责人签收了余下的工作，事件组继续跟进。你回到协助岗位，整理交接凭证。“我留哪张？”你问。同事把黄联推回给你。“移交人”一栏是你的名字。签收的是另一个人。会员的复核决定和申诉权照旧保留。"
    ]
  }
]
if (typeof module !== 'undefined') module.exports={PEOPLE,SCENES,BRIDGES,ENDS}
