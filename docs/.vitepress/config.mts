import { defineConfig } from "vitepress";

export default defineConfig({
  lang: "zh-CN",
  title: "Lyn",
  description: "0xLyn77",
  cleanUrls: true,
  lastUpdated: true,

  // 如果你的仓库名不是 0xLyn77.github.io，而是例如 PersonalPage，
  // 请取消下面这行的注释并把名称改成你的仓库名：
  // base: '/PersonalPage/',

  head: [
    ["link", { rel: "icon", type: "image/png", href: "/favicon.png" }],
    ["link", { rel: "apple-touch-icon", href: "/favicon.png" }],
    ["meta", { name: "theme-color", content: "#fbfbf9" }],
  ],

  themeConfig: {
    siteTitle: "Lyn",
    nav: [
      { text: "作品", link: "/works/", activeMatch: "^/works/" },
      { text: "关于", link: "/about", activeMatch: "^/about" },
    ],
    socialLinks: [
      { icon: "x", link: "https://x.com/0xLyn77" },
      { icon: "leetcode", link: "https://leetcode.cn/u/0xLyn77" },
      { icon: "github", link: "https://github.com/0xLyn77" },
    ],
    outline: {
      level: [2, 3],
      label: "本页目录",
    },
    docFooter: {
      prev: "上一篇",
      next: "下一篇",
    },
    lastUpdated: {
      text: "更新于",
    },
    darkModeSwitchLabel: "外观",
    lightModeSwitchTitle: "切换到浅色模式",
    darkModeSwitchTitle: "切换到深色模式",
    sidebarMenuLabel: "菜单",
    returnToTopLabel: "回到顶部",
  },
});
