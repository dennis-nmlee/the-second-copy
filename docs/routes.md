# Spoilers · Eight reproducible routes | 剧透 · 八条结局路线

Start a fresh Story. Skip all pre-decision inspections. Avoid hints and scans to reproduce the exact scores. Use the supported action in the answer key except for files in the miss column. Either unsupported option gives the same totals. Complete only the listed break puzzles. Select staffing left to right in shift order, then continue after the final independent review. The letters below refer to staffing, never the shuffled claim buttons.

新开故事模式。跳过所有案内查纸，不用提示或扫描，即可复现下表分数。除“错题”栏外，按文末答案选择。故意判错时，选任意一个错误选项，数值相同。只解表中列出的班后拼证题。按从左到右的字母顺序安排下一班人手。最后一次复核后按继续。字母只代表排班，与随机排列的理赔按钮无关。

* **C** Member callbacks / 会员回电
* **Q** Quality check / 质量检查
* **P** Paired review / 双人复核

| Ending / 结局 | Miss / 错题 | Solved breaks / 拼证 | Staffing / 排班 | Correct / 判对 | Trust / 信任 | Score / 得分 |
|---|---|---|---|---:|---:|---:|
| 1 Both Copies · 一式两联 | 01, 02, 03 | 1–5 | C Q P C Q P C | 29/32 | 100 | 4200 |
| 2 Seventeen · 第十七份 | 04, 08 | 1–4 | C Q P C Q P C | 30/32 | 100 | 4110 |
| 3 After Six · 六点以后 | — | — | C C C C Q Q Q | 32/32 | 100 | 4650 |
| 4 The Wrong Answer · 错题簿 | 01, 05, 09, 13, 17, 21 | — | Q Q Q Q C P P | 26/32 | 62 | 3150 |
| 5 A Second Chair · 第二把椅子 | — | — | P P P P Q Q Q | 32/32 | 100 | 4650 |
| 6 Forwarding Address · 转交地址 | — | — | C Q P C Q P C | 32/32 | 100 | 4650 |
| 7 Under Supervision · 跟岗 | 01–07 | — | C | 0/7 | 0 | 0 |
| 8 Somebody Else Signs · 别人的签名 | 11–16 | — | P P P | 10/16 | 0 | 1350 |

Only route 5 needs purchases. At the first break buy Benefits calculator and Policy index. At the second buy Review team, at the third Anomaly alerts. The total spend is 140 credits. Other routes buy nothing.

只有路线 5 需要升级。首班后购买赔付计算器和条款索引，第二班后买复核团队，第三班后买异常预警，共花 140 团队点数。其余路线不买升级。

To reproduce a late loss on file 32, choose P at every break and solve all seven break puzzles. Get files 01–26 right and the last six wrong. At the last result the reviewer has already authorised Mei’s $320. The ledger totals $3,221. The handover is all that remains. For the other side of the early-loss boundary, miss files 10–15 after nine correct calls and use P at each break.

要复现第 32 案交接失败，每班都选 P，七次拼证全部答对，前 26 案判对，最后六案判错。乔梅的 $320 已获复核，账上合计 $3,221。未完成的只有交接。另一个边界测试是前九案判对，第 10 至 15 案判错，每次排班都选 P。

## Reviewed action key · 复核答案

Numbers are incremental payments. The original status of each pending review stays in the Casebook.

金额仅列本次新增给付。下次补件或复核不会改写卷宗中的原始待办状态。

| Files / 案号 | 1st | 2nd | 3rd | 4th |
|---|---|---|---|---|
| 01–04 | $80 | $120 | Itemised bill / 费用明细 | Merge, keep open / 合并待审 |
| 05–08 | $240 | $90 | Trace and verify, appeal open / 核查原件，保留申诉 | Reconcile / 核对编码 |
| 09–12 | Correct date, decline with appeal / 更正收件日，说明拒赔及申诉权 | $95 | $65 | $120 |
| 13–16 | Request stay note / 调住院记录 | $120 | $70 | $160 |
| 17–20 | $150 | $100 | $220 | $90 |
| 21–24 | Refer pattern, keep open / 移交异常，个案待审 | $135 | $288 | Independent link review / 独立评估关联 |
| 25–28 | $140 | $75 | $90 | $168 |
| 29–32 | $175 | Necessity pending / 等待必要性评估 | $110 | $320 |

## Break pairs · 班后拼证

1. Itemised clinic entry and the matching payment receipt / 诊所费用明细与相应付款收据
2. Authorised counter stub and matching indexing log / 指定柜台存根与同号录入日志
3. Complete daily acceptance register and linked list covering the same day / 当日完整收件簿与同范围已关联清单
4. Sealed dispatch list and depot’s countersigned intake / 封箱交运单与接收站会签收件单
5. Yan’s itemised receipt and countersigned C17 contents manifest / 罗燕的材料回执与 C17 会签内容清单
6. Unique source encounters and versioned export comparison / 独立就诊源记录与不同版本的导出对照
7. Reconciled exception inventory and acknowledged successor open items / 已核对异常清册与接手组签认的未结清单

The executable routes in `tests/routes.cjs` create their starting states through normal play. `tests/fixtures.cjs` stops each run just after the last stamp. The ending is computed on Continue, with no explicit ending identifier in any saved state.

自动化路线从全新存档开始，走正常操作流程。测试存档停在最后一次盖章后，继续时才根据实际记录计算结局，存档不指定结局编号。
