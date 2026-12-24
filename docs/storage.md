# Browser checkpoint tests · 浏览器存档测试

These tests run against the project files served from loopback. They use fresh browser profiles, the real DOM and browser storage. They do not touch a player’s existing save. Run `node tests/storage.cjs` from the project root with Playwright and its Chromium and WebKit engines available. No server setup is needed. The test starts its own server on 127.0.0.1, port 8142, and closes it on completion.

测试通过本机临时服务器加载项目，使用独立浏览器环境、实际操作界面和浏览器存储，不读取玩家已有的存档。准备好 Playwright、Chromium 和 WebKit 后，在项目根目录运行 `node tests/storage.cjs`。测试会自行启动并关闭本机服务器，默认端口为 8142。

**Final result.** All 12 scenarios passed in both engines, 24 passes in total. Two storage hardening fixes were included in the retest.

**最终结果。** 两个引擎各通过 12 项，共 24 项。复测包含两处存档保护修正。

## Test configuration

Node 24.24.0, Playwright 1.62.1, Chromium 143.0.7499.0 and WebKit 26.5. Each browser used a 390 × 844 mobile viewport, touch enabled, reduced motion, US English primary locale and Shanghai time zone. `BROWSER=chromium` or `BROWSER=webkit` selects one engine. `CHROMIUM` can provide an alternate executable path. `STORAGE_PORT` can select a free port. Normal browsers with the matching dependencies installed require no local path override.

Each scenario gets a new context. Tests activate DOM buttons or send keyboard input and inspect the visible state alongside the saved record. The touch test sends real Playwright touchscreen taps. A second step dispatches precisely positioned DOM click events to probe the pixel boundary. The clock, backend failures, corrupt checkpoints and active leases are controlled test inputs. Ending fixtures come from ordinary engine actions and stop on a real review result before Continue.

| Scenario | Expected and checked behaviour |
|---|---|
| Storage blocked | A simulated access error produces a persistent warning. The player reaches file 02 without a disk write. |
| Storage quota | Writes fail after the initial save. The game continues in memory. Reload restores the last durable checkpoint. |
| Stale tab | One tab stamps a claim while another has a dialog open. The stale dialog closes, the old interface becomes inert and further input cannot replace the commit. Both tabs can reload the latest revision. |
| Active and expired lease | A competing live lease blocks a write. Expired leases allow a new save. A successful write releases the lease. |
| Financial corruption | Change the reviewed payment to $999,999 and inflate credits. The previous corrected result is restored with a warning. Acknowledge and continue once to reach $200 after file 02. If both snapshots are malformed, recovery shows a fresh title and a warning. |
| Paper pairs | Reload after the first selection, after submission and on a pending result. The first break stays at 74 credits, the first inspection at 84 trust, and file 05 closes at 87 trust with $440 cumulative payment. Submitted checks cannot be paid twice. |
| Mode separation and midnight | Complete a full Daily at 1,050 points, retry and keep the deck and best. Advance the virtual clock from 23:59:40 UTC to 00:00:00 UTC, then trigger visibility return. The new date receives a new deck. Story retains its unresolved corrected result. Cancelling or confirming Story restart leaves Daily and both best scores intact. |
| Ending collection | Start from each of eight legal pre-Continue results. Finish, cancel restart, confirm restart, reload and verify the entire collection. Switch to Simplified Chinese while replaying an early-loss card. |
| Touch guard | A nearby second sound-control tap inside 320 ms is ignored. A tap after 360 ms works. A synthetic tap 16 pixels away on a newly appeared Continue is ignored, while 17 pixels or a later tap proceeds. |
| Competing submissions | Launch two different recommendations for the same file in separate tabs. Verify one new revision, one reviewed $80 payment, the previous checkpoint and an out-of-date warning. Reload both tabs and compare the retained result. |
| Collection type | Reject empty arrays and strings in either the gallery or best-score fields. Recover the last verified review. |
| Malformed lease | A damaged writer record no longer disables durable saves. The next stamp commits and the transient lock is cleared. |

## Repairs and limits

Two findings were addressed in the storage layer during testing. Empty arrays or strings could be interpreted as valid collections, risking loss of later additions. The loader now requires object maps. A malformed writer lease previously entered the generic storage failure path. It is now discarded as an invalid lease, and a valid lease has a bounded lifetime.

A test harness correction separates input latency from duplicate suppression. During a parallel workload one Chromium tap pair reached the browser 463 ms apart. That exceeds the suppression interval. The test now checks both toggles on such a pair and requires a second pair measured inside the 320 ms interval to demonstrate actual suppression. Failure to achieve an in-window pair still fails the test.

This suite exercises observed tab interleavings, including a simultaneous submission attempt. It cannot prove every possible scheduler interleaving. Clearing site data removes local saves. Storage restrictions for directly opened files vary by browser. These are emulated mobile browser contexts. The suite does not establish behaviour on a physical phone, a public site or a particular regional network.
