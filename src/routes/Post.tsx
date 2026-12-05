import { Suspense } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useLang } from '../lib/i18n'
import { Seo } from '../lib/seo'
import { formatDate, getPost } from '../lib/posts'
import NotFound from './NotFound'

export default function Post() {
  const { lang, t } = useLang()
  const { slug = '' } = useParams()
  const post = getPost(lang, slug)

  if (!post) return <NotFound />

  const { meta, Body } = post

  return (
    <article className="shell article">
      <Seo
        title={`${meta.title} — Maciej Papke`}
        description={meta.summary}
        path={`/${lang}/writing/${meta.slug}`}
        type="article"
      />

      <Link className="back mono" to={`/${lang}/writing`}>
        ← {t.post.back}
      </Link>

      <header className="article__header">
        <p className="mono muted">{formatDate(meta.date, lang)}</p>
        <h1 className="article__title">{meta.title}</h1>
        <p className="article__summary">{meta.summary}</p>
      </header>

      <div className="prose">
        <Suspense fallback={null}>
          <Body />
        </Suspense>
      </div>
    </article>
  )
}
