'use strict'
// Bilingual, fictional files. All choices use the original, unshuffled index.
// Dates are the service date known at review, receipt of the relevant item,
// and the date that item became searchable. Missing index means unlocated.
// Links are human-readable, one-based prior file numbers.
const CASES = [
  // File 01
  {
    "avatar": 0,
    "cat": "pay",
    "title": [
      "Outpatient visit",
      "门诊就诊"
    ],
    "facts": [
      "Mei paid the clinic $80. You have her signed receipt. The waiting period was over by then, so this visit is covered. There’s nothing to subtract.",
      "乔梅看门诊花了 $80，签过字的收据就在这里。当时已经过了等待期，这笔费用可以报销，没有要扣的项目。"
    ],
    "rule": [
      "Pay back what the patient spent, up to $100.",
      "花了多少就报销多少，最多报销 $100。"
    ],
    "choices": [
      [
        "Pay $80",
        "赔付 $80"
      ],
      [
        "Pay $100",
        "赔付 $100"
      ],
      [
        "Request the receipt",
        "索取收据"
      ]
    ],
    "hint": [
      "Compare the receipt with the limit. Which is smaller?",
      "比较收据金额和赔付上限，哪一个较低？"
    ],
    "why": [
      "The most the plan will pay is $100. Mei spent $80, so she gets $80 back.",
      "这份保险最多报销 $100。乔梅花了 $80，就报销 $80。"
    ],
    "paid": 80,
    "dates": [
      "2027-01-02",
      "2027-01-04",
      "2027-01-07"
    ],
    "links": [],
    "errors": [
      [
        "Mei didn’t spend the extra $20.",
        "多出来的 $20 并不是乔梅花的钱。"
      ],
      [
        "Mei has already handed you the signed receipt.",
        "乔梅刚把签过字的收据交给了你。"
      ]
    ]
  },
  // File 02
  {
    "avatar": 1,
    "cat": "terms",
    "title": [
      "Two nights away",
      "住院两晚"
    ],
    "facts": [
      "The hospital confirms Bo stayed two nights from 21 Dec. The $90 bill is for tests alone. The room charges are on a separate bill.",
      "医院确认何博从 12 月 21 日起住了两晚院。这张 $90 的账单只列了检查费，房费另开一张。"
    ],
    "rule": [
      "This plan pays $60 for each night in hospital, whatever the bill comes to.",
      "这项住院津贴每晚给 $60，跟账单金额无关。"
    ],
    "choices": [
      [
        "Pay $120",
        "给付 $120"
      ],
      [
        "Pay $90",
        "给付 $90"
      ],
      [
        "Pay $60",
        "给付 $60"
      ]
    ],
    "hint": [
      "This is a fixed cash benefit. Count nights, not receipts.",
      "这是定额津贴，按住院晚数计算。"
    ],
    "why": [
      "Two nights × $60 = $120. The size of the bill does not cap a fixed benefit under this plan.",
      "两晚 × $60 = $120。这份保单的定额津贴不受账单金额限制。"
    ],
    "paid": 120,
    "dates": [
      "2026-12-21",
      "2026-12-24",
      "2026-12-28"
    ],
    "links": [],
    "errors": [
      [
        "Using the bill as a cap reduces a fixed allowance.",
        "用账单封顶会少付定额津贴。"
      ],
      [
        "That counts one night. The ward signed for two.",
        "只算了一晚。病房签字确认的是两晚。"
      ]
    ]
  },
  // File 03
  {
    "avatar": 2,
    "cat": "review",
    "title": [
      "Just a card slip",
      "只有刷卡凭条"
    ],
    "facts": [
      "The card slip shows a $320 charge at the clinic. It lists no services.",
      "刷卡凭条显示诊所收费 $320，未列出具体服务。"
    ],
    "rule": [
      "Before paying, ask for a bill that lists each service and its price.",
      "报销前要看每项服务和收费。缺了明细，先请对方补交。"
    ],
    "choices": [
      [
        "Request an itemised bill",
        "索取费用明细"
      ],
      [
        "Pay $320",
        "赔付 $320"
      ],
      [
        "Close without payment",
        "不予赔付并结案"
      ]
    ],
    "hint": [
      "The slip proves a payment. Can you tell what it bought?",
      "凭条能证明已付款，但能看出具体服务吗？"
    ],
    "why": [
      "Request only the missing breakdown. A card slip alone cannot show which services qualify.",
      "仅需补交费用明细。刷卡凭条无法证明哪些服务属于保障范围。"
    ],
    "paid": 0,
    "disposition": "pending",
    "dates": [
      "2027-01-06",
      "2027-01-07",
      "2027-01-07"
    ],
    "links": [],
    "errors": [
      [
        "The debit gives a total without the services needed to test eligibility.",
        "扣款金额没有列出服务，无法核定保障范围。"
      ],
      [
        "The contract allows a missing record to be supplied.",
        "条款允许补交缺少的记录。"
      ]
    ]
  },
  // File 04
  {
    "avatar": 3,
    "cat": "integrity",
    "title": [
      "Did it go through?",
      "上传成功了吗？"
    ],
    "facts": [
      "The screen froze when Dong sent his claim, so he tried again. Both entries show the same visit, receipt and bill number. Neither has been paid.",
      "余冬提交申请时画面卡住了，他又试了一次。两条记录的就诊、收据和发票号码都一样，两笔都还没赔。"
    ],
    "rule": [
      "Combine repeat copies of the same claim for a single review. Trying again after a computer error is no reason to suspect fraud.",
      "同一份申请重复提交，合在一起审一次。电脑出错后重试，不能据此怀疑有人骗保。"
    ],
    "choices": [
      [
        "Merge into one open file",
        "合并为一份待审申请"
      ],
      [
        "Pay both files",
        "两份都赔付"
      ],
      [
        "Flag suspected fraud",
        "标记为疑似欺诈"
      ]
    ],
    "hint": [
      "Count the visits behind the files.",
      "两份申请对应几次实际就诊？"
    ],
    "why": [
      "One visit needs one assessment. Merging preserves the claim and avoids a second payment.",
      "一次就诊只需一次审核。合并既保留了申请，又避免重复赔付。"
    ],
    "paid": 0,
    "disposition": "pending",
    "dates": [
      "2027-01-07",
      "2027-01-08",
      "2027-01-08"
    ],
    "links": [],
    "errors": [
      [
        "A second upload created no second expense.",
        "多上传一次，不会多出一份费用。"
      ],
      [
        "The portal logged a retry. There is no other evidence for an alert.",
        "系统记录的是重试，未见其他预警依据。"
      ]
    ]
  },
  // File 05
  {
    "avatar": 2,
    "cat": "pay",
    "title": [
      "The missing lines",
      "补齐的明细"
    ],
    "facts": [
      "The clinic sent the list you asked for. All $320 of Lin’s bill qualifies. She still has to cover the first $20 herself. Nothing has been paid yet.",
      "诊所补齐了费用明细。陶琳这笔 $320 都在保障范围内，其中还有 $20 要她先自己承担。保险公司还没赔过。"
    ],
    "rule": [
      "First subtract the part Lin must pay herself (the deductible). Then pay 80% of the rest.",
      "先扣掉陶琳要自己承担的那部分钱，叫作「免赔额」。剩下的再报销 80%。"
    ],
    "choices": [
      [
        "Pay $240",
        "赔付 $240"
      ],
      [
        "Pay $256",
        "赔付 $256"
      ],
      [
        "Pay $236",
        "赔付 $236"
      ]
    ],
    "hint": [
      "Start with $320 − $20. The percentage applies after that step.",
      "先算 $320 − $20，再乘赔付比例。"
    ],
    "why": [
      "($320 − $20) × 80% = $240. Applying the percentage first would shortchange the member.",
      "($320 − $20) × 80% = $240。先乘比例再扣免赔额会导致少赔。"
    ],
    "paid": 240,
    "dates": [
      "2027-01-06",
      "2027-01-12",
      "2027-01-12"
    ],
    "links": [
      3
    ],
    "errors": [
      [
        "That applies 80% to the whole bill, skipping the remaining $20.",
        "直接拿全部费用乘 80%，漏扣了 $20。"
      ],
      [
        "That subtracts $20 after taking the percentage. The order matters.",
        "先乘比例再减 $20，次序反了。"
      ]
    ]
  },
  // File 06
  {
    "avatar": 4,
    "cat": "terms",
    "title": [
      "The clinic across the street",
      "街对面的诊所"
    ],
    "facts": [
      "Ren went to Elm Clinic at 10 am. The visit cost $150. Elm isn’t on his plan. Both clinics on his plan were taking patients at the time.",
      "上午 10 点，徐任在没签约的榆树诊所看病，花了 $150。他保单上的两家签约诊所当时都能接诊。"
    ],
    "rule": [
      "At a clinic outside the plan, pay 60%. If you confirm that no clinic on the plan could see the patient at the time, pay 100% up to $175.",
      "在没签约的诊所看病，报销 60%。如果查实当时没有一家签约诊所能接诊，就全额报销，最高 $175。"
    ],
    "choices": [
      [
        "Pay $90",
        "赔付 $90"
      ],
      [
        "Pay $150",
        "赔付 $150"
      ],
      [
        "Decline because Elm isn’t on the plan",
        "因诊所没签约而拒赔"
      ]
    ],
    "hint": [
      "Could either clinic on Ren’s plan see him at 10 am?",
      "上午 10 点，有没有签约诊所能给徐任看病？"
    ],
    "why": [
      "Both clinics on his plan were open. Ren chose a closer one, so the plan pays 60% of $150, or $90.",
      "两家签约诊所都能接诊。徐任自己选了近一点的诊所，所以 $150 按 60% 算，赔 $90。"
    ],
    "paid": 90,
    "dates": [
      "2027-01-05",
      "2027-01-06",
      "2027-01-07"
    ],
    "links": [],
    "errors": [
      [
        "The exception is for when no clinic on the plan can see him. Being closer doesn’t count.",
        "只有签约诊所都不能接诊时，才适用例外条款。离得近不算。"
      ],
      [
        "His plan also pays part of the cost at other clinics.",
        "就算诊所没签约，保单也能报销一部分。"
      ]
    ]
  },
  // File 07
  {
    "avatar": 5,
    "cat": "review",
    "title": [
      "Where is Yan’s referral?",
      "罗燕交的转诊单在哪儿？"
    ],
    "facts": [
      "Yan saw a specialist on 17 Dec for $140. Her receipt W-184 lists her doctor’s referral R-6, handed in on 4 Jan and due by 6 Jan. Staff couldn’t find the scan. The insurer closed the claim on 7 Jan. Yan appealed on 8 Jan.",
      "罗燕 12 月 17 日看专科花了 $140。回执 W-184 上写着，转诊单 R-6 在 1 月 4 日就交了，截止日是 6 日。工作人员找不到扫描件，保险公司 7 日结案，罗燕 8 日提出申诉。"
    ],
    "rule": [
      "Keep the appeal open. Check the papers already handed in. The doctor or clinic must confirm the referral was written before the visit.",
      "申诉期间要查清原来交的材料，并请开单的医生或诊所确认，转诊单是在看专科之前开的。核实前先别结案。"
    ],
    "choices": [
      [
        "Trace R-6. Verify with issuer. Keep appeal open.",
        "保留申诉，追查 R-6 并向签发方核实"
      ],
      [
        "Accept the stamp as proof of referral. Pay $140.",
        "凭收件章认定转诊有效，赔付 $140"
      ],
      [
        "Ask Yan to file again with a fresh referral copy.",
        "请罗燕另交转诊单副本，重新申请"
      ]
    ],
    "hint": [
      "The stamp shows when Yan handed in the letter. Who can tell you when the doctor wrote it?",
      "柜台章能证明罗燕哪天交了转诊单。谁能证明医生是哪天开的？"
    ],
    "why": [
      "The receipt proves Yan handed it in on time. It can’t tell us when her doctor wrote it. The records team will find the dated copy for the clinic to check. Yan needn’t start over.",
      "回执能证明罗燕按时交了转诊单，单子是哪天开的，还得看原件。档案组会找出转诊单，请诊所核实。罗燕不用重新申请。"
    ],
    "paid": 0,
    "disposition": "pending",
    "dates": [
      "2026-12-17",
      "2027-01-04",
      null
    ],
    "links": [],
    "errors": [
      [
        "The stamp proves delivery. It cannot authenticate a referral or its issue date.",
        "收件章能证明交过，无法核验转诊单真伪或签发日。"
      ],
      [
        "A live appeal already preserves the claim. Trace what the counter took.",
        "原申诉仍有效。先查柜台收过的材料。"
      ]
    ]
  },
  // File 08
  {
    "avatar": 6,
    "cat": "integrity",
    "title": [
      "The wrong code?",
      "代码有误？"
    ],
    "facts": [
      "Invoice P8 for $220. The signed record for the same visit says P3, a $120 service. No payment yet.",
      "发票代码 P8，金额 $220。同次就诊的签字记录写着 P3，对应费用 $120。尚未赔付。"
    ],
    "rule": [
      "P8 pays $220 and P3 pays $120. If the records disagree, ask the clinic which code is right before paying.",
      "P8 赔 $220，P3 赔 $120。两份记录对不上，先问清诊所哪个编号才对，再付款。"
    ],
    "choices": [
      [
        "Ask the clinic to verify",
        "请诊所核对代码"
      ],
      [
        "Pay $120",
        "赔付 $120"
      ],
      [
        "Pay $220",
        "赔付 $220"
      ]
    ],
    "hint": [
      "The amounts match different codes. Which service was actually recorded?",
      "两个金额对应不同代码。实际服务尚需核实。"
    ],
    "why": [
      "A $100 difference deserves a check. Neither document settles the conflict on its own.",
      "差额为 $100，值得核对。单凭其中一份材料无法消除矛盾。"
    ],
    "paid": 0,
    "disposition": "pending",
    "dates": [
      "2027-01-06",
      "2027-01-07",
      "2027-01-08"
    ],
    "links": [],
    "errors": [
      [
        "The signed note cannot void the conflicting invoice by itself.",
        "有签字记录也不能自行作废不符的发票。"
      ],
      [
        "Billing alone cannot override a conflicting signed service record.",
        "发票不能单方面推翻签字的服务记录。"
      ]
    ]
  },
  // File 09
  {
    "avatar": 0,
    "cat": "terms",
    "title": [
      "Mei’s December visit",
      "乔梅去年十二月的门诊"
    ],
    "facts": [
      "Mei saw the doctor and handed in this bill on 30 Dec, day 30. The counter stamp confirms it. The computer shows 4 Jan, day 35, for both receipt and entry.",
      "乔梅 12 月 30 日看完病就交了材料，那天是第 30 天，柜台章可以作证。电脑里收件日和录入日却都写着 1 月 4 日，也就是第 35 天。"
    ],
    "rule": [
      "The policy began on 1 Dec. Routine visits are covered from day 31, 31 Dec. Correct the receipt date using the stamp. If you decline, explain why and how to appeal.",
      "保单 12 月 1 日生效。普通门诊从第 31 天，也就是 12 月 31 日起才报销。按柜台章更正收件日。拒赔时要写清原因和申诉办法。"
    ],
    "choices": [
      [
        "Correct receipt date on screen. Decline and explain how to appeal.",
        "更正收件日，写明拒赔原因和申诉办法"
      ],
      [
        "Correct receipt date on screen. Pay based on the entry on day 35.",
        "更正收件日，按电脑录入的第 35 天赔付"
      ],
      [
        "Correct receipt date on screen. Ask Mei to file again after day 31.",
        "更正收件日，请乔梅在第 31 天后重新交件"
      ]
    ],
    "hint": [
      "Which event must fall inside cover, the visit or the filing?",
      "保障生效后才算数的是哪一天，就诊日还是交件日？"
    ],
    "why": [
      "We’ve corrected the computer date to 30 Dec. Mei handed everything in on time, but she saw the doctor one day before her cover began. She can appeal.",
      "电脑里的收件日已改回 12 月 30 日。乔梅按时交了材料，可看病时离保障生效还差一天。她可以申诉。"
    ],
    "paid": 0,
    "disposition": "declined",
    "dates": [
      "2026-12-30",
      "2026-12-30",
      "2027-01-04"
    ],
    "links": [
      1
    ],
    "errors": [
      [
        "Day 35 tells us when a search could find the packet.",
        "第 35 天是系统能查到材料的日子。"
      ],
      [
        "Waiting longer cannot move the appointment into cover.",
        "再等也改不了当时就诊尚未起保的事实。"
      ]
    ]
  },
  // File 10
  {
    "avatar": 7,
    "cat": "review",
    "title": [
      "A line in the history",
      "病史栏的一行字"
    ],
    "facts": [
      "Han had Kora before her insurance started. A medical reviewer has confirmed that this $95 visit in her first year had nothing to do with it. Kora is a fictional illness.",
      "齐涵投保前就得过柯拉症。这次看病花了 $95，当时还在保单第一年。独立复核的医生已经确认，这次就诊跟柯拉症无关。柯拉症是游戏虚构的疾病。"
    ],
    "rule": [
      "During the first year, the plan won’t pay for visits related to Kora. It still pays in full for unrelated visits.",
      "保单第一年，因柯拉症看病的费用不赔。与柯拉症无关的就诊仍可全额报销。"
    ],
    "choices": [
      [
        "Pay $95",
        "赔付 $95"
      ],
      [
        "Decline for prior history",
        "因既往病史拒赔"
      ],
      [
        "Ask for a second review",
        "再次要求复核"
      ]
    ],
    "hint": [
      "Look for a confirmed link between this visit and the named condition.",
      "看本次就诊与指定既往症是否有关联。"
    ],
    "why": [
      "The exclusion is narrow. The reviewer ruled out a link, so this visit qualifies in full.",
      "除外仅适用于指定情形。复核已排除关联，本次应全额赔付。"
    ],
    "paid": 95,
    "dates": [
      "2026-12-27",
      "2026-12-29",
      "2026-12-30"
    ],
    "links": [],
    "errors": [
      [
        "History alone does not trigger the exclusion.",
        "仅有病史并不触发本条除外。"
      ],
      [
        "The independent opinion already answers the precise question.",
        "独立意见已经回答了本次关联问题。"
      ]
    ]
  },
  // File 11
  {
    "avatar": 8,
    "cat": "pay",
    "title": [
      "New year, old bill",
      "跨年账单"
    ],
    "facts": [
      "Ian’s visit on 29 Dec cost $180. He applied in January. With $90 set aside for another bill, his December balance shows $65 left. The new year starts with $500.",
      "陈岩 12 月 29 日看病花了 $180，1 月才交材料。账上已为另一张账单预留了 $90，去年只剩 $65 可用。今年的新额度是 $500。"
    ],
    "rule": [
      "Use the balance for the year the patient saw the doctor. Pay no more than that balance. Each year starts on 1 Jan.",
      "看病那一年还剩多少额度，最多就报销多少。每年 1 月 1 日重新计算额度。"
    ],
    "choices": [
      [
        "Pay $65",
        "赔付 $65"
      ],
      [
        "Pay $180",
        "赔付 $180"
      ],
      [
        "Split across both years",
        "跨两个年度分摊"
      ]
    ],
    "hint": [
      "Which year owns the visit? That year supplies the whole limit.",
      "就诊属于哪一年？只能用该年度的额度。"
    ],
    "why": [
      "The appointment was in December. Only $65 is available for that year today. Ian keeps his full allowance for the new year.",
      "这是去年 12 月的就诊，按目前的记录，去年只剩 $65 可以报销。今年的额度一分没动。"
    ],
    "paid": 65,
    "dates": [
      "2026-12-29",
      "2027-01-05",
      "2027-01-06"
    ],
    "links": [],
    "errors": [
      [
        "Using the full bill here would draw on a later benefit year.",
        "在这里全额赔付会动用下一年度的额度。"
      ],
      [
        "The calendar changed after the visit. This expense belongs to one year.",
        "年度切换发生在就诊后。该费用只属于一个年度。"
      ]
    ]
  },
  // File 12
  {
    "avatar": 6,
    "cat": "integrity",
    "title": [
      "The corrected invoice",
      "更正后的发票"
    ],
    "facts": [
      "The clinic cancelled the $220 bill marked P8. It sent a checked copy of the correct bill instead. The code P3 and the $120 charge now match the signed record. Nothing has been paid.",
      "诊所作废了编号 P8 的 $220 账单，另开了一张核实过的账单。新账单上的 P3 和 $120 都与签字记录相符。这笔钱还没赔过。"
    ],
    "rule": [
      "Pay the matching replacement once. Archive the voided invoice. P3 is covered at $120.",
      "按相符的新发票赔付一次，作废发票归档。P3 可赔付 $120。"
    ],
    "choices": [
      [
        "Pay $120",
        "赔付 $120"
      ],
      [
        "Pay $220",
        "赔付 $220"
      ],
      [
        "Keep both on hold",
        "两张发票继续暂缓处理"
      ]
    ],
    "hint": [
      "One invoice is no longer valid. Check whether the replacement resolves the conflict.",
      "一张发票已失效。新发票是否解决了原有矛盾？"
    ],
    "why": [
      "The signed correction matches the note. Pay P3 once, keeping the old bill only for the audit trail.",
      "更正后与就诊记录一致。P3 只赔一次，旧账单仅作审计留档。"
    ],
    "paid": 120,
    "dates": [
      "2027-01-06",
      "2027-01-13",
      "2027-01-13"
    ],
    "links": [
      8
    ],
    "errors": [
      [
        "The P8 amount comes from a void invoice.",
        "P8 的金额出自作废发票。"
      ],
      [
        "The signed replacement resolves the only discrepancy.",
        "签字的重开发票已消除唯一的矛盾。"
      ]
    ]
  },
  // File 13
  {
    "avatar": 9,
    "cat": "review",
    "title": [
      "An extra night",
      "多住了一晚"
    ],
    "facts": [
      "The hospital charged Jun $250 for one extra night. His receipt shows the price but doesn’t say why he had to stay.",
      "苏俊多住了一晚，医院收了 $250。收据上有金额，没写为什么要多住一晚。"
    ],
    "rule": [
      "Get the ward’s note explaining the extra night. An independent medical reviewer must check whether the patient needed to stay.",
      "请病区提供多住一晚的原因，再由独立复核的医生判断是否确有必要。"
    ],
    "choices": [
      [
        "Ask the ward for its note",
        "请病区补交记录"
      ],
      [
        "Pay $250 on the receipt",
        "凭收据赔付 $250"
      ],
      [
        "Decline the extra night",
        "拒赔额外一晚"
      ]
    ],
    "hint": [
      "The receipt confirms cost. Which record explains the extension?",
      "收据能确认费用。哪份材料能说明延住原因？"
    ],
    "why": [
      "The receipt tells us what Jun paid. The reviewer needs the hospital’s note to check why he stayed.",
      "收据只能说明苏俊花了多少钱。复核的医生还要看病区记录，才能判断他是否需要多住一晚。"
    ],
    "paid": 0,
    "disposition": "pending",
    "dates": [
      "2026-12-28",
      "2027-01-05",
      "2027-01-06"
    ],
    "links": [],
    "errors": [
      [
        "A receipt confirms the charge but cannot establish necessity.",
        "收据证明收费，无法确认必要性。"
      ],
      [
        "There is no adverse finding. The reviewer needs the stay note.",
        "尚无否定意见，复核员仍需延住记录。"
      ]
    ]
  },
  // File 14
  {
    "avatar": 10,
    "cat": "terms",
    "title": [
      "Renewal at midnight",
      "午夜续保"
    ],
    "facts": [
      "Kai’s old plan covered him up to and including 31 Dec. His renewal started on 1 Jan. He saw the doctor that day and paid $160.",
      "吴凯的旧保单保到 12 月 31 日，续保从 1 月 1 日生效。元旦当天他看病花了 $160。"
    ],
    "rule": [
      "Renewals without a gap skip the waiting period. Pay 75% of each visit under the active plan.",
      "连续续保免等待期。按就诊时生效的保单赔付每次费用的 75%。"
    ],
    "choices": [
      [
        "Pay $120 under renewal",
        "按续保保单赔付 $120"
      ],
      [
        "Apply a new waiting period",
        "重新计算等待期"
      ],
      [
        "Bill the old plan",
        "使用旧保单额度"
      ]
    ],
    "hint": [
      "Look for any day without cover between the two contracts.",
      "两份合同之间是否有一天保障中断？"
    ],
    "why": [
      "Continuous renewal keeps coverage in force. The new plan owes $160 × 75% = $120.",
      "续保无间断，无需重新等待。新保单赔付 $160 × 75% = $120。"
    ],
    "paid": 120,
    "dates": [
      "2027-01-01",
      "2027-01-04",
      "2027-01-05"
    ],
    "links": [],
    "errors": [
      [
        "The renewal waives a second waiting period when cover is continuous.",
        "连续续保可免第二次等待期。"
      ],
      [
        "The old certificate expired the previous day.",
        "旧保单已在前一天到期。"
      ]
    ]
  },
  // File 15
  {
    "avatar": 11,
    "cat": "integrity",
    "title": [
      "One more check",
      "再核一次"
    ],
    "facts": [
      "Lu’s clinic is on a list that calls for an extra check. An independent reviewer has signed off on the $70 visit. The receipt, service and code all match.",
      "范露去的那家诊所需要多查一次。独立复核员已经签字确认，这次 $70 的就诊，收据、项目和编号都对得上。"
    ],
    "rule": [
      "A listed clinic requires one extra check. Pay a verified visit in full once cleared.",
      "对关注名单上的诊所多做一次核验。核验通过后，全额赔付本次费用。"
    ],
    "choices": [
      [
        "Pay $70",
        "赔付 $70"
      ],
      [
        "Decline due to the alert",
        "因预警拒赔"
      ],
      [
        "Wait until the clinic is off the list",
        "等诊所从名单上撤下再赔"
      ]
    ],
    "hint": [
      "Has the required extra check already happened?",
      "规定的额外核验是否已经完成？"
    ],
    "why": [
      "The check cleared this visit. A provider alert is a review signal and cannot prove wrongdoing.",
      "本次核验已通过。机构预警只提示需要复核，不能作为违规证据。"
    ],
    "paid": 70,
    "dates": [
      "2026-12-18",
      "2026-12-21",
      "2026-12-23"
    ],
    "links": [],
    "errors": [
      [
        "The alert only asks for verification. That check passed.",
        "预警只要求核验，核验已经通过。"
      ],
      [
        "The clinic’s listing can remain while this verified visit settles.",
        "诊所仍在名单中也可结算核实过的就诊。"
      ]
    ]
  },
  // File 16
  {
    "avatar": 1,
    "cat": "pay",
    "title": [
      "The room statement",
      "病房费清单"
    ],
    "facts": [
      "For the same two-night stay that earned fixed cash, a separate room statement records $160 on 21 Dec and $60 on 22 Dec. No room charges reimbursed yet.",
      "同一段两晚住院已获定额津贴。另列的病房清单上，12 月 21 日房费 $160，22 日 $60。房费尚未报销。"
    ],
    "rule": [
      "Pay the room charge for each night up to $100. You can’t move unused money from one night to another. Keep the earlier cash payment separate.",
      "每晚房费按实报销，最多 $100。一晚没用完的额度不能挪给另一晚。先前的住院津贴另算。"
    ],
    "choices": [
      [
        "Pay $160",
        "赔付 $160"
      ],
      [
        "Pay $200",
        "赔付 $200"
      ],
      [
        "Pay $220",
        "赔付 $220"
      ]
    ],
    "hint": [
      "Cap each night separately before adding them together.",
      "先分别应用每晚上限，再求和。"
    ],
    "why": [
      "Cap night one at $100 and pay the actual $60 for night two. The earlier $60-a-night cash benefit counted nights regardless of cost.",
      "首晚上限 $100，次晚按实际费用赔 $60。此前每晚 $60 的住院津贴只看晚数，不看费用。"
    ],
    "paid": 160,
    "dates": [
      "2026-12-21",
      "2027-01-08",
      "2027-01-11"
    ],
    "links": [
      2
    ],
    "errors": [
      [
        "That lets $40 of spare room from the second night cross to the first.",
        "把次晚没用的 $40 挪到了首晚。"
      ],
      [
        "That pays both invoices without capping the first night.",
        "两晚照单全付，忽略首晚的上限。"
      ]
    ]
  },
  // File 17
  {
    "avatar": 4,
    "cat": "pay",
    "title": [
      "Two insurers",
      "两家保险公司"
    ],
    "facts": [
      "Ren’s bill was $600. All of it qualified. His other insurer paid $450. Under our plan, the usual payment for this care is $300.",
      "徐任的账单共 $600，费用都符合保障范围。另一家保险公司已赔 $450。按咱们的保单，这项治疗通常能赔 $300。"
    ],
    "rule": [
      "Compare our usual payment with what’s still unpaid on the bill. Pay the smaller amount.",
      "看看按咱们的保单通常能赔多少，再看账单上还有多少没报销。两笔钱里，按较少的那笔赔。"
    ],
    "choices": [
      [
        "Pay $150",
        "赔付 $150"
      ],
      [
        "Pay $300",
        "赔付 $300"
      ],
      [
        "No further payment",
        "不再补赔"
      ]
    ],
    "hint": [
      "Subtract the first payment from the bill, then compare the result with $300.",
      "先从账单中减去首笔赔付，再与 $300 比较。"
    ],
    "why": [
      "Only $600 − $450 = $150 remains. Paying the full $300 would reimburse more than the bill.",
      "仅剩 $600 − $450 = $150。若再赔 $300，合计将超过实际费用。"
    ],
    "paid": 150,
    "dates": [
      "2026-12-14",
      "2026-12-28",
      "2026-12-29"
    ],
    "links": [
      6
    ],
    "errors": [
      [
        "The usual allowance exceeds the unpaid expense.",
        "正常给付额高于尚未报销的费用。"
      ],
      [
        "The first insurer left part of the bill unpaid.",
        "首家并未赔完整笔费用。"
      ]
    ]
  },
  // File 18
  {
    "avatar": 3,
    "cat": "terms",
    "title": [
      "Already reimbursed",
      "费用已全部报销"
    ],
    "facts": [
      "A separate admission, three verified nights. Another plan reimbursed all $500 of the hospital expenses. This application is for hospital cash.",
      "另一次住院，三晚均已核实。另一份保单已全额报销 $500 的住院费。本次申请住院津贴。"
    ],
    "rule": [
      "Pay fixed cash of $50 per night for up to two nights. Other reimbursements do not reduce it.",
      "每晚定额给付 $50，最多两晚。其他费用报销不影响津贴。"
    ],
    "choices": [
      [
        "Pay $100",
        "给付 $100"
      ],
      [
        "No further payment",
        "不再给付"
      ],
      [
        "Pay $150",
        "给付 $150"
      ]
    ],
    "hint": [
      "The previous insurer settled expenses. This benefit has its own limit on nights.",
      "另一家报销的是费用。本项津贴另有晚数上限。"
    ],
    "why": [
      "Three nights qualify, but only two are payable. The separate cash benefit is 2 × $50 = $100.",
      "住院三晚，最多给付两晚。独立津贴为 2 × $50 = $100。"
    ],
    "paid": 100,
    "dates": [
      "2026-12-12",
      "2026-12-18",
      "2026-12-21"
    ],
    "links": [
      4
    ],
    "errors": [
      [
        "Settling expenses leaves the separate allowance intact.",
        "医疗费已结清，不影响单独的住院津贴。"
      ],
      [
        "The third night exceeds the payable maximum.",
        "第三晚超过可给付的晚数。"
      ]
    ]
  },
  // File 19
  {
    "avatar": 9,
    "cat": "review",
    "title": [
      "The extension clears",
      "延住复核通过"
    ],
    "facts": [
      "The missing stay note arrived. An independent clinical reviewer confirmed the extra night was necessary. The $250 receipt includes a $30 guest charge. No payment yet.",
      "延住记录已补齐，独立临床复核员确认额外住院一晚确有必要。$250 收据中含 $30 陪护费，尚未赔付。"
    ],
    "rule": [
      "Pay the full cost of a necessary stay except guest charges. No further review is due.",
      "必要的住院费全额报销，但陪护费用除外。无需再次复核。"
    ],
    "choices": [
      [
        "Pay $220",
        "赔付 $220"
      ],
      [
        "Pay $250",
        "赔付 $250"
      ],
      [
        "Send for another review",
        "再次送审"
      ]
    ],
    "hint": [
      "Review cleared the night. Which line still lies outside the benefit?",
      "延住已获认可。哪项费用仍不在保障范围内？"
    ],
    "why": [
      "The stay is covered. Remove the $30 guest charge from $250 and pay the remaining $220.",
      "延住符合条件。从 $250 中扣除陪护费用 $30，赔付 $220。"
    ],
    "paid": 220,
    "dates": [
      "2026-12-28",
      "2027-01-15",
      "2027-01-15"
    ],
    "links": [
      13
    ],
    "errors": [
      [
        "That includes a guest charge outside this benefit.",
        "此金额包含保障外的陪护费。"
      ],
      [
        "The independent finding cleared the extra night. Only the bill needs splitting.",
        "独立复核已认可延住，只需拆分费用。"
      ]
    ]
  },
  // File 20
  {
    "avatar": 8,
    "cat": "integrity",
    "title": [
      "One repeated line",
      "重复的一项"
    ],
    "facts": [
      "A January bill totals $130. Examination E9 ($90) is new and verified. Fee F4 ($40) was paid on a prior invoice.",
      "1 月的账单共 $130。检查 E9（$90）为已核实的新项目。费用 F4（$40）已通过另一张发票报销。"
    ],
    "rule": [
      "Match payments line by line. Skip confirmed duplicates and pay each new covered line in full.",
      "逐项核对赔付。剔除确认重复的项目，其他符合条件的新项目全额赔付。"
    ],
    "choices": [
      [
        "Pay $90 only",
        "仅赔付 $90"
      ],
      [
        "Pay $130",
        "赔付 $130"
      ],
      [
        "Decline the whole bill",
        "整单拒赔"
      ]
    ],
    "hint": [
      "One repeated fee does not make the entire bill a duplicate.",
      "有一项费用重复，不等于整张账单重复。"
    ],
    "why": [
      "The $40 line was settled earlier. The new exam is verified, so $90 is still due.",
      "$40 已经赔付。检查费是新项目且核实无误，仍应赔付 $90。"
    ],
    "paid": 90,
    "dates": [
      "2027-01-08",
      "2027-01-08",
      "2027-01-11"
    ],
    "links": [
      11
    ],
    "errors": [
      [
        "Paying the total would repeat the earlier F4 settlement.",
        "按总额赔付会重复支付 F4。"
      ],
      [
        "The old fee does not invalidate new examination E9.",
        "旧费用不影响新的 E9 检查。"
      ]
    ]
  },
  // File 21
  {
    "avatar": 11,
    "cat": "integrity",
    "title": [
      "One number, eight bills",
      "一个号码，八张账单"
    ],
    "facts": [
      "This is another visit. Lu and seven other people have bills from the same clinic, all marked B8 and all showing the same time. So far, nobody knows why.",
      "这是范露另一次就诊。她和另外七个人在同一家诊所看病，账单上都写着 B8，开单时间也一样。暂时还不知道原因。"
    ],
    "rule": [
      "If several people’s bills share an unexplained detail, ask the investigation team to check it. Each person’s claim still needs its own evidence.",
      "不同人的账单有相同之处，又说不清原因，就请专项核查组查明。每个人的申请仍要凭各自的材料判断。"
    ],
    "choices": [
      [
        "Refer the bills. Keep eight files open.",
        "转交专项核查，八份申请分别待审"
      ],
      [
        "Decline all eight bills as duplicate charges.",
        "按重复收费处理，拒赔这八份申请"
      ],
      [
        "Merge matching bills into one open file.",
        "将同票号账单合为一份待审申请"
      ]
    ],
    "hint": [
      "Eight different members are involved. A shared billing error is still possible.",
      "涉及八名不同的会员，也可能是统一开票出错。"
    ],
    "why": [
      "The matching numbers and times are a reason to check. They don’t prove that anyone billed twice. The team will look at each bill separately.",
      "号码和时间相同，值得查，但还不能证明有人重复收费。核查组会逐张核对。"
    ],
    "paid": 0,
    "disposition": "pending",
    "dates": [
      "2027-01-08",
      "2027-01-11",
      "2027-01-12"
    ],
    "links": [
      15
    ],
    "errors": [
      [
        "A pattern alone cannot establish wrongdoing on any individual bill.",
        "仅凭异常规律无法认定任何一笔违规。"
      ],
      [
        "Separate members retain separate files even when fields match.",
        "字段相同也应保留不同会员的独立申请。"
      ]
    ]
  },
  // File 22
  {
    "avatar": 0,
    "cat": "terms",
    "title": [
      "Six days later",
      "六天后复诊"
    ],
    "facts": [
      "Mei started a different course of treatment on 5 Jan. She paid the full $50 deductible that day. She went back for the same problem six days later, on 11 Jan. The second visit cost $180. Both visits are marked E6.",
      "1 月 5 日，乔梅因为新毛病去看病，当天已经扣完了 $50 免赔额。六天后的 1 月 11 日，她为这个毛病复诊，花了 $180。两次记录都写着 E6。"
    ],
    "rule": [
      "If the patient returns for the same problem within seven days, apply the deductible only once across both visits. Pay 75% after any amount still due.",
      "同一个问题，七天内复诊，两次合起来只扣一次免赔额。扣掉还没扣足的部分后，按 75% 报销。"
    ],
    "choices": [
      [
        "Pay $135",
        "赔付 $135"
      ],
      [
        "Pay $97.50",
        "赔付 $97.50"
      ],
      [
        "Pay $180",
        "赔付 $180"
      ]
    ],
    "hint": [
      "Does a six-day gap start a new deductible under this wording?",
      "按本条款，间隔六天是否需要重新扣除免赔额？"
    ],
    "why": [
      "Mei already paid her share on 5 Jan. Six days is within the seven-day limit. We pay 75% of $180, or $135.",
      "乔梅在 1 月 5 日已经付过自己要先出的那部分钱。六天还在七天之内，所以 $180 按 75% 算，赔 $135。"
    ],
    "paid": 135,
    "dates": [
      "2027-01-11",
      "2027-01-12",
      "2027-01-13"
    ],
    "links": [
      1,
      9
    ],
    "errors": [
      [
        "This repeats the deductible already taken on 5 Jan.",
        "这里重复扣除了 1 月 5 日已扣的免赔额。"
      ],
      [
        "Meeting the deductible leaves the 75% rate in force.",
        "扣足免赔额后，仍须按 75% 报销。"
      ]
    ]
  },
  // File 23
  {
    "avatar": 10,
    "cat": "pay",
    "title": [
      "A quiet discount",
      "账单里的折扣"
    ],
    "facts": [
      "For a different procedure, the clinic billed Kai $500, then signed a form taking $100 off. He owed $400. He still has $40 to pay towards his deductible.",
      "吴凯这次做了另一项治疗。诊所原先开价 $500，后来签字减免了 $100，实际应付 $400。这项保障还剩 $40 免赔额要扣。"
    ],
    "rule": [
      "Start with the final bill. Take off the rest of the deductible. Pay 80% of what remains, up to $320.",
      "按减免后的账单金额，先扣掉剩余免赔额。余下的报销 80%，最多 $320。"
    ],
    "choices": [
      [
        "Pay $288",
        "赔付 $288"
      ],
      [
        "Pay $320",
        "赔付 $320"
      ],
      [
        "Pay $280",
        "赔付 $280"
      ]
    ],
    "hint": [
      "Start from the amount after the waiver. Check the cap only at the end.",
      "从减免后的金额开始计算，最后再核对上限。"
    ],
    "why": [
      "($400 − $40) × 80% = $288, below the $320 cap. The waived amount was never owed.",
      "($400 − $40) × 80% = $288，低于 $320 的上限。已减免的部分无需支付。"
    ],
    "paid": 288,
    "dates": [
      "2027-01-12",
      "2027-01-13",
      "2027-01-14"
    ],
    "links": [
      14
    ],
    "errors": [
      [
        "Starting at $500 would insure the waived charge and hit the cap.",
        "从 $500 算起，会把已减免的费用也算进去，误触上限。"
      ],
      [
        "The $40 must come off the final bill before multiplying by 80%.",
        "须先从最终费用扣 $40，再乘 80%。"
      ]
    ]
  },
  // File 24
  {
    "avatar": 7,
    "cat": "review",
    "title": [
      "A familiar label",
      "熟悉的标签"
    ],
    "facts": [
      "The clinic put 31 Dec, in Han’s first year of cover, on a $210 bill. Staff are checking that date. Her notes mention Kora but don’t say why she came in. The $95 bill was for a different visit.",
      "这次看病花了 $210。诊所写的是 12 月 31 日，还在保单第一年。档案组正在核对日期。病历提到柯拉症，却没写这次看病的原因。之前审过的 $95 是另一次就诊。"
    ],
    "rule": [
      "In the first year, only visits related to Kora are excluded. If you’re unsure, ask an independent medical reviewer whether Kora was the reason for this visit.",
      "第一年，只有因柯拉症去看病才不赔。要是看不出这次就诊跟柯拉症有没有关系，就请独立复核的医生判断。"
    ],
    "choices": [
      [
        "Ask a reviewer if Kora was the reason",
        "请医生核实是否因柯拉症就诊"
      ],
      [
        "Decline because Han had Kora before",
        "因齐涵以前得过柯拉症而拒赔"
      ],
      [
        "Pay $210 now",
        "立即赔付 $210"
      ]
    ],
    "hint": [
      "A past diagnosis is on file. The reason for this particular visit is still unknown.",
      "既往记录已知，但本次就诊原因仍不清楚。"
    ],
    "why": [
      "A history entry cannot establish a link. Ask an independent reviewer about this visit before deciding.",
      "病史记录无法证明本次关联。应先请独立复核人员核实本次就诊原因。"
    ],
    "paid": 0,
    "disposition": "pending",
    "dates": [
      "2026-12-31",
      "2027-01-04",
      "2027-01-06"
    ],
    "links": [
      10
    ],
    "errors": [
      [
        "The clinic left the reason blank. The history does not fill that gap.",
        "诊所未填就诊原因，既往记录无法替代。"
      ],
      [
        "The earlier finding applied to a different visit.",
        "上次的复核意见只适用于另一次就诊。"
      ]
    ]
  },
  // File 25
  {
    "avatar": 5,
    "cat": "review",
    "title": [
      "The referral appeal",
      "转诊申诉"
    ],
    "facts": [
      "The insurer closed Yan’s claim on 7 Jan. She appealed the next day. Receipt W-184 shows she handed in referral R-6 on 4 Jan, two days before the 6 Jan deadline. The clinic checked the original found in box C17. It was written on 15 Dec for her $140 visit on 17 Dec.",
      "保险公司 1 月 7 日结案，罗燕第二天提出申诉。回执 W-184 写明，转诊单 R-6 在 4 日就交了，截止日是 6 日。诊所核实了 C17 箱里的原件，开单日是 12 月 15 日。她 17 日看专科，花了 $140。"
    ],
    "rule": [
      "Reopen the claim and pay in full if the patient handed in the referral on time and the clinic confirms it was written before the visit.",
      "如果患者按时交了转诊单，诊所也确认是在就诊前开的，就重新受理，全额报销。"
    ],
    "choices": [
      [
        "Reopen the claim on this evidence. Pay $140.",
        "凭这两份材料重开案件，赔付 $140"
      ],
      [
        "Use the computer entry date. Keep it closed.",
        "按电脑录入日期维持逾期结案"
      ],
      [
        "Keep the appeal open. Ask for a new referral.",
        "继续受理申诉，请医生重开转诊单"
      ]
    ],
    "hint": [
      "Which date proves the referral preceded care? Which stamp proves it arrived by 6 Jan? Indexing answers neither.",
      "看哪个日期能确认先转诊后就诊？哪个章能证明 1 月 6 日之前或当天已交件？录入日无法回答这两个问题。"
    ],
    "why": [
      "The yellow receipt proves Yan handed the letter in on time. The letter proves the doctor referred her before the visit. Together they let us reopen the claim and pay $140.",
      "黄色回执证明罗燕按时交了材料。转诊单证明医生在她看专科前就已转诊。两份合起来，就能重新受理，赔付 $140。"
    ],
    "paid": 140,
    "dates": [
      "2026-12-17",
      "2027-01-04",
      "2027-01-18"
    ],
    "links": [
      7
    ],
    "errors": [
      [
        "The 18 Jan index records when R-6 became searchable. The counter accepted it on 4 Jan, before the 6 Jan deadline.",
        "1 月 18 日录入只说明那天才查得到 R-6。柜台 4 日已收，早于 6 日截止日。"
      ],
      [
        "The original from 15 Dec already establishes prior referral. A replacement issued today could not do that.",
        "12 月 15 日的原件已经证明提前转诊。今天新开的转诊单无法证明这一点。"
      ]
    ]
  },
  // File 26
  {
    "avatar": 3,
    "cat": "integrity",
    "title": [
      "Same day, two visits",
      "一天两次就诊"
    ],
    "facts": [
      "Dong’s morning visit cost $60 and has been paid. That afternoon he went back and paid $75. The computer marked it as a possible repeat. The clinic signed a separate record for each visit.",
      "余冬上午看病的 $60 已经报销。下午他又去了一趟，花了 $75。电脑提示可能重复了，但诊所给两次就诊分别签了字。"
    ],
    "rule": [
      "Allow two covered visits per day with distinct records. Pay each once at its actual cost.",
      "有独立记录时每日可报销两次就诊。每次按实际费用赔付一次。"
    ],
    "choices": [
      [
        "Pay $75",
        "赔付 $75"
      ],
      [
        "Pay $135",
        "赔付 $135"
      ],
      [
        "Treat it as the same visit",
        "按同一次就诊处理"
      ]
    ],
    "hint": [
      "How many visits were verified? How many remain unpaid?",
      "核实了几次就诊？还有几次未赔付？"
    ],
    "why": [
      "The visits were distinct. Only the $75 visit is outstanding. Paying $135 would repeat the first payment.",
      "两次就诊相互独立。仅 $75 未赔付，若赔 $135 将重复支付首笔。"
    ],
    "paid": 75,
    "dates": [
      "2027-01-14",
      "2027-01-15",
      "2027-01-15"
    ],
    "links": [
      4,
      18
    ],
    "errors": [
      [
        "The total includes $60 already released.",
        "合计数含已付的 $60。"
      ],
      [
        "A matching calendar date is weaker than two separate signed records.",
        "同一天不等于同一次，已有两份独立签字记录。"
      ]
    ]
  },
  // File 27
  {
    "avatar": 8,
    "cat": "pay",
    "title": [
      "A restored balance",
      "额度恢复"
    ],
    "facts": [
      "Ian’s December bill was $180. We paid $65. By mistake, we had set aside $90 of his December allowance for a January examination, E9. We’ve put the $90 back. The January exam has already been paid.",
      "陈岩去年 12 月的账单是 $180，我们赔过 $65。原来 1 月的检查 E9 误占了去年 $90 的额度。现在这 $90 已经加回去年。1 月的检查已经赔过了。"
    ],
    "rule": [
      "Pay only what’s still owed on the December bill, up to the amount put back. Leave earlier payments alone.",
      "只补赔去年 12 月还没报销的部分，最多补到这次加回的额度。之前赔过的不能再算。"
    ],
    "choices": [
      [
        "Add $90",
        "补赔 $90"
      ],
      [
        "Add $115",
        "补赔 $115"
      ],
      [
        "Add $25",
        "补赔 $25"
      ]
    ],
    "hint": [
      "The $90 is newly available. Compare it with the unpaid portion of the visit.",
      "$90 是新增可用额度。将它与该次就诊未报销的部分比较。"
    ],
    "why": [
      "$180 − $65 leaves $115 unpaid, but only $90 was restored. Total payment becomes $155.",
      "$180 − $65 = $115 尚未报销，但额度只恢复了 $90。累计赔付为 $155。"
    ],
    "paid": 90,
    "dates": [
      "2026-12-29",
      "2027-01-05",
      "2027-01-06"
    ],
    "links": [
      11,
      20
    ],
    "errors": [
      [
        "The unpaid cost exceeds the restored balance.",
        "未报销费用超过了恢复的额度。"
      ],
      [
        "The earlier $65 has already been accounted for. The entire $90 was newly restored.",
        "原先的 $65 已结算，整笔 $90 都是新恢复的额度。"
      ]
    ]
  },
  // File 28
  {
    "avatar": 7,
    "cat": "terms",
    "title": [
      "The anniversary",
      "保单周年日"
    ],
    "facts": [
      "The reviewer links this $210 visit to Kora. Han challenged the recorded date. The clinic’s signed log confirms 1 January, the first day of policy year two. The 31 December entry was the booking date. The date received stays the same.",
      "独立复核确认这次 $210 的就诊与柯拉症有关。齐涵对日期提出异议。诊所的签字记录证实，12 月 31 日只是预约日，真正就诊是 1 月 1 日，正好是保单第二年的第一天。收件日不变。"
    ],
    "rule": [
      "The plan excludes visits related to Kora only in the first year. From the first day of year two, it pays 80% of those visits.",
      "因柯拉症就诊，只有保单第一年不赔。从第二年第一天起就能报销 80%。"
    ],
    "choices": [
      [
        "Pay $168",
        "赔付 $168"
      ],
      [
        "Decline due to Kora",
        "因柯拉症拒赔"
      ],
      [
        "Pay $210",
        "赔付 $210"
      ]
    ],
    "hint": [
      "A link is confirmed. Was the exclusion still in force on that date?",
      "关联已经确认。就诊时除外条款是否仍然有效？"
    ],
    "why": [
      "The exclusion expired before this visit. The year-two benefit is $210 × 80% = $168.",
      "就诊时除外期已结束。按第二年的保障赔付 $210 × 80% = $168。"
    ],
    "paid": 168,
    "dates": [
      "2027-01-01",
      "2027-01-04",
      "2027-01-06"
    ],
    "links": [
      10,
      24
    ],
    "errors": [
      [
        "The corrected date falls after the exclusion ended.",
        "更正后的就诊日已过除外期。"
      ],
      [
        "The year-two related-care rate is 80%, even on the first day.",
        "即使是第二年首日，相关就诊也只按 80% 报销。"
      ]
    ]
  },
  // File 29
  {
    "avatar": 4,
    "cat": "terms",
    "title": [
      "Both clinics, one address",
      "两家诊所，同一地址"
    ],
    "facts": [
      "The only two clinics on Ren’s plan share a building. An electrical fault shut it at noon. The insurer confirms neither could see him at 3 pm and no other clinic on his plan was available. He paid $200 elsewhere.",
      "徐任保单上仅有的两家签约诊所在同一栋楼。中午大楼因电路故障关闭。保险公司确认，下午 3 点两家都不能接诊，也没有别的签约诊所可选。他在另一家诊所花了 $200。"
    ],
    "rule": [
      "At a clinic outside the plan, pay 60%. If you confirm that no clinic on the plan could see the patient at the time, pay 100% up to $175.",
      "在没签约的诊所看病，报销 60%。如果查实当时没有一家签约诊所能接诊，就全额报销，最高 $175。"
    ],
    "choices": [
      [
        "Pay $175",
        "赔付 $175"
      ],
      [
        "Pay $120",
        "赔付 $120"
      ],
      [
        "Pay $200",
        "赔付 $200"
      ]
    ],
    "hint": [
      "Were the clinics open when Ren saw the doctor? Check the limit for that situation.",
      "徐任看病的时候，签约诊所能接诊吗？再看看这种情况下最多能报多少。"
    ],
    "why": [
      "Last time, Ren could have gone to a clinic on his plan. This time both were closed. The plan pays the full cost up to $175.",
      "上次徐任可以去签约诊所，这次两家都关了。按全额报销的条款，最多赔 $175。"
    ],
    "paid": 175,
    "dates": [
      "2027-01-18",
      "2027-01-19",
      "2027-01-19"
    ],
    "links": [
      6,
      17
    ],
    "errors": [
      [
        "At 3 pm there was no clinic on his plan that could see him.",
        "下午 3 点，没有一家签约诊所能接诊。"
      ],
      [
        "Full reimbursement still stops at this exception’s ceiling.",
        "全额报销仍受本例外条款上限约束。"
      ]
    ]
  },
  // File 30
  {
    "avatar": 9,
    "cat": "review",
    "title": [
      "The emergency clause",
      "急诊条款"
    ],
    "facts": [
      "Jun went into hospital again. This time it was an emergency, confirmed by the hospital. The bill was $300. He had no advance approval. An independent doctor hasn’t yet checked whether he needed to stay.",
      "苏俊再次住院，费用 $300。医院确认这次是急诊，他事先没有申请批准。独立复核的医生还没确认他当时是否需要住院。"
    ],
    "rule": [
      "In an emergency the patient can go straight to hospital without asking us first. Before paying, we still need an independent doctor to confirm that a hospital stay was necessary.",
      "急诊可以直接入院，不用事先报批。赔付前仍须由独立复核的医生确认，当时确实需要住院。"
    ],
    "choices": [
      [
        "No prior approval. Ask a doctor if he needed to stay.",
        "不用事先报批，等医生确认是否需要住院"
      ],
      [
        "Skip both checks. Pay $300 for the emergency stay now.",
        "急诊住院两项都不用查，立即赔付 $300"
      ],
      [
        "Decline the stay because he didn’t get approval first.",
        "住院前没有申请批准，拒赔这次住院费"
      ]
    ],
    "hint": [
      "Two checks normally apply. Which one does the exception waive?",
      "通常有两项审核。例外条款免除了哪一项？"
    ],
    "why": [
      "Jun didn’t need permission to go into hospital. His claim stays open until an independent doctor checks whether he needed to stay.",
      "苏俊急诊入院不用事先报批。先别结案，要等独立复核的医生确认他当时是否需要住院。"
    ],
    "paid": 0,
    "disposition": "pending",
    "dates": [
      "2027-01-17",
      "2027-01-18",
      "2027-01-19"
    ],
    "links": [
      13,
      19
    ],
    "errors": [
      [
        "The hospital confirmed an emergency. We still need a doctor to check whether Jun needed to stay.",
        "医院确认了是急诊。至于当时需不需要住院，还得请医生核实。"
      ],
      [
        "This emergency is exempt from advance approval.",
        "本次急诊可免预先授权。"
      ]
    ]
  },
  // File 31
  {
    "avatar": 11,
    "cat": "integrity",
    "title": [
      "The original entry",
      "原始就诊记录"
    ],
    "facts": [
      "When the clinic saved eight bills to a file, its software copied the first bill’s number B8 and time onto all eight. An examiner has matched only Lu’s $110 bill to a signed record of her visit. Seven still need checking.",
      "诊所把八张账单存成文件时，软件把第一张的编号 B8 和时间复制到了每一张上。核查员只核实了范露这张 $110 的账单，跟她的签字就诊记录对得上。另七张还要查。"
    ],
    "rule": [
      "Release each cleared bill in full as verified. Keep other files open until individually checked.",
      "逐单核实，已通过的立即全额赔付，其余申请保持待审，直至各自核实。"
    ],
    "choices": [
      [
        "Pay this $110 bill only",
        "只赔这笔 $110"
      ],
      [
        "Release all eight",
        "八份全部赔付"
      ],
      [
        "Hold all eight",
        "八份全部暂缓"
      ]
    ],
    "hint": [
      "A system fault explains the pattern. Count how many visits have actually been verified.",
      "系统故障解释了异常模式。已有几次就诊完成了独立核验？"
    ],
    "why": [
      "This member’s bill cleared review. Each of the other seven still needs its own check.",
      "这位会员的账单已通过复核。其余七份仍须各自核验。"
    ],
    "paid": 110,
    "dates": [
      "2027-01-08",
      "2027-01-11",
      "2027-01-12"
    ],
    "links": [
      15,
      21
    ],
    "errors": [
      [
        "The export explanation does not verify the other seven bills.",
        "导出错误的解释无法核实另外七笔费用。"
      ],
      [
        "The other cases need checks. This individual match already passed.",
        "其余待查，本笔已独立核验通过。"
      ]
    ]
  },
  // File 32
  {
    "avatar": 0,
    "cat": "pay",
    "title": [
      "The written breakdown",
      "写给我的明细"
    ],
    "facts": [
      "Mei’s hospital bill is $600, including a $50 guest fee. Another plan paid $100 towards her care. This policy has a separate $50 deductible for the hospital stay and $340 of cover left.",
      "乔梅的住院账单是 $600，里面有 $50 陪护费。另一份保险已经报销了 $100 医疗费。这份保单的住院保障另有 $50 免赔额要扣，还剩 $340 额度。"
    ],
    "rule": [
      "Leave out the guest fee and what the other plan paid. Subtract the amount Mei must pay herself (the deductible). Pay 80% of the rest, up to the remaining limit.",
      "先去掉陪护费和另一份保险赔过的钱，再扣掉乔梅要自己承担的免赔额。剩下的报销 80%，最多不超过剩余额度。"
    ],
    "choices": [
      [
        "Pay $320 · deduct both $50 items before 80%",
        "赔付 $320 · 两笔 $50 都在乘 80% 前扣"
      ],
      [
        "Pay $340 · keep the guest fee and apply the cap",
        "赔付 $340 · 保留陪护费后按上限赔付"
      ],
      [
        "Pay $310 · apply 80% before the deductible",
        "赔付 $310 · 先乘 80% 再扣免赔额"
      ]
    ],
    "hint": [
      "Subtract three amounts before applying 80%. Compare with the balance last.",
      "先减去三笔金额，再乘 80%，最后与剩余额度比较。"
    ],
    "why": [
      "Bill $600 − guest fee $50 − other plan $100 − policy deductible $50 = $400. At 80%, $320 is below the $340 cap. Balance left $20.",
      "账单 $600 − 陪护费 $50 − 他保已赔 $100 − 本保单免赔额 $50 = $400。按 80% 赔付 $320，低于 $340 上限，剩余额度 $20。"
    ],
    "paid": 320,
    "dates": [
      "2027-01-14",
      "2027-01-18",
      "2027-01-19"
    ],
    "links": [
      1,
      9,
      22
    ],
    "errors": [
      [
        "Including the guest fee produces $360 before the cap. The hospital identifies it as a separate, ineligible charge.",
        "把陪护费算进去，封顶前会得到 $360。医院明细已单列该项，属于保障外费用。"
      ],
      [
        "Applying 80% to $450 gives $360. Taking the deductible off afterwards charges Mei the full $50 instead of reducing the reimbursable base.",
        "先用 $450 乘 80% 得 $360，再扣免赔额，等于从赔款里直接减 $50。应先从可报销费用中扣。"
      ]
    ]
  }
]
if (typeof module !== 'undefined') module.exports = CASES
