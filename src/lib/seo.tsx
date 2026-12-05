import { useEffect } from 'react'
import { useLang } from './i18n'

const SITE = 'https://maciejpapke.com'

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attr, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`
  let element = document.head.querySelector<HTMLLinkElement>(selector)
  if (!element) {
    element = document.createElement('link')
    element.rel = rel
    if (hreflang) element.hreflang = hreflang
    document.head.appendChild(element)
  }
  element.href = href
}

type SeoProps = {
  title: string
  description: string
  path: string
  type?: 'website' | 'article'
}

/**
 * Sets per-route title, description, canonical and hreflang alternates.
 * Kept deliberately small: this is the whole SEO surface of the site.
 */
export function Seo({ title, description, path, type = 'website' }: SeoProps) {
  const { lang } = useLang()

  useEffect(() => {
    document.title = title
    upsertMeta('name', 'description', description)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:locale', lang === 'no' ? 'nb_NO' : 'en_GB')

    const rest = path.replace(/^\/(en|no)/, '')
    upsertLink('canonical', `${SITE}/${lang}${rest}`)
    upsertLink('alternate', `${SITE}/en${rest}`, 'en')
    upsertLink('alternate', `${SITE}/no${rest}`, 'no')
  }, [title, description, path, type, lang])

  return null
}
