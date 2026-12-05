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
 * Frontmatter is read from the raw file so the compiled MDX body stays in its own
 * chunk. Importing the `frontmatter` export instead pulls the whole component into
 * the main bundle and defeats code splitting (Vite warns about exactly that).
 */
const rawFiles = import.meta.glob('../content/*/*.mdx', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

const bodyFiles = import.meta.glob('../content/*/*.mdx') as Record<
  string,
  () => Promise<{ default: ComponentType }>
>

type FrontmatterValue = string | string[] | boolean

function parseFrontmatter(source: string): Record<string, FrontmatterValue> {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (!match) return {}

  const out: Record<string, FrontmatterValue> = {}

  for (const line of match[1].split(/\r?\n/)) {
    const pair = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/)
    if (!pair) continue

    const key = pair[1]
    const value = pair[2].trim()

    if (value.startsWith('[') && value.endsWith(']')) {
      out[key] = value
        .slice(1, -1)
        .split(',')
        .map((item) => item.trim().replace(/^["']/, '').replace(/["']$/, ''))
        .filter(Boolean)
    } else if (value === 'true' || value === 'false') {
      out[key] = value === 'true'
    } else {
      out[key] = value.replace(/^["']/, '').replace(/["']$/, '')
    }
  }

  return out
}

function parseKey(key: string): { lang: Lang; slug: string } | null {
  const match = key.match(/\/content\/(en|no)\/(.+)\.mdx$/)
  if (!match) return null
  return { lang: match[1] as Lang, slug: match[2] }
}

export const posts: PostMeta[] = Object.entries(rawFiles)
  .map(([key, source]) => {
    const parsed = parseKey(key)
    if (!parsed) return null

    const frontmatter = parseFrontmatter(source)
    const tags = frontmatter.tags

    const post: PostMeta = {
      slug: parsed.slug,
      lang: parsed.lang,
      title: String(frontmatter.title ?? parsed.slug),
      date: String(frontmatter.date ?? '1970-01-01'),
      summary: String(frontmatter.summary ?? ''),
      tags: Array.isArray(tags) ? tags : undefined,
      draft: frontmatter.draft === true,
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
