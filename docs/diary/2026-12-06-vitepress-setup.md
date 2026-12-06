---
title: 用 VitePress 搭了个人站的骨架
date: 2026-12-06
tags: [VitePress, 前端]
summary: 主题继承、自定义布局和 createContentLoader 的用法。
---

今天把个人站的框架正式定了下来，用 VitePress 搭完第一版骨架。

## 为什么选主题继承

一开始纠结过要不要完全从零写主题，后来发现继承默认主题省事太多：本地搜索、文章目录、代码块高亮、浅色深色切换全都开箱即用。首页和归档页只要加上 `layout: page`，就能完全用自己的 Vue 组件控制排版。

## 构建时读取文章列表

最顺手的功能是 `createContentLoader`。只要在 `.vitepress/theme/data/` 下建一个 `diary.data.ts`：

```ts
import { createContentLoader } from 'vitepress'

export default createContentLoader('diary/*.md', {
  transform(raw) {
    return raw.sort((a, b) => b.frontmatter.date - a.frontmatter.date)
  },
})
```

这样构建阶段就会把所有日记标题、日期、摘要打包好，平时新增日记只需要新建一个 Markdown 文件，不用手动维护列表数组。

## 踩过的小坑

1. 组件里用到 `window` 或 `document` 的逻辑必须写进 `onMounted`，否则 VitePress 预渲染构建会报错。
2. YAML 里的日期会被解析成 `Date` 对象，最好统一用 `toISOString().slice(0, 10)` 标准化，防止跨时区差一天。

> 这是一篇示例日记，方便查看文章页的排版与上下篇切换效果。
