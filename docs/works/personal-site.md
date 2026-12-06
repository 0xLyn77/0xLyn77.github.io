---
title: 个人网站
date: 2026-12
stack: VitePress
hue: 42
summary: 你正在看的这个页面，用 VitePress 搭建，部署在 GitHub Pages。
repo: https://github.com/0xLyn77
---

这个网站采用极简编辑风格，核心目标是让写作和阅读都足够轻快。

## 设计与实现

- 样式上继承 VitePress 默认主题，复用本地搜索、目录导航、代码高亮和深浅色切换能力。
- 字体使用自托管的 Newsreader 和 Inter，国内访问不依赖外部字体 CDN。
- 首页与归档页在构建阶段通过 `createContentLoader` 自动扫描 Markdown 文件，新增作品或日记不需要改一行前端代码。

## 目录结构

```text
docs/
├─ index.md       # 首页文案与「最近在做」
├─ about.md       # 关于页
├─ works/         # 每个作品一个 Markdown 文件
└─ diary/         # 每篇日记一个 Markdown 文件
```

> 这是一篇示例作品说明。替换成你的真实项目介绍时，同步更新顶部的 `repo` 和可选的 `cover` 字段即可。
