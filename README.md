# songchenguang.com · Chen's Lab

基于 **Astro + Tailwind CSS v4** 构建的个人数字游乐场与技术文档站点（深色线性极客 × Bento 网格风格），通过 GitHub Actions 自动构建并部署到 GitHub Pages。

## 本地开发

```bash
npm install
npm run dev
```

## 快速发布新内容

- **发布新小游戏 / 小工具**：
  1. 将静态页面放入 `public/lab/<slug>/index.html`
  2. 在 `src/content/works/<slug>.md` 添加元数据与说明
- **发布新技术文档 / 笔记**：
  - 在 `src/content/notes/<slug>.md` 新建 Markdown 文件
- **修改个人信息与导航**：
  - 编辑 `src/config/site.ts`

推送至 `master` 分支后，GitHub Actions 会自动构建并发布到 [https://songchenguang.com](https://songchenguang.com)。
