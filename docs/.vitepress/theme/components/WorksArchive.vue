<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { data as works, type WorkItem } from '../data/works.data'
import HoverPreview, { type PreviewTarget } from './HoverPreview.vue'

const selectedStack = ref('全部')
const hovered = ref<PreviewTarget | null>(null)

const stacks = computed(() => {
  const set = new Set<string>()
  for (const w of works) {
    if (w.stack) set.add(w.stack)
  }
  return ['全部', ...Array.from(set)]
})

const filteredWorks = computed(() => {
  if (selectedStack.value === '全部') return works
  return works.filter((w) => w.stack === selectedStack.value)
})

function onEnter(w: WorkItem) {
  hovered.value = { title: w.title, hue: w.hue, cover: w.cover }
}

function onLeave() {
  hovered.value = null
}
</script>

<template>
  <div class="ed-archive ed-wrap">
    <header class="ed-archive-head">
      <h1>作品</h1>
      <p>做过的小工具、前端实验与练手项目，共 {{ works.length }} 个。</p>
      <div
        v-if="stacks.length > 2"
        class="ed-segmented ed-filter"
        role="group"
        aria-label="按技术栈筛选"
      >
        <button
          v-for="stack in stacks"
          :key="stack"
          type="button"
          :aria-pressed="selectedStack === stack"
          @click="selectedStack = stack"
        >
          {{ stack }}
        </button>
      </div>
    </header>

    <ul class="ed-works-list">
      <li v-for="w in filteredWorks" :key="w.url">
        <a
          :href="withBase(w.url)"
          @mouseenter="onEnter(w)"
          @mouseleave="onLeave"
        >
          <div class="ed-work-main">
            <h2>{{ w.title }}</h2>
            <p>{{ w.summary }}</p>
          </div>
          <div class="ed-work-meta">
            <span v-if="w.stack">{{ w.stack }}</span>
            <time>{{ w.date }}</time>
          </div>
        </a>
      </li>
    </ul>

    <HoverPreview :target="hovered" />
  </div>
</template>

<style scoped>
.ed-archive {
  padding: clamp(48px, 7vw, 88px) 0 clamp(64px, 8vw, 112px);
}

.ed-archive-head {
  padding-bottom: 40px;
  border-bottom: 1px solid var(--ed-line);
}

.ed-archive-head h1 {
  font-family: var(--ed-serif);
  font-weight: 400;
  font-size: clamp(2.5rem, 6vw, 4.75rem);
  line-height: 1.04;
  letter-spacing: -0.03em;
  margin: 0;
  color: var(--ed-ink);
}

.ed-archive-head p {
  margin-top: 20px;
  color: var(--ed-muted);
  font-size: var(--ed-text-body);
  max-width: 50ch;
}

.ed-filter {
  margin-top: 28px;
}

.ed-works-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.ed-works-list li a {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 32px;
  align-items: baseline;
  padding: 32px 0;
  border-bottom: 1px solid var(--ed-line);
  color: inherit;
  text-decoration: none;
  transition: padding-left 220ms var(--ed-ease), color 160ms var(--ed-ease);
}

.ed-works-list li a:hover {
  padding-left: 16px;
  color: var(--ed-accent);
}

.ed-work-main h2 {
  font-family: var(--ed-serif);
  font-weight: 400;
  font-size: var(--ed-text-heading);
  line-height: 1.12;
  letter-spacing: -0.02em;
  margin: 0;
}

.ed-work-main p {
  margin: 10px 0 0;
  color: var(--ed-muted);
  font-size: var(--ed-text-body);
  max-width: 58ch;
}

.ed-work-meta {
  display: flex;
  gap: 20px;
  align-items: baseline;
  font-size: var(--ed-text-sm);
  color: var(--ed-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

@media (max-width: 760px) {
  .ed-works-list li a {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .ed-works-list li a:hover {
    padding-left: 0;
  }
}
</style>
