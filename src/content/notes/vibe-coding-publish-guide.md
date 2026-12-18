---
title: 用 Astro 搭建个人数字游乐场：日常发布速查指南
description: 这份文档记录了本站的目录结构，以及如何用 30 秒把新的 Vibe Coding 前端小游戏、小工具或技术笔记发布上线。
date: 2026-12-19
category: 建站指南
tags:
  - Astro
  - Vibe Coding
  - GitHub Pages
---

## 为什么选这套结构？

这个站点的目标很简单：**降低把想法发上线的摩擦力**。平时用 AI 随手写出一个前端小游戏或小工具，不应该花半小时去改路由和样式，而应该“丢进文件夹 → 推代码 → 自动上线”。

## 目录结构一览

```text
songchenguang.github.io/
├── public/
│   ├── CNAME                    # 绑定自定义域名 songchenguang.com
│   └── lab/                     # 独立可运行的静态小游戏 / 小工具目录
│       ├── neon-snake/index.html
│       └── aurora-gradient/index.html
├── src/
│   ├── config/site.ts           # 站点标题、简介、社交链接（改这里即可）
│   ├── content/
│   │   ├── works/               # 作品集卡片与详情说明（Markdown）
│   │   └── notes/               # 技术文档与随笔（Markdown）
│   └── pages/                   # Astro 页面路由
└── .github/workflows/deploy.yml # GitHub Actions 自动构建与部署
```

## 场景一：发布一个新前端小游戏 / 小工具

### 1. 放入可执行文件

把你 Vibe Coding 出来的静态网页（哪怕只是单个 `index.html`）放进 `public/lab/` 下的新目录，例如：

```text
public/lab/brick-breaker/index.html
```

### 2. 添加一条作品记录

在 `src/content/works/` 下新建 `brick-breaker.md`：

```markdown
---
title: Brick Breaker · 霓虹打砖块
description: 一句话介绍这个小游戏。
date: 2026-12-20
category: 小游戏
tags: [Canvas, 小游戏]
playUrl: /lab/brick-breaker/index.html
embed: true
accent: emerald
icon: 🧱
featured: true
status: 在线可玩
---

这里可以写操作说明、开发思路或 Vibe Coding 踩坑笔记。
```

### 3. 推送上线

```bash
git add .
git commit -m "feat: add brick breaker game"
git push
```

GitHub Actions 会在约 1 分钟内自动完成构建并部署到 `https://songchenguang.com`。

## 场景二：发布一篇新文档 / 笔记

直接在 `src/content/notes/` 下新建一个 `.md` 文件即可：

```markdown
---
title: 我的新笔记标题
description: 列表页展示的简短摘要
date: 2026-12-20
category: 技术文档
tags: [Frontend, Notes]
---

正文支持标准 Markdown、表格、引用以及 Shiki 亮/暗双主题代码高亮。
```

> **提示**：如果想写草稿先不公开，只需在 frontmatter 中加上 `draft: true`，构建时会自动过滤掉。
