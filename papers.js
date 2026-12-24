'use strict'
// Each record is a translated pair. Indices 0 and 1 together satisfy
// the question. The engine shuffles their display order per run.
const PAPERS = [
  null, null, null, null,
  // File 05
  {
    "q": [
      "What shows Lin’s eligible cost and remaining deductible?",
      "哪两份材料能确认陶琳可报销的费用和剩余免赔额？"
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
      "The debit shows a total. The clinic’s lines and current balance establish the calculation.",
      "凭条只显示总额。要看诊所明细和当前免赔额余额，才能算出赔付基数。"
    ]
  },
  // File 06
  {
    "q": [
      "Which records prove Elm’s status and actual network access at 10:00?",
      "哪两份记录能证实榆树诊所是否在网，以及 10 时网内能否接诊？"
    ],
    "docs": [
      [
        "5 Jan plan directory · Elm outside Ren’s network",
        "1 月 5 日签约名录 · 榆树诊所不在徐任的网络内"
      ],
      [
        "5 Jan access log · both network clinics accepting patients from 09:00",
        "1 月 5 日接诊日志 · 两家签约诊所自 9 时起均正常接诊"
      ],
      [
        "5 Jan Elm receipt · $150 paid at 10:24",
        "1 月 5 日榆树诊所收据 · 10 时 24 分支付 $150"
      ],
      [
        "5 Jan duty rota · both clinics due to open 09:00",
        "1 月 5 日排班表 · 两家签约诊所计划 9 时开诊"
      ]
    ],
    "why": [
      "The directory gives network status. The log confirms actual access. A duty rota only tells us what was scheduled.",
      "名录确认是否签约，接诊日志确认实际接诊情况。排班表只说明计划开诊时间。"
    ]
  },
  // File 07
  {
    "q": [
      "What proves R-6 reached the counter but has no image linked to W-184?",
      "哪两份记录证明柜台收过 R-6，而 W-184 项下查无对应影像？"
    ],
    "docs": [
      [
        "Stamped W-184 · R-6 accepted 4 Jan",
        "盖章回执 W-184 · 1 月 4 日收 R-6"
      ],
      [
        "Image index W-184 · R-6 image missing",
        "影像索引 W-184 · 未匹配到 R-6"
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
      "The stamp proves receipt. A missing image proves a search gap. The paper could still be in records.",
      "收件章证明已收。影像检索无结果，只能说明系统查不到，纸件仍可能在档案中。"
    ]
  },
  // File 08
  {
    "q": [
      "Which originals disagree about Gu’s G8 service code?",
      "哪两份原始记录为李谷的 G8 就诊标了不同代码？"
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
      "Only the invoice and signed visit assign codes to G8. The table lists prices.",
      "收费表只能解释价格。只有发票和签字记录给 G8 指定了代码。"
    ]
  },
  // File 09
  {
    "q": [
      "Which records date the visit and the start of cover?",
      "要对照实际就诊日和常规保障首日，应查哪两份？"
    ],
    "docs": [
      [
        "Attendance · 30 Dec, policy day 30",
        "就诊登记 · 12 月 30 日，保单第 30 天"
      ],
      [
        "Cover schedule · routine from 31 Dec, day 31",
        "保障表 · 常规保障自 12 月 31 日即第 31 天起"
      ],
      [
        "Yellow copy · accepted 30 Dec",
        "黄色第二联 · 12 月 30 日收件"
      ],
      [
        "Index log · searchable 4 Jan",
        "索引日志 · 1 月 4 日可查"
      ]
    ],
    "why": [
      "Attendance dates care. The yellow copy dates delivery, coincidentally that same day.",
      "就诊登记证明何时看诊。黄联记的是交件，碰巧也在这一天。"
    ]
  },
  // File 10
  {
    "q": [
      "What documents Han’s prior condition and its relation to this $95 visit?",
      "哪两份记录说明齐涵投保前申报的病史及其与本次 $95 就诊的关系？"
    ],
    "docs": [
      [
        "Signed declaration · prior Kora",
        "签字告知书 · 既往柯拉症"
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
        "Plan schedule · first-year exclusion",
        "保障表 · 首年除外条款"
      ]
    ],
    "why": [
      "The declaration gives the history. A qualified reviewer assessed this visit. The clause alone cannot determine a link.",
      "告知书载明病史，本次关联由有资质的复核员判断。条款本身不能代为判断。"
    ]
  },
  // File 11
  {
    "q": [
      "Which records show Ian’s service date and that year’s balance?",
      "哪两份材料能确定陈岩就诊所属年度及当下可用余额？"
    ],
    "docs": [
      [
        "Service bill I11 · 29 Dec 2026, $180",
        "诊疗单 I11 · 2026 年 12 月 29 日，$180"
      ],
      [
        "2026 closing ledger · $65 available",
        "2026 年末台账 · 可用 $65"
      ],
      [
        "Intake I11 · 5 Jan 2027",
        "收件单 I11 · 2027 年 1 月 5 日"
      ],
      [
        "2027 opening ledger · $500",
        "2027 年初台账 · $500"
      ]
    ],
    "why": [
      "Match the service bill to its own year. A later filing date does not renew an older bill’s allowance.",
      "按诊疗单找到对应年度。晚交件不会让旧账单获得新额度。"
    ]
  },
  // File 12
  {
    "q": [
      "What cancels G8 and authorises its replacement?",
      "哪两份正式材料能确认李谷原票作废并已正式重开？"
    ],
    "docs": [
      [
        "Void record G8 · P8, $220 cancelled",
        "作废记录 G8 · P8，$220 已撤销"
      ],
      [
        "Signed replacement G8-R · replaces G8, P3 $120",
        "签字重开票 G8-R · 替换 G8，P3 $120"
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
      "The cancellation retires G8. The signed correction names the bill it replaces. A draft cannot do that work.",
      "作废记录使 G8 失效。签字重开票注明替换哪一张，未签字的草稿不能作准。"
    ]
  },
  // File 13
  {
    "q": [
      "What confirms Jun’s extra charge and identifies the missing evidence?",
      "哪两份记录能证明苏俊的实际延住费用并指出送审缺件？"
    ],
    "docs": [
      [
        "Hospital receipt J13 · extra night $250",
        "医院收据 J13 · 延住一晚 $250"
      ],
      [
        "Review intake J13 · extension note missing",
        "复核收件表 J13 · 缺延住记录"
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
      "Only a posted receipt proves the charge. Check the receiving file itself to see what is still missing.",
      "收据能证明实际收费。要确认还缺什么，须查送审收件表。"
    ]
  },
  // File 14
  {
    "q": [
      "Which contract documents establish continuity at Kai’s renewal?",
      "哪两份合同文件能确定吴凯跨年保障是否连续？"
    ],
    "docs": [
      [
        "Old certificate · through 31 Dec inclusive",
        "旧保险凭证 · 有效至 12 月 31 日当日"
      ],
      [
        "Renewal endorsement · effective 1 Jan",
        "续保批单 · 1 月 1 日起生效"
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
      "Read the old expiry and the new effective date together. Printing and posting dates do not define cover.",
      "把原保障截止日和新保障生效日对起来看。印卡和寄件日期不决定保障期限。"
    ]
  },
  // File 15
  {
    "q": [
      "What triggered L15 verification and how did it end?",
      "哪两份记录能说明范露的 L15 为何须加验，以及核验是否通过？"
    ],
    "docs": [
      [
        "Alert L15 · listed provider, verify again",
        "预警 L15 · 关注机构，须加验"
      ],
      [
        "Signed check L15 · visit, code and $70 receipt match",
        "核验签字单 L15 · 就诊、代码及 $70 收据相符"
      ],
      [
        "Assignment L15 · reviewer allocated",
        "派工单 L15 · 已分配核验员"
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
      "The alert defines the task. The signed check shows its result for this visit alone.",
      "预警提出核验要求，签字单只说明本次就诊的核验结果。"
    ]
  },
  // File 16
  {
    "q": [
      "Which original postings show Bo’s actual charge each night?",
      "哪两笔原始房费记录能直接看出何博每晚的实际收费？"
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
        "Cash schedule · $60 per night",
        "津贴表 · 每晚 $60"
      ]
    ],
    "why": [
      "Each ledger entry shows an actual room charge. The $60 allowance belongs to the other benefit even though one charge matches it.",
      "两笔台账各记一晚实际房费。津贴恰好也是 $60，属于另一项保障。"
    ]
  },
  // File 17
  {
    "q": [
      "What verifies Ren’s eligible cost and the first insurer’s actual transfer?",
      "哪两份记录确认徐任的合资格费用和首家保险公司的实付金额？"
    ],
    "docs": [
      [
        "Final bill R17 · eligible $600",
        "结算单 R17 · 符合条件 $600"
      ],
      [
        "First payer remittance R17 · $450 settled",
        "首家汇款回单 R17 · 已付 $450"
      ],
      [
        "Our estimate R17 · $300 as sole payer",
        "本方测算 R17 · 单独赔付时 $300"
      ],
      [
        "First payer offer R17 · $450 proposed",
        "首家预估 R17 · 拟赔 $450"
      ],
      [
        "Transfer reference R17 · amount masked",
        "转账编号 R17 · 金额已隐去"
      ]
    ],
    "why": [
      "Use the bill and completed transfer. Even an accurate estimate remains an estimate.",
      "看符合条件的账单和已完成的汇款。预估即使与实付一致，仍不能证明已付款。"
    ]
  },
  // File 18
  {
    "q": [
      "Which records show Dong’s chosen benefit and actual stay?",
      "哪两份材料能确定余冬申请的保障和实际住院晚数？"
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
        "Other payer D18 · $500 reimbursed",
        "他保结算 D18 · 医疗费已赔 $500"
      ],
      [
        "Plan maximum · two nights of cash",
        "保障上限 · 两晚津贴"
      ],
      [
        "Admission booking D18 · three nights planned",
        "入院预约 D18 · 计划住三晚"
      ]
    ],
    "why": [
      "His application selects cash. Count verified nights before applying the contractual limit.",
      "从申请看出要领津贴，从病房登记核实晚数。核清实际晚数后才用条款上限。"
    ]
  },
  // File 19
  {
    "q": [
      "What confirms the clinical finding and guest charge for J13?",
      "哪两份记录能同时核实苏俊延住的临床复核结论和陪护费用？"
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
      "The opinion clears the stay. The itemisation confirms an actual guest charge.",
      "复核意见回答延住问题。明细证明账单中确实收了陪护费。"
    ]
  },
  // File 20
  {
    "q": [
      "Which records match a current invoice line to a previous payment?",
      "哪两份材料能把陈岩新账单上的具体项目与一笔旧赔款对应起来？"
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
      "Match the same line ID to a settled payment. A request or another fee of equal value is insufficient.",
      "按相同项目编号找到已支付的记录。仅有申请或金额相同的其他项目都不够。"
    ]
  },
  // File 21
  {
    "q": [
      "What shows both a cross-member pattern and the initial finding?",
      "哪两份记录能看出跨会员的异常规律和初核进度？"
    ],
    "docs": [
      [
        "Masked comparison · eight members, identical ID B8 and timestamp",
        "脱敏比对表 · 八名会员的编号 B8 和时间戳相同"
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
        "Upload log · eight files, identities omitted",
        "上传日志 · 八份文件，无身份字段"
      ]
    ],
    "why": [
      "Only the comparison shows distinct members. The first check leaves cause open. No individual finding follows from this alone.",
      "比对表才显示涉及不同会员。初核未查明原因，不能据此对个人下结论。"
    ]
  },
  // File 22
  {
    "q": [
      "What establishes the E6 visit interval and deductible already taken?",
      "哪两份记录说明乔梅 E6 两次就诊间隔以及免赔额扣除情况？"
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
      "Use dates and settlement within E6. The 2 Jan visit drew on a separate benefit.",
      "按 E6 内的两个日期和初诊结算核对。1 月 2 日用的是另一项保障。"
    ]
  },
  // File 23
  {
    "q": [
      "What confirms how much Kai owes and the remaining deductible?",
      "哪两份材料能确认吴凯减免后的应付金额和剩余免赔额？"
    ],
    "docs": [
      [
        "Signed final bill K23 · $500 less $100, due $400",
        "签字结算单 K23 · $500 减 $100，应付 $400"
      ],
      [
        "Current ledger K23 · deductible left $40",
        "当前台账 K23 · 尚余免赔额 $40"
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
      "The signed bill settles the waiver. The ledger supplies the current deduction. The limit applies later.",
      "减免以签字结算单为准，当前应扣金额看台账。上限留到最后判断。"
    ]
  },
  // File 24
  {
    "q": [
      "What shows H24’s recorded year and unresolved clinical question?",
      "哪两份材料说明齐涵 H24 当前登记的保单年度和未解的临床问题？"
    ],
    "docs": [
      [
        "Intake record H24 · 31 Dec, year one",
        "收件登记 H24 · 12 月 31 日，首年"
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
        "Policy extract · exclude linked visits in year one",
        "条款摘录 · 首年相关就诊除外"
      ],
      [
        "History index · Kora folder, no visit ID",
        "病史索引 · 柯拉症档案，无就诊编号"
      ]
    ],
    "why": [
      "Use this intake entry and this clinic note. Neither the policy wording nor an earlier review tells you why Han came this time.",
      "对照本笔登记和诊所记录。条款与过去的复核都不能说明本次就诊原因。"
    ]
  },
  // File 25
  {
    "q": [
      "Which originals show Yan’s referral predated the specialist visit?",
      "哪两份原始材料能证明罗燕的转诊单早于专科就诊签发？"
    ],
    "docs": [
      [
        "Verified R-6 · signed and issued 15 Dec",
        "转诊单 R-6 · 核实于 12 月 15 日签发"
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
      "Issue on 15 Dec precedes care on 17 Dec. Booking and printing dates cannot prove that. W-184 answers only the delivery question.",
      "15 日签发，17 日就诊。预约日和打印日不能证明先后。W-184 只能证明交件时间。"
    ]
  },
  // File 26
  {
    "q": [
      "Which signed entries distinguish Dong’s visits and show payment status?",
      "哪两份签字记录能区分余冬的两次就诊并显示哪一次已赔？"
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
      "The earlier retry involved one visit. Signed entries V1 and V2 establish two.",
      "分开看 V1 和 V2。过去的上传重试只有一次就诊，这里两次都有独立签字记录。"
    ]
  },
  // File 27
  {
    "q": [
      "What confirms the original I11 payment and restored yearly balance?",
      "哪两笔记录说明 I11 之前赔了多少，同一就诊年度又恢复了多少额度？"
    ],
    "docs": [
      [
        "Payment register I11 · Dec bill $180, paid $65",
        "赔款登记 I11 · 12 月费用 $180，已赔 $65"
      ],
      [
        "Posted correction · E9 reservation released to 2026, $90",
        "已入账更正 · 释放 E9 预留，2026 年恢复 $90"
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
        "Audit draft · E9 adjustment proposed",
        "审计草稿 · 拟调整 E9 预留"
      ],
      [
        "January settlement E9 · $90 paid",
        "1 月 E9 结算 · 已赔 $90"
      ]
    ],
    "why": [
      "Only the posted correction frees old-year capacity. The January E9 payment is for a different service. Preserve the $65 already paid.",
      "已入账的更正才释放上年额度。1 月 E9 赔款对应另一项服务，原已付 $65 保持不变。"
    ]
  },
  // File 28
  {
    "q": [
      "What settles H24’s corrected service year and Kora link?",
      "哪两份新结论能同时确认 H24 更正后的就诊年度和柯拉症关联？"
    ],
    "docs": [
      [
        "Verified appeal correction H24 · 1 Jan, first day of year two",
        "申诉核验更正 H24 · 1 月 1 日，第二年首日"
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
      "The verified correction dates this service. The qualified reviewer establishes its link. The appeal stamp dates only the appeal.",
      "核验更正确定本次就诊日期，专业复核确认关联。申诉章只能证明申诉时间。"
    ]
  },
  // File 29
  {
    "q": [
      "What proves Ren couldn’t access network care at his visit time?",
      "哪两份记录能证明徐任实际就诊时网内服务确实中断？"
    ],
    "docs": [
      [
        "18 Jan network log · both clinics closed from noon, no alternative through 18:00",
        "1 月 18 日网络日志 · 两家中午起关闭，至 18 时无替代"
      ],
      [
        "18 Jan outside register · seen 15:00, $200",
        "1 月 18 日网外登记 · 15 时就诊，$200"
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
        "1 月 5 日收据 · 网外门诊 $150"
      ],
      [
        "Card terminal · $200 processed 15:30",
        "刷卡机 · 15 时 30 分扣款 $200"
      ]
    ],
    "why": [
      "Check actual access when care took place. Booking and card times cannot establish attendance.",
      "看实际就诊时是否关闭且无替代。预约和稍后刷卡的时间都不能代替就诊时间。"
    ]
  },
  // File 30
  {
    "q": [
      "What confirms Jun’s emergency admission and the status of the clinical review?",
      "哪两份记录说明 J30 是否属急诊，必要性复核进展如何？"
    ],
    "docs": [
      [
        "Admission certificate J30 · emergency verified",
        "入院证明 J30 · 急诊已核实"
      ],
      [
        "Clinical register J30 · necessity finding pending",
        "临床复核台账 J30 · 必要性待定"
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
      "The certificate activates the emergency provision. The clinical register still shows an open question. The prior finding belongs to a separate stay.",
      "入院证明支持急诊条款，临床台账仍有待决事项。旧结论对应另一次住院。"
    ]
  },
  // File 31
  {
    "q": [
      "Which audit entries identify Lu’s match and the seven outstanding checks?",
      "哪两份审计记录能确定范露通过独立核验的账单及其余七笔的状态？"
    ],
    "docs": [
      [
        "Signed match B8 · Lu’s $110 tied to unique visit L31",
        "签字核验 B8 · 范露 $110 对应唯一就诊 L31"
      ],
      [
        "Open inventory B8 · seven individual checks outstanding",
        "未结清单 B8 · 另七笔尚待逐笔核验"
      ],
      [
        "Export finding · repeated ID and timestamp",
        "导出核查 · 编号与时间戳重复"
      ],
      [
        "First comparison · eight identical field pairs",
        "初次比对 · 八组字段一致"
      ],
      [
        "Clinic invoice B8 · $110 billed",
        "诊所发票 B8 · 收费 $110"
      ],
      [
        "Provider check L15 · $70 cleared",
        "机构加验 L15 · $70 已核实"
      ]
    ],
    "why": [
      "The signed match clears one bill. The open inventory preserves seven individual checks. A common cause cannot decide them.",
      "签字核验只确认一笔。未结清单仍保留七笔独立核查，共同原因不能决定每一笔。"
    ]
  },
  // File 32
  {
    "q": [
      "Which records prove what comes off before Mei’s policy deductible?",
      "哪两份材料能证明扣乔梅本保单免赔额之前应先剔除的两笔费用？"
    ],
    "docs": [
      [
        "Signed bill · $600 includes $50 guest fee",
        "签字明细 · $600 含 $50 陪护费"
      ],
      [
        "Other plan remittance · $100 paid towards care",
        "他保汇款回单 · 医疗费用已赔 $100"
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
        "Other plan draft · $100 proposed",
        "他保草稿 · 拟赔 $100"
      ],
      [
        "Guest bed request · price omitted",
        "陪护床申请 · 未列价格"
      ]
    ],
    "why": [
      "The bill names the guest fee. The other plan confirms a settled payment. Our $50 deductible has its own ledger and comes next.",
      "账单列明陪护费，他保回单证实实际赔款。本保单 $50 免赔额另有台账，下一步才扣。"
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
      "Ada is checking all counters. Which lists show her every packet received on 4 Jan that still had no link to a claim by closing on 7 Jan?",
      "1 月 4 日收到的材料，哪些到 7 日收市还没关联到理赔案？纪安要查遍所有柜台，该对照哪两张表？"
    ],
    "docs": [
      [
        "Complete register · 4 Jan, all counters, all packet IDs received",
        "1 月 4 日收件簿 · 全部柜台收到的所有材料编号"
      ],
      [
        "Linked IDs by 7 Jan close · 4 Jan packets from all counters",
        "1 月 7 日收市汇总 · 全部柜台 4 日收件中截至此时已关联的编号"
      ],
      [
        "7 Jan log · all counters, IDs linked that day only",
        "1 月 7 日操作日志 · 全部柜台，仅当天完成关联的编号"
      ],
      [
        "Upstairs counter only · 4 Jan packet IDs still unlinked",
        "楼上柜台收件簿 · 本柜台 1 月 4 日收件中尚未关联的编号"
      ]
    ],
    "why": [
      "Start with every packet ID received on 4 Jan. Cross off each ID linked by the end of 7 Jan. The daily log misses earlier links. The upstairs list leaves out the other counters.",
      "从 1 月 4 日的全部收件编号里，划掉截至 7 日收市已关联的编号，剩下的就是要找的。只看 7 日的日志会漏掉前几天的操作，楼上的收件簿又只管一个柜台。"
    ]
  },
  {
    "q": [
      "Which records show whether box C17 reached the depot with its original seal intact?",
      "C17 送到接收站时，原来的封签还完好吗？核对哪两份记录能确认？"
    ],
    "docs": [
      [
        "Sealed dispatch list · box C17 left with seal 405",
        "封箱交运单 · C17 发出时贴有 405 号封签"
      ],
      [
        "Depot log · countersigned C17 entry, seal 405 intact",
        "接收站签收单 · C17 有双方签名，405 号封签完好"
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
      "The depot recorded the same box and seal numbers as the sender. To identify the papers inside, you need the contents list. Neither record shows anyone’s intent.",
      "交运单和签收单上的箱号、封签号都对得上。要查里面有哪些材料，还得看装箱清单。至于漏报是无心还是有意，凭这两张单子还看不出来。"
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
      "Lu’s clinic sent eight bills marked B8. Which records show the original entries differed and identify the export version that repeated the number and time?",
      "范露那组账单上，B8 出现了八次。哪两份材料能证明原始记录各不相同，还能查出哪一版导出表重复了票号和时间？"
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
      "Compare rows 41–48 in the clinic register and both exports. Only v3 repeats B8 at 09:14. Rows 31–38 cover other visits. Each bill still needs to be checked against its own visit.",
      "对照诊所原始就诊簿和两版导出表的第 41 至 48 行，只有 v3 反复出现 B8、09:14。第 31 至 38 行是别的就诊记录。每张账单仍要跟对应的就诊记录逐一核对。"
    ]
  },
  {
    "q": [
      "At tomorrow’s handover, which signed records will show Sun who is taking over each open item?",
      "明天交接时，孙主任要确认每件未办完的事都有人接手。该核对哪两份签过字的记录？"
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
      "Match each ID on the handover list to a name on the new team’s receipt. A missing item and a duplicate can cancel out in the totals. Yesterday’s receipt misses later changes. Sun decides whether to close the old queue.",
      "按交接清单上的编号，逐项核对签收表上的负责人。漏掉一项又重复记一项，总数照样能对上。昨天的签收表看不出后来的变动。旧队列是否停用，由孙主任决定。"
    ]
  }
]
if (typeof module !== 'undefined') module.exports = {PAPERS,PUZZLES}
