import { Link } from 'react-router-dom'
import { useLang } from '../lib/i18n'
import { Seo } from '../lib/seo'
import { formatDate, listPosts } from '../lib/posts'

export default function Home() {
  const { lang, t } = useLang()
  const latest = listPosts(lang).slice(0, 3)

  return (
    <>
      <Seo title={t.meta.homeTitle} description={t.meta.homeDescription} path={`/${lang}`} />

      <section className="shell hero">
        <p className="kicker mono">{t.home.kicker}</p>
        <h1 className="hero__title">{t.home.title}</h1>
        <p className="hero__lead">{t.home.lead}</p>

        {t.home.current && (
          <p className="hero__current">
            <span className="mono muted">{t.home.currentLabel}</span>
            <span>{t.home.current}</span>
          </p>
        )}

        <div className="hero__actions">
          <Link className="button" to={`/${lang}/writing`}>
            {t.home.writingCta}
          </Link>
          <Link className="button button--ghost" to={`/${lang}/about`}>
            {t.home.aboutCta}
          </Link>
        </div>
      </section>

      <section className="shell section">
        <h2 className="section__title mono">{t.home.latestLabel}</h2>
        {latest.length === 0 ? (
          <p className="muted">{t.writing.empty}</p>
        ) : (
          <ul className="index-list">
            {latest.map((post) => (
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
      </section>
    </>
  )
}
