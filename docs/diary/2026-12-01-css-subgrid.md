---
title: CSS Grid 的 subgrid 实验
date: 2026-12-01
tags: [前端, CSS]
summary: 卡片标题对齐问题，一行代码解决。
---

做多列卡片时经常遇到一个烦人的问题：某张卡片标题换了两行，旁边卡片只有一行，结果下面的正文和底部时间线全都错位。

## 过去的做法

以前要么给标题写死 `min-height`，要么用 JavaScript 量高度，稍微换个字号就崩。

## 使用 subgrid

把外层网格定义好行轨，让卡片跨三行并继承父网格的行轨即可：

```css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.card {
  display: grid;
  grid-row: span 3;
  grid-template-rows: subgrid;
}
```

这样同一行里的所有卡片会自动共享标题、正文和底部的高度基准，不再需要任何硬编码高度。

> 这是一篇示例日记，可按需修改或删除。
