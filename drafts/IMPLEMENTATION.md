# 用 VitePress 实现个人网站

这份文档讲两件事：怎么用 VitePress 搭出骨架，以及五套初稿各自怎么落地。写于 2026 年 12 月，VitePress 当前稳定版是 1.6.4，2.0 还在 alpha，建议先用 1.x。

## 一、总体思路

所有内容都写成 Markdown 文件，作品放 works 目录，日记放 diary 目录。VitePress 在构建时读取这些文件的 frontmatter，生成列表数据，首页用一个自定义 Vue 组件把它们渲染成你选的风格。

```mermaid
flowchart LR
  A["diary/*.md 和 works/*.md"] --> B["createContentLoader 构建时读取"]
  B --> C["Home.vue 等自定义组件"]
  C --> D["静态 HTML"]
  D --> E["GitHub Pages: 0xlyn77.github.io"]
```

主题有两条路线，五套风格分别适合不同路线：

| 路线 | 做法 | 优点 | 适合风格 |
| --- | --- | --- | --- |
| A 继承默认主题 | extends DefaultTheme，改 CSS 变量，首页换成自定义组件 | 文章页、目录、搜索、深色模式、代码高亮全都现成 | 极简编辑风、Bento 网格风、终端风 |
| B 完全自定义主题 | 自己写 Layout.vue，只用 VitePress 的路由和 Markdown 渲染 | 视觉完全自由 | 瑞士海报风、手账笔记本风 |

拿不准就先走路线 A。以后想换成路线 B，内容文件一个都不用改。

## 二、初始化项目

```bash
cd ~/CODE/PersonalPage
npm init -y
npm add -D vitepress@1
npx vitepress init
```

init 时的选项建议：

```text
Where should VitePress initialize the config?  ./docs
Site title:                                   Lyn
Site description:                             作品与学习日记
Theme:                                        Default Theme + Customization
Use TypeScript for config and theme files?    Yes
Add VitePress npm scripts to package.json?    Yes
```

完成后运行 npm run docs:dev，浏览器打开 http://localhost:5173 就能看到页面。

## 三、目录结构

```text
PersonalPage/
├─ .github/workflows/deploy.yml     # 自动部署
├─ drafts/                          # 这五套初稿，不参与构建
├─ docs/
│  ├─ .vitepress/
│  │  ├─ config.mts                 # 站点配置
│  │  └─ theme/
│  │     ├─ index.ts                # 主题入口
│  │     ├─ style.css               # 全局样式和 CSS 变量
│  │     ├─ data/
│  │     │  ├─ diary.data.ts        # 日记列表加载器
│  │     │  └─ works.data.ts        # 作品列表加载器
│  │     └─ components/
│  │        ├─ Home.vue             # 首页，按选定风格写
│  │        ├─ DiaryList.vue
│  │        └─ WorkList.vue
│  ├─ public/                       # 图片、favicon，原样拷贝
│  ├─ index.md                      # 首页
│  ├─ about.md
│  ├─ diary/
│  │  ├─ index.md                   # 日记归档页
│  │  └─ 2026-12-06-vitepress.md
│  └─ works/
│     ├─ index.md
│     └─ pomodoro-cli.md
└─ package.json
```

## 四、内容约定

每篇日记的开头写 frontmatter，组件靠这些字段渲染列表、筛选标签、画打卡日历。

```markdown
---
title: 用 VitePress 搭了个人站的骨架
date: 2026-12-06
tags: [web, vitepress]
mood: 搞定了，开心
summary: 主题继承、自定义布局和 createContentLoader 的用法。
---

今天搞清楚了主题继承……
```

作品的 frontmatter：

```markdown
---
title: Pomodoro CLI
date: 2026-11
stack: Rust
summary: 终端番茄钟，统计每天的专注时长。
repo: https://github.com/0xLyn77/pomodoro-cli
cover: /covers/pomodoro.svg
featured: true
---
```

## 五、站点配置

```ts
// docs/.vitepress/config.mts
import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'Lyn',
  description: '0xLyn77 的作品与学习日记',
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', href: '/favicon.svg' }],
  ],
  themeConfig: {
    nav: [
      { text: '作品', link: '/works/' },
      { text: '日记', link: '/diary/' },
      { text: '关于', link: '/about' },
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/0xLyn77' }],
    search: { provider: 'local' },
    outline: { label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
  },
})
```

仓库名用 0xLyn77.github.io，网址就是 https://0xlyn77.github.io/，不需要配置 base。如果仓库叫别的名字，比如 PersonalPage，就要加上 base: '/PersonalPage/'。

## 六、数据加载器

createContentLoader 在构建时扫描 Markdown，结果会被打包进页面，访客端不需要请求任何接口。

```ts
// docs/.vitepress/theme/data/diary.data.ts
import { createContentLoader } from 'vitepress'

export interface Diary {
  title: string
  url: string
  date: string
  tags: string[]
  mood?: string
  summary?: string
}

declare const data: Diary[]
export { data }

export default createContentLoader('diary/*.md', {
  transform(raw): Diary[] {
    return raw
      .filter(p => !p.url.endsWith('/diary/'))
      .map(({ url, frontmatter }) => ({
        title: frontmatter.title,
        url,
        date: new Date(frontmatter.date).toISOString().slice(0, 10),
        tags: frontmatter.tags ?? [],
        mood: frontmatter.mood,
        summary: frontmatter.summary,
      }))
      .sort((a, b) => b.date.localeCompare(a.date))
  },
})
```

works.data.ts 写法一样，把路径换成 works/*.md。组件里这样用：

```vue
<script setup lang="ts">
import { withBase } from 'vitepress'
import { data as diary } from '../data/diary.data'
</script>

<template>
  <a v-for="d in diary.slice(0, 5)" :key="d.url" :href="withBase(d.url)">
    <time>{{ d.date.slice(5).replace('-', '.') }}</time>
    <strong>{{ d.title }}</strong>
  </a>
</template>
```

## 七、两条主题路线的写法

### 路线 A：继承默认主题

```ts
// docs/.vitepress/theme/index.ts
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Home from './components/Home.vue'
import DiaryList from './components/DiaryList.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('Home', Home)
    app.component('DiaryList', DiaryList)
  },
} satisfies Theme
```

首页用 page 布局，去掉默认的 hero，只渲染你的组件：

```markdown
<!-- docs/index.md -->
---
layout: page
---

<Home />
```

日记归档页同理，在 docs/diary/index.md 里写一个 DiaryList 组件。文章页什么都不用做，默认主题自动提供目录、上下篇和代码高亮。

视觉主要靠覆盖 CSS 变量：

```css
/* docs/.vitepress/theme/style.css */
:root {
  --vp-c-brand-1: #2140e8;
  --vp-c-brand-2: #3a56f0;
  --vp-c-bg: #fbfbf9;
  --vp-font-family-base: "Inter", "PingFang SC", sans-serif;
}
```

### 路线 B：完全自定义主题

不 extends 默认主题，自己提供 Layout。Content 是 VitePress 全局注册的组件，负责渲染当前 Markdown。

```ts
// docs/.vitepress/theme/index.ts
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import './style.css'

export default { Layout } satisfies Theme
```

```vue
<!-- docs/.vitepress/theme/Layout.vue -->
<script setup lang="ts">
import { useData } from 'vitepress'
import SiteHeader from './components/SiteHeader.vue'
import Home from './components/Home.vue'
import DiaryList from './components/DiaryList.vue'

const { frontmatter, page } = useData()
</script>

<template>
  <SiteHeader />
  <main>
    <h1 v-if="page.isNotFound">这一页不存在</h1>
    <Home v-else-if="frontmatter.layout === 'home'" />
    <DiaryList v-else-if="frontmatter.layout === 'diary-list'" />
    <article v-else class="prose">
      <h1>{{ frontmatter.title }}</h1>
      <Content />
    </article>
  </main>
</template>
```

路线 B 要自己写文章页的排版样式，包括标题、列表、引用、代码块。代码高亮 VitePress 已经在构建时做好，只需要给 .vp-code 相关的类加样式。

## 八、五套风格分别怎么落地

### 1. 极简编辑风，路线 A

初稿：drafts/01-editorial.html

1. 在 style.css 里覆盖背景色、正文字体、品牌色，标题统一用 Newsreader。
2. Home.vue 分三块：大标题、作品列表、按月分组的日记。按月分组在组件里用 reduce 根据 date 前 7 位归类。
3. 悬停预览图做成一个 HoverPreview 组件，监听 mousemove 改 left 和 top。封面来自作品 frontmatter 的 cover 字段，图片放 docs/public/covers。
4. 文章页直接用默认主题，配色已经跟着 CSS 变量走，风格自然统一。

维护成本最低，写作体验最好。

### 2. 终端命令行风，路线 A

初稿：drafts/02-terminal.html

1. 把初稿里的脚本改写成 Terminal.vue。works 和 diary 数组换成两个数据加载器的结果。
2. cat 和 open 命令除了在终端里显示摘要，再提供一个链接，用 useRouter 的 router.go(url) 跳到完整文章页。
3. 在 config 里设置 appearance: 'force-dark'，让全站固定深色；--vp-font-family-base 改成 JetBrains Mono，文章页也是终端味。
4. 给不爱打字的访客留一个出口：终端下面放一个普通的日记列表，或者让导航栏照常可用。

注意：组件里用到 document、window 的代码要放进 onMounted，否则构建时的服务端渲染会报错。

### 3. 瑞士海报风，路线 B

初稿：drafts/03-swiss.html

1. 自己写 Layout.vue 和 SiteHeader.vue。头部用 mix-blend-mode: difference，压在任何色块上都看得清。
2. 作品色块的颜色可以加一个 frontmatter 字段 color: red | yellow | ink | blue，组件按字段选背景。网格跨列用 :class 按序号循环分配。
3. Archivo 是可变字体，标题用 font-stretch: 125% 拉宽，正文用常规宽度，一个字体文件就够了。
4. 文章页也延续风格：顶部一条大色块放标题和日期，正文用白底窄栏，保证读起来不累。

视觉冲击最强，但自定义工作量最大。

### 4. 手账笔记本风，路线 B，也可以走路线 A

初稿：drafts/04-notebook.html

1. 方格纸背景是纯 CSS 的两层 linear-gradient，直接放到 body 上。
2. 标签筛选：从所有日记的 tags 里去重得到选项，用 ref 存当前选中的标签，computed 过滤列表。
3. 打卡日历：把日记 date 统计成一个 Map，日期到篇数，按篇数映射到 l1、l2、l3 三档颜色。连续天数从今天往前数，遇到空白就停。
4. 心情、便利贴待办都可以放进 frontmatter，或者单独建一个 docs/now.md 让首页读取。

如果嫌路线 B 麻烦，也可以走路线 A，只把首页做成手账样式，文章页加一层纸张背景。

### 5. Bento 网格风，路线 A

初稿：drafts/05-bento.html

1. Home.vue 用 CSS Grid 拼格子，每个格子拆成一个小组件，比如 NowLearning、Heatmap、FeaturedWork、LatestDiary，以后增删格子很方便。
2. 深浅色切换不用自己写，默认主题自带。组件里通过 useData() 拿到 isDark，配色全部用 CSS 变量，并且在 .dark 选择器下给出深色值。
3. 热力图有两种数据来源。简单做法是按日记日期统计，复用数据加载器。进阶做法是在数据加载器的 load 函数里请求 GitHub GraphQL 接口拿真实贡献数据，需要一个只读 token，放在 Actions 的 secrets 里。
4. 本地时钟只在浏览器里运行，放在 onMounted 里启动定时器，或者用 ClientOnly 包起来。

## 九、部署到 GitHub Pages

1. 在 GitHub 新建仓库，名字必须是 0xLyn77.github.io。
2. 在仓库 Settings → Pages → Build and deployment 里，把 Source 改成 GitHub Actions。
3. 添加下面的工作流文件，推送到 main 分支，几分钟后访问 https://0xlyn77.github.io/。

```yaml
# .github/workflows/deploy.yml
name: Deploy site

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - uses: actions/configure-pages@v5
      - run: npm ci
      - run: npm run docs:build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: docs/.vitepress/dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

fetch-depth: 0 是为了让 lastUpdated 拿到正确的修改时间。

## 十、日常写日记的流程

```bash
# 新建一篇
touch docs/diary/2026-12-07-rust-traits.md
# 本地预览
npm run docs:dev
# 发布
git add . && git commit -m "diary: rust traits" && git push
```

推送后 Actions 自动构建发布，首页列表、归档页、打卡日历都会自动更新。

## 十一、几个容易踩的坑

1. 字体加载：Google Fonts 在国内访问不稳定。建议用 npm 安装 @fontsource 系列包自托管，例如 npm add @fontsource-variable/jetbrains-mono，然后在 theme/index.ts 里 import。
2. 服务端渲染：VitePress 构建时会在 Node 里预渲染页面，组件顶层不能直接访问 window、document、localStorage，要放进 onMounted。
3. 链接和图片路径：public 里的文件用 /covers/a.svg 这种绝对路径引用；组件里拼链接时用 withBase 包一下，以后改 base 不会出错。
4. 日期格式：frontmatter 里的 date 会被解析成 Date 对象，加载器里统一转成 YYYY-MM-DD 字符串，避免时区导致日期差一天。
5. 初稿里的示例数据：作品和日记都是虚构的，热力图是伪随机数据，正式上线前记得换成真实内容。
