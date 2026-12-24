# The Second Copy | 第二联

**[Play now · 立即游玩](https://dennis-nmlee.github.io/the-second-copy/)** · [20 playtest repairs · 复测修复记录](docs/playtest.md)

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
node tests/reading.cjs
node tests/art.cjs
npm install --no-save playwright
npx playwright install chromium webkit
node tests/storage.cjs
node tests/offline.cjs
SHOTS=1 node tests/browser.cjs
SHOTS=1 BROWSER=webkit node tests/browser.cjs
```

Set CHROMIUM to a custom executable if needed. Set BASE to the root HTTPS URL (with trailing slash) for the browser suite. The offline comparison always uses the local single file. Run the public parity check with `node tests/parity.cjs https://your-host.example/the-second-copy/`. Publish the root of this directory as static files. No environment variables are required by players.

可通过 CHROMIUM 指定自备浏览器。浏览器套件可设置 BASE 为站点根网址，末尾带斜线。离线测试仍使用本地单文件。发布时将本目录作为静态站点根目录，玩家无须设置环境变量。

## Direction and provenance | 创作与来源

The owner supplied the premise, characters, claims, chronology, economic rules and acceptance criteria. The owner’s reference revision c15a1fbefb48c7ab95b78847486446c58a43052b supplied the starting rules and regression patterns. This edition uses its own saved state, interface, narrative and illustrations. OpenAI Codex assisted with implementation, original bilingual writing, editorial work, illustration direction and automated QA. OpenAI image generation produced a custom cover and ten commissioned sets of sixteen compositions. Each panel is a separate scene or portrait. ImageMagick separated the artwork into local WebP files. OpenAI Sound generated the short stamp recording. No third-party music or external assets are required. Lettering on illustrated documents is decorative. The inspectable typeset facts govern.

创作方提供世界观、人物、案例、时间线、数值规则与验收标准。基于创作方参考版本的核赔引擎和回归测试思路，本版独立保存、独立叙事，重新制作界面与美术。OpenAI Codex 协助开发、双语写作、编辑、分镜与自动化测试。封面与十组十六格独立构图由 OpenAI 图像生成工具创作，经 ImageMagick 分离为本地 WebP。盖章声由 OpenAI Sound 生成。没有第三方音乐。插画上的字迹只作布景，判断以排印的档案为准。

**Fiction** · All people, businesses, contracts, amounts and procedures are fictional and simplified for play. The game offers no medical, insurance, legal or financial advice. No real member data is used.

**虚构说明** · 所有人物、机构、合同、金额及流程均为游戏虚构和简化，不构成医疗、保险、法律或财务建议，不使用真实会员资料。
