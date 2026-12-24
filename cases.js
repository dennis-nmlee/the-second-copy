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
      "Signed clinic receipt, $80. This outpatient visit falls after the waiting period. No deductions.",
      "门诊收据已签字，费用 $80。就诊时等待期已满，无须扣减。"
    ],
    "rule": [
      "Reimburse the amount spent, up to $100.",
      "按实际费用报销，最高 $100。"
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
      "The receipt supports $80. The $100 ceiling only limits how much can be reimbursed.",
      "收据金额为 $80，按实报销。$100 是报销上限。"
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
        "A ceiling cannot turn an $80 expense into $100.",
        "上限不能把 $80 的费用变成 $100。"
      ],
      [
        "The signed receipt is already in the file.",
        "签字收据就在卷内。"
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
      "The ward confirms two covered nights starting 21 Dec. A hospital bill shows $90.",
      "病房确认从 12 月 21 日起住院两晚，均在保障内。有一张 $90 的医院账单。"
    ],
    "rule": [
      "Hospital cash pays a fixed $60 for each covered night, regardless of the bill.",
      "住院津贴每晚定额给付 $60，与账单金额无关。"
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
      "Reimbursement requires an itemised bill. Ask for missing records before deciding.",
      "报销须有费用明细。缺少材料应先要求补交，再做决定。"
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
      "The portal timed out on the first attempt. The retry left two unpaid entries with the same visit, receipt and invoice number.",
      "首次上传超时。重试后出现两份未赔付的申请，就诊记录、收据和发票号都相同。"
    ],
    "rule": [
      "Merge repeated uploads before assessment. Retrying alone is no evidence of misconduct.",
      "重复上传须合并后审核。单凭重试不能认定违规。"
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
      "The missing itemisation for the 6 Jan card slip arrived this morning. All $320 qualifies. The deductible ledger shows $20 still to subtract. No prior payment.",
      "1 月 6 日刷卡凭条对应的费用明细今早已补齐，$320 全部符合条件。台账显示还需扣 $20 免赔额。此前尚未赔付。"
    ],
    "rule": [
      "Subtract the remaining deductible first. The plan pays 80% of what is left.",
      "先扣除剩余免赔额，再按余额的 80% 赔付。"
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
      "Ren chose Elm Clinic outside his plan at 10:00. The $150 visit was routine. Both contracted clinics in his district were taking patients then.",
      "徐任上午 10 时在网外的榆树诊所常规就诊，收费 $150。当时区内两家签约诊所都能接诊。"
    ],
    "rule": [
      "Outside care pays 60%. With confirmed lack of network access, pay 100% up to $175.",
      "网外就诊按 60% 报销。经核实当时无法在网内就诊，按 100% 报销，最高 $175。"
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
        "Decline as out of network",
        "因网络外就诊拒赔"
      ]
    ],
    "hint": [
      "Check access at the time of the visit before picking the rate.",
      "确定比例前，先核实就诊时能否使用网内服务。"
    ],
    "why": [
      "Routine out-of-network care qualifies at 60%. The plan pays $150 × 60% = $90.",
      "网络外常规就诊按 60% 赔付，$150 × 60% = $90。"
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
        "Being closer does not make an outside clinic eligible for the access exception.",
        "网外诊所更近，不代表网内无法接诊。"
      ],
      [
        "The outside rate still provides cover.",
        "网外就诊仍有相应的报销比例。"
      ]
    ]
  },
  // File 07
  {
    "avatar": 5,
    "cat": "review",
    "title": [
      "The attachment on appeal",
      "申诉中的附件"
    ],
    "facts": [
      "Open appeal. A note for the planned $140 specialist visit mentions a referral. Counter receipt W-184 lists R-6, accepted 4 Jan, due 6 Jan. No image found. Closure notice 7 Jan, challenged 8 Jan.",
      "申诉在审。$140 的预约专科就诊记录提及转诊。指定柜台回执 W-184 列明 1 月 4 日收转诊单 R-6，截止日为 6 日。电脑里找不到转诊单的扫描件。7 日发出结案通知，8 日收到申诉。"
    ],
    "rule": [
      "A counter stamp proves delivery. Trace the submission and verify a pre-visit referral with an authorised source. Keep the appeal open.",
      "收件章证明交件。申诉时须追查已交材料，向获授权的来源核实转诊单在就诊前签发。核验期间保留申诉。"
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
      "The stamp dates delivery. Who can confirm the issue date?",
      "柜台能证明收过什么。谁能证实单据何时签发？"
    ],
    "why": [
      "The receipt settles timely delivery. Records must trace R-6 and obtain the dated copy for verification. The appeal stays open without a new application.",
      "回执已证明按时递交。档案组须追查 R-6，取得有日期的副本核验。申诉继续，无须重新申请。"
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
      "P8 pays $220 and P3 pays $120. Ask the clinic to reconcile any code conflict before paying.",
      "P8 赔付 $220，P3 赔付 $120。代码不符时须先请诊所核对。"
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
      "An earlier envelope",
      "更早的信封"
    ],
    "facts": [
      "Routine visit and hand-in on 30 Dec, day 30. Both system fields show the index date, 4 Jan (day 35). The counter stamp says 30 Dec.",
      "常规就诊和交件均在 12 月 30 日，即保单第 30 天。系统收件栏和索引栏都显示 1 月 4 日（第 35 天）。柜台章为 12 月 30 日。"
    ],
    "rule": [
      "Correct receipt to the counter stamp. Routine cover starts with care on 31 Dec (day 31). Give reasons and appeal rights for any exclusion.",
      "按柜台章更正收件日。常规保障从 12 月 31 日（第 31 天）起按就诊日计算。拒赔须说明理由并告知申诉途径。"
    ],
    "choices": [
      [
        "Correct receipt. Explain refusal and appeal rights.",
        "更正收件日，说明拒赔原因及申诉途径"
      ],
      [
        "Correct receipt. Pay using day 35 as the coverage date.",
        "更正收件日，按第 35 天判定在保障期内并赔付"
      ],
      [
        "Correct receipt. Wait for a new filing after day 31.",
        "更正收件日，等待会员在第 31 天后重新提交"
      ]
    ],
    "hint": [
      "Which event must fall inside cover, the visit or the filing?",
      "保障生效后才算数的是哪一天，就诊日还是交件日？"
    ],
    "why": [
      "Correct receipt to 30 Dec. Day 30 was one day too early for routine cover. Explain the exclusion in writing and preserve the right to appeal.",
      "收件日更正为 12 月 30 日。就诊在第 30 天，距常规保障生效还差一天。书面说明拒赔原因，保留申诉权。"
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
      "The $95 visit was in year one. Han had Kora before enrolment. An independent clinician confirmed this visit was unrelated. Kora is a condition invented for this game.",
      "齐涵投保前就有柯拉症。本次就诊花了 $95，发生在保单第一年。独立临床复核员确认，这次看病与柯拉症无关。（柯拉症是游戏虚构的病名。）"
    ],
    "rule": [
      "In year one only, exclude visits related to pre-existing Kora. Pay unrelated visits in full.",
      "仅在保单首年，对与既往柯拉症有关的就诊不予赔付。无关就诊全额报销。"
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
      "A $180 visit on 29 Dec was filed in January. At review the old year’s ledger shows $65 available. The new year opened with $500.",
      "12 月 29 日就诊花费 $180，次年 1 月申请。审核时上年台账显示可用余额 $65，新年度初始额度为 $500。"
    ],
    "rule": [
      "Reimburse up to the annual balance for the year of service. Balances reset on Jan 1.",
      "按就诊年度的剩余额度报销。每年 1 月 1 日额度重置。"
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
      "Use the December ledger as posted. It supports $65 today. Leave the new year untouched.",
      "按目前入账的 12 月余额，本次可赔 $65。新年度额度不变。"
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
      "The clinic voided the original $220 P8 invoice. Its verified $120 P3 replacement now matches the signed note for the same visit. Nothing paid.",
      "诊所已作废原 $220 的 P8 发票。经核验，重开 $120 的 P3 发票与同次就诊的签字记录相符。尚未赔付。"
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
      "The hospital added a $250 night. The member has a receipt but the reason for the extra stay is missing.",
      "医院加收一晚 $250。会员有收据，但材料中未说明延长住院的原因。"
    ],
    "rule": [
      "A qualified independent reviewer must confirm the need for extra nights. Obtain the extension note first.",
      "额外住院须由具备资质的独立复核员确认必要性。先调取延住记录。"
    ],
    "choices": [
      [
        "Request the stay note for review",
        "调取延住记录送审"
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
      "The stay note gives the reviewer evidence to assess necessity. Missing evidence alone cannot settle it.",
      "延住记录可供复核人员判断必要性。仅凭材料暂缺不能下结论。"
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
      "The old plan covered through 31 Dec. A signed renewal took effect 1 Jan. The 1 Jan visit cost $160.",
      "旧保单保障至 12 月 31 日。签署的续保合同 1 月 1 日起生效，当日就诊花费 $160。"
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
      "A provider alert called for extra verification. A signed independent check confirms this $70 visit, code and receipt all match.",
      "机构预警要求额外核验。独立核验记录已签字，确认本次 $70 的就诊、代码与收据相符。"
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
        "Hold until delisting",
        "等到机构移出关注名单"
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
      "This separate benefit reimburses actual room charges up to $100 each night. No pooling. Fixed cash has no effect.",
      "本项独立保障按实际房费报销，每晚上限 $100，额度不互转。定额津贴互不影响。"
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
      "The first insurer paid $450 of this earlier $600 bill. We pay second under a separate benefit. All charges qualify. Our usual benefit would be $300.",
      "这张早些时候的账单共 $600，费用都符合保障范围。第一家保险公司已赔 $450。这次申请的是另一项补充医疗保障，由我们接着赔，按通常算法可赔 $300。"
    ],
    "rule": [
      "As second payer, pay the smaller of our usual benefit and the unpaid part of the bill.",
      "作为第二赔付方，按本保单正常赔付额与账单未获赔部分两者中的较低者支付。"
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
      "A different visit. Eight members’ bills from one clinic show the same invoice ID B8 and timestamp. An initial check cannot explain why.",
      "另一次就诊。同一诊所为八名会员开出的账单都显示发票编号 B8，时间戳也相同。初核无法解释。"
    ],
    "rule": [
      "The integrity team investigates unresolved patterns across members. Each decision requires evidence specific to that member.",
      "会员之间出现无法解释的共同异常，由专项核查组调查。个人结论须有该会员本人的证据。"
    ],
    "choices": [
      [
        "Refer pattern. Keep all eight files open.",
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
      "Send the pattern to integrity. One repeated field pair proves neither duplicate visits nor misconduct. Keep each file open.",
      "将共同异常转交专项核查。两个字段相同，无法认定重复就诊或违规。各份申请分别待审。"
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
      "The follow-up rider",
      "复诊附加险"
    ],
    "facts": [
      "Separate episode E6. The 5 Jan first-visit ledger shows the full $50 episode deductible used. A linked follow-up on 11 Jan cost $180, six days later.",
      "独立的诊疗周期 E6。1 月 5 日初诊台账显示，本周期 $50 免赔额已扣足。六天后即 1 月 11 日同一周期复诊，费用 $180。"
    ],
    "rule": [
      "Follow-ups within seven days share the first visit’s deductible. Reimburse 75% after any remaining deduction.",
      "七天内复诊与初诊共用一次免赔额。扣除尚余的免赔额后，按 75% 报销。"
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
      "The 5 Jan entry already used the E6 deductible. Six days is within seven, so $180 × 75% = $135.",
      "1 月 5 日已扣足 E6 的免赔额。复诊只隔六天，仍在七天内，因此 $180 × 75% = $135。"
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
      "A separate procedure bill lists $500. A signed waiver reduces it by $100 to $400. This rider has $40 of deductible left.",
      "另一笔诊疗项目账单标价 $500，签字减免 $100，实收 $400。本附加险尚余 $40 免赔额。"
    ],
    "rule": [
      "Use the final amount owed. Deduct the remaining deductible, then pay 80%, capped at $320.",
      "以最终应付费用为准，先扣除剩余免赔额，再赔付 80%，上限 $320。"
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
      "Different $210 visit. The current service entry is 31 Dec, year one. The clinic mentions a history of Kora without explaining this visit. The prior $95 review covered a different encounter.",
      "另一次就诊，费用 $210。目前登记的就诊日是 12 月 31 日，属保单首年。诊所提及柯拉症病史，未说明本次就诊原因。先前的 $95 复核仅适用于另一次就诊。"
    ],
    "rule": [
      "In year one exclude only related visits. Obtain an independent clinical opinion if the link is unclear.",
      "首年仅对相关就诊不予赔付。如关联不明，须取得独立临床复核意见。"
    ],
    "choices": [
      [
        "Request Kora link review",
        "申请复核与柯拉症的关联"
      ],
      [
        "Decline for prior Kora",
        "因既往柯拉症拒赔"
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
      "Open appeal after a 7 Jan closure. Counter receipt W-184 lists R-6 received 4 Jan, due 6 Jan. The clinic authenticated R-6 found in C17. It was issued 15 Dec for the $140 specialist visit on 17 Dec.",
      "1 月 7 日程序结案后，申诉在审。柜台回执 W-184 列明 4 日收到 R-6，截止日为 6 日。诊所已核实 C17 内的 R-6，签发于 12 月 15 日，对应 17 日的 $140 专科就诊。"
    ],
    "rule": [
      "On appeal, reopen and pay in full if the counter accepted the item on time and the verified referral predates the visit.",
      "申诉时，若指定柜台按时收到材料，且核实转诊单在就诊前签发，重开案件并全额赔付。"
    ],
    "choices": [
      [
        "Reopen on both records. Pay $140.",
        "凭两份材料重开并赔付 $140"
      ],
      [
        "Use the index date. Uphold closure.",
        "按录入日期维持逾期结案"
      ],
      [
        "Keep the appeal open for a new referral.",
        "保留申诉，等新开转诊单"
      ]
    ],
    "hint": [
      "Which date proves the referral preceded care? Which stamp proves it arrived by 6 Jan? Indexing answers neither.",
      "看哪个日期能确认先转诊后就诊？哪个章能证明 1 月 6 日之前或当天已交件？录入日无法回答这两个问题。"
    ],
    "why": [
      "W-184 proves delivery by the deadline. R-6 proves the referral existed two days before care. Only together do they settle both questions. Reopen and pay $140.",
      "W-184 证明按时交件。R-6 证明就诊前两天已开具转诊单。两份合看，两项要求才都得到证明。重开并赔付 $140。"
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
      "A duplicate alert held a $75 afternoon visit. The $60 morning visit that same day is already paid. Each visit has its own signed record.",
      "重复预警暂缓了下午 $75 的申请。当天上午另一次就诊已赔 $60。两次就诊各有独立签字记录。"
    ],
    "rule": [
      "Allow two covered visits per day with distinct records. Pay each once at its actual cost.",
      "有独立记录时每日可报销两次就诊。每次按实际费用赔付一次。"
    ],
    "choices": [
      [
        "Release $75",
        "支付 $75"
      ],
      [
        "Release $135",
        "支付 $135"
      ],
      [
        "Uphold duplicate flag",
        "维持重复判定"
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
      "Of the $180 visit on 29 Dec, $65 was already paid. An audit restored $90 to December by releasing a mistaken reserve for January exam E9. E9 itself is settled.",
      "12 月 29 日的 $180 就诊已赔 $65。审计发现 1 月的 E9 检查误占了上年额度，现已释放，上年恢复 $90 额度。E9 本身已结算。"
    ],
    "rule": [
      "Top up only the unpaid cost, up to the restored balance. Keep previous payments in place.",
      "只补赔尚未报销的费用，不超过恢复的可用额度。保留之前的赔付。"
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
      "Kora is excluded in year one only. From the start of year two, pay 80% for related visits.",
      "仅在保单首年除外柯拉症。自第二年首日起，相关就诊按 80% 赔付。"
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
      "The district’s only two contracted clinics share a building. A verified electrical fault closed it from noon. The network desk confirms no alternative at 15:00, when the $200 outside visit took place.",
      "本区仅有的两家签约诊所同在一栋楼。经核实，大楼中午起因电路故障关闭。15 时网外就诊，费用 $200，定点诊所服务台确认当时没有其他网内选择。"
    ],
    "rule": [
      "Outside care pays 60%. With confirmed lack of network access, pay 100% up to $175.",
      "网外就诊按 60% 报销。经核实当时无法在网内就诊，按 100% 报销，最高 $175。"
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
      "Match the time of care to the closure. Check the exception’s own limit.",
      "对照就诊和关闭时间，再看例外条款本身的上限。"
    ],
    "why": [
      "Unlike the earlier routine visit with access, both clinics were unavailable at 15:00. The full rate applies, capped at $175.",
      "此前常规就诊时可以使用网内服务，这次 15 时两家都无法接诊。适用全额报销比例，上限 $175。"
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
        "Using 60% overlooks the confirmed loss of access.",
        "按 60% 算忽略了已核实的网内服务中断。"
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
      "A separate $300 admission without prior approval is verified as an emergency. The independent clinical assessment of necessity is outstanding.",
      "另一次住院花费 $300，未事先获批，已核实为急诊。独立临床复核员尚未出具住院必要性意见。"
    ],
    "rule": [
      "A certified emergency substitutes for advance approval. A qualified reviewer must establish the need for every admission before payment.",
      "急诊证明可替代预先授权。每次住院在赔付前均须由有资质的复核员确认必要性。"
    ],
    "choices": [
      [
        "Waive approval. Await the necessity review.",
        "免预先授权，等候必要性复核"
      ],
      [
        "Waive both checks. Pay $300 for emergency care.",
        "急诊免两项审核，赔付 $300"
      ],
      [
        "Apply the approval rule. Decline this stay.",
        "仍须预先授权，拒赔本次住院"
      ]
    ],
    "hint": [
      "Two checks normally apply. Which one does the exception waive?",
      "通常有两项审核。例外条款免除了哪一项？"
    ],
    "why": [
      "The emergency waives only advance approval. Keep the claim open for the independent review outcome.",
      "急诊仅免除预先授权。申请保持待审，等待独立复核结果。"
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
        "Emergency verification does not replace the outstanding clinical finding.",
        "急诊核实无法代替尚未出具的临床意见。"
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
      "A clinic export fault repeated invoice ID B8 and the timestamp on eight bills. Only this $110 charge has been independently matched to a unique visit. Seven await checks.",
      "诊所导出错误导致八张账单的发票编号 B8 和时间戳重复。仅这笔 $110 费用已独立核实，对应唯一就诊记录。其余七份仍待核验。"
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
      "Separate inpatient benefit. Itemised bill $600 including a $50 guest fee. Another plan paid $100 towards eligible care. Our policy ledger shows a $50 deductible still due and $340 available.",
      "独立的住院费用保障。明细账单 $600，内含 $50 陪护费。另一份保单已赔付保障内医疗费用 $100。本保单台账显示尚须扣 $50 免赔额，可用额度 $340。"
    ],
    "rule": [
      "Remove guest charges and other reimbursements. Subtract this policy’s deductible, then pay 80% up to the available balance.",
      "先剔除陪护费和他保已赔金额，再扣本保单免赔额，按余额的 80% 报销，不超过可用额度。"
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
