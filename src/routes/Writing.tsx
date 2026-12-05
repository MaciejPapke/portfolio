import { Link } from 'react-router-dom'
import { useLang } from '../lib/i18n'
import { Seo } from '../lib/seo'
import { formatDate, listPosts } from '../lib/posts'

export default function Writing() {
  const { lang, t } = useLang()
  const posts = listPosts(lang)

  return (
    <div className="shell page">
      <Seo title={`${t.writing.title} — Maciej Papke`} description={t.writing.lead} path={`/${lang}/writing`} />

      <h1 className="page__title">{t.writing.title}</h1>
      <p className="page__lead">{t.writing.lead}</p>

      {posts.length === 0 ? (
        <p className="muted">{t.writing.empty}</p>
      ) : (
        <ul className="index-list">
          {posts.map((post) => (
            <li key={post.slug} className="index-list__item">
              <Link to={`/${lang}/writing/${post.slug}`} className="index-list__link">
                <span className="mono muted index-list__date">{formatDate(post.date, lang)}</span>
                <span className="index-list__title">{post.title}</span>
                <span className="index-list__summary">{post.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
