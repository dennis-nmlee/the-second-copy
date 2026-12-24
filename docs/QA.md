# Release verification · 交付验证

[Second playtest and 20 repairs · 第二轮测试与修复](playtest.md)

**25 December 2026 · local release.** The multi-file game and self-contained edition were tested independently. This record covers the local build. It does not establish public availability. All test names and scope are in [the plan](test-plan.md).

**2026 年 12 月 25 日 · 本地版本。** 项目版和离线版分别测试。以下结果适用于本地版本，不能证明公网或中国大陆访问情况。

| Area | Result and evidence |
|---|---|
| Rules and continuity | Passed. [Engine report](engine-qa.md) covers all 96 actions in English and 简体中文, all 42 callback histories, 16 opening patterns, all 12 purchases, 50,000 seeded runs and 6,561 combinations of staffing and strategies. See [raw distribution](simulation.csv). |
| Payment oracle | Passed. A full campaign paid $3,221, both for perfect play and a campaign with a corrected opening. 23 payments, 8 pending on their own review dates, 1 refusal with appeal rights. The claims record keeps the original disposition. |
| Pair oracle | 140 distinct bilingual inspection entries in 28 sets. 288 unordered inspection pairs and 42 break pairs were tried both ways in both languages. Correct, incorrect, skipped, repeated and interrupted actions were exercised. |
| Browser campaign | Passed in Chromium 143.0.7499.0 and WebKit 26.5 on Linux via Playwright 1.62.1. Each completed one desktop keyboard Story and Daily, then one emulated mobile Story and Daily with native touch on decisions and Continue. Other controls use a mixture of native interactions and DOM clicks. The campaign included a correction, a missed inspection, a reload before submitting a pair and a language switch during a result. |
| Screen matrix | Both engines opened both languages and settings, help, endings, badges, Quick desk and Read scene at 320×480, 320×568, 375×667, 390×844, 430×932, 667×320, 768×1024, 1440×900, 290×623 and 375×667 with 150% root text. No horizontal overflow or visible control below the test tolerance of 43 CSS pixels. Primary controls target at least 44. Full campaign sweeps used 390×844 and 1440×900. |
| Endings | Passed all eight pre-Continue checkpoints in each engine. The fixtures in tests/fixtures.cjs play legal actions from the start. Screenshots show the reviewer result advancing into the qualifying closing scene. The gallery retained all eight. [Routes with spoilers](routes.md). |
| State handling | 12 scenarios × 2 browsers passed. [Storage report](storage.md) covers stale and simultaneous writes, corruption, in-memory fallback, retries, mode separation, UTC rollover, duplicate inputs and the collection after restart. |
| Artwork | 128 story scenes + 1 title + 8 endings. The 16 portraits and 8 supporting images are separate. 161 distinct byte sequences, every image decoded in both offline engines. Across the 137 story images, the closest 16×12 normalised luminance comparison was 0.7915 (two monitors, files 23 and 31). This comparison supplements the illustrated shot list and visual review. |
| Screenshots | 40 browser captures in shots/. Reviewed the opening, decision surface, returning claimant, correction, late evidence, break, journal, last file and endings in desktop and phone layouts. See [character notes](characters.md) for visual continuity targets. |
| Offline release | tests/offline.cjs decoded all images, completed 32 calls and checked every closing route in each standalone build session. No HTTP requests. Chromium used offline mode. WebKit's offline emulation blocks even local file navigation in this environment, so the WebKit test rejected all HTTP(S) requests and counted attempted requests instead. Missing artwork did not prevent decisions in the multi-file test. |
| Static serving | tests/parity.cjs compared 171 runtime files served from 127.0.0.1 to the release folder byte for byte. This was a local test with no account. No geographic assertion follows from it. |
| Human testing | **0 people, 0 physical devices.** No measured first-decision time, comprehension, repetition threshold or play duration. No physical notch or assistive technology certification. |

## Pacing estimate · 时长估计

The reading script models a first visit with all correct recommendations, all inspection and break records opened and callbacks, quality, paired staffing in rotation. It counts each document and unique passage once. It excludes repeated UI, dates in headers, extra review of past cases, setup, hints and alternative branches. The separate cake comparison contributes approximately another 40 words, depending on the branch.

- English content contains 7,154 alphabetic words or 7,591 units including numbers and identifiers. At 180 words per minute, this gives approximately 40–42 minutes of reading. Allowing 18–23 minutes to compare evidence and decide suggests 58–65 minutes.
- Simplified Chinese has 11,836 Han characters or 12,701 units including numerical and Latin groups. A separate working assumption of 300 Han characters per minute gives roughly 39 minutes of reading. Allowing 18–23 minutes of decisions yields about 57–62 minutes. These are design assumptions, not measurements.

统计路线为全部判对，查阅所有原件与班间材料，轮流选择三种排班。每份材料只计一次，排除重复界面、其他结局、提示与回看。英文按每分钟 180 词估算，全程约 58 至 65 分钟。中文路线共 11,836 个汉字，单独按每分钟 300 字及 18 至 23 分钟决策时间估算，约 57 至 62 分钟。真人测试人数为零，均非实测。

## Repair log · 修复记录

The engine and storage reports record the financial validator, late tools, duplicate documents, badge persistence and corrupt save repairs with their retests. Additional UI checks included the following.

| Severity | Reproduction and observation | Change and retest |
|---|---|---|
| Medium | Open an enlarged narrow review with a long disposition. The rotated seal used an absolute position and could overlap the label. | Placed the stamp in its own grid column. Rechecked the mobile and desktop results and all correction screens in the decision templates. |
| Medium | Switch interface language in an open panel, or replace a selected paper. Rebuilding the panel removed focused controls. | Focus now follows the same available button or Close. Modal Escape, marking, language changes and the campaign paths passed again. |
| Low | With Quick desk on, a fresh visit correctly hides the scene. A test incorrectly assumed that reopening a file reset the preference. | Corrected the test to restore the on-demand scene before toggling. Both browser matrices passed. |
| Test harness | An automation run triggered two touch actions inside the protective interval at the same screen position. The next action was ignored as designed. | Separated intentional automated taps by 345 ms. The separate storage test measures in-window suppression. The game has no forced delay. |
| Test harness | WebKit offline emulation rejected file navigation. | Blocked HTTP(S) at the request boundary, reran all offline checks and observed zero network attempts. |

## Reproduction

From the project root follow the README, including the standalone build command, then run `node tests/offline.cjs`. To check a published copy set BASE to its root URL before running the two browser suites and run the separate parity check against that address. Use fresh browser profiles. No public, mainland China or Shanghai result is inferred from the local tests.

如需复测，请按 README 先构建单文件，再运行 `node tests/offline.cjs`。测试公开站点时，需另用无登录状态的新环境检查站点文件、移动端、桌面端和八种结局。浏览器模拟不能替代中国大陆或上海的实际网络测试。
