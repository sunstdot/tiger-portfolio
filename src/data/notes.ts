export type NoteKind = 'ai' | 'blog'
export type NoteStatus = 'draft' | 'published'

export interface NoteEntry {
  id: string
  kind: NoteKind
  kindLabel: string
  title: string
  summary: string
  status: NoteStatus
  statusLabel: string
  /** 例如 2026.12，可留空。 */
  date?: string
  /** 有链接时标题会变成可点击状态。 */
  href?: string
}

export interface NoteFilter {
  id: 'all' | NoteKind
  label: string
}

export const noteFilters: NoteFilter[] = [
  { id: 'all', label: '全部' },
  { id: 'ai', label: 'AI 学习' },
  { id: 'blog', label: '博客文章' },
]

/**
 * 笔记列表：新内容直接加在数组最上面。
 * 写完一篇后补上 date / href，把 status 改成 published 即可。
 */
export const notes: NoteEntry[] = [
  {
    id: 'ai-models-tools',
    kind: 'ai',
    kindLabel: 'AI 学习',
    title: '模型、工具和踩过的坑',
    summary: '把动手做过的东西写下来，整理成可以复用的笔记。',
    status: 'draft',
    statusLabel: '整理中',
  },
  {
    id: 'blog-product-judgement',
    kind: 'blog',
    kindLabel: '博客文章',
    title: '产品背后的判断与取舍',
    summary: '开发中的取舍、做错的决定，也会写一些失败记录。',
    status: 'draft',
    statusLabel: '筹备中',
  },
]
