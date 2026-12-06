<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { data as diaries, type DiaryItem } from '../data/diary.data'

const selectedTag = ref('全部')

const tags = computed(() => {
  const set = new Set<string>()
  for (const item of diaries) {
    for (const t of item.tags) set.add(t)
  }
  return ['全部', ...Array.from(set)]
})

const filteredDiaries = computed(() => {
  if (selectedTag.value === '全部') return diaries
  return diaries.filter((d) => d.tags.includes(selectedTag.value))
})

const grouped = computed(() => {
  const groups: Array<{ key: string; label: string; items: DiaryItem[] }> = []
  for (const item of filteredDiaries.value) {
    let group = groups.find((g) => g.key === item.monthKey)
    if (!group) {
      group = { key: item.monthKey, label: item.monthLabel, items: [] }
      groups.push(group)
    }
    group.items.push(item)
  }
  return groups
})
</script>

<template>
  <div class="ed-archive ed-wrap">
    <header class="ed-archive-head">
      <h1>学习日记</h1>
      <p>记录每天踩过的坑、读过的书和想明白的概念，共 {{ diaries.length }} 篇。</p>
      <div
        v-if="tags.length > 2"
        class="ed-segmented ed-filter"
        role="group"
        aria-label="按主题筛选"
      >
        <button
          v-for="tag in tags"
          :key="tag"
          type="button"
          :aria-pressed="selectedTag === tag"
          @click="selectedTag = tag"
        >
          {{ tag }}
        </button>
      </div>
    </header>

    <div class="ed-timeline">
      <section v-for="group in grouped" :key="group.key" class="ed-month-group">
        <h2>{{ group.label }}</h2>
        <div class="ed-month-entries">
          <a
            v-for="item in group.items"
            :key="item.url"
            class="ed-entry"
            :href="withBase(item.url)"
          >
            <time>{{ item.shortDate }}</time>
            <div>
              <strong>{{ item.title }}</strong>
              <p v-if="item.summary">{{ item.summary }}</p>
            </div>
            <span v-if="item.tags.length" class="ed-entry-tags">
              {{ item.tags.join(' / ') }}
            </span>
          </a>
        </div>
      </section>
    </div>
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

.ed-timeline {
  margin-top: 40px;
}

.ed-month-group {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 40px;
  padding: 28px 0;
  border-bottom: 1px solid var(--ed-line);
}

.ed-month-group:last-child {
  border-bottom: 0;
}

.ed-month-group h2 {
  font-family: var(--ed-sans);
  font-weight: 600;
  font-size: var(--ed-text-sm);
  color: var(--ed-muted);
  margin: 18px 0 0;
}

.ed-entry {
  display: grid;
  grid-template-columns: 64px 1fr auto;
  gap: 24px;
  align-items: baseline;
  padding: 18px 0;
  border-bottom: 1px solid var(--ed-line);
  color: inherit;
  text-decoration: none;
}

.ed-entry:last-child {
  border-bottom: 0;
}

.ed-entry time {
  font-size: var(--ed-text-sm);
  color: var(--ed-muted);
  font-variant-numeric: tabular-nums;
}

.ed-entry strong {
  display: block;
  font-weight: 500;
  font-size: var(--ed-text-body);
  color: var(--ed-ink);
  transition: color 160ms var(--ed-ease);
}

.ed-entry:hover strong {
  color: var(--ed-accent);
}

.ed-entry p {
  margin: 4px 0 0;
  font-size: var(--ed-text-sm);
  color: var(--ed-muted);
  line-height: 1.55;
  max-width: 58ch;
}

.ed-entry-tags {
  font-size: var(--ed-text-sm);
  color: var(--ed-muted);
  white-space: nowrap;
}

@media (max-width: 760px) {
  .ed-month-group {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .ed-month-group h2 {
    margin-top: 0;
  }

  .ed-entry {
    grid-template-columns: 56px 1fr;
    gap: 8px 16px;
  }

  .ed-entry-tags {
    grid-column: 2;
  }
}
</style>
