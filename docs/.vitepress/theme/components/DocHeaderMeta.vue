<script setup lang="ts">
import { computed } from 'vue'
import { useData, useRoute } from 'vitepress'

const { frontmatter } = useData()
const route = useRoute()

const shouldRender = computed(() => {
  return Boolean(frontmatter.value.title) && frontmatter.value.layout !== 'page'
})

const formattedDate = computed(() => {
  const raw = frontmatter.value.date
  if (!raw) return ''
  if (raw instanceof Date && !Number.isNaN(raw.getTime())) {
    return raw.toISOString().slice(0, 10).replace(/-/g, '.')
  }
  const str = String(raw).trim()
  if (/^\d{4}-\d{2}-\d{2}/.test(str)) {
    return str.slice(0, 10).replace(/-/g, '.')
  }
  return str.replace(/-/g, '.')
})

const isWork = computed(() => route.path.includes('/works/'))

const tags = computed<string[]>(() => {
  const raw = frontmatter.value.tags
  return Array.isArray(raw) ? raw.map((t) => String(t)) : []
})
</script>

<template>
  <header v-if="shouldRender" class="ed-doc-header">
    <h1>{{ frontmatter.title }}</h1>
    <p v-if="frontmatter.summary" class="ed-doc-summary">
      {{ frontmatter.summary }}
    </p>
    <div
      v-if="formattedDate || frontmatter.stack || tags.length || frontmatter.repo || frontmatter.demo"
      class="ed-doc-meta"
    >
      <time v-if="formattedDate">{{ formattedDate }}</time>
      <span v-if="frontmatter.stack">{{ frontmatter.stack }}</span>
      <span v-if="tags.length">{{ tags.join(' / ') }}</span>
      <a
        v-if="isWork && frontmatter.repo"
        :href="frontmatter.repo"
        target="_blank"
        rel="noreferrer"
      >
        查看源码
      </a>
      <a
        v-if="isWork && frontmatter.demo"
        :href="frontmatter.demo"
        target="_blank"
        rel="noreferrer"
      >
        在线预览
      </a>
    </div>
  </header>
</template>

<style scoped>
.ed-doc-header {
  margin-bottom: 36px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--ed-line);
}

.ed-doc-header h1 {
  font-family: var(--ed-serif);
  font-weight: 400;
  font-size: clamp(2rem, 4.5vw, 3.25rem);
  line-height: 1.1;
  letter-spacing: -0.025em;
  color: var(--ed-ink);
  margin: 0;
}

.ed-doc-summary {
  margin-top: 16px;
  color: var(--ed-muted);
  font-size: var(--ed-text-body);
  line-height: 1.65;
  max-width: 58ch;
}

.ed-doc-meta {
  margin-top: 20px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 20px;
  font-size: var(--ed-text-sm);
  color: var(--ed-muted);
  font-variant-numeric: tabular-nums;
}

.ed-doc-meta a {
  color: var(--ed-accent);
  text-decoration: none;
  border-bottom: 1px solid color-mix(in srgb, var(--ed-accent) 40%, transparent);
  transition: border-color 160ms var(--ed-ease);
}

.ed-doc-meta a:hover {
  border-color: var(--ed-accent);
}
</style>
