# Playtest and repairs · 第二联复测

[Play the game · 开始游戏](https://dennis-nmlee.github.io/the-second-copy/) · [Controls](controls.md) · [Regression plan](test-plan.md)

**Story spoilers below · 下文含剧透**

This review starts from the public build [91b2ac9](https://github.com/dennis-nmlee/the-second-copy/tree/91b2ac96b18586df8b6d596067e087c556960d39). The ranking reflects the severity of lost progress, decision fairness, frequency of friction and impact on the mystery. It is an editorial judgment informed by scripted play, bilingual review and rendered screens. There were no human participants or physical-device sessions.

以原公开版本为基准，按存档风险、判断公平性、遇到频率与叙事影响排列。采用真实浏览器引擎、模拟触屏、键盘通关、双语审读和画面复查。没有招募真人或使用实体手机。下列排序属于设计判断，并非玩家统计。

## Twenty findings, in priority order

| Rank | Area | Reproduction and impact | Change and verification |
|---|---|---|---|
| 1 | Save integrity · 存档隔离 | In a test profile, change only the Daily payment, then reload a corrected Story result. An intact $80 review disappeared and trust jumped from 63 back to 70. | Recovery checks each entire run, card and best independently against the prior checkpoint. Both engines keep Story at $80 and 63. The reverse corruption, malformed entries and simultaneous writers are tested too. |
| 2 | Mobile feedback · 手机复核 | On a 375 × 667 phone viewport the top of the file 25 verdict was about 855 pixels down. A player could read Yan’s reaction without seeing whether the recommendation stood. | The result begins with a single stamped decision. The scene and precise explanation follow on phones. On desktop they share a spread. The updated stamp is within the first 300 pixels on this route. |
| 3 | Decision fairness · 选项公平 | Read only the lengths on 07. The English choices had 59, 8 and 28 characters. A long process description repeatedly stood out against abrupt alternatives. | Rewrote six sets in both languages. The three English lengths on 07 are 48, 48 and 49. Each choice expresses a plausible procedure. Tests check length spread, distinct choices and reviewer logic. |
| 4 | Date provenance · 日期来源 | In 09 the top strip said Received 30 Dec while the file said the system recorded 4 Jan. On 25 the hint called it an upload. In 24 a disputed service date appeared final. | The strip distinguishes a counter stamp, new attachments, the as-entered visit, and corrected service date. The appeal separately identifies referral issue, care, receipt deadline and indexing. Tested 07/09/24/25/28 across languages. |
| 5 | Proof · 证据边界 | In the original evidence sets, an absent image could imply a physically missing item. Some comparison questions gave away the inference on a single page. | Revised inspections 06/07/25 and break puzzles 3/6/7. The player has to match scope, dates or provenance. Pair tests exercise both selection orders and independently check what the revised documents prove. |
| 6 | Final calculation · 两笔五十元 | On 32 a bare $340 could mean either $50 was skipped, yet the reviewer attributed a particular mistake. Mei asked for a written breakdown and got one dense paragraph. | Each option says how it treats the deductions. A yellow member statement separates hospital guest fee, prior payment and policy deductible. Recalculated the $320, $340 and $310 routes. Old recommendations keep their original wording. |
| 7 | Daily variety · 每日题库 | Across 2027 seeds one Payment case was absent for 109 consecutive days. File counts ranged from 68 to 113. | Each fixed four-day UTC block now deals the full deck. Tests span 4,000 dates. The 2027 range is 91–92 with a maximum six days absent. Old same-day challenges keep their draws on retry. |
| 8 | Returning files · 后续处理 | After paying 25, the Casebook still displayed 07 as just Pending. Earlier links showed bare numbers below the buttons. A separate episode could look like an appeal. | Added named relationships and later dispositions without changing historical decisions. File 07 shows the later $140. File 21 shows one later payment and seven outstanding checks. Separate visits remain separate. |
| 9 | Help before commitment · 盖章前辅助 | The inspection, hint and scan appeared below all three irreversible decisions. On a phone those controls often fell below the fold. | Moved assistance above the stamp actions, introduced scans and inspections when available, and kept point cost and the cap visible. Tested order, missed checks and interruptions. |
| 10 | Investigation · 调查进度 | By shift seven the journal opened at shift one, interspersed with entries with no text. Reconstructing the two anomalies meant scrolling through most of the game. | A current evidence note separates established facts from open questions. Latest shift opens first, prior shifts expand, and quiet cases use the actual reaction. Early screens are checked for future evidence. |
| 11 | Custody · 交接时间 | Compare 04 and 17. The fresh delivery refused on 11 January sounded like the proof of custody for 4 January. | Shu dates the earlier, countersigned manifest. Its seal matches the dispatch record. A separate routing log explains the scan queue. Tested the distinction before the attachment reference appears. |
| 12 | Appeal payoff · 申诉回电 | Play through Yan’s phone call after missing 07. The leave request entered the story only as it was crossed out, and the narration anticipated gratitude. | On 07 Yan asks about a morning off. On 25 she gets her form before the answer. Her rota question and the stroke of her pen carry the payoff on all three routes. |
| 13 | Continuity · 角色记忆 | A corrected 06 left Ren referring later to a detail the player had never heard. After 13 one staffing route delivered a request the ward seemed to have received already. | Moved the time reference before Ren’s decision. Separated the letter’s dispatch, hospital mailroom and ward records. Nine full staffing and correction routes cover both threads and both languages. |
| 14 | Visual evidence · 回执对照 | On 01 and 25 the painted paper was too small to read. Crucial dates lived inside prose although the scene asked the player to compare two physical records. | Seven results now set the decisive facts side by side as readable slips. They appear after stamping. The opening identifies W-092, Monday and Thursday. The appeal distinguishes W-184 from R-6. |
| 15 | Image navigation · 插图回看 | Open an illustration from a reviewed file. Closing it discarded the file. The fourth panel had no enlarged view, and stepping between panels meant leaving the image. | Added an enlarged sequence, Previous/Next, arrow keys and a return control with saved position. Only the three available panels appear before review. The fourth uses the chosen reaction. |
| 16 | Pair feedback · 证据反馈 | Select one correct and one irrelevant paper. Ticks indicated selection while a border indicated correctness. Players had to compare repeated text to tell which selection failed. | Each relevant paper is marked with words and a symbol. The debrief states the reward or explains a miss with no penalty. A mixed pair is tested on both form factors. |
| 17 | Shift planning · 排班效果 | On phones the tools budget was above a long puzzle. After solving it, the staffing controls gave no convenient route back to spend the credits. The chosen support then disappeared. | A live wallet sits beside staffing. The following shift identifies the choice and benefit. Late quality bonuses disclose their timing. Buying an upgrade refreshes the underlying file. |
| 18 | Register puzzle · 核对件数 | With puzzle three skipped, a blank answer acted like asking for help, −2 consumed the comparison, and Enter did nothing. | Numeric input requires a whole number from 0 to 228. Enter submits, Ada’s demonstration is independent, and the saved result survives reload. The test rejects −2 and submits 17 by keyboard. |
| 19 | Access and onboarding · 操作引导 | The first desk gave little context for trust. The collapsed menu lost its accessible name. Restoring a scene silently hid the next one. A failed script could leave the page blank. | Added a brief role and trust cue, named menu, low-trust warning, persistent scene restoration, loading notice and retry on failed startup. Daily labels use 1–8 in play order. Verified focus, reading order and mode switches. |
| 20 | Endings · 结局去向 | Reach Seventeen or A Second Chair. The local desk’s fate or the examiner’s new assignment was implicit. | The scenes now close the temporary counter and identify the player’s work tracing old batches or leading the central desk. Both epilogues are checked from legal play. |

## What was tested · 验证范围

- The revised rules retained the $3,221 payment oracle, 23 payments, eight decisions pending on their review dates and one refusal with appeal rights. The [engine report](engine-qa.md) and [seeded results](simulation.csv) cover success and failure distributions.
- The full browser test plays Story and Daily on desktop with keyboard decisions and at phone size with explicit touch input for decisions and Continue. Auxiliary controls mix native interactions and scripted activations. The regression also visits ten screen configurations and all eight endings from ordinary action histories.
- The first WebKit test inferred touch capability from a property that returned zero even in an emulated mobile context. This selected the mouse path and bypassed intended spacing between inputs. The revised test selects the input from the configuration, scrolls the target into view and waits for the transition without sending a second tap. The game retains its 16-pixel, 320 ms protection.
- The separate desk test makes one deliberate error on file 02, submits a mixed inspection pair, skips the third break puzzle, tests the comparison, switches language and reaches Both Copies with $3,221. Its 20 interface assertions are a subset of the checks above. Content quality and visual judgments also require reading the two versions.
- The five new scripts complement the original automated checks. For play on a local host or the public release, set BASE to the game URL with the trailing slash and run the commands below from the repository root.

```sh
node tests/claims-update.cjs
node tests/story-update.cjs
node tests/engine-update.cjs
for browser in chromium webkit
do
  BROWSER=$browser node tests/desk-update.cjs
  BROWSER=$browser node tests/engine-update.cjs --browser
  BROWSER=$browser node tests/recovery-update.cjs
  BROWSER=$browser node tests/browser.cjs
done
```

**限制**　桌面与手机尺寸使用 Chromium 和 WebKit 引擎。模拟触摸并不能验证实体手机、所有辅助技术或真人理解程度。自动回归涵盖通关、失败、历史记录、跨日、题目、积分、证据和结局。剧情与画面的判断来自逐条审读和实际渲染检查。
