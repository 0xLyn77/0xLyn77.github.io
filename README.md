# Lyn (0xLyn77) 个人网站

基于 VitePress 1.x 与极简编辑风主题构建，用于展示个人作品与代码实验。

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

### 添加一个新作品

在 `docs/works/` 目录下新建 Markdown 文件，例如 `my-tool.md`：

```markdown
---
title: My Tool
date: 2026-12
stack: TypeScript
summary: 一句话介绍这个作品解决什么问题。
repo: https://github.com/0xLyn77/my-tool
---

详细说明这个项目的背景、功能与收获。
```

### 修改首页文案和关于我

- 首页顶部标语直接编辑 `docs/index.md` 的 frontmatter 字段即可。
- 首页的「关于我」区块会自动同步 `docs/about.md` 的标题、简介与二级标题列表，只需维护 `docs/about.md` 一处。

## 部署到 GitHub Pages

项目已内置 `.github/workflows/deploy.yml`：

1. 在 GitHub 上新建仓库 `0xLyn77.github.io`（如果使用其他仓库名，请同步取消 `docs/.vitepress/config.mts` 中 `base` 的注释并改为 `/<仓库名>/`）。
2. 在仓库 Settings -> Pages -> Build and deployment 中，将 Source 改为 `GitHub Actions`。
3. 推送本地代码到 `main` 分支，等待 Actions 构建完成后访问 `https://0xlyn77.github.io/`。
