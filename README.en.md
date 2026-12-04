# wechat-mp · WeChat Official Account Content Studio (Agent Skill)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D18-brightgreen.svg)](https://nodejs.org/)
[![GitHub stars](https://img.shields.io/github/stars/v5note/wechat-mp.svg)](https://github.com/v5note/wechat-mp/stargazers)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/v5note/wechat-mp/pulls)

![wechat-mp · WeChat Official Account Content Studio](assets/banner.svg)

**Turn any topic into publish-ready WeChat content**: image-card series + long-form articles (+ optional short video) — **by default 2 versions × 2 formats = 4 samples**.
It ships **21 themes and 6 visual families** (phone / desktop / card wall / flowchart / product promo / plain posters) with genre-aware routing (distilled from 36 image posters, 15 articles, 3 video-channel clips and 9 extra references). Every image follows the same **image design system**, every article the same **article format spec** — stable, reproducible, no improvisation.

> This is an **Agent Skill**. Install it into your AI Agent and say "turn this topic into WeChat content", and it will produce deliverables according to the specs in this repo.

[简体中文](README.md) · [Demo output](examples/demo/) · [Style cases](examples/cases/)

---

![Image-card series preview](examples/demo/overview.png)

![Article preview](examples/demo/overview-article.png)

---

## Table of Contents

- [Introduction](#introduction)
- [Features](#features)
- [What One Run Produces](#what-one-run-produces)
- [Demo](#demo)
- [Installation](#installation)
  - [Option 1: Command-line install](#option-1-command-line-install)
  - [Option 2: Paste one sentence to your Agent](#option-2-paste-one-sentence-to-your-agent)
- [Usage](#usage)
  - [Quick start](#quick-start)
  - [Standard workflow](#standard-workflow)
  - [Use your own topic](#use-your-own-topic)
- [spec.json Reference](#specjson-reference)
- [Project Structure](#project-structure)
- [Requirements](#requirements)
- [Specs & Playbooks](#specs--playbooks)
- [FAQ](#faq)
- [License](#license)

---

## Introduction

`wechat-mp` is a **content-production toolchain + Agent skill** for WeChat Official Accounts. Given a topic, project, tutorial, or data review, it produces a complete set of ready-to-upload deliverables:

- **Image cards (image message / Xiaolüshu)**: 5–9 cards at 3:4 aspect ratio + a per-image caption script.
- **Article (rich-text long read)**: a ≥800-character article + cover + in-body figures (inline-styled HTML + Markdown).

The core idea is **"specs first, then scripts render"**:

- Copywriting formulas (titles / summaries / leads / CTAs) — [content-playbook](references/content-playbook.md).
- A visual design system (sizes / grid / safe area / themes / type scale / icons) — [image-design-system](references/image-design-system.md).
- Formatting rules for WeChat (typography params / structure / inline HTML) — [article-format](references/article-format.md).
- All images are rendered from HTML templates via headless Chrome into PNGs — controlled specs, reproducible results.

As a result, the output stays stylistically consistent no matter who or when generates it; the two versions differ only in **visual theme and tone**, never in facts, so you can A/B them easily.

## Features

- ✅ **Four samples in one run**: 2 versions (Dark Tech / Light Clean) × 2 formats (cards / article) = 4 samples.
- ✅ **Style library + smart routing**: 21 themes (dark / forest / ocean / cream / cyber / sky / rose / midnight / handbook / baize / ios / desk / bento / blueprint / promo …) × 16 poster styles × 8 article skeletons, auto-recommended by topic — see [style-catalog](references/style-catalog.md).
- ✅ **Six visual families**: phone mockups, desktop windows, Bento card walls, flowchart with decision branches, and product promo posters — one spec.json switches between them.
- ✅ **Optional video-channel output**: `spec.video` renders a 9:16 cover (1080×1920) + spoken script + storyboard — see [video-format](references/video-format.md).
- ✅ **Content separated from layout**: change one `spec.json` to regenerate everything; copy and images share one source.
- ✅ **Controlled specs**: cards fixed at 1080×1440 (3:4), cover 1080×460 (2.35:1) plus a 1:1 square version 1080×1080, in-body figures 1080 wide.
- ✅ **WeChat paste-ready**: article HTML uses inline styles only — no external CSS or scripts — so pasting keeps the styling.
- ✅ **Automated check + preview**: `check.mjs` validates sizes/words/image refs/captions/md-html parity; `preview.mjs` builds overview sheets; broken output fails the build.
- ✅ **Built-in visual components**: browser frame, code window, flow, numbered steps, layered diagram, icon tiles, field-card matrix, checklist, big stats, real-screenshot frame, and more.
- ✅ **Real-product case**: supports `shot` real screenshots and `logoImg` brand logos; the Baize case uses the official logo and real admin screenshots.
- ✅ **Zero extra dependencies**: only Node.js 18+ and a local Chrome / Chromium; no npm packages.
- ✅ **Delivery self-check**: every sample ships with a copy deck (`文案.md`) and a publish checklist (`发布清单.md`).

## What One Run Produces

**2 versions × 2 formats = 4 WeChat samples**:

| Version | Cards (image message / Xiaolüshu) | Article (rich-text long read) |
|---|---|---|
| V1 Dark Tech | 5–9 cards at 3:4 + caption script | Long read + cover + 3–5 figures |
| V2 Light Clean | 5–9 cards at 3:4 + caption script | Long read + cover + 3–5 figures |

Each sample ships four parts:

1. **Title options**: 3–5 for the article, 2–3 for the cards (≤20 chars), with a recommended pick marked.
2. **Summary**: article summary ≤54 chars (WeChat share-card limit); a ≤100-char description for the cards.
3. **Body**: Markdown + WeChat-pasteable HTML for the article; a per-image caption script for the cards.
4. **Figures / publish checklist**: figure captions, image specs, and an itemized checklist you can tick off.

## Demo

The repo ships one complete demonstration (the "Atlas" topic is fictional demo data) under [examples/demo/](examples/demo/):

| # | Sample | Content |
|---|---|---|
| 1 | V1 Dark Tech · cards | 7 cards at 3:4 → [cards](examples/demo/v1-dark/cards/) |
| 2 | V1 Dark Tech · article | 1,738-char article + cover + 4 figures → [article.md](examples/demo/v1-dark/article/article.md) |
| 3 | V2 Light Clean · cards | 7 cards at 3:4 → [cards](examples/demo/v2-light/cards/) |
| 4 | V2 Light Clean · article | 878-char article + cover + 3 figures → [article.md](examples/demo/v2-light/article/article.md) |

See [examples/demo/README.md](examples/demo/README.md) for details and reproduce commands.

### Reference-style cases

![Reference-style case banner](assets/case-banner.png)

Distilled from the reference materials, seven high-fidelity cases are included (all fictional demo projects except Baize, which is a real product):

| Case | Style | Genre | Output |
|---|---|---|---|
| [forest-stackbase](examples/cases/forest-stackbase/) | Deep-green open source (forest) | Open-source pick | 7 posters + 1,065-char article + video (script/storyboard/cover) |
| [rose-mosaic](examples/cases/rose-mosaic/) | Light-red new open source (rose) | Design tips | 6 posters + 895-char article + video (carousel script) |
| [cream-agent](examples/cases/cream-agent/) | Cream architecture explainer (cream) | Principle explainer | 6 posters + 937-char article |
| [baize-baize](examples/cases/baize-baize/) | Baize brand purple (baize, **real product**) | Agent-runtime pick | 9 posters (real admin screenshots) + 1,465-char article + video |
| [cyber-agentbench](examples/cases/cyber-agentbench/) | Dark-neon collection (cyber) | Collection / ranking | 6 posters + 928-char article + video |
| [style-gallery](examples/cases/style-gallery/) | Product promo (promo) + five visual families | Promo / phone / desktop / card / flowchart | 9 posters + 1,625-char article + 4 figures |
| [handbook-alchemy](examples/cases/handbook-alchemy/) | Design-handbook gazette (handbook) | Design-spec teardown / serialized handbook | 9 posters (issue number + showcase + palette) + 1,321-char article |
| [wechat-mp-self](examples/cases/wechat-mp-self/) | ocean dark + sky light (**self-hosted: wechat-mp writing about wechat-mp**, one dark one light) | Project pick / checklist | 16 posters (8 per version) + 1,518 and 1,405-char articles + two videos |

![Forest open-source case](examples/cases/forest-stackbase/overview.png)
![Baize real-product case](examples/cases/baize-baize/overview.png)
![Neon collection case](examples/cases/cyber-agentbench/overview.png)
![Design-handbook case poster wall](examples/cases/handbook-alchemy/overview.png)
![Self-hosted case: this project's own WeChat article](examples/cases/wechat-mp-self/overview.png)

> The banner is generated by `node scripts/case-banner.mjs` (1600×720) from the five case cover cards.

### Optional extras: theme specimens & directions

![Theme specimens](assets/style-specimens/overview.png)

**These are optional extras; the 4 core samples still work without them.** The 21 theme specimens are real renders from `node scripts/gen-specimens.mjs`; see [directions.png](examples/demo/directions/directions.png) for a direction-proposal example and [directions-auto/directions.png](examples/demo/directions-auto/directions.png) for the semi-auto version.

## Installation

### Option 1: Command-line install

Place this repo into your Agent's skills directory — **the directory name is the skill name** (`wechat-mp`).

```bash
# Clone into the skills directory
mkdir -p ~/.agents/skills
git clone https://github.com/v5note/wechat-mp.git ~/.agents/skills/wechat-mp

# Or, if you already have a local checkout, just symlink it
ln -s "$(pwd)" ~/.agents/skills/wechat-mp
```

> Adjust the skills-directory path to whatever your Agent actually uses.

### Option 2: Paste one sentence to your Agent

Send the following sentence to your AI Agent:

> Please install the `wechat-mp` skill: clone `https://github.com/v5note/wechat-mp.git` into `~/.agents/skills/wechat-mp`, then start a new session.

After installing, open a **new session** and say "use wechat-mp to turn this topic into WeChat content".

## Usage

### Quick start

Render a single image (HTML → PNG):

```bash
node scripts/render.mjs --in templates/card.html --out out.png --width 1080 --height 1440
```

Build a full set from a spec (cards + cover + figures + copy + publish checklist):

```bash
node scripts/build.mjs --spec examples/demo/v1-dark.spec.json  --out examples/demo/v1-dark
node scripts/build.mjs --spec examples/demo/v2-light.spec.json --out examples/demo/v2-light
```

(Optional) Generate all 20 theme specimens / 3 direction thumbnails:

```bash
node scripts/gen-specimens.mjs
node scripts/directions.mjs --topic "Atlas open-source architecture map" --out design-demos   # semi-auto
node scripts/directions.mjs --config examples/demo/directions.json --out examples/demo/directions
```

Each version folder contains:

```text
v1-dark/
├── cards/                 card-01.png … card-07.png   (image cards, 1080×1440)
├── article/
│   ├── cover.png          (article cover, 1080×460)
│   ├── cover-square.png   (article cover, 1:1 square, 1080×1080)
│   ├── images/fig1..N.png (in-body figures, ≥3)
│   ├── article.md         (Markdown body)
│   └── article.html       (WeChat-pasteable inline-styled HTML)
├── video/                 (optional) cover.png + 口播稿.md + 分镜.md
├── 文案.md                (title options · summary · per-image caption script)
├── 发布清单.md            (image count / order / captions / upload checks)
└── index.md               (index for this version)
```

The content source `v1-dark.spec.json` / `v2-light.spec.json` lives under `examples/demo/` (next to each version folder); edit it to reproduce / iterate.

### Standard workflow

When handing a topic to your Agent (or doing it yourself), follow these 8 steps:

1. **Brief** — distill topic, audience, positioning, selling points, brand/column, tone differences, and content genre; fact-check / brand assets first when real info is involved.
2. **Layout** — decide the card sequence, article outline, and theme tokens (21 themes available). (Optional: use `directions.mjs` to show 3 directions first.)
3. **Copy** — title options, ≤54-char summary, article Markdown draft, and per-card caption script.
4. **Images** — render HTML templates into PNGs and visually check safe area / line breaks / overlaps.
5. **Article formatting** — produce inline-styled HTML + matching Markdown, with complete figure captions.
6. **Video channel (optional)** — add a `video` block to the spec; output portrait cover + spoken script + storyboard.
7. **Publish checklist** — generate an itemized checklist per [publish-checklist](references/publish-checklist.md).
8. **Self-check** — run `check.mjs` + `preview.mjs`, then verify sizes, character counts, captions, version differences, and that all samples are complete.

See [SKILL.md](SKILL.md) for the full contract.

### Use your own topic

Open any `spec.json` and edit these areas to regenerate everything:

- `name` / `brand` / `accent` / `accent2` — project name, brand, and the two accent colors; `brand.logoImg` can carry a real logo.
- `titles` / `summary` / `imageCaption` — title options, summary, and card caption.
- `cards[]` — each card's title, body, and visual component.
- `article.*` — article title, lead, table of contents, sections, and figure slots.
- `video` — optional video channel: portrait cover + spoken script + storyboard.

Images will be regenerated against the same design system. See [templates/README.md](templates/README.md) for details.

## spec.json Reference

| Field | Meaning |
|---|---|
| `theme` | one of 21 themes: `dark` / `light` / `aurora` / `forest` / `ocean` / `cream` / `cyber` / `sky` / `rose` / `midnight` / `handbook` / `baize` / `ios` / `desk` / `bento` / `blueprint` / `promo` / `magazine` / `guofeng` / `mono` / `night-cyan` (see [styles](references/styles.md)) |
| `accent` / `accent2` | theme accent colors |
| `brand` | `{ name, logo, logoImg, column, site }`; `logoImg` renders a real logo from a local image |
| `titles` | `{ article[], image[], recommend }` |
| `summary` / `imageCaption` | article summary / card caption |
| `cards[]` | the card series |
| `article` | article structure (cover / toc / lead / sections[] / closing / links / cta) |
| `video` | optional video: `{ title, duration, format, hook, cover, shots[], script[], tags, cta }` |

**Card variants**: `cover`, `point`, `diagram`, `compare`, `ending`, `list`, `grid`, `stat`, `quote`.

**Hero visual components**: `browser`, `code`, `flow`, `steps`, `stack`, `tiles`, `ring`, `matrix`, `checklist`, `kv`, `stats`, `blist`, `compare`, `shot`.

See [assets/icons/README.md](assets/icons/README.md) for the icon list.

## Project Structure

```text
wechat-mp/
├── SKILL.md               # Skill entry: triggers, output contract, workflow, hard rules
├── assets/
│   ├── banner.svg         # README banner (plus banner.png)
│   ├── tokens.css         # 20 theme tokens + card / visual component (phone / desktop / card / flowchart / promo) styles
│   ├── icons.svg          # Icon sprite
│   ├── icons/README.md    # Icon usage & list
│   ├── case-banner.png    # README case banner (1600×720)
│   └── style-specimens/   # Theme specimens (for direction proposals)
├── templates/
│   ├── card.html          # Card shell (1080×1440)
│   ├── article-cover.html # Article cover (1080×460)
│   ├── article-cover-square.html # Article cover, 1:1 square (1080×1080)
│   ├── diagram.html       # In-body figure (1080 wide, custom height)
│   ├── article-body.html  # Inline-style recipe reference for WeChat
│   ├── video-cover.html   # Video-channel portrait cover (1080×1920)
│   ├── case-banner.html   # README case banner (1600×720)
│   └── README.md          # Template placeholders & card data reference
├── scripts/
│   ├── render.mjs         # HTML → PNG (headless Chrome)
│   ├── build.mjs          # Batch-build a full set (with check + preview)
│   ├── check.mjs          # Pre-delivery validation (sizes/words/captions/parity)
│   ├── preview.mjs        # Card-wall / cover+figure overview images
│   ├── chrome.mjs         # Chrome detection + asset injection + sandbox retry
│   ├── visuals.mjs        # Card / visual component library
│   ├── article.mjs        # Article Markdown / HTML generation
│   ├── article-tokens.mjs # Single source for article styles
│   ├── gen-article-body.mjs # Generate the recipe from tokens
│   ├── route.mjs          # Smart router: topic → genre/theme/skeleton
│   ├── case-banner.mjs    # Build the README case banner
│   ├── card-render.mjs    # Single-card renderer (specimens / directions)
│   ├── sheet.mjs          # Compose labelled contact sheets
│   ├── gen-specimens.mjs  # Generate all 20 theme specimens
│   ├── directions.mjs     # 3 direction thumbnails + direction gate
│   ├── directions-plan.mjs # topic → 3 candidate configs (semi-auto)
│   ├── theme-registry.mjs # Read themes from tokens.css + specimens
│   ├── video.mjs          # Video: spoken script / storyboard / cover fields
│   └── tests/             # node --test invariant tests
├── references/            # Specs & playbooks (style library / video / fact-check / brand / directions / polish)
├── examples/demo/         # Two-version, four-sample demo output
└── examples/cases/        # Seven reference-style cases (forest / rose / cream / baize / cyber / style-gallery / handbook-alchemy) + the self-hosted wechat-mp-self case
```

## Requirements

- **Node.js 18+** (scripts use ES Modules; no npm dependencies).
- **Chrome / Chromium / Edge** (macOS, Linux, Windows). Scripts auto-detect common paths; in sandboxes/CI they retry with `--no-sandbox` + a temp `--user-data-dir`. You can also specify one manually:

```bash
export CHROME_BIN="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
# or: export CHROME_FLAGS="--no-sandbox --user-data-dir=/tmp/chrome-profile"
```

- Validation & tests: `node scripts/check.mjs examples/demo/v1-dark examples/demo/v2-light examples/cases/baize-baize/out`; `node --test`

## Specs & Playbooks

| Doc | Content |
|---|---|
| [style-catalog.md](references/style-catalog.md) | **Style library + smart routing**: 6 visual families / 16 poster styles / 8 article skeletons / 3 video forms / reference index |
| [image-design-system.md](references/image-design-system.md) | Image design system: sizes / grid / safe area / 20 theme tokens / type scale / 10 card prototypes / visual components / do & don't |
| [article-format.md](references/article-format.md) | Article format spec: WeChat typography / structure / six skeletons / inline HTML rules |
| [content-playbook.md](references/content-playbook.md) | Copywriting formulas: titles / summaries / leads / CTAs / six outlines & patterns |
| [publish-checklist.md](references/publish-checklist.md) | Publish checklist + pre-delivery self-check |
| [fact-check.md](references/fact-check.md) | Fact-check workflow + `facts.md` template |
| [brand-asset.md](references/brand-asset.md) | Brand-asset protocol + `brand-spec.md` template |
| [directions.md](references/directions.md) | Direction proposal gate + `方向确认.md` |
| [polish-loop.md](references/polish-loop.md) | Screenshot polish loop + `polish-log.md` |
| [materials.md](references/materials.md) | Asset tiers (programmatic / real / generated) |
| [styles.md](references/styles.md) | 21-theme list (incl. phone / desktop / card / flowchart / promo / handbook) + how to add a theme |
| [video-format.md](references/video-format.md) | **Video channel (optional)**: specs / 3 forms / `spec.video` fields / self-check |

## FAQ

**Q: Can I publish or commercialize the generated images?**
A: The copy and data come from you; the templates and scripts belong to this repo. Use them under this repo's License, and review content compliance yourself before publishing.

**Q: What if I don't have Chrome?**
A: Install Chrome / Chromium, or point `CHROME_BIN` at any Chromium-based browser.

**Q: How do I add a new card type or visual component?**
A: Follow "Adding a new card" in [templates/README.md](templates/README.md): add a builder in `visuals.mjs` → register the variant in `buildCard()` → document it in `image-design-system.md`.

**Q: Why are the cards 1080×1440?**
A: 3:4 is a well-adapted ratio for WeChat image messages and Xiaolüshu — portrait layout displays more completely. See [image-design-system.md](references/image-design-system.md).

## License

This project is released under the [MIT License](LICENSE). The "Atlas", "Stackbase", "Mosaic UI" and "Agent Geo" projects and data in the examples are fictional; the "Baize" case is a real product (facts from official docs, screenshots provided by the user as test data). The reference materials are used only to distill style rules, not to copy their content.

