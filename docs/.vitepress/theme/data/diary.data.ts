import { createContentLoader } from 'vitepress'

export interface DiaryItem {
  title: string
  url: string
  date: string
  shortDate: string
  monthKey: string
  monthLabel: string
  summary: string
  tags: string[]
}

declare const data: DiaryItem[]
export { data }

function normalizeDate(raw: unknown): string {
  if (raw instanceof Date && !Number.isNaN(raw.getTime())) {
    return raw.toISOString().slice(0, 10)
  }
  const str = String(raw ?? '').trim()
  if (/^\d{4}-\d{2}-\d{2}/.test(str)) {
    return str.slice(0, 10)
  }
  const parsed = new Date(str)
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toISOString().slice(0, 10)
  }
  return '1970-01-01'
}

export default createContentLoader('diary/*.md', {
  transform(raw): DiaryItem[] {
    return raw
      .filter((page) => !/\/diary\/(index(\.html)?)?$/.test(page.url))
      .filter((page) => page.frontmatter.draft !== true)
      .map(({ url, frontmatter }) => {
        const date = normalizeDate(frontmatter.date)
        const [year, month, day] = date.split('-')
        const tags = Array.isArray(frontmatter.tags)
          ? frontmatter.tags.map((t) => String(t))
          : []
        return {
          title: String(frontmatter.title ?? '未命名日记'),
          url,
          date,
          shortDate: `${month}.${day}`,
          monthKey: `${year}-${month}`,
          monthLabel: `${year} 年 ${Number(month)} 月`,
          summary: String(frontmatter.summary ?? ''),
          tags,
        }
      })
      .sort((a, b) => b.date.localeCompare(a.date))
  },
})
