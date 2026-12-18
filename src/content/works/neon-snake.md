---
title: Neon Snake · 霓虹脉冲蛇
description: 零依赖 HTML5 Canvas 霓虹风贪吃蛇小游戏，支持粒子爆发特效、动态加速、合成器音效与移动端方向键。
date: 2026-12-19
category: 小游戏
tags:
  - HTML5 Canvas
  - Web Audio
  - 单文件游戏
playUrl: /lab/neon-snake/index.html
embed: true
aspect: tall
accent: indigo
icon: 🐍
featured: true
status: 在线可玩
---

## 玩法与操作

- **桌面端**：使用 `WASD` 或方向键 `↑ ↓ ← →` 控制移动，按 `Space` 暂停或重新开始。
- **移动端**：下方会自动显示触控方向键，点击即可操控。
- **动态难度**：每获得 20 分速度会逐渐加快，最高分会自动保存在浏览器的 `localStorage` 中。

## 设计与实现亮点

这款小游戏是一个完全独立的单文件 HTML 应用，放在 `public/lab/neon-snake/index.html` 目录下，没有任何外部依赖：

1. **霓虹视觉与粒子反馈**：蛇身采用渐变色段与头部发光阴影，每次吃掉能量球都会触发 16 颗粒子向四周扩散。
2. **纯代码合成音效**：直接调用原生 `Web Audio API` 生成不同音高的吃球与结束音效，无需加载任何音频文件。
3. **无痛接入模式**：以后只要用 Vibe Coding 做出类似单文件前端小游戏，照着这个模式丢进 `public/lab/<项目名>/index.html` 即可立刻上线。
