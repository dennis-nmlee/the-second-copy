# The Second Copy | 第二联

**[Play now · 立即游玩](https://dennis-nmlee.github.io/the-second-copy/)** · [New edition · 新版](#revision-5) · [Original 20 findings · 首轮复测](docs/playtest.md) · [Follow-up repairs · 后续修复](#revision-3)

[Controls and rules · 操作与规则](docs/controls.md) · [Test results · 测试记录](docs/QA.md) · [Illustration inventory · 插画索引](docs/illustrations.tsv)

![Mei at the counter · 柜台前的乔梅](art/title.webp)

“**You gave me this on Monday. Why does your screen say Thursday?**”

At a temporary insurance desk above the alterations room, you review four files a day for eight January shifts. Read the member’s documents, check the contract and choose one of three recommendations. A senior examiner checks every decision. The stamp sends someone back to work with an answer, a precise request or an explanation they can challenge.

“**这张回执是你们星期一给我的，怎么系统里写的是星期四？**”

文路百货改衣处楼上的培训室，临时改成了保险公司的特别受理台。一月，八个班次，每天四份档案。读材料、看合同，在三项建议中选一项盖章。每份都有独立复核。回到岗位的人，带走的可能是答案、写清楚的补件要求，或一份可以申诉的决定。

## Play | 开始游戏

Open **index.html** with the project files alongside it, or open the self-contained **The-Second-Copy.html** edition in a browser with JavaScript enabled. No sign-in, backend, CDN, tracking, payment or inference service. The individual files edition fetches artwork only when displayed. The offline edition embeds all images and sound. There are no external requests for gameplay. Phone file previewers that disable scripts cannot run the offline edition.

项目版请完整保留目录，用浏览器打开 **index.html**。离线单文件版可直接打开 **The-Second-Copy.html**。需启用 JavaScript，无须注册、付费、联网推理或后端。项目版按需加载插画，单文件版内嵌全部插画和音效。手机文件预览器若禁用脚本，请改用能运行本地网页的浏览器。

- Choose **Start story**, then **Take the file**. On desktop the file is already beside the scene. A, B or C stamps immediately. Enter advances after review. Escape dismisses a panel.
- **Daily** is a separate replayable eight-file game. Its date changes at 00:00 UTC, 08:00 in Shanghai. The date shown is the UTC challenge date.
- Use **Menu → Settings** to switch languages, reveal tools earlier, turn on sound, reduce motion or hide scenes. The Casebook keeps the original outcome, even for a later appeal. Only break puzzles affect the evidence count for endings.
- Saves are local to this browser and origin. A tab with stale progress must reload. Restarting one mode preserves the other, Daily records and unlocked endings. Opening the single file at a different location can create an independent save.

- 点「开始故事」再点「接过档案」。电脑版可直接看右页。A、B、C 立即盖章，复核后按回车继续，Esc 关闭面板。
- 「每日挑战」有独立的八份档案，可重试。按 UTC 日期轮换，上海时间早八点更新，显示的是挑战所用的 UTC 日期。
- 在「菜单 → 设置」中可切换语言、提前显示工具、开关声音、减少动效或隐藏剧情。案件簿保留初审时实际经历的版本。只有班间证据题计入结局所需的证据数量。
- 进度仅保存在当前浏览器、当前来源中。页面过期时须重载。重开一种模式会保留另一模式、每日纪录和已解锁结局。把离线文件移到新位置后，浏览器可能使用独立存档。

## Revision 5

The results page now answers two separate questions. Was your recommendation right? What happens to the claim? When a file has to wait, it tells you who will do what next. Open the date guide on Mei’s or Yan’s paperwork to see what the three dates mean. On the last file, pressing Enter on the calculation shows the sums and keeps the review open.

Three AI readers tried the earlier version. Two finished all 32 files and one tried 14 files on a narrow screen. Two fresh AI readers then played the revised story, one in English and one in Simplified Chinese. Both finished without hints or break puzzles and explained what the yellow receipt proved. Their questions prompted a final edit to Bo’s bills, Yan’s phone call and the closing scenes. These were simulated reading exercises. We have no observations from older adult players.

复核页现在分开写清两件事。你的建议对不对？这笔理赔接下来怎么办？遇到待核实的申请，页面会告诉你谁去查、还要查什么。看乔梅和罗燕的材料时，可以点开日期说明。最后一份档案里，把焦点移到「核对计算式」再按回车，就能展开明细，留在复核页。

三位 AI 试读者先玩了旧版，两位通关，一位在窄屏上试了 14 份档案。改写后，另两位 AI 试读者分别用英文和简体中文通关。两位都没用提示，也没做班后选做题，都能说清黄联证明了什么。根据他们的疑问，我们又改了何博的两张账单、罗燕的电话和结尾几处文字。以上是模拟试读，尚无老年玩家的实测反馈。

## Revision 4

The department store in fictional Wenlu has a new interior. Smoked walnut, green leather, brushed brass and glass take cues from contemporary Shanghai and Hong Kong, with the simple lines of British furniture. All 161 illustrations are new. Earlier screenshots and playtest notes document their respective releases.

Five independent AI readers played the earlier story through all 32 files. Three of them skipped every optional evidence puzzle. They could calculate the right payments and still lose track of who handled the paperwork. The new scenes explain the change of contractor through the staff’s work. **My story → Desk team** identifies people you have met. The Casebook keeps earlier wording for files already reviewed in a saved run. Two new AI readers finished a second round before the last wording edits. These were simulated readings. There were no human testers in this round.

文路百货重新布置了柜台。深色胡桃木、墨绿皮革、拉丝黄铜和玻璃，配上英式家具简洁的线条，借鉴了今天上海和香港的商场设计。161 幅插画全部重绘。以往的截图与测试记录对应各自的旧版本。

五位独立的 AI 试读者都完成了旧版的 32 份档案，其中三位跳过了全部班间证据题。他们能算对赔款，却不一定说得清材料经了谁的手。新版把交接过程写进了同事的日常工作。忘了某位同事负责什么，可以在「我的故事 → 柜台同事」里找。旧存档已审过的档案在案件簿里保留原文。另两位 AI 试读者通关后，我们又调整了部分措辞。本轮没有真人参与试玩。

## Revision 3

The follow-up audit found eight regressions and four older issues. This release keeps the same rules, save namespace, benefits and Daily draws. It preserves previously stamped decisions. The original playtest and screen captures describe an earlier build.

后续复测发现八项回归问题和四项旧问题。本版保留原规则、存档、赔付金额和每日出题方式，已盖章的案件仍可按当时的版本回看。首轮复测和截图记录的是上一版。

| Area | Change · 改动 | Reproduction |
|---|---|---|
| Saves | Recover a missing ending from a validated completed run in either checkpoint. Keep Reload available in a stale Daily tab across midnight. 已验证的终局存档可恢复遗失的结局卡。过期页面跨日后仍可重新载入。 | [Recovery tests](tests/recovery-v3.cjs) |
| Desk | Update trust warnings and inspection marks immediately. Restore keyboard focus to the original illustration. Keep the calculation expanded during language changes. 查验后立即刷新风险提示与标记。返回时焦点回到原图，切换语言保留展开的算式。 | [Interaction tests](tests/desk-v3.cjs) |
| Files | Show the destination title and service date for all 29 prior links, including nine restored shortcuts. Explain Daily play order separately. 29 处关联档案均标明目标标题和就诊日，恢复其中九处快捷入口。每日挑战单独说明出题顺序。 | [Link tests](tests/links-v3.cjs) |
| Story | Use the handover date in the journal. Supply the missing context when resuming older saves. The training example explains the actual recommendation and correction with identifying details removed. 日志写明交接日期，旧档续玩补足情节。教学案例匿名展示本次初审建议和具体更正原因。 | [Continuity tests](tests/story-v3.cjs) |
| Regression | Exercise all 96 recommendations in both languages and six views across ten screen settings. 两种语言分别测试全部 96 个选项，在十种屏幕设置下核对六个画面。 | [Browser coverage](tests/coverage-v3.cjs) |

## Handover | 交接

| File | Purpose · 用途 |
|---|---|
| engine.js, storage.js | Scoring, timing, validation, history and checkpoints · 计分、时点、校验、历史与恢复 |
| cases.js, papers.js | Contract files, decision feedback and evidence · 条款、反馈和证据 |
| story.js | Bilingual scenes, reactions, callbacks and endings · 双语分镜、反应、回访与结局 |
| desk.js, desk.css | Responsive layouts, controls, journal and galleries · 自适应版面、操作、日志与收藏 |
| art/, stamp.wav | Local illustrations and optional stamp · 本地插画与可选盖章声 |
| [Continuity table](docs/continuity.csv), [characters](docs/characters.md) | Chronology, relationships, props and reference sheets · 时间线、关系、道具与设定 |
| [Test plan](docs/test-plan.md), [QA](docs/QA.md), [engine](docs/engine-qa.md), [storage](docs/storage.md) | Coverage, defects, repairs and limits · 覆盖范围、问题、修复与限制 |
| [Simulation](docs/simulation.csv), [spoilers](docs/routes.md) | Score and failure distributions, all eight routes · 模拟分布与八种结局攻略，含剧透 |
| shots/ | Browser captures, including ending spoilers · 浏览器截图，含结局剧透 |

### Local verification | 本地验证

The game needs no build step. From this folder use Node 20+ to rebuild the standalone edition or run the rules suite. Browser tests use Playwright and the two browser engines. Art comparison uses ImageMagick 7. Dependency installs are for development only.

游戏无须构建。需要重建单文件版或运行规则测试时，在本目录使用 Node 20 或以上版本。浏览器测试用 Playwright 和两套浏览器，图片比对需要 ImageMagick 7。这些依赖只用于开发。

```sh
node build.cjs ../The-Second-Copy.html
node tests/check-engine.cjs
node tests/story-v3.cjs
node tests/reading.cjs
node tests/art.cjs
npm install --no-save playwright
npx playwright install chromium webkit
node tests/storage.cjs
node tests/offline.cjs
node tests/recovery-v3.cjs
SHOTS=1 node tests/browser.cjs
SHOTS=1 BROWSER=webkit node tests/browser.cjs
```

Set CHROMIUM to a custom executable if needed. Set BASE to the root HTTPS URL (with trailing slash) for the browser suite. The offline comparison always uses the local single file. Run the public parity check with `node tests/parity.cjs https://your-host.example/the-second-copy/`. Publish the root of this directory as static files. No environment variables are required by players.

可通过 CHROMIUM 指定自备浏览器。浏览器套件可设置 BASE 为站点根网址，末尾带斜线。离线测试仍使用本地单文件。发布时将本目录作为静态站点根目录，玩家无须设置环境变量。

For the browser checks below, serve the project folder locally or set BASE to the published site with a trailing slash. Each test creates its own disposable profiles. Browser automation uses desktop and simulated touch. It does not measure human reading speed or certify physical devices.

以下浏览器测试需在本地启动静态服务器，或将 BASE 指向以斜线结尾的发布网址。测试均使用临时浏览器环境。触摸操作由模拟设备完成，未测量真人阅读时长。

```sh
export BASE=https://dennis-nmlee.github.io/the-second-copy/
for BROWSER in chromium webkit
do
  export BROWSER
  for suite in desk-update recovery-update desk-v3 links-v3 recovery-v3 coverage-v3
  do
    node tests/$suite.cjs || exit 1
  done
done
```

## Direction and provenance | 创作与来源

The owner supplied the premise, characters, claims, chronology, economic rules and acceptance criteria. The owner’s reference revision c15a1fbefb48c7ab95b78847486446c58a43052b supplied the starting rules and regression patterns. This edition uses its own saved state, interface, narrative and illustrations. OpenAI Codex assisted with implementation, original bilingual writing, editorial work, illustration direction and automated QA. OpenAI image generation produced a custom cover and ten commissioned sets of sixteen compositions. Each panel is a separate scene or portrait. Sharp separated the new artwork into local WebP files. OpenAI Sound generated the short stamp recording. No third-party music or external assets are required. Lettering on illustrated documents is decorative. The inspectable typeset facts govern.

创作方提供世界观、人物、案例、时间线、数值规则与验收标准。基于创作方参考版本的核赔引擎和回归测试思路，本版独立保存、独立叙事，重新制作界面与美术。OpenAI Codex 协助开发、双语写作、编辑、分镜与自动化测试。封面与十组十六格独立构图由 OpenAI 图像生成工具创作，经 Sharp 分离为本地 WebP。盖章声由 OpenAI Sound 生成。没有第三方音乐。插画上的字迹只作布景，判断以排印的档案为准。

**Fiction** · All people, businesses, contracts, amounts and procedures are fictional and simplified for play. The game offers no medical, insurance, legal or financial advice. No real member data is used.

**虚构说明** · 所有人物、机构、合同、金额及流程均为游戏虚构和简化，不构成医疗、保险、法律或财务建议，不使用真实会员资料。
