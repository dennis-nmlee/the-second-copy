# Rules, story data and simulation checks

## Reproduce

From the project root, run `node tests/check-engine.cjs` and `node tests/engine-update.cjs` with Node 20 or newer. The suite uses built-in modules only. It reruns deterministic play and compares the complete simulation table with `docs/simulation.csv`. For an intentional rules change, `node tests/simulation.cjs --write` regenerates that table. The eight scripted routes and their answers are in `docs/routes.md`. Do not open that file before playing if you want to avoid spoilers.

Engine testing used Node 24.24.0. These are automated checks. The counts describe decisions, transitions and rendered text. The template pass evaluates the actual desk functions in a Node VM with a minimal document stub, local data and placeholder asset URLs. They give no human reading times or engagement data. Browser checks are separate.

## Regression results

| Named check | Observed result |
|---|---|
| Timeline | All 32 rows matched the service, intake and index fields, review calendar, member and prior-file links. The first referral lookup is blank, then becomes searchable on 18 January. |
| Policy-day arithmetic | December 30 and January 4 fall on days 30 and 35. December 31 is day 31. The January 5 to January 11 episode spans six days. |
| Scope and custody | Both languages keep the totals out of the first 12 scenes and C17 out of the first 15. The review identifies 228 accepted, 211 linked, 17 outside the count. The instruction follows both acknowledgements and precedes the certificate. |
| Claim choices | All 96 selectable proposals in each language passed against the same shuffled slots. Both errors per file have explanations. Every incorrect recommendation kept its reviewed amount. |
| Financial recalculation | Independent formulas produce 23 positive reviews totalling $3,221. The eight pending decisions are 03, 04, 07, 08, 13, 21, 24 and 30. File 09 is the only decline. A run with a correction also totalled $3,221. |
| Paper inspection | 140 distinct record strings per language. The two supported source descriptions were checked before enumerating 288 pairs × two orders × two languages, or 1,152 submissions. Each set has one accepted unordered pair. |
| Shift evidence | 42 pairs × two orders × two languages, or 168 submissions. Only a matched pair earned 8 credits. Inspections never raised the ending evidence count. |
| Interrupted choices | JSON checkpoints after one mark, two marks and submission. Unmark, half-finished skip, reverse order and repeat submission all preserved accounting. Trust gains at 98, 99 and 100 were 2, 1 and 0. |
| Opening | All 16 right/wrong patterns reached the first break. Perfect opening, 82 trust, 66 credits, 460 points. All four wrong, 42 trust. |
| Tools | All six prerequisite pairs, prices and effects tested. Shop gates 0, 4, 6, 10 and 12 visible items. One ordinary early-reveal game purchased all 12 for 605 credits. |
| Scan and hints | A scan removed only an incorrect choice, once per file. Extra scans reset at the next shift. Free hint and 30-point reduction were exercised by family. |
| Protection | Review team and Quality circle together reduced the first eligible error to 2 trust. The next mistake cost 17. Trust 1 remained playable. At zero the result appeared first, with no restoration, bonus or further sale. |
| Badge routes | Ordinary correct calls and three purchases obtained the Daily team badge for all 3,653 UTC dates from 2024 through 2033. Earned trust is retained after a dip. An assisted answer does not earn unassisted credit. |
| Daily | Two groups of four with no repeated file, distinct seeds, eight reviews, one staffing choice, no inspections or break evidence. The run cannot set a Story ending. |
| Replay | The validator replayed 177 committed actions after 280 additional selection toggles. Even without scan restrictions the bound is 182 committed actions. Altered payouts, purchases, scores, streaks, flags, plan records and duplicate rewards were rejected. |
| Callbacks | Each of seven break records was exercised with a correct and a corrected prior claim under all three staffing choices. Both languages supplied 21 distinct callback texts. |
| Template replay | 192 localized decisions produced matching result and restored Casebook text. Six replay campaigns checked both prior-call outcomes, all staffing paths, the timing of journal disclosures and the subtraction after a solve, miss or skip. |
| Endings | Eight ordinary routes passed at four seeds. Checks include priority overlaps, threshold misses, losses at 15 and 16, and loss on 32 after the full $3,221 had been reviewed. |

## Daily distribution and recovery update

The original draw seeded its first shuffle directly with the calendar date. Consecutive dates often picked the same file to omit from the available Payment positions. Across 2027 the least frequent file appeared 68 times and the most frequent appeared 113 times. One file was absent for 109 consecutive days. The new schedule shuffles the eight files of each family every four UTC days and assigns two unused entries per day, one in each shift. Shift order remains shuffled. The 2027 range is 91–92 appearances and the longest absence is six days. The calendar test checked all 32 files in each of 1,000 consecutive blocks, including month ends and leap days.

Daily records from the initial release keep the previous deck for resume and same-day retry. A captured five-review legacy checkpoint retained its 570 points, 74 credits, $500 of reviewed payments, break plan and purchase. It finished at 1,020 points. A later date uses the new schedule. Story rules, prices, payments and storage namespace are unchanged.

A damaged Daily ledger could previously cause a recent valid Story stamp to disappear when the entire record rolled back. The loader now restores each independently valid run or ending as a unit. The recovery test retained the latest corrected Story review while replacing the damaged Daily ledger with its earlier saved version. It also tested the reverse, independent damage to both saved snapshots, a broken preference and an invalid ending. The next committed record passed a clean reload. If neither copy has a valid run, the player still receives the recovery warning and starts that mode afresh.

The browser comparison used the original public release in a clean Chromium profile. Only the local test profile was modified. With the unrelated Daily ledger damaged, the original resumed file 01 with zero reviews, no payment and 70 trust. The revised local version in Chromium and WebKit retained the unresolved corrected review, $80 paid and 63 trust. In both updated browsers the prior Daily also completed, retried unchanged and rolled to the next version at midnight UTC.

For a browser comparison, serve the project locally on port 8080 and run `BASE=http://127.0.0.1:8080/ BROWSER=chromium node tests/engine-update.cjs --browser`. Repeat with `BROWSER=webkit`. The optional `BASELINE=1` flag expects the original rollback and previous schedule. The browser checks require Playwright. The default Node-only checks read the current project.

## Staffing enumeration

Each row below covers all 2,187 possible seven-break schedules from fresh play, using checkpoints to reuse common prefixes. All 6,561 complete histories ended with 100 trust, 4,650 points and $3,221 paid. These perfect-decision sweeps do not test human difficulty.

| Purchases and evidence | Ending counts by number |
|---|---|
| Neither | #3 379 · #4 379 · #6 1,429 |
| Four basic tools after file 12, no evidence | #3 379 · #4 379 · #5 379 · #6 1,050 |
| Four basic tools after file 12, seven matched pairs | #1 1,806 · #2 381 |

The independently expected number of schedules using all three staffing approaches is 3⁷ − 3 × 2⁷ + 3 = 1,806. The number with a given majority is 35 × 8 + 21 × 4 + 7 × 2 + 1 = 379.

## Simulated balance

Each accuracy row combines 1,000 date seeds starting January 1, 2027 with five buying strategies. The same seed and accuracy use the same random decision draws across strategies. A miss chooses one of the two other slots. Bots skip all optional evidence and assistance, including scans. They buy nothing, take affordable tools in index order or reverse order, prioritise trust recovery, or prioritise score. All except the last use callbacks at the break. The score strategy uses quality checks.

| Accuracy | Story completed / 5,000 | Daily completed / 5,000 |
|---|---:|---:|
| Random, one in three | 11 | 266 |
| 50% | 346 | 1,190 |
| 75% | 4,201 | 3,776 |
| 90% | 4,991 | 4,819 |
| 100% | 5,000 | 5,000 |

The CSV retains all 50 strategy rows with mean score, 10th percentile, median, 90th percentile, completion, mean files reached, purchases and counts of failures by shift in order. Scores include failures. There were no deadlocks in 50,000 completed simulations. Each saved final state passed replay. All 12 tools were reachable in Story. Daily intentionally excludes Quality circle.

At 75% accuracy in Story, trust-first spending finished 967 of 1,000 runs versus 589 for score-first. The median scores were 2,880 and 3,480 respectively. At 90% accuracy score-first finished 994 of 1,000, with a median of 5,322.5. Protecting trust was the strongest completion strategy at lower accuracy. The rules still reward score-seeking when the player seldom misses. One in three play almost always failed. No repeatable evidence reward was found. The weakest 50% Story strategies lose often around shifts three and four. That is a useful point to observe with people, especially when assessing frustration and repetition. Spending, reading speed and real decision quality require human testing.

## Defects and repairs

| Severity and reproduction | Expected and observed | Repair and retest |
|---|---|---|
| High · Edit a saved opening cost or shift plan while keeping aggregate arithmetic plausible | Old validation tolerated historical scores and unknown prior staffing decisions. A new campaign should accept only a reachable ledger. | Switched to deterministic replay of bounded committed actions. Fabricated records and duplicate rewards fail. A legal result survives a round trip. |
| Medium · Send a scan or purchase before its introduction | Source rules accepted the action even where the interface hid the control. | Enforced reveal timing in the engine, retained early reveal and Daily. Tested the five introduction stages and disabling early reveal after purchase. |
| Medium · Try to buy an unused extra scan when other tools already cover the remaining files | The old expiry check focused on the final shift. Earlier redundant purchases remained possible. | Count remaining eligible scans and preserve useful specialist prerequisites. Tested the last shift, last file, low budget and a full 12-tool route. |
| Medium · Compare the two later inspection sets involving H10 | Two Simplified Chinese source descriptions repeated. Each inspection should supply a distinct set of records. | The later distractor was replaced. Both language inventories contain 140 distinct records. All ordered pairs passed again. |
| Low · Revisit the trust badge after a mistake | Progress based only on current trust could lose an earned threshold. | Store and replay peak trust for this run. Tested a fall from 100 to 83. |

The replay ledger detects invalid state and corruption. It cannot prevent someone with editor access from constructing a genuinely legal alternative history. The local game has no competitive online ranking.
