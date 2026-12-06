<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { data as works, type WorkItem } from '../data/works.data'
import { data as diaries, type DiaryItem } from '../data/diary.data'
import HoverPreview, { type PreviewTarget } from './HoverPreview.vue'

const { frontmatter } = useData()

const hovered = ref<PreviewTarget | null>(null)

const featuredWorks = computed(() => works.slice(0, 6))

const recentDiaries = computed(() => diaries.slice(0, 8))

const diaryMonths = computed(() => {
  const groups: Array<{ key: string; label: string; items: DiaryItem[] }> = []
  for (const item of recentDiaries.value) {
    let group = groups.find((g) => g.key === item.monthKey)
    if (!group) {
      group = { key: item.monthKey, label: item.monthLabel, items: [] }
      groups.push(group)
    }
    group.items.push(item)
  }
  return groups
})

const latestDate = computed(() => {
  return diaries[0] ? diaries[0].date.replace(/-/g, '.') : ''
})

const aboutParagraphs = computed<string[]>(() => {
  if (Array.isArray(frontmatter.value.about) && frontmatter.value.about.length) {
    return frontmatter.value.about.map(String)
  }
  return [
    '喜欢把模糊的概念拆成能动手验证的小实验。写日记是为了逼自己把「好像懂了」变成「能讲清楚」。',
    '如果你对某篇日记有想法，欢迎在 GitHub 上找我聊。',
  ]
})

const nowItems = computed<string[]>(() => {
  if (Array.isArray(frontmatter.value.now) && frontmatter.value.now.length) {
    return frontmatter.value.now.map(String)
  }
  return [
    '系统学习 Rust 和操作系统',
    '每周完成一个小作品',
    '把旧笔记整理成文章',
  ]
})

function onWorkEnter(w: WorkItem) {
  hovered.value = { title: w.title, hue: w.hue, cover: w.cover }
}

function onWorkLeave() {
  hovered.value = null
}
</script>

<template>
  <div class="ed-home">
    <section class="ed-intro ed-wrap">
      <h1>
        {{ frontmatter.heroLead ?? '写代码，也把学到的东西' }}<em>{{ frontmatter.heroAccent ?? '认真记下来' }}</em>{{ frontmatter.heroSuffix ?? '。' }}
      </h1>
      <p>
        {{ frontmatter.heroSub ?? '我是 Lyn，GitHub 上的 0xLyn77。这里放我做过的小项目，和每天的学习日记。' }}
      </p>
    </section>

    <section class="ed-sec" id="works">
      <div class="ed-wrap">
        <div class="ed-sec-head">
          <h2>作品</h2>
          <a :href="withBase('/works/')">全部作品</a>
        </div>
        <ul class="ed-works">
          <li v-for="w in featuredWorks" :key="w.url">
            <a
              :href="withBase(w.url)"
              @mouseenter="onWorkEnter(w)"
              @mouseleave="onWorkLeave"
            >
              <h3>{{ w.title }}</h3>
              <p>{{ w.summary }}</p>
              <time>{{ w.date }}</time>
            </a>
          </li>
        </ul>
      </div>
    </section>

    <section class="ed-sec" id="diary">
      <div class="ed-wrap ed-diary">
        <aside>
          <h2>学习日记</h2>
          <p class="ed-aside-lead">每天写一点，记录卡住的地方和想通的瞬间。</p>
          <p v-if="diaries.length">
            已记录 {{ diaries.length }} 篇，最近更新于 {{ latestDate }}。
          </p>
          <a class="ed-aside-link" :href="withBase('/diary/')">浏览全部日记</a>
        </aside>
        <div>
          <div v-for="group in diaryMonths" :key="group.key" class="ed-month">
            <h3>{{ group.label }}</h3>
            <a
              v-for="item in group.items"
              :key="item.url"
              class="ed-entry"
              :href="withBase(item.url)"
            >
              <time>{{ item.shortDate }}</time>
              <div>
                <strong>{{ item.title }}</strong>
                <span>{{ item.summary }}</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>

    <section class="ed-sec" id="about">
      <div class="ed-wrap ed-about">
        <div>
          <h2 class="ed-about-title">关于我</h2>
          <p v-for="(para, i) in aboutParagraphs" :key="i">{{ para }}</p>
          <a class="ed-more-link" :href="withBase('/about')">了解更多</a>
        </div>
        <div class="ed-now">
          <h3>最近在做</h3>
          <ul>
            <li v-for="(item, i) in nowItems" :key="i">{{ item }}</li>
          </ul>
        </div>
      </div>
    </section>

    <HoverPreview :target="hovered" />
  </div>
</template>

<style scoped>
.ed-home {
  color: var(--ed-ink);
}

.ed-intro {
  padding: clamp(56px, 9.5vw, 120px) 0 clamp(48px, 7vw, 92px);
}

.ed-intro h1 {
  font-family: var(--ed-serif);
  font-weight: 400;
  font-size: clamp(2.25rem, 6.8vw, 6.25rem);
  line-height: 1.04;
  letter-spacing: -0.035em;
  max-width: 11em;
  margin: 0;
  color: var(--ed-ink);
}

.ed-intro h1 em {
  font-style: italic;
  color: var(--ed-accent);
}

.ed-intro p {
  margin-top: 32px;
  max-width: 46ch;
  color: var(--ed-muted);
  font-size: var(--ed-text-body);
  line-height: 1.65;
}

.ed-sec {
  padding: clamp(48px, 7vw, 96px) 0;
  border-top: 1px solid var(--ed-line);
  scroll-margin-top: 72px;
}

.ed-sec-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 40px;
  gap: 24px;
}

h2 {
  font-family: var(--ed-serif);
  font-weight: 400;
  font-size: var(--ed-text-heading);
  line-height: 1.1;
  letter-spacing: -0.02em;
  margin: 0;
  color: var(--ed-ink);
}

.ed-sec-head a,
.ed-aside-link,
.ed-more-link {
  display: inline-block;
  font-size: var(--ed-text-sm);
  color: var(--ed-muted);
  text-decoration: none;
  border-bottom: 1px solid var(--ed-line);
  padding-bottom: 2px;
  transition: color 160ms var(--ed-ease), border-color 160ms var(--ed-ease);
}

.ed-sec-head a:hover,
.ed-aside-link:hover,
.ed-more-link:hover {
  color: var(--ed-accent);
  border-color: var(--ed-accent);
}

.ed-works {
  list-style: none;
  margin: 0;
  padding: 0;
}

.ed-works li a {
  display: grid;
  grid-template-columns: 1.2fr 2fr auto;
  gap: 32px;
  align-items: baseline;
  padding: 28px 0;
  border-bottom: 1px solid var(--ed-line);
  color: inherit;
  text-decoration: none;
  transition: padding-left 220ms var(--ed-ease), color 160ms var(--ed-ease);
}

.ed-works li:first-child a {
  border-top: 1px solid var(--ed-line);
}

.ed-works li a:hover {
  padding-left: 16px;
  color: var(--ed-accent);
}

.ed-works h3 {
  font-family: var(--ed-serif);
  font-weight: 400;
  font-size: var(--ed-text-heading);
  line-height: 1.12;
  letter-spacing: -0.02em;
  margin: 0;
}

.ed-works p {
  margin: 0;
  color: var(--ed-muted);
  font-size: var(--ed-text-body);
  max-width: 52ch;
}

.ed-works time {
  font-size: var(--ed-text-sm);
  color: var(--ed-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.ed-diary {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 48px;
}

.ed-diary aside {
  color: var(--ed-muted);
  font-size: var(--ed-text-sm);
  position: sticky;
  top: 104px;
  align-self: start;
}

.ed-aside-lead {
  margin-top: 16px;
}

.ed-diary aside p {
  margin-bottom: 12px;
  line-height: 1.65;
}

.ed-aside-link {
  margin-top: 8px;
}

.ed-month {
  margin-bottom: 40px;
}

.ed-month:last-child {
  margin-bottom: 0;
}

.ed-month h3 {
  font-family: var(--ed-sans);
  font-weight: 600;
  font-size: var(--ed-text-sm);
  line-height: 1;
  color: var(--ed-muted);
  margin: 0 0 8px;
}

.ed-entry {
  display: grid;
  grid-template-columns: 64px 1fr;
  gap: 24px;
  padding: 18px 0;
  border-bottom: 1px solid var(--ed-line);
  color: inherit;
  text-decoration: none;
}

.ed-entry time {
  color: var(--ed-muted);
  font-variant-numeric: tabular-nums;
  font-size: var(--ed-text-sm);
  padding-top: 3px;
}

.ed-entry strong {
  font-weight: 500;
  font-size: var(--ed-text-body);
  display: block;
  color: var(--ed-ink);
  transition: color 160ms var(--ed-ease);
}

.ed-entry:hover strong {
  color: var(--ed-accent);
}

.ed-entry span {
  display: block;
  margin-top: 2px;
  color: var(--ed-muted);
  font-size: var(--ed-text-sm);
  line-height: 1.55;
}

.ed-about {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: start;
}

.ed-about-title {
  margin-bottom: 24px;
}

.ed-about p {
  max-width: 58ch;
  font-size: var(--ed-text-body);
  line-height: 1.7;
  margin: 0;
}

.ed-about p + p {
  margin-top: 16px;
}

.ed-more-link {
  margin-top: 24px;
}

.ed-now {
  background-color: var(--ed-surface);
  padding: 32px;
  border-radius: 6px;
}

.ed-now h3 {
  font-family: var(--ed-sans);
  font-weight: 500;
  font-size: var(--ed-text-body);
  line-height: 1.3;
  margin: 0 0 12px;
  color: var(--ed-ink);
}

.ed-now ul {
  list-style: none;
  margin: 0;
  padding: 0;
  color: var(--ed-muted);
}

.ed-now li {
  padding: 10px 0;
  border-bottom: 1px solid var(--ed-line);
  font-size: var(--ed-text-body);
}

.ed-now li:last-child {
  border-bottom: 0;
  padding-bottom: 0;
}

@media (max-width: 760px) {
  .ed-works li a {
    grid-template-columns: 1fr;
    gap: 8px;
  }

  .ed-works li a:hover {
    padding-left: 0;
  }

  .ed-diary,
  .ed-about {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .ed-diary aside {
    position: static;
  }

  .ed-now {
    padding: 24px;
  }
}
</style>
