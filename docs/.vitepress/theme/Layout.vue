<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import DocHeaderMeta from './components/DocHeaderMeta.vue'
import DocFooterNav from './components/DocFooterNav.vue'
import EditorialFooter from './components/EditorialFooter.vue'

const { Layout } = DefaultTheme
</script>

<template>
  <Layout>
    <template #doc-before>
      <DocHeaderMeta />
    </template>
    <template #doc-after>
      <DocFooterNav />
    </template>
    <template #layout-bottom>
      <EditorialFooter />
    </template>
  </Layout>
</template>
