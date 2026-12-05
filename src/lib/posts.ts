import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import type { Lang } from './i18n'

export type PostMeta = {
  slug: string
  lang: Lang
  title: string
  date: string
  summary: string
  tags?: string[]
  draft?: boolean
}

/**
 * Frontmatter comes from the MDX module itself (`remark-mdx-frontmatter` turns the
 * YAML block into a `frontmatter` export), so there is no second parser to drift.
 * The bodies stay lazy: `import.meta.glob` without `eager` keeps them in their own
 * chunks, and only the frontmatter objects land in the main bundle.
 */
type FrontmatterRecord = {
  title?: string
  date?: string
  summary?: string
  tags?: string[]
  draft?: boolean
}

const metaFiles = import.meta.glob('../content/*/*.mdx', {
  import: 'frontmatter',
  eager: true,
}) as Record<string, FrontmatterRecord>

const bodyFiles = import.meta.glob('../content/*/*.mdx') as Record<
  string,
  () => Promise<{ default: ComponentType }>
>

function parseKey(key: string): { lang: Lang; slug: string } | null {
  const match = key.match(/\/content\/(en|no)\/(.+)\.mdx$/)
  if (!match) return null
  return { lang: match[1] as Lang, slug: match[2] }
}

export const posts: PostMeta[] = Object.entries(metaFiles)
  .map(([key, frontmatter]) => {
    const parsed = parseKey(key)
    if (!parsed) return null

    const tags = frontmatter?.tags

    const post: PostMeta = {
      slug: parsed.slug,
      lang: parsed.lang,
      title: String(frontmatter?.title ?? parsed.slug),
      date: String(frontmatter?.date ?? '1970-01-01'),
      summary: String(frontmatter?.summary ?? ''),
      tags: Array.isArray(tags) ? tags : undefined,
      draft: frontmatter?.draft === true,
    }

    return post
  })
  .filter((post): post is PostMeta => post !== null && !post.draft)
  .sort((a, b) => b.date.localeCompare(a.date))

export function listPosts(lang: Lang): PostMeta[] {
  return posts.filter((post) => post.lang === lang)
}

const bodyCache = new Map<string, LazyExoticComponent<ComponentType>>()

export function getPost(lang: Lang, slug: string) {
  const key = `../content/${lang}/${slug}.mdx`
  const meta = posts.find((post) => post.lang === lang && post.slug === slug)
  const loader = bodyFiles[key]
  if (!meta || !loader) return null

  let Body = bodyCache.get(key)
  if (!Body) {
    Body = lazy(loader)
    bodyCache.set(key, Body)
  }

  return { meta, Body }
}

export function formatDate(date: string, lang: Lang): string {
  return new Date(date).toLocaleDateString(lang === 'no' ? 'nb-NO' : 'en-GB', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}
