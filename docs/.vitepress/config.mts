import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'Lyn',
  description: '0xLyn77 的个人作品与学习日记',
  cleanUrls: true,
  lastUpdated: true,

  // 如果你的仓库名不是 0xLyn77.github.io，而是例如 PersonalPage，
  // 请取消下面这行的注释并把名称改成你的仓库名：
  // base: '/PersonalPage/',

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#fbfbf9' }],
  ],

  themeConfig: {
    siteTitle: 'Lyn',
    nav: [
      { text: '作品', link: '/works/', activeMatch: '^/works/' },
      { text: '日记', link: '/diary/', activeMatch: '^/diary/' },
      { text: '关于', link: '/about', activeMatch: '^/about' },
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/0xLyn77' },
    ],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索',
            buttonAriaLabel: '搜索站内内容',
          },
          modal: {
            noResultsText: '没有找到相关内容',
            resetButtonTitle: '清空查询',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },
    outline: {
      level: [2, 3],
      label: '本页目录',
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },
    lastUpdated: {
      text: '更新于',
    },
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '回到顶部',
  },
})
