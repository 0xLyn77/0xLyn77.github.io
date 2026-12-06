<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, withBase } from 'vitepress'
import { data as diaries } from '../data/diary.data'
import { data as works } from '../data/works.data'

const route = useRoute()

function cleanPath(p: string): string {
  return p.replace(/\.html$/, '').replace(/\/$/, '') || '/'
}

const context = computed(() => {
  const current = cleanPath(route.path)

  const diaryIndex = diaries.findIndex((d) => cleanPath(withBase(d.url)) === current)
  if (diaryIndex !== -1) {
    return {
      backLabel: '全部日记',
      backHref: withBase('/diary/'),
      newer: diaryIndex > 0 ? diaries[diaryIndex - 1] : null,
      older: diaryIndex < diaries.length - 1 ? diaries[diaryIndex + 1] : null,
    }
  }

  const workIndex = works.findIndex((w) => cleanPath(withBase(w.url)) === current)
  if (workIndex !== -1) {
    return {
      backLabel: '全部作品',
      backHref: withBase('/works/'),
      newer: workIndex > 0 ? works[workIndex - 1] : null,
      older: workIndex < works.length - 1 ? works[workIndex + 1] : null,
    }
  }

  return null
})
</script>

<template>
  <nav v-if="context" class="ed-doc-nav" aria-label="文章导航">
    <a class="ed-back" :href="context.backHref">← 返回{{ context.backLabel }}</a>
    <div class="ed-pager">
      <a
        v-if="context.newer"
        class="ed-pager-link"
        :href="withBase(context.newer.url)"
      >
        <span class="ed-pager-label">较新一篇</span>
        <strong>{{ context.newer.title }}</strong>
      </a>
      <span v-else />
      <a
        v-if="context.older"
        class="ed-pager-link ed-pager-right"
        :href="withBase(context.older.url)"
      >
        <span class="ed-pager-label">较早一篇</span>
        <strong>{{ context.older.title }}</strong>
      </a>
    </div>
  </nav>
</template>

<style scoped>
.ed-doc-nav {
  margin-top: 56px;
  padding-top: 28px;
  border-top: 1px solid var(--ed-line);
}

.ed-back {
  display: inline-block;
  font-size: var(--ed-text-sm);
  color: var(--ed-muted);
  text-decoration: none;
  margin-bottom: 24px;
  transition: color 160ms var(--ed-ease);
}

.ed-back:hover {
  color: var(--ed-accent);
}

.ed-pager {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.ed-pager-link {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px 18px;
  background-color: var(--ed-surface);
  border-radius: 6px;
  text-decoration: none;
  transition: background-color 160ms var(--ed-ease), color 160ms var(--ed-ease);
}

.ed-pager-link:hover strong {
  color: var(--ed-accent);
}

.ed-pager-right {
  text-align: right;
}

.ed-pager-label {
  font-size: var(--ed-text-sm);
  color: var(--ed-muted);
}

.ed-pager-link strong {
  font-weight: 500;
  font-size: var(--ed-text-body);
  color: var(--ed-ink);
  transition: color 160ms var(--ed-ease);
}

@media (max-width: 640px) {
  .ed-pager {
    grid-template-columns: 1fr;
  }

  .ed-pager-right {
    text-align: left;
  }
}
</style>
