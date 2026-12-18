---
title: 如何把独立 GitHub 仓库挂载到个人域名子路径
description: 当某个 Vibe Coding 项目越做越大时，不必全塞进主站仓库——利用 GitHub Pages 的原生能力，可以直接挂到 songchenguang.com/项目名/ 下。
date: 2026-12-19
category: 部署技巧
tags:
  - GitHub Pages
  - 域名
  - 工程实践
---

## 痛点场景

小体量的单文件 HTML 游戏直接丢在主站 `public/lab/` 里非常顺手；但如果某个项目本身用到了 React、Three.js 或复杂依赖，甚至想独立维护版本和 Issue，全塞进主站仓库会让依赖越来越臃肿。

## GitHub Pages 的隐藏福利

因为主仓库 `songchenguang/songchenguang.github.io` 已经绑定了自定义域名 **`songchenguang.com`**，你在同一个 GitHub 账号下创建的**任何其他仓库**，只要开启 GitHub Pages，都会自动挂载到主域名的子路径下：

| 仓库名 | 自动生效的访问地址 |
| :--- | :--- |
| `songchenguang/songchenguang.github.io` | `https://songchenguang.com/` |
| `songchenguang/pixel-rpg` | `https://songchenguang.com/pixel-rpg/` |
| `songchenguang/ai-prompt-pad` | `https://songchenguang.com/ai-prompt-pad/` |

完全**不需要**去腾讯云 / DNSPod 新增任何 DNS 解析记录，HTTPS 证书也会自动复用主域名的配置。

## Vite / Astro 子项目配置要点

如果你的独立仓库使用 Vite 或 Astro 构建，记得把 `base` 路径设为仓库名，否则静态资源路径会指向根目录导致 404：

```ts
// vite.config.ts
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/pixel-rpg/',
});
```

如果是纯静态 HTML，只要把里面的 CSS / JS / 图片都写成相对路径（如 `./app.js` 而不是 `/app.js`）就能直接正常工作。

## 在主站展示入口

项目上线后，回到主站的 `src/content/works/` 新建一张卡片，把 `playUrl` 指向 `https://songchenguang.com/pixel-rpg/`（可以选择 `embed: true` 内嵌，或 `embed: false` 跳转新标签），主站就会自动把它收录进作品游乐场！
