import '@fontsource-variable/inter'
import '@fontsource-variable/newsreader/opsz.css'
import '@fontsource-variable/newsreader/opsz-italic.css'

import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import EditorialHome from './components/EditorialHome.vue'
import WorksArchive from './components/WorksArchive.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('EditorialHome', EditorialHome)
    app.component('WorksArchive', WorksArchive)
  },
} satisfies Theme
