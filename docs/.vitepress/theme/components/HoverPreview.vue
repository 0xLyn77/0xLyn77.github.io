<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { withBase } from 'vitepress'

export interface PreviewTarget {
  title: string
  hue: number
  cover?: string
}

defineProps<{
  target: PreviewTarget | null
}>()

const pos = ref({ x: 0, y: 0 })

function onMouseMove(e: MouseEvent) {
  const maxX = window.innerWidth - 176
  const minX = 176
  const x = Math.max(minX, Math.min(e.clientX + 200, maxX))
  const maxY = window.innerHeight - 136
  const minY = 136
  const y = Math.max(minY, Math.min(e.clientY, maxY))
  pos.value = { x, y }
}

onMounted(() => {
  window.addEventListener('mousemove', onMouseMove, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('mousemove', onMouseMove)
})
</script>

<template>
  <div
    class="ed-preview"
    :class="{ on: Boolean(target) }"
    :style="{ left: `${pos.x}px`, top: `${pos.y}px` }"
    aria-hidden="true"
  >
    <img
      v-if="target?.cover"
      :src="withBase(target.cover)"
      :alt="target.title"
    />
    <svg
      v-else-if="target"
      viewBox="0 0 320 240"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="320" height="240" :fill="`hsl(${target.hue} 70% 92%)`" />
      <circle cx="212" cy="108" r="88" :fill="`hsl(${target.hue} 75% 55%)`" />
      <rect x="36" y="140" width="150" height="64" rx="4" :fill="`hsl(${target.hue} 60% 22%)`" />
      <rect x="36" y="36" width="90" height="10" rx="5" :fill="`hsl(${target.hue} 60% 22%)`" opacity="0.5" />
      <rect x="36" y="56" width="60" height="10" rx="5" :fill="`hsl(${target.hue} 60% 22%)`" opacity="0.3" />
    </svg>
  </div>
</template>

<style scoped>
.ed-preview {
  position: fixed;
  top: 0;
  left: 0;
  width: 320px;
  aspect-ratio: 4 / 3;
  pointer-events: none;
  z-index: 40;
  border-radius: 6px;
  overflow: hidden;
  opacity: 0;
  transform: translate(-50%, -50%) scale(0.92);
  transition: opacity 180ms var(--ed-ease), transform 220ms var(--ed-ease);
  box-shadow: 0 24px 60px -20px rgba(21, 23, 28, 0.35);
  background-color: var(--ed-surface);
}

.ed-preview.on {
  opacity: 1;
  transform: translate(-50%, -50%) scale(1);
}

.ed-preview svg,
.ed-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

@media (max-width: 760px), (hover: none) {
  .ed-preview {
    display: none;
  }
}
</style>
