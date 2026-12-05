import { Link } from 'react-router-dom'
import { useLang } from '../lib/i18n'
import { Seo } from '../lib/seo'

export default function NotFound() {
  const { lang, t } = useLang()

  return (
    <div className="shell page">
      <Seo title={`${t.notFound.title} — Maciej Papke`} description={t.notFound.lead} path={`/${lang}/404`} />

      <h1 className="page__title">{t.notFound.title}</h1>
      <p className="page__lead">{t.notFound.lead}</p>
      <p>
        <Link className="mono" to={`/${lang}`}>
          ← {t.notFound.back}
        </Link>
      </p>
    </div>
  )
}
