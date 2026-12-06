import { createContentLoader } from 'vitepress'

export interface WorkItem {
  title: string
  url: string
  date: string
  sortKey: string
  summary: string
  stack: string
  hue: number
  cover?: string
  repo?: string
  demo?: string
}

declare const data: WorkItem[]
export { data }

function formatWorkDate(raw: unknown): { display: string; sortKey: string } {
  if (raw instanceof Date && !Number.isNaN(raw.getTime())) {
    const iso = raw.toISOString().slice(0, 10)
    return {
      display: iso.slice(0, 7).replace('-', '.'),
      sortKey: iso,
    }
  }
  const str = String(raw ?? '').trim()
  if (/^\d{4}-\d{2}-\d{2}/.test(str)) {
    return {
      display: str.slice(0, 7).replace('-', '.'),
      sortKey: str.slice(0, 10),
    }
  }
  if (/^\d{4}[.-]\d{2}$/.test(str)) {
    const normalized = str.replace('.', '-')
    return {
      display: normalized.replace('-', '.'),
      sortKey: `${normalized}-01`,
    }
  }
  return { display: str, sortKey: str }
}

export default createContentLoader('works/*.md', {
  transform(raw): WorkItem[] {
    return raw
      .filter((page) => !/\/works\/(index(\.html)?)?$/.test(page.url))
      .filter((page) => page.frontmatter.draft !== true)
      .map(({ url, frontmatter }) => {
        const { display, sortKey } = formatWorkDate(frontmatter.date)
        return {
          title: String(frontmatter.title ?? '未命名作品'),
          url,
          date: display,
          sortKey,
          summary: String(frontmatter.summary ?? ''),
          stack: String(frontmatter.stack ?? ''),
          hue: typeof frontmatter.hue === 'number' ? frontmatter.hue : 226,
          cover: frontmatter.cover ? String(frontmatter.cover) : undefined,
          repo: frontmatter.repo ? String(frontmatter.repo) : undefined,
          demo: frontmatter.demo ? String(frontmatter.demo) : undefined,
        }
      })
      .sort((a, b) => b.sortKey.localeCompare(a.sortKey))
  },
})
