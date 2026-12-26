'use strict'
// Each record is a translated pair. Indices 0 and 1 together satisfy
// the question. The engine shuffles their display order per run.
const PAPERS = [
  null, null, null, null,
  // File 05
  {
    "q": [
      "Which two records show what the plan covers and how much Lin must pay first?",
      "要查哪些费用能报销、陶琳还得先自己出多少钱，该看哪两份记录？"
    ],
    "docs": [
      [
        "Clinic breakdown · all $320 eligible",
        "诊所费用明细 · $320 全部符合条件"
      ],
      [
        "Deductible ledger · $20 left",
        "免赔额台账 · 尚余 $20"
      ],
      [
        "Card slip · $320 charged",
        "刷卡凭条 · 扣款 $320"
      ],
      [
        "Enrolment sheet · $100 initial deductible",
        "投保单 · 初始免赔额 $100"
      ]
    ],
    "why": [
      "The card slip shows only the total. The clinic’s breakdown shows that all $320 qualifies. The deductible record shows Lin still has to pay the first $20 herself.",
      "刷卡凭条只有总额。诊所的明细说明 $320 都在保障范围内，免赔额记录说明陶琳还要先自己出 $20。"
    ]
  },
  // File 06
  {
    "q": [
      "Was Elm on Ren’s plan? Could the clinics on his plan see him at 10:00?",
      "榆树诊所是徐任的定点诊所吗？上午 10 点，定点诊所能接诊吗？"
    ],
    "docs": [
      [
        "5 Jan plan directory · Elm is outside Ren’s network",
        "1 月 5 日定点诊所名录 · 榆树诊所不在徐任的名单上"
      ],
      [
        "5 Jan access log · both clinics on the plan accepting patients since 09:00",
        "1 月 5 日接诊日志 · 两家定点诊所从上午 9 点起都正常接诊"
      ],
      [
        "5 Jan Elm receipt · $150 paid at 10:24",
        "1 月 5 日榆树诊所收据 · 10 时 24 分支付 $150"
      ],
      [
        "5 Jan duty rota · both clinics due to open 09:00",
        "1 月 5 日排班表 · 两家定点诊所计划上午 9 点开门"
      ]
    ],
    "why": [
      "The directory lists the clinics on Ren’s plan. The log shows which ones were taking patients. The rota only shows when they planned to open.",
      "名录列出徐任的定点诊所。要看当时有没有接诊，得查接诊日志。排班表只写了计划开门的时间。"
    ]
  },
  // File 07
  {
    "q": [
      "Which two records show that the counter took Yan’s referral R-6 but staff can’t find a scan under W-184?",
      "柜台收了罗燕的转诊单 R-6，可用回执号 W-184 查不到扫描件。哪两份记录能证实这两件事？"
    ],
    "docs": [
      [
        "Stamped W-184 · R-6 accepted 4 Jan",
        "盖章回执 W-184 · 1 月 4 日签收 R-6"
      ],
      [
        "Scan index W-184 · R-6 image missing",
        "扫描件索引 W-184 · 未匹配到 R-6 的扫描件"
      ],
      [
        "Specialist note · referral R-6 mentioned",
        "专科记录 · 提及转诊单 R-6"
      ],
      [
        "Appeal W-184 · review opened 8 Jan",
        "申诉记录 W-184 · 1 月 8 日受理"
      ]
    ],
    "why": [
      "The stamp proves the counter received R-6. Staff can’t find the scan under W-184. The paper copy could still be in the files.",
      "回执上的章证明柜台收了转诊单。用回执号查不到扫描件，纸质原件可能还在档案里。"
    ]
  },
  // File 08
  {
    "q": [
      "Which two records give different codes for Gu’s visit G8?",
      "李谷这次就诊的编号是 G8。哪两份原始单据上的收费代码不一样？"
    ],
    "docs": [
      [
        "Invoice G8 · P8, $220",
        "发票 G8 · P8，$220"
      ],
      [
        "Signed visit G8 · P3, $120",
        "签字就诊单 G8 · P3，$120"
      ],
      [
        "Fee table · P8 $220, P3 $120",
        "收费表 · P8 $220，P3 $120"
      ],
      [
        "Booking G8 · code to follow",
        "预约单 G8 · 代码待定"
      ]
    ],
    "why": [
      "The invoice says P8. The signed visit record says P3. The price list shows what each code costs, but it can’t tell us which service Gu received.",
      "发票写的是 P8，签过字的就诊单写的是 P3。收费表只能查价，看不出李谷做了哪一项。"
    ]
  },
  // File 09
  {
    "q": [
      "When did Mei see the doctor? When did her plan start covering routine visits?",
      "乔梅哪天看的病？这份保单从哪天开始报销普通门诊？"
    ],
    "docs": [
      [
        "Attendance record · 30 Dec, policy day 30",
        "就诊登记 · 12 月 30 日，保单第 30 天"
      ],
      [
        "Cover schedule · routine from 31 Dec, day 31",
        "保障表 · 普通门诊从 12 月 31 日起保，当天是保单第 31 天"
      ],
      [
        "Yellow copy · accepted 30 Dec",
        "黄色第二联 · 12 月 30 日收件"
      ],
      [
        "System log · first available on 4 Jan",
        "系统记录 · 1 月 4 日起能查到材料"
      ]
    ],
    "why": [
      "The visit record shows Mei saw the doctor on 30 Dec. Cover began on 31 Dec. The yellow copy only shows when she handed in the papers.",
      "就诊登记写着 12 月 30 日看病，保障表写着 31 日起才保。黄联上也是 30 日，那是交材料的日子。"
    ]
  },
  // File 10
  {
    "q": [
      "What condition did Han report when she took out the policy? Was this $95 visit related to it?",
      "齐涵投保时填过什么病史？这次花了 $95 看病，跟以前的病有关吗？"
    ],
    "docs": [
      [
        "Signed declaration · Han had Kora before she took out the policy",
        "签字告知书 · 投保前患有柯拉症"
      ],
      [
        "Clinical opinion H10 · unrelated to Kora",
        "临床复核意见 H10 · 与柯拉症无关"
      ],
      [
        "Receipt H10 · $95 paid",
        "收据 H10 · 已付 $95"
      ],
      [
        "Plan rules · what the first year excludes",
        "保障表 · 第一年哪些费用不赔"
      ]
    ],
    "why": [
      "Han’s declaration gives her medical history. A clinical reviewer checked why she saw the doctor this time and found no link to Kora.",
      "齐涵签字的告知书上写着她得过柯拉症。复核员查过这次看病的原因，确认和柯拉症无关。"
    ]
  },
  // File 11
  {
    "q": [
      "What year did Ian see the doctor? How much could he still claim for that year?",
      "陈岩是哪一年看的病？那一年的报销额度还剩多少？"
    ],
    "docs": [
      [
        "Service bill I11 · 29 Dec 2026, $180",
        "诊疗单 I11 · 2026 年 12 月 29 日，$180"
      ],
      [
        "2026 closing balance · $65 available",
        "2026 年底剩余额度 · 可用 $65"
      ],
      [
        "Intake I11 · 5 Jan 2027",
        "收件单 I11 · 2027 年 1 月 5 日"
      ],
      [
        "2027 starting allowance · $500",
        "2027 年初可报销额度 · $500"
      ]
    ],
    "why": [
      "The bill dates the visit to December 2026. That year had $65 left. Filing in January doesn’t let Ian use the new year’s allowance.",
      "诊疗单上是 2026 年 12 月，那一年还剩 $65 可报销。即使到 1 月才交材料，这笔费用也不能用新一年的额度。"
    ]
  },
  // File 12
  {
    "q": [
      "Which records show the clinic cancelled Gu’s old invoice G8 and issued a new one?",
      "哪两份材料能证明诊所作废了李谷的旧发票 G8，又开了新发票？"
    ],
    "docs": [
      [
        "Void record G8 · P8, $220 cancelled",
        "作废记录 G8 · P8，$220 已撤销"
      ],
      [
        "Signed replacement G8-R · replaces G8, P3 $120",
        "签字确认的新发票 G8-R · 替换 G8，P3 收费 $120"
      ],
      [
        "Original G8 · P8, $220 billed",
        "原发票 G8 · P8，收费 $220"
      ],
      [
        "Unsigned correction · proposed P3",
        "未签字的更正草稿 · 拟改 P3"
      ]
    ],
    "why": [
      "The cancellation names G8. The signed new invoice says it replaces G8. A draft only shows what the clinic planned to change.",
      "作废记录写明旧发票 G8 已失效。签过字的新发票注明它替换了 G8。草稿只写了打算怎么改。"
    ]
  },
  // File 13
  {
    "q": [
      "What did the hospital charge Jun for the extra night? What does the reviewer still need?",
      "苏俊多住一晚，医院收了多少钱？复核员还缺哪份材料？"
    ],
    "docs": [
      [
        "Hospital receipt J13 · extra night $250",
        "医院收据 J13 · 多住一晚 $250"
      ],
      [
        "Review intake J13 · reason for extra night missing",
        "复核收件表 J13 · 缺少延长住院的原因说明"
      ],
      [
        "Admission order J13 · first night only",
        "入院单 J13 · 仅首晚"
      ],
      [
        "Ward tariff · $250 per night",
        "病房价目表 · 每晚 $250"
      ],
      [
        "Bed allocation · single room booked for 28 Dec",
        "床位分配单 · 12 月 28 日预留单间"
      ]
    ],
    "why": [
      "The receipt gives the actual charge. The reviewer’s checklist says the hospital still needs to explain why Jun stayed another night.",
      "收据上有实际收费。复核员的收件表写着，还缺医院说明为什么要多住一晚的记录。"
    ]
  },
  // File 14
  {
    "q": [
      "When did Kai’s old policy end? When did his new cover start?",
      "吴凯的旧保单保到哪一天？续保后从哪天开始保？"
    ],
    "docs": [
      [
        "Old certificate · through 31 Dec inclusive",
        "旧保单 · 保障到 12 月 31 日，含当天"
      ],
      [
        "Renewal endorsement · effective 1 Jan",
        "续保确认书 · 1 月 1 日起生效"
      ],
      [
        "Card printer · new card dated 2 Jan",
        "制卡记录 · 新卡印于 1 月 2 日"
      ],
      [
        "Dispatch list · renewal mailed 28 Dec",
        "寄件清单 · 12 月 28 日寄出续保文件"
      ],
      [
        "Clinic receipt · 1 Jan, $160",
        "诊所收据 · 1 月 1 日，$160"
      ]
    ],
    "why": [
      "The old policy covered 31 Dec and the renewal started on 1 Jan. That leaves no gap. Card and mailing dates don’t set the dates of cover.",
      "旧保单保到 12 月 31 日当天，新保单 1 月 1 日就生效了，中间没断。印卡和寄信的日期都不决定哪天起保。"
    ]
  },
  // File 15
  {
    "q": [
      "Why did Lu’s visit L15 need another check? What did the reviewer find?",
      "范露的就诊记录 L15 为什么要再查一遍？查出了什么？"
    ],
    "docs": [
      [
        "Alert L15 · clinic listed for extra checks",
        "提醒 L15 · 诊所在关注名单上，要再查一次"
      ],
      [
        "Signed check L15 · visit, code and $70 receipt match",
        "核验签字单 L15 · 就诊、代码及 $70 收据相符"
      ],
      [
        "Assignment L15 · reviewer chosen",
        "工作安排 L15 · 已指定核查员"
      ],
      [
        "Clinic receipt L15 · $70 collected",
        "诊所收据 L15 · 已收 $70"
      ],
      [
        "Clinic notice · review scheduled next month",
        "诊所通知 · 下月安排机构复核"
      ]
    ],
    "why": [
      "The clinic was on a watch list. The reviewer signed off after matching Lu’s visit, service code and receipt. That check covers this visit alone.",
      "诊所在关注名单上，所以要多查一次。核查员签字确认，范露这次就诊的记录、收费代码和收据都对得上。这个结果只适用于这一次。"
    ]
  },
  // File 16
  {
    "q": [
      "Which two entries show what the hospital charged Bo for his room each night?",
      "哪两笔账能看出医院每晚向何博收了多少房费？"
    ],
    "docs": [
      [
        "Ward ledger · 21 Dec, room $160",
        "病房台账 · 12 月 21 日房费 $160"
      ],
      [
        "Ward ledger · 22 Dec, room $60",
        "病房台账 · 12 月 22 日房费 $60"
      ],
      [
        "Hospital services · bill $90",
        "医院服务账单 · $90"
      ],
      [
        "Room certificate · $100 nightly maximum",
        "病房保障凭证 · 每晚上限 $100"
      ],
      [
        "Hospital cash benefit · $60 per night",
        "住院津贴 · 每晚 $60"
      ]
    ],
    "why": [
      "The hospital charged $160 the first night and $60 the second. The separate $60 nightly allowance happens to match the second night’s bill.",
      "头一晚房费 $160，第二晚 $60。住院津贴也是每晚 $60，碰巧跟第二晚房费一样。"
    ]
  },
  // File 17
  {
    "q": [
      "How much of Ren’s bill qualifies for cover? How much has the first insurer already paid?",
      "徐任这笔账里，有多少钱符合报销条件？第一家保险公司已经赔了多少？"
    ],
    "docs": [
      [
        "Final bill R17 · eligible $600",
        "结算单 R17 · 符合条件 $600"
      ],
      [
        "First insurer’s remittance R17 · $450 settled",
        "第一家保险公司汇款回单 R17 · 已赔 $450"
      ],
      [
        "Our estimate R17 · $300 if we paid alone",
        "我们的估算 R17 · 如果只由我们赔，可赔 $300"
      ],
      [
        "First insurer’s estimate R17 · $450 proposed",
        "第一家保险公司估算 R17 · 拟赔 $450"
      ],
      [
        "Transfer reference R17 · amount masked",
        "转账编号 R17 · 金额已隐去"
      ]
    ],
    "why": [
      "The bill shows $600 qualifies. The transfer receipt proves the first insurer paid $450. An estimate alone can’t prove money changed hands.",
      "结算单上有 $600 符合报销条件。汇款回单证明第一家保险公司已赔 $450。估得再准，也得看钱有没有付。"
    ]
  },
  // File 18
  {
    "q": [
      "What did Dong apply for? How many nights did he actually spend in hospital?",
      "余冬这次申请领什么钱？他在医院实际住了几晚？"
    ],
    "docs": [
      [
        "Signed application D18 · hospital cash",
        "签字申请 D18 · 住院津贴"
      ],
      [
        "Discharge register D18 · three nights",
        "出院登记 D18 · 住院三晚"
      ],
      [
        "Other insurer D18 · $500 reimbursed",
        "另一家保险公司结算单 D18 · 医疗费已赔 $500"
      ],
      [
        "Plan limit · up to two nights of hospital cash",
        "津贴上限 · 最多给两晚"
      ],
      [
        "Admission booking D18 · three nights planned",
        "入院预约 D18 · 计划住三晚"
      ]
    ],
    "why": [
      "Dong applied for a cash allowance. His discharge record shows three nights in hospital. His plan pays the allowance for up to two nights.",
      "余冬申请的是住院津贴。出院登记写着住了三晚，保单规定津贴最多给两晚。"
    ]
  },
  // File 19
  {
    "q": [
      "Did Jun need the extra night in hospital? How much of bill J13 was for his guest?",
      "苏俊有必要多住一晚吗？账单 J13 里收了多少陪护费？"
    ],
    "docs": [
      [
        "Independent opinion J13 · extension necessary",
        "独立复核意见 J13 · 延住确有必要"
      ],
      [
        "Itemised bill J13 · $250 includes $30 guest fee",
        "费用明细 J13 · $250 含 $30 陪护费"
      ],
      [
        "Original checklist J13 · stay note missing",
        "初审清单 J13 · 缺延住记录"
      ],
      [
        "Bank record J13 · $250 charged",
        "扣款记录 J13 · $250"
      ],
      [
        "Guest tariff · $30 if occupied",
        "陪护床价目表 · 使用时收 $30"
      ]
    ],
    "why": [
      "The independent reviewer confirmed Jun needed the extra night. The hospital bill shows it charged $30 for his guest. A price list alone can’t show that.",
      "独立复核员确认苏俊确实需要多住一晚。费用明细写明医院收了 $30 陪护费，单看价目表看不出有没有收。"
    ]
  },
  // File 20
  {
    "q": [
      "Which two records show that one item on Ian’s new bill has already been paid?",
      "要查陈岩新账单里哪一项已经赔过，该对照哪两份记录？"
    ],
    "docs": [
      [
        "Current statement · E9 $90, F4 $40",
        "本期明细 · E9 $90，F4 $40"
      ],
      [
        "Prior settlement · F4 paid $40",
        "前次结算 · F4 已赔 $40"
      ],
      [
        "Invoice cover · total $130",
        "发票首页 · 总计 $130"
      ],
      [
        "Earlier request · F4 claimed $40",
        "旧申请 · F4 申请 $40"
      ],
      [
        "Fee listing · F7 also $40",
        "收费表 · F7 同样收 $40"
      ]
    ],
    "why": [
      "Item F4 appears on the new bill and in a record of a completed payment. A request doesn’t prove payment. A matching price alone doesn’t identify the item.",
      "新账单和上次的赔款记录里都有 F4。申请过不等于赔过，价钱一样也不一定是同一项。"
    ]
  },
  // File 21
  {
    "q": [
      "What did the eight bills have in common? Did the first check explain why?",
      "八个人的账单有什么地方一样？头一次核查找到原因了吗？"
    ],
    "docs": [
      [
        "Comparison · eight members share bill number B8 and the same timestamp",
        "隐去姓名的对照表 · 八个人的票号都是 B8，开票时间也一样"
      ],
      [
        "First check · B8 cause unresolved",
        "初核单 · B8 原因待查"
      ],
      [
        "Single receipt · B8, one member",
        "单张收据 · B8，一名会员"
      ],
      [
        "Earlier alert L15 · one $70 visit verified",
        "旧预警 L15 · 一次 $70 就诊已核实"
      ],
      [
        "Upload log · eight files, no names or IDs",
        "上传记录 · 八份文件，没写是谁的"
      ]
    ],
    "why": [
      "The comparison shows eight different people with the same bill number and time. The first check couldn’t explain why. That alone tells us nothing about who was at fault.",
      "对照表显示八个人的账单上，票号和时间都一样。第一次核查还没找出原因，凭这一点不能断定谁有错。"
    ]
  },
  // File 22
  {
    "q": [
      "How many days apart were Mei’s E6 visits? How much of her deductible came out the first time?",
      "乔梅这轮治疗（E6）两次看病隔了几天？头一次已经扣了多少免赔额？"
    ],
    "docs": [
      [
        "Episode E6 · first visit 5 Jan, return 11 Jan",
        "诊疗周期 E6 · 1 月 5 日初诊，11 日复诊"
      ],
      [
        "First settlement E6 · full $50 deducted",
        "初诊结算 E6 · $50 已扣足"
      ],
      [
        "Benefit wording · $50 per episode",
        "条款 · 每周期免赔额 $50"
      ],
      [
        "Return receipt E6 · $180 collected",
        "复诊收据 E6 · 收取 $180"
      ],
      [
        "Routine visit · 2 Jan, $80 reimbursed",
        "常规门诊 · 1 月 2 日已报销 $80"
      ]
    ],
    "why": [
      "The E6 visits were six days apart. The first payment record shows the full $50 came out then. The visit on 2 Jan used a different benefit.",
      "这轮治疗两次看病隔了六天，初诊结算单显示 $50 免赔额已经扣足。1 月 2 日那次用的是另一项保障。"
    ]
  },
  // File 23
  {
    "q": [
      "How much was Kai’s bill after the discount? How much of his deductible was left?",
      "吴凯的账单打完折是多少钱？还有多少免赔额没扣？"
    ],
    "docs": [
      [
        "Signed final bill K23 · $500 less $100, due $400",
        "签字结算单 K23 · $500 减 $100，应付 $400"
      ],
      [
        "Current balance K23 · deductible left $40",
        "最新记录 K23 · 还要扣 $40 免赔额"
      ],
      [
        "Initial quote K23 · $500",
        "初始报价 K23 · $500"
      ],
      [
        "Clinic request K23 · waiver under consideration",
        "诊所申请 K23 · 减免待批"
      ],
      [
        "Benefit leaflet · limit $320",
        "保障折页 · 上限 $320"
      ]
    ],
    "why": [
      "The signed bill shows the clinic reduced the charge to $400. The latest account record shows $40 left to deduct. Check the limit after calculating the payment.",
      "签过字的账单上，费用已经减到 $400。账上还要扣 $40 免赔额。算完赔款再看有没有超过上限。"
    ]
  },
  // File 24
  {
    "q": [
      "Which policy year does the file show for Han’s visit H24? Does the clinic say why she came?",
      "齐涵这次就诊（H24）目前记在保单的第几年？诊所写明这次为什么看病了吗？"
    ],
    "docs": [
      [
        "Visit date on file H24 · 31 Dec, policy year one",
        "已登记的就诊日 H24 · 12 月 31 日，保单第一年"
      ],
      [
        "Clinic note H24 · prior Kora, visit reason blank",
        "诊所记录 H24 · 既往柯拉症，就诊原因空白"
      ],
      [
        "Earlier opinion H10 · $95 visit unrelated",
        "旧意见 H10 · $95 就诊无关"
      ],
      [
        "Policy rule · no cover for Kora visits in year one",
        "保单条款 · 第一年不赔与柯拉症有关的就诊费用"
      ],
      [
        "History index · Kora folder, no visit ID",
        "病史索引 · 柯拉症档案，无就诊编号"
      ]
    ],
    "why": [
      "The file lists 31 Dec, in year one. The clinic mentions Kora but leaves the reason for this visit blank. The earlier review only covered the $95 visit.",
      "档案里的就诊日是 12 月 31 日，算在保单第一年。诊所提到柯拉症，却没写这次来看什么病。上次只查过花了 $95 的那次。"
    ]
  },
  // File 25
  {
    "q": [
      "Which two records show that the doctor issued Yan’s referral before she saw the specialist?",
      "哪两份原始记录能证明，医生先开了转诊单，罗燕才去看专科？"
    ],
    "docs": [
      [
        "Verified R-6 · signed and issued 15 Dec",
        "转诊单 R-6 · 诊所核实，12 月 15 日签发"
      ],
      [
        "Specialist register · seen 17 Dec, $140",
        "专科登记 · 12 月 17 日就诊，$140"
      ],
      [
        "W-184 · R-6 accepted 4 Jan",
        "回执 W-184 · 1 月 4 日收 R-6"
      ],
      [
        "Clinic appointment · booked 14 Dec",
        "门诊预约 · 12 月 14 日办理预约"
      ],
      [
        "Copy of R-6 · printed 18 Dec",
        "R-6 副本 · 12 月 18 日打印"
      ],
      [
        "C17 index · R-6 linked 18 Jan",
        "C17 索引 · 1 月 18 日关联 R-6"
      ]
    ],
    "why": [
      "The doctor issued the referral on 15 Dec. Yan saw the specialist on 17 Dec. W-184 only shows when she handed in the papers.",
      "医生 12 月 15 日开了转诊单，罗燕 17 日去看的专科。回执 W-184 只能证明她什么时候交的材料。"
    ]
  },
  // File 26
  {
    "q": [
      "Which signed records show Dong saw the doctor twice and tell you which visit was paid for?",
      "哪两份签字记录能证明余冬看了两次病，还能看出哪一次已经赔过？"
    ],
    "docs": [
      [
        "Signed morning entry · 09:00, V1 paid $60",
        "上午签字记录 · 9 时，V1 已赔 $60"
      ],
      [
        "Signed afternoon entry · 15:00, V2 $75 held",
        "下午签字记录 · 15 时，V2 $75 待审"
      ],
      [
        "Duplicate alert · same day only",
        "重复预警 · 仅日期相同"
      ],
      [
        "Earlier portal log · one visit uploaded twice",
        "旧上传日志 · 一次就诊上传两遍"
      ],
      [
        "Unsigned estimate · V2 proposed $75",
        "未签字试算 · V2 拟赔 $75"
      ],
      [
        "Day summary · $135, statuses omitted",
        "日汇总 · $135，无付款状态"
      ]
    ],
    "why": [
      "V1 shows the morning visit was paid. V2 shows the afternoon visit is still waiting for review. Each visit has its own signed record.",
      "上午的 V1 已经赔了，下午的 V2 还在等审核。两次看病各有一份签过字的记录。"
    ]
  },
  // File 27
  {
    "q": [
      "How much did Ian receive for his December bill I11? How much can he use again for that year?",
      "陈岩 12 月的账单 I11 已经赔了多少？账改好后，那一年又有多少额度可以用了？"
    ],
    "docs": [
      [
        "Payment register I11 · Dec bill $180, paid $65",
        "赔款登记 I11 · 12 月费用 $180，已赔 $65"
      ],
      [
        "Account correction · E9 removed from 2026, $90 available again",
        "更正记录 · E9 不再占用 2026 年的额度，已补回 $90"
      ],
      [
        "Balance before I11 · $65 available",
        "I11 审理前余额 · $65 可用"
      ],
      [
        "2027 opening balance · $500",
        "2027 年初额度 · $500"
      ],
      [
        "Draft report · proposed change to E9",
        "审计草稿 · 建议调整 E9 占用的额度"
      ],
      [
        "January settlement E9 · $90 paid",
        "1 月 E9 结算 · 已赔 $90"
      ]
    ],
    "why": [
      "Ian already received $65 for December. The correction put $90 back into his 2026 allowance. The January payment for E9 covered a different bill.",
      "陈岩 12 月那笔已经赔了 $65。账改好后，2026 年的报销额度补回了 $90。1 月赔的检查费 E9 是另一笔账。"
    ]
  },
  // File 28
  {
    "q": [
      "After the correction, which policy year covers Han’s visit H24? Was it related to Kora?",
      "日期改好后，齐涵这次就诊（H24）算在保单第几年？这次看病跟柯拉症有关吗？"
    ],
    "docs": [
      [
        "Verified correction H24 · 1 Jan, first day of year two",
        "核实后更正的就诊日 H24 · 1 月 1 日，保单第二年第一天"
      ],
      [
        "Clinical finding H24 · $210 visit linked to Kora",
        "临床结论 H24 · $210 就诊与柯拉症有关"
      ],
      [
        "Original register H24 · 31 Dec, superseded",
        "原登记 H24 · 12 月 31 日，已更正"
      ],
      [
        "Booking slip H24 · appointment booked 31 Dec",
        "预约单 H24 · 12 月 31 日办理预约"
      ],
      [
        "Original bill H24 · prior Kora only",
        "原账单 H24 · 仅提既往柯拉症"
      ],
      [
        "Appeal stamp · filed during year two",
        "申诉章 · 第二年收到申诉"
      ]
    ],
    "why": [
      "The corrected record puts the visit on 1 Jan, the first day of year two. The reviewer confirmed a link to Kora. The appeal stamp only dates the appeal.",
      "更正后，就诊日是 1 月 1 日，正好是保单第二年的头一天。复核员确认这次就诊与柯拉症有关。申诉章只说明哪天收到申诉。"
    ]
  },
  // File 29
  {
    "q": [
      "Which records show that none of the clinics on Ren’s plan could see him when he needed care?",
      "哪两份记录能证明，徐任看病的时候，没有一家定点诊所能接诊？"
    ],
    "docs": [
      [
        "18 Jan network log · both clinics closed from noon, no alternative through 18:00",
        "1 月 18 日接诊记录 · 两家定点诊所中午起关闭，至 18 时没有别的定点诊所能接诊"
      ],
      [
        "18 Jan outside register · seen 15:00, $200",
        "1 月 18 日非定点诊所登记 · 15 时就诊，$200"
      ],
      [
        "Electrical notice · possible repairs from noon",
        "电气通知 · 中午起可能检修"
      ],
      [
        "Booking request · slot sought at 10:00",
        "预约申请 · 请求 10 时号源"
      ],
      [
        "5 Jan receipt · outside visit $150",
        "1 月 5 日收据 · 非定点诊所看病 $150"
      ],
      [
        "Card terminal · $200 processed 15:30",
        "刷卡机 · 15 时 30 分扣款 $200"
      ]
    ],
    "why": [
      "Ren saw the doctor at 15:00. Both clinics had closed at noon and no other clinic on his plan was available. Booking and card payment times don’t tell us when he saw the doctor.",
      "徐任下午 3 点看病。两家定点诊所中午就关了，当时也没有别的定点诊所可去。预约和刷卡的时间都不能当作就诊时间。"
    ]
  },
  // File 30
  {
    "q": [
      "Was Jun admitted as an emergency? Has a reviewer confirmed that he needed to stay in hospital?",
      "苏俊这次是急诊入院吗？复核员确认他当时需要住院了吗？"
    ],
    "docs": [
      [
        "Admission certificate J30 · emergency verified",
        "入院证明 J30 · 急诊已核实"
      ],
      [
        "Clinical register J30 · necessity finding pending",
        "住院复核记录 J30 · 是否需要住院，尚无结论"
      ],
      [
        "Authorisation record J30 · no prior approval",
        "授权记录 J30 · 未事先获批"
      ],
      [
        "Review J13 · extra night approved",
        "复核 J13 · 延住获批"
      ],
      [
        "Hospital invoice J30 · $300 charged",
        "医院发票 J30 · 收取 $300"
      ],
      [
        "Call log J30 · reviewer contacted",
        "通话记录 J30 · 已联系复核员"
      ]
    ],
    "why": [
      "The hospital confirmed an emergency. The reviewer hasn’t yet decided whether Jun needed to stay. The earlier review was for a different hospital stay.",
      "医院确认是急诊入院。至于当时是不是非住院不可，复核员还没给意见。上次的复核说的是另一次住院。"
    ]
  },
  // File 31
  {
    "q": [
      "Which records show the result for Lu’s bill and how many other bills still need checking?",
      "范露这张账单查得怎么样了？还有几张没查完？哪两份记录能看出来？"
    ],
    "docs": [
      [
        "Signed match B8 · Lu’s $110 tied to unique visit L31",
        "签字核验 B8 · 范露 $110 对应唯一就诊 L31"
      ],
      [
        "Open inventory B8 · seven bills still to check",
        "待查清单 B8 · 另七张还要逐一核对"
      ],
      [
        "File check · bill number and time repeated",
        "导出文件检查 · 票号和时间重复"
      ],
      [
        "First comparison · all eight bills show the same number and time",
        "初次对照 · 八张账单的票号和时间一样"
      ],
      [
        "Clinic invoice B8 · $110 billed",
        "诊所发票 B8 · 收费 $110"
      ],
      [
        "Previous check L15 · $70 confirmed",
        "上次核查 L15 · $70 已核实"
      ]
    ],
    "why": [
      "The signed check confirms Lu’s bill. Seven others still need separate checks, even though the same software error affected all eight bills.",
      "签过字的核查单只确认了范露这一笔。虽然八张账单都遇到了同一个软件问题，另外七张仍要一张张查。"
    ]
  },
  // File 32
  {
    "q": [
      "Which two records show what to subtract from Mei’s bill before you take off her deductible?",
      "算乔梅的赔款时，扣免赔额之前还要先减掉哪两笔钱？选出能证明这两笔金额的单据。"
    ],
    "docs": [
      [
        "Signed bill · $600 includes $50 guest fee",
        "签字明细 · $600 含 $50 陪护费"
      ],
      [
        "Other plan remittance · $100 paid towards care",
        "另一份保单的汇款回单 · 医疗费已赔 $100"
      ],
      [
        "Our ledger · deductible $50 due",
        "本保单台账 · 尚须扣除免赔额 $50"
      ],
      [
        "Annual limit · $340 available",
        "年度额度 · 尚余 $340"
      ],
      [
        "Other plan’s draft · $100 proposed",
        "另一份保单的赔款草稿 · 拟赔 $100"
      ],
      [
        "Guest bed request · price omitted",
        "陪护床申请 · 未列价格"
      ]
    ],
    "why": [
      "The bill includes a $50 guest fee. Another plan already paid $100 towards medical care. Subtract both first, then take off the separate $50 deductible.",
      "账单里有 $50 陪护费，另一份保单已经赔了 $100 医疗费。先减掉这两笔，再扣这份保单的 $50 免赔额。"
    ]
  }
]

const PUZZLES = [
  {
    "q": [
      "Which two records from the clinic would show what Lin paid $320 for?",
      "要查清陶琳付的 $320 都花在哪些项目上，该请诊所收费员发来哪两份材料？"
    ],
    "docs": [
      [
        "Itemised clinic bill with a transaction reference",
        "诊所费用明细单，列有交易编号"
      ],
      [
        "Payment receipt for $320 with the same reference",
        "$320 的付款收据，交易编号相同"
      ],
      [
        "Clinic price list showing January’s fees by service",
        "诊所 1 月价目表，列有各项服务的收费标准"
      ],
      [
        "Appointment confirmation with the estimated cost",
        "预约确认单，列有预计费用"
      ]
    ],
    "why": [
      "The bill lists the services Lin received. The receipt links her payment to that bill by reference number. A price list or estimate only shows what she might have paid.",
      "明细单列出陶琳实际做了哪些项目，收据上的交易编号能对上这笔账。价目表和预估费用只能说明她可能要付多少钱。"
    ]
  },
  {
    "q": [
      "When did the counter accept Mei’s packet W-092? When could staff first find it in the system?",
      "指定柜台哪天收下了乔梅的材料 W-092？工作人员从哪天起能在系统里查到它？"
    ],
    "docs": [
      [
        "Authorised counter stub · W-092 stamped on 4 Jan",
        "指定柜台存根 · W-092，1 月 4 日盖章"
      ],
      [
        "Index log · W-092 first searchable on 7 Jan",
        "系统录入日志 · W-092 从 1 月 7 日起可查"
      ],
      [
        "Clinic receipt · W-092, visit on 2 Jan",
        "诊疗收据 · W-092，1 月 2 日就诊"
      ],
      [
        "Print log · confirmation for W-092 printed on 7 Jan",
        "打印记录 · W-092 的确认单于 1 月 7 日打印"
      ]
    ],
    "why": [
      "The stamp shows Mei handed in W-092 on 4 Jan. The index log shows staff could first find it on 7 Jan. The print date alone can’t tell you that.",
      "收件章证明柜台 1 月 4 日收到了 W-092，录入日志显示 7 日起才查得到。光看确认单的打印日期，无法确定是哪天录入的。"
    ]
  },
  {
    "q": [
      "Ada is checking every counter. Which two lists will help her find the packets received on 4 Jan that still had no matching claim at closing time on 7 Jan?",
      "纪安要查所有柜台 1 月 4 日收的材料。到 7 日收市，还有哪些没找到对应的理赔案？该对照哪两张表？"
    ],
    "docs": [
      [
        "Complete register · 4 Jan, all counters, all packet IDs received",
        "1 月 4 日收件簿 · 全部柜台收到的所有材料编号"
      ],
      [
        "Linked IDs by 7 Jan close · 4 Jan packets from all counters",
        "1 月 7 日收市汇总 · 全部柜台 4 日收的材料中，已对上理赔案的编号"
      ],
      [
        "7 Jan log · all counters, IDs linked that day only",
        "1 月 7 日记录 · 全部柜台，仅当天对上理赔案的编号"
      ],
      [
        "Upstairs counter only · 4 Jan packet IDs still unlinked",
        "楼上柜台收件簿 · 仅楼上 1 月 4 日收件中还没对上理赔案的编号"
      ]
    ],
    "why": [
      "Start with every number in the 4 Jan register. Cross off the ones matched to claims by closing on 7 Jan. Those left are the ones to check. The daily log misses earlier matches.",
      "把 1 月 4 日所有柜台收到的材料编号列出来。到 7 日收市，凡是找到对应理赔案的都划掉。剩下的就是要查的。只看 7 日当天的记录会漏掉前几天已经对上的。"
    ]
  },
  {
    "q": [
      "Did box C17 arrive with its original seal unbroken? Which two records can tell you?",
      "C17 箱送到接收站时，原来的封条还完好吗？该核对哪两份记录？"
    ],
    "docs": [
      [
        "Sealed dispatch list · box C17 left with seal 405",
        "交运单 · C17 箱发出时贴有 405 号封条"
      ],
      [
        "Depot log · countersigned C17 entry, seal 405 intact",
        "接收站签收单 · 双方签字确认 C17 箱的 405 号封条完好"
      ],
      [
        "Van schedule · box C17 due to go to the depot",
        "派车单 · 计划把 C17 运到接收站"
      ],
      [
        "Blank report form in the exception tray marked C17",
        "标着 C17 的异常件托盘里的一张空白登记表"
      ]
    ],
    "why": [
      "The sender recorded seal 405 on box C17. Both sides signed to confirm that seal 405 was intact on arrival. To see what was packed inside, check the contents list.",
      "发货时，C17 箱贴的是 405 号封条。双方签字确认，送到时这张封条完好。至于箱里装了什么，还得看装箱清单。"
    ]
  },
  {
    "q": [
      "Without opening box C17, which records link it to the referral Yan handed in?",
      "先不开箱。哪两份记录能把罗燕交的转诊单和 C17 这箱材料联系起来？"
    ],
    "docs": [
      [
        "Yan’s counter copy · receipt W-184 lists referral R-6",
        "罗燕的柜台回执 · W-184 上列有转诊单 R-6"
      ],
      [
        "Countersigned manifest for C17 · lists W-184 with R-6",
        "双方签字的装箱清单 · C17 中的 W-184 列有附件 R-6"
      ],
      [
        "Weighing slip · box C17 contains 17 packets",
        "交运称重单 · C17 共装了 17 份材料"
      ],
      [
        "Specialist’s note · mentions a referral, no packet ID",
        "专科就诊记录 · 提到转诊，没写收件编号"
      ]
    ],
    "why": [
      "Both records list packet W-184 and referral R-6. The authorised records team now knows where to look. They still need to find the referral and verify it with the issuing clinic.",
      "收件编号 W-184 和转诊单编号 R-6 都对得上。获授权的档案组知道该去哪儿找了。找到转诊单后，还得向签发这张单子的诊所核实。"
    ]
  },
  {
    "q": [
      "Lu’s clinic sent eight bills marked B8. Which records show the original numbers and times and tell you which saved version repeated them?",
      "范露这组账单的票号全是 B8。哪两份记录能查到原来的票号和时间，还能看出诊所把账单存成文件时，哪一版出了错？"
    ],
    "docs": [
      [
        "Visit register · rows 41–48, eight unique source pairs (ID and time)",
        "原始就诊簿 · 第 41 至 48 行，八组票号和时间各不相同"
      ],
      [
        "Versioned export · rows 41–48. v2 had eight different pairs. v3 repeated B8 at 09:14.",
        "导出表对照 · 第 41 至 48 行，v2 有八组不同的票号和时间，v3 全是 B8、09:14"
      ],
      [
        "Visit register · rows 31–38, eight different pairs (ID and time)",
        "原始就诊簿 · 第 31 至 38 行，八组票号和时间各不相同"
      ],
      [
        "Printed bills · rows 41–48 all show B8 at 09:14, no version shown",
        "账单打印件 · 第 41 至 48 行全是 B8、09:14，没写版本号"
      ]
    ],
    "why": [
      "Check rows 41–48 in the visit register and both files. Only v3 shows B8 at 09:14 on every row. Rows 31–38 are other visits. Each bill still needs its own check.",
      "把就诊簿的第 41 至 48 行跟两版文件对照。只有第 3 版每行都写着 B8、09:14。第 31 至 38 行是其他就诊记录。每张账单还要单独核实。"
    ]
  },
  {
    "q": [
      "Which two signed lists will help Sun check that someone takes over every unfinished task tomorrow?",
      "明天交接时，孙主任要逐项确认没办完的事由谁接手。该对照哪两份签过字的清单？"
    ],
    "docs": [
      [
        "Reconciled inventory · signed list of all open IDs at handover",
        "核对签字后的清单 · 交接时全部未结事项的编号"
      ],
      [
        "Successor receipt · accepted open IDs and their new owners",
        "接收组签收表 · 接手编号和每项的新负责人"
      ],
      [
        "Signed summary · total accepted by each team, no item IDs",
        "签字汇总表 · 各组接手的总数，没有逐项编号"
      ],
      [
        "Earlier receipt · yesterday’s accepted IDs and owners",
        "上次的签收表 · 昨天接手的事项编号和负责人"
      ]
    ],
    "why": [
      "Find a name on the new team’s receipt for every number on the handover list. If the team misses one task and counts another twice, the total still looks right. Yesterday’s list misses later changes.",
      "交接清单上的每个编号，都得在签收表上找到接手人的名字。漏一件再多算一件，总数照样对得上。昨天的表看不出后来的变动。"
    ]
  }
]
if (typeof module !== 'undefined') module.exports = {PAPERS,PUZZLES}
