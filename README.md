# Lyn (0xLyn77) 个人网站

基于 VitePress 1.x 与极简编辑风主题构建，用于展示个人作品和日常学习日记。

## 本地运行

```bash
npm install
npm run docs:dev
```

浏览器打开终端提示的本地地址（默认 `http://localhost:5173`）即可预览。

构建静态产物与预览生产版本：

```bash
npm run docs:build
npm run docs:preview
```

## 日常维护

### 写一篇新日记

在 `docs/diary/` 目录下新建 Markdown 文件，例如 `2026-12-07-rust-traits.md`：

```markdown
---
title: Rust Trait 笔记
date: 2026-12-07
tags: [Rust]
summary: 一句话摘要，会显示在首页和日记归档列表里。
---

正文直接从这里开始写，不需要再重复写一级标题。
```

保存后首页、日记归档页、标签筛选和上下篇导航都会自动更新。

### 添加一个新作品

在 `docs/works/` 目录下新建 Markdown 文件，例如 `my-tool.md`：

```markdown
---
title: My Tool
date: 2026-12
stack: TypeScript
hue: 210
summary: 一句话介绍这个作品解决什么问题。
repo: https://github.com/0xLyn77/my-tool
# 可选：自定义悬停预览图，图片放到 docs/public/covers/ 下
# cover: /covers/my-tool.png
---

详细说明这个项目的背景、功能与收获。
```

### 修改首页文案和「最近在做」

直接编辑 `docs/index.md` 顶部的 frontmatter 字段即可，无需改动组件代码。

## 部署到 GitHub Pages

项目已内置 `.github/workflows/deploy.yml`：

1. 在 GitHub 上新建仓库 `0xLyn77.github.io`（如果使用其他仓库名，请同步取消 `docs/.vitepress/config.mts` 中 `base` 的注释并改为 `/<仓库名>/`）。
2. 在仓库 Settings -> Pages -> Build and deployment 中，将 Source 改为 `GitHub Actions`。
3. 推送本地代码到 `main` 分支，等待 Actions 构建完成后访问 `https://0xlyn77.github.io/`。
